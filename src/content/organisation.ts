// Présentation de l’ONG, sections 2 et 17.
const anneeCreation = 2020
const siege = {
  quartier: 'Kagbelen Plateau', commune: 'Kagbelen', ville: 'Conakry', pays: 'République de Guinée',
  // Centre du quartier pour Google Maps. L’entrée du siège reste à préciser.
  centreQuartier: '9.7256386,-13.5018969',
}

// Les cinq regroupements suivent le cahier des charges (§ 2).
// Les priorités sont tirées de la présentation de MaSVie (§ 4, 6 et 7).
export const domainesIntervention = [
  {
    id: 'sante',
    titre: 'Santé communautaire et hygiène',
    objectif: 'Sensibiliser les populations à la prévention des maladies et aux bonnes pratiques d’hygiène.',
    description: 'MaSVie souhaite aider les populations à prévenir les maladies et à adopter de bonnes pratiques d’hygiène. En milieu rural, elle encourage la construction et l’utilisation de latrines.',
  },
  {
    id: 'education',
    titre: 'Éducation et inclusion scolaire',
    objectif: 'Favoriser l’alphabétisation et accompagner la scolarisation des enfants en difficulté ou en situation de handicap.',
    description: 'MaSVie souhaite favoriser l’alphabétisation et la formation. L’un de ses objectifs est d’accompagner la scolarisation des enfants en difficulté ou en situation de handicap.',
  },
  {
    id: 'assistance',
    titre: 'Assistance sociale et humanitaire',
    objectif: 'Apporter un soutien aux personnes vulnérables et aux personnes en situation difficile.',
    description: 'MaSVie a pour objectif d’apporter une assistance sociale et humanitaire aux personnes vulnérables. Cela concerne notamment les personnes en situation de handicap et celles qui traversent une situation difficile.',
  },
  {
    id: 'environnement',
    titre: 'Environnement et développement durable',
    objectif: 'Contribuer à la protection de l’environnement, à la restauration des écosystèmes et au reboisement.',
    description: 'MaSVie souhaite protéger les milieux naturels. Parmi ses objectifs figurent la restauration des écosystèmes et la participation à des activités de reboisement.',
  },
  {
    id: 'participation',
    titre: 'Participation citoyenne et gouvernance',
    objectif: 'Encourager les communautés à participer au développement local et promouvoir la bonne gouvernance.',
    description: 'MaSVie souhaite que les habitants puissent contribuer aux décisions qui concernent le développement de leur communauté. Elle encourage aussi les acteurs locaux à rendre compte de leurs actions.',
  },
] as const

