import { useState } from 'react'
import { ActionLink, Button, Heading } from '../components/ui'
import { domainesIntervention, organisation as ong } from '../content/organisation'
import { rubriqueHref } from '../routes'

const couleurs = [
  ['Bleu MaSVie', '--bleu'], ['Bleu ciel', '--ciel'], ['Vert feuille', '--vert'], ['Encre', '--encre'],
]
export function StyleBoard() {
  const [details, setDetails] = useState(false)
  return <>
    <a className="skip" href="#contenu">Aller au contenu</a>
    <header className="barre"><div className="marque"><img src={ong.logo} alt="" /><strong>{ong.nom}</strong></div>
      <nav aria-label="Planche de styles"><a href="#palette">Palette</a><a href="#typographie">Typographie</a><a href="#interactions">Interactions</a></nav>
    </header>
    <main className="contenu-public planche-styles" id="contenu" tabIndex={-1}>
      <div className="intro"><div><p>Identité visuelle · MaSVie</p><Heading level={1} role="page">Planche de styles</Heading><p className="devise">{ong.devise}</p></div>
        <div className="embleme"><img src={ong.logo} alt="Logo de Ma Santé Ma Vie" /></div>
      </div>
      <section id="palette"><Heading level={2} role="section">Palette</Heading><div className="nuancier">{couleurs.map(([nom, variable]) =>
        <div key={variable}><div className="teinte" style={{backgroundColor: 'var(' + variable + ')'}}/><strong>{nom}</strong><small>{getComputedStyle(document.documentElement).getPropertyValue(variable).trim().toUpperCase()}</small></div>)}</div></section>
      <section id="typographie"><Heading level={2} role="section">Typographie</Heading><p className="note">Plus Jakarta Sans</p><div className="specimen">
        <div><small>Titre de page</small><Heading level={3} role="page">{ong.nom}</Heading></div>
        <div><small>Titre de section</small><Heading level={3} role="section">Domaines d’intervention</Heading></div>
        <div><small>Sous-titre</small><Heading level={3} role="subsection">{domainesIntervention[0].titre}</Heading></div>
        <div><small>Texte courant</small><p>{ong.presentation}</p></div></div></section>
      <section id="interactions"><Heading level={2} role="section">Interactions</Heading><p>Liens de démonstration vers les exemples de cette planche.</p>
        <div className="liens"><ActionLink href="#actions">{ong.actions}</ActionLink><a href="#contact">{ong.contact}</a></div>
        <div id="actions"><Heading level={3} role="subsection">Projets et actions</Heading><Button expanded={details} controls="domaines" onClick={()=>setDetails(!details)}>{details ? 'Masquer les domaines' : 'Voir les domaines d’intervention'}</Button><ul id="domaines" hidden={!details}>{domainesIntervention.map(d=><li key={d.id}>{d.titre}</li>)}</ul></div>
        <div id="contact"><Heading level={3} role="subsection">Contact et partenariats</Heading><p><a href={rubriqueHref('contact') + '#titre-coordonnees'}>Voir les coordonnées de MaSVie</a></p></div></section>
    </main>
  </>
}
