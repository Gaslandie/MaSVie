"""Publication MaSVie. Seul le renommage final de .htaccess change la version active."""
from contextlib import contextmanager
from ftplib import FTP_TLS, error_perm
from hashlib import sha256
from io import BytesIO
from pathlib import Path
import http.client
import os
import re
import ssl
import time

DIST = Path("dist-bluehost")
REGLES = Path(__file__).with_name(".htaccess")
# Empreinte des règles HTTPS installées avant la première automatisation.
INITIAL = "384854098246e7c953eb91111ce8c5ed375b0f06cd8ffdbd17034dbc03a87874"
PAGES = ("index", "organisation", "domaines", "approche", "perspectives", "soutien", "contact")


def fichiers():
    """Sélection explicite. Les maquettes et les fichiers privés sont exclus."""
    noms = [p + ".html" for p in PAGES] + ["logo-masvie.jpg", "robots.txt"]
    noms += [p.as_posix() for p in Path("public/fonts").iterdir()
             if re.fullmatch(r"[\w.-]+\.(woff2|txt)", p.name)]
    noms = [n.removeprefix("public/") for n in noms]
    noms += ["assets/" + p.name for p in sorted((DIST / "assets").iterdir())
             if re.fullmatch(r"[\w-]+-[A-Za-z0-9_-]{8}\.(js|webp)", p.name)]
    contenu = {}
    for nom in noms:
        chemin = DIST / nom
        if chemin.is_symlink() or not chemin.resolve().is_relative_to(DIST.resolve()):
            raise ValueError("Chemin de livraison invalide")
        contenu[nom] = chemin.read_bytes()
    return contenu


@contextmanager
def connexion():
    ftp = FTP_TLS(context=ssl.create_default_context(), timeout=35)
    try:
        ftp.connect(os.environ["FTP_SERVER"], 21)
        ftp.auth()
        ftp.login(os.environ["FTP_USERNAME"], os.environ["FTP_PASSWORD"])
        ftp.prot_p()
        if ftp.pwd() != "/":
            raise RuntimeError("Racine FTPS inattendue")
        yield ftp
    finally:
        ftp.close()


def lire(ftp, nom):
    tampon = BytesIO()
    ftp.retrbinary("RETR " + nom, tampon.write)
    return tampon.getvalue()


def preparer(ftp, nom, contenu):
    # N'écrase jamais une ressource déjà en ligne. Les noms sont versionnés.
    try:
        present = lire(ftp, nom)
    except error_perm as exc:
        if not str(exc).startswith("550"):
            raise
    else:
        if present != contenu:
            raise RuntimeError("La ressource distante diffère : " + nom)
        return
    temporaire = nom + ".part"
    ftp.storbinary("STOR " + temporaire, BytesIO(contenu))
    if lire(ftp, temporaire) != contenu:
        raise RuntimeError("Transfert incomplet : " + nom)
    ftp.rename(temporaire, nom)


def configurer(ftp, attendu, remplacement):
    if lire(ftp, ".htaccess") != attendu:
        raise RuntimeError("Configuration modifiée pendant le transfert")
    ftp.storbinary("STOR .htaccess.masvie", BytesIO(remplacement))
    if lire(ftp, ".htaccess.masvie") != remplacement:
        raise RuntimeError("Configuration incomplète")
    ftp.rename(".htaccess.masvie", ".htaccess")


def verifier(publication):
    def comparer(hote, chemin, nom):
        client = http.client.HTTPSConnection(hote, timeout=15)
        try:
            client.request("GET", chemin, headers={"Cache-Control": "no-cache", "User-Agent": "MaSVie/1.0"})
            reponse = client.getresponse()
            if reponse.status != 200 or reponse.read() != publication[nom]:
                raise RuntimeError(f"Échec HTTPS {hote}{chemin} (HTTP {reponse.status})")
            if nom.endswith(".js") and "immutable" not in reponse.getheader("Cache-Control", ""):
                raise RuntimeError("Cache des ressources absent")
        finally:
            client.close()

    for page in PAGES:
        chemin = "/" if page == "index" else "/?rubrique=" + page
        comparer("masvie.org", chemin, page + ".html")
    comparer("www.masvie.org", "/", "index.html")
    script = next(nom for nom in publication if nom.endswith(".js"))
    comparer("masvie.org", "/" + script, script)


def publier(version, publication):
    if not re.fullmatch(r"[a-f0-9]{40}", version):
        raise ValueError("Version incorrecte")
    dossier = "versions/" + version
    regles = REGLES.read_bytes().replace(b"__VERSION__", version.encode())
    with connexion() as ftp:
        avant = lire(ftp, ".htaccess")
        if sha256(avant).hexdigest() != INITIAL and not re.search(rb"^# MaSVie release [a-f0-9]{40}$", avant, re.M):
            raise RuntimeError("La racine distante n'est pas celle de MaSVie")
        for chemin in ("assets", "versions", dossier, dossier + "/fonts"):
            try:
                ftp.mkd(chemin)
            except error_perm:
                ftp.cwd(chemin)
                ftp.cwd("/")
        for nom, contenu in publication.items():
            preparer(ftp, nom if nom.startswith("assets/") else dossier + "/" + nom, contenu)
        print(len(publication), "fichiers vérifiés. Activation de", version)
        if avant != regles:
            configurer(ftp, avant, regles)
    try:
        for tentative in range(3):
            try:
                verifier(publication)
                print("Sept rubriques, www et cache du script vérifiés en HTTPS.")
                return
            except (OSError, http.client.HTTPException, RuntimeError):
                if tentative == 2:
                    raise
                time.sleep(4)
    except Exception:
        if avant != regles:
            with connexion() as ftp:
                configurer(ftp, regles, avant)
                if lire(ftp, ".htaccess") != avant:
                    raise RuntimeError("Restauration à vérifier")
            print("Contrôle en échec, configuration précédente restaurée.")
        raise


if __name__ == "__main__":
    if os.environ.get("GITHUB_REF") != "refs/heads/main":
        raise SystemExit("Seule la branche main est autorisée")
    publier(os.environ["GITHUB_SHA"], fichiers())