export const organisation = {
  nom: 'Ma Santé Ma Vie',
  logo: import.meta.env.BASE_URL + 'logo-masvie.jpg',
  anneeCreation,
  siege,
  // Présentation de MaSVie, § 17. Les numéros sont donnés pour l’ONG.
  coordonnees: {
    courriels: ['djeinaboukonkola@gmail.com', 'saliou.diallo.oury@gmail.com'],
    telephones: ['+224 628 991 669', '+224 624 808 002'],
  },
  devise: 'Hygiène – Éducation – Humanisme – Développement',
  presentation: `Ma Santé Ma Vie, en abrégé « MaSVie », est une organisation non gouvernementale guinéenne créée en ${anneeCreation}. Elle œuvre pour l’amélioration des conditions de vie des populations à travers des actions dans les domaines de l’éducation, de la santé, de l’hygiène, de la protection de l’environnement, de l’assistance sociale et du développement communautaire.`,
  // Présentation de MaSVie, sections 4 et 5.
  missionDetail: 'MaSVie conçoit des projets pour améliorer la santé et l’hygiène, favoriser l’éducation, protéger l’environnement et soutenir les personnes vulnérables. Elle encourage la paix, la participation des habitants et le développement durable en Guinée.',
  valeurs: ['Respect de la dignité humaine', 'Solidarité et entraide', 'Égalité et non-discrimination', 'Participation communautaire', 'Transparence et redevabilité', 'Engagement citoyen', 'Protection de l’environnement', 'Respect des droits humains', 'Professionnalisme et intégrité'],
  domaines: ['Éducation', 'Santé communautaire et hygiène', 'Protection de l’environnement et développement durable'],
  actions: 'Découvrir nos actions',
  contact: 'Contacter l’ONG',
  // Reformulations pour l’accueil, d’après la présentation générale et l’approche d’intervention.
  accueil: {
    mission: 'Améliorer\nles conditions\nde vie',
    missionCourte: 'En Guinée, Ma Santé Ma Vie agit avec les communautés pour la santé, l’éducation et la protection de l’environnement.',
    approche: 'Agir avec les communautés',
    approcheCourte: 'Ma Santé Ma Vie associe les populations à l’identification de leurs besoins et à la mise en œuvre des solutions.',
    identiteCourte: `Créée en ${anneeCreation}, Ma Santé Ma Vie est une ONG guinéenne engagée dans la santé, l’éducation, l’assistance sociale et le développement communautaire.`,
    // Identité, vision et implantation, d’après les sections 2, 3 et 17.
    aPropos: {
      titre: 'À propos de MaSVie',
      introduction: `Créée en ${anneeCreation}, Ma Santé Ma Vie est une ONG guinéenne basée à ${siege.quartier}, à ${siege.ville}. Elle travaille avec les communautés dans les domaines de la santé, de l’éducation, de l’assistance sociale et de la protection de l’environnement. Les habitants participent à l’identification des besoins et à la réalisation des projets.`,
      identite: 'Ma Santé Ma Vie est une organisation non gouvernementale guinéenne.',
      implantation: `Son siège se trouve à ${siege.quartier}, à ${siege.ville}.`,
      conviction: 'Pour MaSVie, l’éducation, la participation citoyenne et la solidarité contribuent au bien-être des communautés.',
      vision: 'MaSVie aspire à une Guinée où chacun puisse vivre dans un environnement sain, dans la paix et la dignité.',
    },
    // Regroupements pour l’accueil, d’après les domaines et objectifs (sections 6 et 7).
    titreDomaines: 'Nos domaines d’intervention',
    domaines: domainesIntervention,
    // Présentation générale et approche d’intervention (sections 2 et 9).
    approcheDepuisCreation: `Créée en ${anneeCreation}, Ma Santé Ma Vie associe les populations à l’identification de leurs besoins et à la mise en œuvre des solutions.`,
    approcheInclusive: 'Son approche accorde une attention particulière aux femmes, aux enfants, aux personnes en situation de handicap et aux communautés vulnérables.',
    participation: [
      { titre: 'Identifier les besoins', texte: 'Les habitants participent à l’identification des besoins de leur communauté.' },
      { titre: 'Réaliser les projets ensemble', texte: 'MaSVie associe les populations à la mise en œuvre des solutions.' },
      { titre: 'Favoriser l’inclusion', texte: 'L’ONG accorde une attention particulière aux femmes, aux enfants et aux personnes en situation de handicap ou de vulnérabilité.' },
    ],
  },
}

// Questions de l’accueil, d’après les sections 6, 8 et 9 de la présentation de MaSVie.
export const questionsFrequentes = [
  {
    question: 'Dans quels domaines MaSVie intervient-elle ?',
    reponse: 'MaSVie intervient dans la santé et l’hygiène, l’éducation, la protection de l’environnement, l’assistance sociale et la participation citoyenne.',
  },
  {
    question: 'À qui s’adressent les actions de MaSVie ?',
    reponse: 'Elles s’adressent à la population guinéenne, notamment aux enfants et aux jeunes, aux femmes et aux filles, aux personnes en situation de handicap ou de vulnérabilité et aux communautés rurales et périurbaines.',
  },
  {
    question: 'Comment les habitants participent-ils aux projets ?',
    reponse: organisation.accueil.approcheCourte,
  },
]
