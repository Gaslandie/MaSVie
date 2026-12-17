import { organisation } from '../content/organisation'
import { siteClient } from '../content/site-client'
import { rubriqueHref } from '../routes'
import { Heading } from './ui'
import '../styles/footer.css'

const reseaux = [
  { nom: 'Facebook', trace: 'M14 22v-9h3l.5-3.5H14V7.3c0-1 .3-1.8 1.8-1.8H18V2.3a24 24 0 0 0-2.8-.2C12.4 2.1 10.5 3.9 10.5 7v2.5H7V13h3.5v9Z' },
  { nom: 'LinkedIn', trace: 'M4 2h16a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2Zm2.8 2.8a1.7 1.7 0 1 0 0 3.4 1.7 1.7 0 0 0 0-3.4Zm-1.5 5v9.3h3V9.8h-3Zm5 0v9.3h3v-5.2c0-1.3.6-2 1.7-2s1.5.8 1.5 2v5.2h3v-5.7c0-2.4-1.1-3.9-3.4-3.9-1.4 0-2.3.6-2.9 1.5V9.8h-2.9Z' },
  { nom: 'Instagram', trace: 'M8 2h8a6 6 0 0 1 6 6v8a6 6 0 0 1-6 6H8a6 6 0 0 1-6-6V8a6 6 0 0 1 6-6Zm0 2a4 4 0 0 0-4 4v8a4 4 0 0 0 4 4h8a4 4 0 0 0 4-4V8a4 4 0 0 0-4-4Zm4 3a5 5 0 1 1 0 10 5 5 0 0 1 0-10Zm0 2a3 3 0 1 0 0 6 3 3 0 0 0 0-6Zm5.4-3.2a1.2 1.2 0 1 1 0 2.4 1.2 1.2 0 0 1 0-2.4Z' },
]

export function SiteFooter() {
  const { footer, contact } = siteClient
  const { telephones } = organisation.coordonnees
  return <footer id="pied-de-page" className="site-footer">
    <div className="footer-interieur">
      <div className="footer-colonnes">
        <div className="footer-identite">
          <a className="footer-marque" href={rubriqueHref('accueil')} aria-label={footer.identite + ' — Accueil'}>
            <span className="footer-logo"><img src={organisation.logo} alt="" /></span>
            <strong>{footer.identite}</strong>
          </a>
          <p>{footer.presentation}</p>
          <p className="footer-devise">{organisation.devise}.</p>
        </div>
        <div className="footer-contact">
          <Heading level={2} role="subsection">Contact</Heading>
          <address>
            {footer.adresseCourte}
            {telephones.map(({ lien, libelle }) => <a key={lien} href={lien}>{libelle}</a>)}
          </address>
          <a className="footer-lien" href={rubriqueHref('contact')}>{contact.title} <span aria-hidden="true">→</span></a>
        </div>
        <div className="footer-reseaux">
          <Heading level={2} role="subsection">Réseaux sociaux</Heading>
          <p>Comptes à venir</p>
          <ul>{reseaux.map(({ nom, trace }) => <li key={nom}>
            <svg aria-hidden="true" focusable="false" width="24" height="24" viewBox="0 0 24 24">
              <path d={trace} fill="currentColor" fillRule="evenodd" />
            </svg>
            {nom}
          </li>)}</ul>
        </div>
      </div>
      <div className="footer-bas">
        <span>{footer.droits}</span>
        <a className="footer-lien" href="#haut">Haut de page <span aria-hidden="true">↑</span></a>
      </div>
    </div>
  </footer>
}
