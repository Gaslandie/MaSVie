"""Recette de la livraison avec un dossier FTP fictif, sans identifiants."""
import gzip
import re
import unittest
from contextlib import nullcontext
from unittest.mock import patch

import publier


class Serveur:
    def __init__(self):
        self.data = {".htaccess": b"# MaSVie release " + b"a" * 40,
                     ".well-known/validation": b"conserver"}

    def mkd(self, path):
        pass

    def retrbinary(self, commande, recevoir):
        nom = commande.removeprefix("RETR ")
        if nom not in self.data:
            raise publier.error_perm("550 absent")
        recevoir(self.data[nom])

    def storbinary(self, commande, fichier):
        self.data[commande.removeprefix("STOR ")] = fichier.read()

    def rename(self, ancien, nouveau):
        self.data[nouveau] = self.data.pop(ancien)


class Publication(unittest.TestCase):
    def setUp(self):
        self.ftp = Serveur()
        self.avant = self.ftp.data.copy()
        self.version = "b" * 40
        self.fichiers = {"index.html": b"nouvelle version", "assets/app-12345678.js": b"test"}
        self.enterContext(patch.object(publier, "connexion", return_value=nullcontext(self.ftp)))
        self.enterContext(patch.object(publier.time, "sleep"))
        self.verifier = self.enterContext(patch.object(publier, "verifier"))

    def test_succes_et_relance(self):
        publier.publier(self.version, self.fichiers)
        copie = self.ftp.data.copy()
        self.assertIn(self.version.encode(), copie[".htaccess"])
        self.assertEqual(copie[".well-known/validation"], b"conserver")
        publier.publier(self.version, self.fichiers)
        self.assertEqual(self.ftp.data, copie)

    def test_mauvais_dossier(self):
        self.ftp.data[".htaccess"] = b"autre site"
        with self.assertRaises(RuntimeError):
            publier.publier(self.version, self.fichiers)
        self.assertEqual(self.ftp.data[".htaccess"], b"autre site")

    def test_transfert_interrompu(self):
        self.ftp.storbinary = lambda commande, fichier: None
        with self.assertRaises(publier.error_perm):
            publier.publier(self.version, self.fichiers)
        self.assertEqual(self.ftp.data, self.avant)

    def test_echec_https(self):
        self.verifier.side_effect = RuntimeError("HTTPS indisponible")
        with self.assertRaises(RuntimeError):
            publier.publier(self.version, self.fichiers)
        self.assertEqual(self.ftp.data[".htaccess"], self.avant[".htaccess"])

    def test_contenu_et_poids(self):
        livraison = publier.fichiers()
        titres, descriptions = set(), set()
        for nom in publier.PAGES:
            page = livraison[nom + ".html"].decode()
            titres.add(re.search(r"<title>(.*?)</title>", page)[1])
            descriptions.add(re.search(r'<meta name="description" content="([^"]+)"', page)[1])
            self.assertNotIn("<iframe", page)
            self.assertIn('content="noindex"', page)
            for fichier in re.findall(r'/(assets/[\w.-]+|fonts/[\w.-]+)', page):
                self.assertIn(fichier, livraison)
        self.assertEqual(len(titres), len(publier.PAGES))
        self.assertEqual(len(descriptions), len(publier.PAGES))
        # Budget prudent de la première vue. Le contrôle réseau complète ce calcul.
        accueil = livraison["index.html"]
        self.assertNotIn(b'marche-480-', accueil)
        scripts = [f for f in livraison if f.endswith(".js")]
        self.assertTrue(scripts)
        poids = len(gzip.compress(accueil)) + sum(len(gzip.compress(livraison[f])) for f in scripts)
        poids += sum(len(b) for n, b in livraison.items() if n.endswith((".woff2", ".jpg")) or n.startswith("assets/carnet-"))
        self.assertLess(poids, 400_000)
