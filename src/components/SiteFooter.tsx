import { siteClient } from '../content/site-client'
import { domainesIntervention, organisation } from '../content/organisation'
import { presentationRubriques, rubriqueHref } from '../routes'
import '../styles/footer.css'

const reseaux = [
  { nom: 'Facebook', trace: 'M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3a24 24 0 0 0-2.8-.2C12.4 2.1 10.5 3.9 10.5 7v2.5H7V13h3.5v9Z' },
  { nom: 'Instagram', trace: 'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4Zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.4-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z' },
  { nom: 'TikTok', trace: 'M14 2h3.3a5.2 5.2 0 0 0 4.5 4.6V10a8.6 8.6 0 0 1-4.5-1.5v7.4a6.6 6.6 0 1 1-7.8-6.5v3.5a3.2 3.2 0 1 0 4.5 3V2Z' },
]

export function SiteFooter({ showDomains = false }: {showDomains?: boolean}) {
  if (showDomains) return <footer className="site-footer" id="pied-de-page"><div className="suite-interieur">
    <div className="footer-social">
      <a className="footer-logo" href={rubriqueHref('accueil')} aria-label="Ma Santé Ma Vie — Accueil"><img src={organisation.logo} alt="" /></a>
      <p>{siteClient.footer}</p>
    </div>
    <div className="footer-bas"><a href="#haut" aria-label="Retour en haut de page">↑</a></div>
  </div></footer>
  return <footer id="pied-de-page" className="site-footer">
    <div className="suite-interieur">
      <div className="footer-social">
        <a className="footer-logo" href={rubriqueHref('accueil')} aria-label={organisation.nom + ' — Accueil'}>
          <img src={organisation.logo} alt={organisation.nom} />
        </a>
        <p>Retrouvez bientôt les actions de MaSVie sur nos réseaux sociaux.</p>
        <ul>{reseaux.map(({ nom, trace }) => <li key={nom}>
          <span className="social-icone"><svg aria-hidden="true" width="24" height="24" viewBox="0 0 24 24"><path d={trace} fillRule="evenodd" /></svg></span>
          {nom}
        </li>)}</ul>
      </div>
      <div className="footer-rubriques">
        <nav aria-label="Notre organisation"><strong>Notre organisation</strong>
          <a href={rubriqueHref('organisation')}>Qui sommes-nous ?</a>
          {presentationRubriques.map(([id, titre]) => <a key={id} href={rubriqueHref('organisation') + '#' + id}>{titre}</a>)}
        </nav>
        {showDomains && <nav aria-label="Nos domaines d’intervention"><strong>Nos domaines d’intervention</strong>
          {domainesIntervention.map(d => <a key={d.id} href={rubriqueHref('domaines') + '#' + d.id}>{d.titre}</a>)}
        </nav>}
        <nav aria-label="Nos actions"><strong>Nos actions</strong>
          <a href={rubriqueHref('domaines')}>Domaines d’intervention</a>
          <a href={rubriqueHref('projets')}>Projets et actions</a>
          <a href={rubriqueHref('actualites')}>Actualités</a>
        </nav>
        <nav aria-label="Contact et partenariats"><strong>Contact et partenariats</strong>
          <a href={rubriqueHref('contact') + '#titre-partenariats'}>Nous supporter</a>
          <a href={import.meta.env.BASE_URL + '#questions-frequentes'}>Questions fréquentes</a>
        </nav>
      </div>
      <div className="footer-bas"><span>{organisation.nom}</span>
        <a href="#haut" aria-label="Retour en haut de page">↑</a>
      </div>
    </div>
  </footer>
}
