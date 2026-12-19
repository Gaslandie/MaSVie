import portrait1 from '../assets/optimisees/portrait-1.webp'
import portrait2 from '../assets/optimisees/portrait-2.webp'
import portrait4 from '../assets/optimisees/portrait-4.webp'
import portrait5 from '../assets/optimisees/portrait-5.webp'
import barryAlhassane from '../assets/optimisees/barry-alhassane.webp'
import actionSociale from '../assets/optimisees/action-sociale.webp'
import affairesExterieures from '../assets/optimisees/affaires-exterieures-hygiene.webp'
import modiMackaBarry from '../assets/optimisees/modi-macka-barry.webp'

export type Membre = {
  id: string
  portrait: string
  position: string
  cadrage?: string
  nom?: string
  fonction?: string
}

// L’ordre des portraits retenus est conservé.
// Identités, fonctions et portraits fournis par Gassama les 11 et 14 décembre 2026.
export const membres: readonly Membre[] = [
  { id: 'djeinabou-konkola-barry', portrait: portrait1, position: 'center 45%', nom: 'Djeinabou Konkola Barry', fonction: 'Présidente de l’ONG' },
  { id: 'hadja-nene-adama-diallo', portrait: portrait2, position: 'center top', nom: 'Hadja Nene Adama Diallo', fonction: 'Secrétaire chargé des affaires étrangères et partenariat' },
  { id: 'abdoulaye-koin-diallo', portrait: portrait4, position: 'center top', nom: 'Abdoulaye Koin Diallo', fonction: 'Chargé d’hygiène' },
  { id: 'saliou-diallo', portrait: portrait5, position: 'center 25%', nom: 'Saliou Diallo', fonction: 'Secrétaire général de l’ONG' },
  { id: 'barry-alhassane', portrait: barryAlhassane, position: 'center', nom: 'Barry Alhassane', fonction: 'Trésorier de l’ONG' },
  { id: 'saliou-barry', portrait: actionSociale, position: 'center', nom: 'Saliou Barry', fonction: 'Secrétaire Action sociale et mobilisation des ressources' },
  { id: 'kadiatou-belgique-diallo', portrait: affairesExterieures, position: 'center', nom: 'Kadiatou Belgique Diallo', fonction: 'Secrétaire chargé des affaires extérieures et hygiène' },
  { id: 'modi-macka-barry', portrait: modiMackaBarry, position: 'center', cadrage: 'scale(1.56) translateX(-18%)', nom: 'Modi Macka Barry', fonction: 'Secrétaire chargé des relations extérieures et représentant de l’ONG en Belgique' },
]
