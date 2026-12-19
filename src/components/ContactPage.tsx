import { useLayoutEffect, useRef, useState, type FormEvent } from 'react'
import { organisation } from '../content/organisation'
import { RubriqueHero } from './RubriqueHero'
import { siteClient } from '../content/site-client'
import { Heading } from './ui'
import '../styles/contact.css'

const { siege } = organisation
const { contact } = siteClient
const vueQuartier = 'https://www.google.com/maps/@?' + new URLSearchParams({
  api: '1', map_action: 'map', center: siege.centreQuartier, zoom: '15',
})
const carteInteractive = 'https://maps.google.com/maps?' + new URLSearchParams({
  ll: siege.centreQuartier, z: '15', hl: 'fr', output: 'embed',
})

function CarteQuartier() {
  const [visible, afficher] = useState(false)
  return <figure className="contact-carte" id="carte-quartier">
    <div className="carte-commande">
      <svg width="26" height="26" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
        <path d="M20 10c0 5-8 12-8 12S4 15 4 10a8 8 0 1 1 16 0Z" />
        <circle cx="12" cy="10" r="3" />
      </svg>
      <strong>{siege.quartier}</strong>
      <button type="button" aria-expanded={visible} aria-controls="carte-google"
        onClick={() => afficher(!visible)}>{visible ? 'Masquer la carte' : 'Afficher la carte'}</button>
    </div>
    <div id="carte-google" hidden={!visible}>
      {visible && <iframe title={'Carte du quartier de ' + siege.quartier + ' sur Google Maps'}
        src={carteInteractive} referrerPolicy="no-referrer"
        sandbox="allow-scripts allow-same-origin allow-popups allow-popups-to-escape-sandbox" />}
    </div>
    <figcaption>
      <span>Vue du quartier. L’emplacement exact du siège reste à confirmer.</span>
      <a className="site-lien" href={vueQuartier} target="_blank" rel="noopener noreferrer">
        Ouvrir dans Google Maps <span className="lecteur-seul">(nouvel onglet)</span><span aria-hidden="true">↗</span>
      </a>
    </figcaption>
  </figure>
}

type Erreurs = { email?: string; message?: string }
const limiteMessage = 3000

const motifs = ['Partenariat', 'Bénévolat', 'Don', 'Autre']

function FormulaireContact() {
  const demande = import.meta.env.SSR ? '' : new URLSearchParams(location.search).get('objet') ?? ''
  const objet = motifs.includes(demande) ? demande : 'Autre'
  const motif = useRef<HTMLSelectElement>(null)
  useLayoutEffect(() => {
    // Le HTML commun à tous les liens Contact a « Autre » comme valeur initiale.
    // Respecter aussi un choix effectué avant l'arrivée du script.
    if (motif.current?.value === 'Autre') motif.current.value = objet
  }, [objet])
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
    <div className="contact-identite">
      <div className="contact-champ">
        <label htmlFor="contact-nom">Nom</label>
        <input id="contact-nom" autoComplete="name" maxLength={100} />
      </div>
      <div className="contact-champ">
        <label htmlFor="contact-email">E-mail <span>(obligatoire)</span></label>
        <input id="contact-email" type="email" autoComplete="email" required maxLength={254}
          aria-invalid={erreurs.email ? true : undefined} aria-describedby={erreurs.email ? 'contact-erreur-email' : undefined} />
        {erreurs.email && <p className="contact-erreur" id="contact-erreur-email">{erreurs.email}</p>}
      </div>
    </div>
    <div className="contact-identite">
      <div className="contact-champ"><label htmlFor="contact-tel">Téléphone</label>
        <input id="contact-tel" type="tel" autoComplete="tel" maxLength={32} />
      </div>
      <div className="contact-champ"><label htmlFor="contact-motif">Objet</label>
        <select ref={motif} id="contact-motif" defaultValue="Autre">
          {motifs.map(motif => <option key={motif}>{motif}</option>)}
        </select>
      </div>
    </div>
    <div className="contact-champ">
      <label htmlFor="contact-message">Message <span>(obligatoire)</span></label>
      <p className="contact-aide" id="contact-longueur">3 000 caractères maximum.</p>
      <textarea id="contact-message" rows={6} required maxLength={limiteMessage}
        aria-invalid={erreurs.message ? true : undefined}
        aria-describedby={erreurs.message ? 'contact-longueur contact-erreur-message' : 'contact-longueur'} />
      {erreurs.message && <p className="contact-erreur" id="contact-erreur-message">{erreurs.message}</p>}
    </div>
    <button className="action" type="submit" aria-describedby="contact-mode">Envoyer</button>
    <p role="status" className="contact-retour">{verifie && 'Vérification réussie. Votre message n’a pas été envoyé.'}</p>
  </form>
}

export function ContactPage() {
  return <article className="rubrique-contact">
    <RubriqueHero id="contact" titre={contact.title} introduction={contact.intro}
      raccourci={{ cible: 'titre-formulaire', libelle: 'Écrire un message' }} />
    <section className="site-largeur contact-disposition" aria-labelledby="titre-coordonnees" data-apparition="">
      <div>
        <Heading level={2} role="section" id="titre-coordonnees">{contact.siege.title}</Heading>
        <address>{contact.siege.adresse}</address>
      </div>
      <CarteQuartier />
      <dl className="contact-direct">
        {contact.coordonnees.map(([label, value]) => <div key={label}>
          <dt>{label}</dt>
          <dd>{typeof value === 'string' ? value : value.map(({ libelle, lien }) =>
            <a key={lien} href={lien}>{libelle}</a>)}</dd>
        </div>)}
      </dl>
    </section>
    <section className="contact-ecrire" data-apparition="">
      <div className="site-largeur">
        <Heading level={2} role="section" id="titre-formulaire">Formulaire de contact</Heading>
        <FormulaireContact />
      </div>
    </section>
  </article>
}
