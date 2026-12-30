import { bilanActivites, indicateurs } from './activites-client'
import { organisation } from './organisation'
import { membres } from './equipe'

const { siege, coordonnees } = organisation

// Contenu fourni par la cliente pour les sept pages du site.
export const siteClient = {
  "accueil": {
    "titre": organisation.nom,
    "sousTitre": "Ensemble pour la santé, l’éducation et la dignité des communautés guinéennes",
    "devise": organisation.devise,
    "bienvenue": {
      "id": "bienvenue",
      "title": "Bienvenue chez MaSVie",
      "paragraphs": [
        "Ma Santé Ma Vie (MaSVie) est une organisation non gouvernementale guinéenne créée en 2020. Nous agissons pour améliorer durablement les conditions de vie des populations, en particulier des enfants, des femmes, des personnes vivant avec un handicap et des communautés rurales et périurbaines.",
        "Notre conviction est simple : le bien-être des communautés se construit par l’éducation, la sensibilisation, la participation citoyenne et la solidarité entre tous les acteurs, publics, privés et communautaires."
      ]
    },
    "domaines": "Nos domaines d’action en bref",
    "chiffres": {
      "title": "MaSVie en chiffres",
      "items": indicateurs
    },
    "appel": [
      "Chaque geste compte. Rejoignez-nous comme partenaire, bénévole ou donateur, et contribuez à une Guinée plus saine, plus instruite et plus solidaire.",
      "Agir avec nous"
    ]
  },
  "domaines": [
    {
      "id": "education",
      "titre": "1. Éducation et formation",
      "description": "L’éducation est le premier levier de transformation des communautés. MaSVie favorise la scolarisation et l’alphabétisation, et accompagne les enfants en situation difficile ou en situation de handicap pour qu’ils puissent apprendre dans de bonnes conditions. Nous menons aussi des actions de formation et de sensibilisation auprès des jeunes et des adultes.",
      "resume": "Scolariser, alphabétiser et accompagner les enfants en situation difficile ou de handicap.",
      "court": "Éducation et formation"
    },
    {
      "id": "sante",
      "titre": "2. Santé communautaire et hygiène",
      "description": "Prévenir vaut mieux que guérir. MaSVie vulgarise les bonnes pratiques d’hygiène et de santé, sensibilise les populations à la prévention des maladies et promeut la construction et l’utilisation des latrines en milieu rural, pour un meilleur assainissement du cadre de vie.",
      "resume": "Prévenir les maladies et diffuser les bonnes pratiques d’hygiène et d’assainissement.",
      "court": "Santé communautaire et hygiène"
    },
    {
      "id": "environnement",
      "titre": "3. Protection de l’environnement et développement durable",
      "description": "Un environnement sain est une condition de la santé et du développement. MaSVie participe à la restauration des écosystèmes et aux activités de reboisement, et encourage des comportements respectueux de l’environnement au sein des communautés.",
      "resume": "Restaurer les écosystèmes, reboiser et promouvoir un cadre de vie sain.",
      "court": "Environnement"
    },
    {
      "id": "assistance",
      "titre": "4. Assistance sociale et humanitaire",
      "description": "MaSVie œuvre pour que chaque personne vulnérable puisse vivre dans la dignité et préserver son autonomie. L’ONG apporte une assistance sociale et humanitaire aux personnes confrontées à des fragilités physiques, psychiques, sociales ou financières, notamment les personnes âgées, les personnes en situation de handicap, les personnes sans abri et les mineurs.",
      "resume": "Soutenir les personnes vulnérables et en situation difficile.",
      "court": "Assistance sociale et humanitaire"
    },
    {
      "id": "participation",
      "titre": "5. Paix, bonne gouvernance et participation citoyenne",
      "description": "Le développement se construit avec les citoyens. MaSVie renforce la participation des communautés au développement local, contribue à la promotion de la bonne gouvernance et de la redevabilité, et appuie la prévention et la gestion pacifique des conflits.",
      "resume": "Renforcer la participation citoyenne, la redevabilité et la gestion pacifique des conflits.",
      "court": "Paix et bonne gouvernance"
    }
  ],
  "actions": {
    "title": "Nos domaines d’intervention",
    "intro": "MaSVie agit dans cinq domaines complémentaires, au service des communautés guinéennes.",
    "sections": bilanActivites
  },
  "organisation": {
    "title": "Qui sommes-nous",
    "intro": "Créée en 2020 et basée à Conakry, Ma Santé Ma Vie (MaSVie) est une ONG guinéenne engagée pour le bien-être des populations.",
    "sections": {
      "histoire": {
        "id": "histoire",
        "title": "Notre histoire",
        "paragraphs": [
          "Elle est née d’un constat : malgré les efforts réalisés, de nombreuses communautés restent confrontées à l’analphabétisme, à la pauvreté, aux difficultés d’accès à l’éducation et aux services sociaux de base, à la dégradation de l’environnement et à la vulnérabilité de certaines catégories de la population.",
          "Face à ces défis, MaSVie mise sur l’éducation, la sensibilisation, la participation citoyenne et la mobilisation de l’ensemble des acteurs publics, privés et communautaires pour construire des solutions durables, adaptées aux réalités locales."
        ]
      },
      "vision": {
        "title": "Notre vision",
        "paragraphs": [
          "Une Guinée où toutes les populations, sans distinction d’origine sociale, de religion, d’ethnie, de sexe, d’âge ou de situation de handicap, bénéficient :"
        ],
        "items": [
          "d’un meilleur accès à la santé et à l’hygiène ;",
          "d’une éducation et d’une formation de qualité ;",
          "d’un environnement sain et durable ;",
          "d’une protection sociale adaptée ;",
          "d’un cadre de vie fondé sur la paix, la solidarité et la dignité humaine."
        ],
        "id": "vision"
      },
      "mission": {
        "title": "Notre mission",
        "paragraphs": [
          "Concevoir et mettre en œuvre des projets et programmes qui :"
        ],
        "items": [
          "améliorent les conditions sanitaires et d’hygiène des communautés ;",
          "favorisent l’éducation, l’alphabétisation et la formation ;",
          "renforcent la protection de l’environnement ;",
          "soutiennent les personnes vulnérables et en situation difficile ;",
          "promeuvent la paix, ainsi que la prévention et la gestion des conflits ;",
          "encouragent la participation communautaire et la bonne gouvernance ;",
          "contribuent au développement durable de la Guinée."
        ],
        "id": "mission"
      },
      "devise": {
        "title": "Notre devise",
        "paragraphs": [
          organisation.devise
        ],
        "id": "devise"
      },
      "valeurs": {
        "title": "Nos valeurs",
        "paragraphs": [],
        "headers": [
          "Valeur",
          "Ce qu’elle signifie pour nous"
        ],
        "rows": [
          [
            "Respect de la dignité humaine",
            "Placer chaque personne au cœur de nos actions"
          ],
          [
            "Solidarité et entraide",
            "Agir aux côtés des plus vulnérables"
          ],
          [
            "Égalité et non-discrimination",
            "Servir chacun sans distinction d’origine, de religion, d’ethnie, de sexe ou de situation sociale"
          ],
          [
            "Participation communautaire",
            "Construire les solutions avec les communautés"
          ],
          [
            "Transparence et redevabilité",
            "Rendre compte de l’usage des ressources et des résultats"
          ],
          [
            "Engagement citoyen",
            "Mobiliser chacun pour le bien commun"
          ],
          [
            "Protection de l’environnement",
            "Préserver les ressources pour les générations futures"
          ],
          [
            "Respect des droits humains",
            "Défendre les droits de chaque personne"
          ],
          [
            "Professionnalisme et intégrité",
            "Agir avec rigueur, compétence et honnêteté"
          ]
        ],
        "id": "valeurs-fondamentales"
      },
      "equipe": {
        "title": "Notre équipe",
        "paragraphs": [],
        "membres": membres,
        "id": "equipe"
      }
    }
  },
  "approche": {
    "title": "Notre approche et nos bénéficiaires",
    "intro": "MaSVie construit chaque intervention avec les communautés, pour des solutions adaptées aux réalités locales et durables.",
    "sections": {
      "approche": {
        "title": "Notre approche",
        "paragraphs": [],
        "headers": [
          "Approche",
          "Ce que nous faisons"
        ],
        "rows": [
          [
            "Communautaire",
            "Nous associons les populations à l’identification des besoins et à la mise en œuvre des solutions."
          ],
          [
            "Participative",
            "Nous favorisons l’implication des bénéficiaires et des acteurs locaux à chaque étape."
          ],
          [
            "Inclusive",
            "Nous accordons une attention particulière aux femmes, aux enfants, aux personnes handicapées et aux groupes vulnérables."
          ],
          [
            "Préventive",
            "Nous agissons en amont, notamment en santé, hygiène, environnement et prévention des conflits."
          ],
          [
            "Éducative",
            "Nous informons, formons et sensibilisons pour changer durablement les comportements."
          ],
          [
            "Partenariale",
            "Nous collaborons avec les autorités, les collectivités, les ONG et les partenaires techniques et financiers."
          ],
          [
            "Durable",
            "Nous recherchons des solutions que les communautés peuvent maintenir elles-mêmes."
          ]
        ]
      },
      "beneficiaires": {
        "title": "Nos bénéficiaires",
        "paragraphs": [
          "Nos interventions s’adressent à la population guinéenne, sans distinction d’origine, de religion, d’ethnie, de sexe ou de situation sociale, et en particulier :"
        ],
        "items": [
          "aux enfants et aux jeunes ;",
          "aux femmes et aux filles ;",
          "aux personnes vivant avec un handicap ;",
          "aux personnes en situation de vulnérabilité ;",
          "aux communautés rurales et périurbaines ;",
          "aux collectivités locales et aux services déconcentrés de l’État."
        ]
      },
      "zone": {
        "id": "zone-intervention",
        "title": "Notre zone d’intervention",
        "paragraphs": [
          "MaSVie intervient sur l’ensemble du territoire national, depuis son siège de Conakry, avec la possibilité d’ouvrir des antennes à l’extérieur de la Guinée."
        ]
      }
    }
  },
  "perspectives": {
    "title": "Nos objectifs et perspectives",
    "intro": "",
    "sections": [
      {
        "title": "Nos objectifs",
        "paragraphs": [
          "Pour accomplir sa mission, MaSVie s’est fixé les objectifs suivants :"
        ],
        "items": [
          "vulgariser les bonnes pratiques d’hygiène et de santé ;",
          "sensibiliser les populations à la prévention des maladies ;",
          "apporter une assistance sociale et humanitaire aux personnes vulnérables ;",
          "soutenir les personnes handicapées et les personnes en situation difficile ;",
          "participer à la restauration des écosystèmes et aux activités de reboisement ;",
          "promouvoir la construction et l’utilisation des latrines en milieu rural ;",
          "rechercher et promouvoir des solutions adaptées aux problèmes sociaux, économiques et environnementaux ;",
          "renforcer la participation des communautés au développement local ;",
          "développer des partenariats avec les institutions publiques, les collectivités, les ONG et les organisations nationales et internationales ;",
          "contribuer à la promotion de la bonne gouvernance et de la redevabilité."
        ]
      },
      {
        "title": "Nos perspectives",
        "paragraphs": [
          "Dans les prochaines années, MaSVie ambitionne de :"
        ],
        "items": [
          "renforcer sa présence dans les régions et préfectures de la Guinée et y mettre en place des antennes locales opérationnelles ;",
          "développer des programmes intégrés associant éducation, santé et environnement ;",
          "accroître l’accès des communautés à l’information et aux services sociaux de base ;",
          "renforcer les capacités de son personnel et de ses bénévoles ;",
          "développer des partenariats techniques et financiers durables ;",
          "améliorer ses mécanismes de suivi, d’évaluation et de redevabilité ;",
          "promouvoir davantage la participation des femmes et des jeunes ;",
          "contribuer à la réalisation des Objectifs de développement durable (ODD)."
        ]
      }
    ]
  },
  "soutien": {
    "title": "Nous soutenir",
    "intro": "Ensemble, nous allons plus loin. Il existe plusieurs façons de soutenir l’action de MaSVie.",
    "engagements": [
      {
        "title": "Devenir partenaire",
        "paragraphs": [
          "Institutions publiques, collectivités, ONG, entreprises et partenaires techniques et financiers : MaSVie vous propose de construire ensemble des projets utiles et durables en éducation, santé, hygiène, environnement et assistance sociale. Notre ancrage communautaire et notre approche participative garantissent des interventions adaptées aux réalités locales et suivies avec transparence."
        ],
        "action": "Proposer un partenariat",
        "objet": "Partenariat"
      },
      {
        "title": "Devenir bénévole",
        "paragraphs": [
          "Vous souhaitez mettre vos compétences et votre temps au service des communautés ? Rejoignez notre réseau de bénévoles pour participer aux campagnes de sensibilisation, aux activités de reboisement, à l’accompagnement scolaire ou à l’assistance aux personnes vulnérables."
        ],
        "action": "Je m’engage",
        "objet": "Bénévolat"
      }
    ],
    "don": {
      "id": "faire-un-don",
      "title": "Faire un don",
      "paragraphs": [
        "Votre contribution, même modeste, permet de scolariser un enfant, d’équiper une communauté en latrines ou d’apporter une aide à une personne vulnérable. MaSVie s’engage à rendre compte de l’utilisation de chaque don."
      ],
      "orangeMoney": {
        "titre": "Orange Money",
        "numero": coordonnees.numeroDons
      },
      "remise": {
        "titre": "En main propre",
        "detail": "Contactez MaSVie pour un don en espèces ou en nature."
      },
      "banque": {
        "titre": "Compte bancaire",
        "detail": "Demandez le numéro de compte à MaSVie sur WhatsApp.",
        "whatsapp": coordonnees.numeroDons,
        "message": "Bonjour MaSVie, je souhaite faire un don par virement bancaire. Pourriez-vous me communiquer le numéro de compte de l’ONG, s’il vous plaît ? Merci."
      }
    },
    "partenaires": {
      "id": "partenaires",
      "title": "Nos partenaires",
      "paragraphs": [],
      "items": [
        "Enabel",
        "GIZ",
        "OIT",
        "ONU Femmes",
        "PNUD",
        "UNESCO",
        "UNFPA",
        "UNICEF",
        "Union européenne"
      ]
    }
  },
  "contact": {
    "title": "Contactez-nous",
    "intro": "Une question, une proposition de partenariat, une envie de vous engager ? L’équipe de MaSVie est à votre écoute.",
    "siege": {
      "title": "Siège social",
      "adresse": `Quartier ${siege.quartier}, Commune de ${siege.commune}, ${siege.ville}, ${siege.pays}`
    },
    "coordonnees": [
      [
        "Téléphone",
        coordonnees.telephones
      ],
      [
        "E-mail",
        coordonnees.courriels.map(libelle => ({ libelle, lien: 'mailto:' + libelle }))
      ],
      [
        "Représentation légale",
        coordonnees.representationLegale
      ],
      [
        "Zone d’intervention",
        "Territoire national, avec possibilité d’antennes hors de Guinée"
      ]
    ]
  },
  "footer": {
    "identite": `${organisation.nom} (MaSVie)`,
    "presentation": "ONG guinéenne pour la santé, l’éducation, l’environnement et la solidarité.",
    "adresseCourte": `${siege.quartier}, ${siege.ville}`,
    "droits": "© 2026 MaSVie. Tous droits réservés."
  }
} as const
