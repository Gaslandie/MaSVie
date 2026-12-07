import { useState, type FormEvent } from 'react'
import { organisation } from '../content/organisation'
import { RubriqueHero } from './RubriqueHero'
import { Heading } from './ui'
import '../styles/contact.css'

const { siege, coordonnees } = organisation
const vueQuartier = 'https://www.google.com/maps/@?' + new URLSearchParams({
  api: '1', map_action: 'map', center: siege.centreQuartier, zoom: '15',
})
const carteInteractive = 'https://maps.google.com/maps?' + new URLSearchParams({
  ll: siege.centreQuartier, z: '15', hl: 'fr', output: 'embed',
})

function CarteQuartier() {
  const [ouverte, setOuverte] = useState(false)
  return <div className="contact-carte">
    <button type="button" aria-controls="carte-quartier" aria-expanded={ouverte} onClick={() => setOuverte(!ouverte)}>
      {ouverte ? 'Masquer Google Maps' : 'Afficher Google Maps'}
    </button>
    <div id="carte-quartier" hidden={!ouverte}>
      {ouverte && <iframe title={'Carte Google Maps du quartier de ' + siege.quartier}
        src={carteInteractive} referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" />}
    </div>
    <a className="site-lien" href={vueQuartier} target="_blank" rel="noopener noreferrer">
      Ouvrir dans Google Maps <span className="lecteur-seul">(nouvel onglet)</span><span aria-hidden="true">↗</span>
    </a>
  </div>
}

type Erreurs = { email?: string; message?: string }
const limiteMessage = 3000

function FormulaireContact() {
  const [erreurs, setErreurs] = useState<Erreurs>({})
  const [verifie, setVerifie] = useState(false)

  function verifier(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()
    const form = event.currentTarget
    const email = form.elements.namedItem('contact-email') as HTMLInputElement
    const message = form.elements.namedItem('contact-message') as HTMLTextAreaElement
    const problemes: Erreurs = {}
    if (!email.value.trim()) problemes.email = 'Indiquez votre adresse e-mail.'
    else if (!email.validity.valid || email.value.length > email.maxLength) problemes.email = 'Vérifiez l’adresse e-mail saisie.'
    if (!message.value.trim()) problemes.message = 'Écrivez votre question ou votre proposition.'
    else if (message.value.length > limiteMessage) problemes.message = 'Raccourcissez votre message à 3 000 caractères.'
    setErreurs(problemes)
    const premierChamp = problemes.email ? email : problemes.message ? message : undefined
    setVerifie(!premierChamp)
    if (premierChamp) requestAnimationFrame(() => premierChamp.focus())
  }

  function reprendre(event: FormEvent<HTMLFormElement>) {
    setVerifie(false)
    const cible = event.target
    if (cible instanceof HTMLInputElement && cible.id === 'contact-email' && erreurs.email) {
      setErreurs({ ...erreurs, email: undefined })
    } else if (cible instanceof HTMLTextAreaElement && erreurs.message) {
      setErreurs({ ...erreurs, message: undefined })
    }
  }

  return <form className="contact-formulaire" aria-labelledby="titre-formulaire" method="post" noValidate onSubmit={verifier} onChange={reprendre}>
    <p className="contact-note" id="contact-mode">Formulaire de démonstration. Votre message reste dans ce navigateur.</p>
    <div className="contact-champ">
      <label htmlFor="contact-motif">Votre demande</label>
      <select id="contact-motif" defaultValue="question">
        <option value="question">Poser une question</option>
        <option value="partenariat">Proposer un partenariat</option>
      </select>
    </div>
    <div className="contact-identite">
      <div className="contact-champ">
        <label htmlFor="contact-nom">Votre nom <span>(facultatif)</span></label>
        <input id="contact-nom" autoComplete="name" maxLength={100} />
      </div>
      <div className="contact-champ">
        <label htmlFor="contact-email">Adresse e-mail <span>(obligatoire)</span></label>
        <input id="contact-email" type="email" autoComplete="email" required maxLength={254}
          aria-invalid={erreurs.email ? true : undefined} aria-describedby={erreurs.email ? 'contact-erreur-email' : undefined} />
        {erreurs.email && <p className="contact-erreur" id="contact-erreur-email">{erreurs.email}</p>}
      </div>
    </div>
    <div className="contact-champ">
      <label htmlFor="contact-message">Votre message <span>(obligatoire)</span></label>
      <p className="contact-aide" id="contact-longueur">3 000 caractères maximum.</p>
      <textarea id="contact-message" rows={6} required maxLength={limiteMessage}
        aria-invalid={erreurs.message ? true : undefined}
        aria-describedby={erreurs.message ? 'contact-longueur contact-erreur-message' : 'contact-longueur'} />
      {erreurs.message && <p className="contact-erreur" id="contact-erreur-message">{erreurs.message}</p>}
    </div>
    <button className="action" type="submit" aria-describedby="contact-mode">Vérifier mon message</button>
    <p role="status" className="contact-retour">{verifie && 'Vérification réussie. Votre message n’a pas été envoyé.'}</p>
  </form>
}

export function ContactPage() {
  return <article className="rubrique-contact">
    <RubriqueHero id="contact" introduction="Une question sur les actions de MaSVie, une proposition de partenariat ou une visite au siège de l’ONG&nbsp;?" />
    <div className="site-largeur contact-disposition">
      <section data-apparition="">
        <Heading level={2} role="section" id="titre-formulaire">Contacter MaSVie</Heading>
        <FormulaireContact />
      </section>
      <aside className="contact-siege" aria-labelledby="titre-siege" data-apparition="">
        <Heading level={2} role="section" id="titre-siege">Siège social</Heading>
        <address>Quartier {siege.quartier}, commune de {siege.commune},<br />{siege.ville}, {siege.pays}</address>
        <CarteQuartier />
        <dl className="contact-direct">
          <div><dt>Zone d’intervention</dt><dd>{coordonnees.zoneIntervention}</dd></div>
          <div><dt>Bénéficiaires</dt><dd>{coordonnees.beneficiaires}</dd></div>
          <div><dt>Représentation légale</dt><dd>{coordonnees.representationLegale}</dd></div>
        </dl>
        <div className="contact-partenariats" id="titre-coordonnees">
          <Heading level={3} role="subsection" id="titre-partenariats">Partenariats</Heading>
          <dl className="contact-direct">
            <div>
              <dt>Courriels</dt>
              {coordonnees.courriels.map(courriel =>
                <dd key={courriel}><a href={'mailto:' + courriel}>{courriel}</a></dd>
              )}
            </div>
            <div>
              <dt>Téléphone</dt>
              {coordonnees.telephones.map(({ libelle, lien }) =>
                <dd key={lien}><a href={lien}>{libelle}</a></dd>
              )}
            </div>
          </dl>
          <a className="site-lien" href={import.meta.env.BASE_URL + '#questions-frequentes'}>Questions fréquentes <span aria-hidden="true">→</span></a>
        </div>
      </aside>
    </div>
  </article>
}
