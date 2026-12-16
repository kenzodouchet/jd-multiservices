/**
 * Prestations : chacune a sa propre page (/<slug>/), pré-rendue au build avec
 * son titre, sa description et ses données structurées.
 *
 * Une page par métier, c'est une page par famille de recherche Google :
 * « électricien Bordeaux », « plombier Gironde », « maçon Bordeaux »,
 * « peintre en bâtiment »… Le texte est rédigé pour être utile au lecteur
 * d'abord : Google écarte les pages creuses répétant des mots-clés.
 *
 * `metaTitle` : 60 caractères au plus, sinon Google le coupe.
 * `metaDescription` : 150 à 160 caractères, finit par l'appel à l'action.
 */
export const SERVICES = [
  {
    slug: 'electricite',
    photo: 'electricite',
    photoAlt: 'Électricien intervenant sur un tableau électrique',
    short: 'Électricité',
    name: 'Électricité : installation & mise aux normes',
    h1: 'Électricien à Bordeaux et en Gironde : installation, rénovation, dépannage',
    metaTitle: 'Électricien Bordeaux & Gironde | Mise aux normes',
    metaDescription: 'Électricien à Bordeaux et en Gironde : mise aux normes NF C 15-100, tableau électrique, prises, éclairage, dépannage. Devis gratuit sous 48 h.',
    tagline: 'Une installation sûre, aux normes, qui ne disjoncte plus.',
    excerpt: 'Tableau électrique, mise aux normes, rénovation complète, prises, éclairage, recherche de panne : l’électricité de la cave au grenier.',
    points: ['Mise aux normes NF C 15-100', 'Remplacement de tableau électrique', 'Prises, interrupteurs, éclairage', 'Recherche de panne et dépannage'],
    sections: [
      {
        title: 'Votre installation est-elle encore aux normes ?',
        text: [
          'Beaucoup de maisons et d’appartements de Gironde ont une installation électrique d’origine : tableau à fusibles, absence de prise de terre, pas de différentiel 30 mA dans la salle de bain, prises trop peu nombreuses et multiprises en cascade. Ce sont les premières causes d’incendie domestique.',
          'Lors de la visite, nous contrôlons le tableau, la terre, les protections et l’état des circuits, puis nous vous expliquons ce qui doit être corrigé en priorité et ce qui peut attendre. Une mise en sécurité ciblée suffit souvent ; une rénovation complète n’est proposée que si l’installation est en fin de vie.',
        ],
      },
      {
        title: 'Installation, rénovation et extension',
        text: [
          'Remplacement du tableau électrique avec disjoncteurs et différentiels adaptés, ajout de circuits (plaque de cuisson, four, borne de recharge, climatisation), déplacement et ajout de prises, éclairage LED intérieur et extérieur, VMC, interphone : nous travaillons selon la norme NF C 15-100.',
          'En rénovation, les saignées sont rebouchées et les murs remis en état prêts à peindre. Comme nous faisons aussi la peinture et les plâtres, vous n’avez pas à chercher une deuxième entreprise pour les finitions.',
        ],
      },
      {
        title: 'Dépannage électrique',
        text: [
          'Disjoncteur qui saute, prise qui chauffe, circuit coupé après un orage : nous recherchons la cause de la panne et réparons de manière durable, sans nous contenter de réarmer le disjoncteur.',
        ],
      },
    ],
    faqs: [
      ['Faut-il refaire toute l’électricité d’une maison ancienne ?', 'Pas forcément. Si les câbles sont en bon état, une mise en sécurité (tableau neuf, différentiels, prise de terre, liaison équipotentielle de la salle de bain) peut suffire. Nous vous le disons honnêtement après le contrôle.'],
      ['Combien coûte une mise aux normes électrique ?', 'Le prix dépend de la surface, du nombre de circuits et de l’accès aux gaines. Après la visite, vous recevez un devis détaillé poste par poste : tableau, circuits, prises, finitions.'],
      ['Fournissez-vous une attestation Consuel ?', 'Pour une installation neuve ou une rénovation complète qui le demande, nous préparons l’installation pour le passage du Consuel et vous accompagnons dans la démarche.'],
    ],
  },
  {
    slug: 'plomberie',
    photo: 'plomberie',
    photoAlt: 'Plombier travaillant sur la tuyauterie sous un évier',
    short: 'Plomberie',
    name: 'Plomberie & chauffe-eau',
    h1: 'Plombier à Bordeaux et en Gironde : fuites, sanitaires, chauffe-eau',
    metaTitle: 'Plombier Bordeaux & Gironde | Fuite, chauffe-eau',
    metaDescription: 'Plombier à Bordeaux et en Gironde : recherche et réparation de fuite, chauffe-eau, WC, robinetterie, salle de bain, évacuations. Devis gratuit sous 48 h.',
    tagline: 'L’eau arrive où il faut, et repart sans fuir.',
    excerpt: 'Fuite, robinet, WC, chauffe-eau, évacuation bouchée, création de salle de bain : la plomberie du quotidien et des rénovations.',
    points: ['Recherche et réparation de fuite', 'Chauffe-eau et ballon thermodynamique', 'WC, lavabo, douche, robinetterie', 'Évacuations et débouchage'],
    sections: [
      {
        title: 'Fuites et dépannage',
        text: [
          'Une fuite sous un évier, un joint de WC qui suinte, un compteur qui tourne alors que tout est fermé : une petite fuite peut faire grimper la facture d’eau et abîmer sols et plafonds. Nous localisons la fuite, réparons ou remplaçons la partie défectueuse et vous montrons la cause.',
          'En cas de dégât des eaux, nous vous remettons un constat et un devis pour votre assurance.',
        ],
      },
      {
        title: 'Chauffe-eau et eau calcaire',
        text: [
          'L’eau de la métropole bordelaise et d’une bonne partie de la Gironde est calcaire : le tartre use les résistances des chauffe-eau, entartre les mitigeurs et réduit le débit. Nous remplaçons les chauffe-eau électriques, posons des ballons thermodynamiques plus économes et pouvons installer un adoucisseur.',
        ],
      },
      {
        title: 'Sanitaires et salle de bain',
        text: [
          'Remplacement de WC (posé ou suspendu), de lavabo, de baignoire par une douche à l’italienne, de robinetterie : nous gérons la plomberie, mais aussi le carrelage, la faïence, l’électricité et la peinture de la pièce. Un seul interlocuteur pour toute la salle de bain.',
        ],
      },
    ],
    faqs: [
      ['Intervenez-vous en urgence pour une fuite ?', 'Oui. Coupez l’arrivée d’eau au compteur et appelez-nous : nous intervenons au plus vite pour arrêter la fuite, puis nous chiffrons la réparation définitive.'],
      ['Quel chauffe-eau choisir ?', 'Cela dépend du nombre de personnes, de la place disponible et de votre budget. Un ballon thermodynamique coûte plus cher à l’achat mais consomme environ trois fois moins d’électricité. Nous vous conseillons lors de la visite.'],
      ['Pouvez-vous transformer une baignoire en douche ?', 'Oui, c’est l’une de nos demandes les plus fréquentes : dépose de la baignoire, évacuation adaptée, receveur extra-plat ou douche à l’italienne, paroi, faïence et robinetterie.'],
    ],
  },
  {
    slug: 'maconnerie',
    photo: 'maconnerie',
    photoAlt: 'Maçon montant un mur en parpaings',
    short: 'Maçonnerie',
    name: 'Maçonnerie : murs, ouvertures, dalles',
    h1: 'Maçon à Bordeaux et en Gironde : murs, ouvertures, dalles, rénovation',
    metaTitle: 'Maçon Bordeaux & Gironde | Murs, ouvertures, dalles',
    metaDescription: 'Maçon à Bordeaux et en Gironde : ouverture de mur porteur, cloisons, dalle, muret, terrasse, rebouchage de fissures, enduits. Devis gratuit sous 48 h.',
    tagline: 'Du solide, du droit, fait pour durer.',
    excerpt: 'Ouverture de mur, cloisons, dalles, murets, terrasses, reprise de fissures et enduits : les gros travaux comme les petites réparations.',
    points: ['Ouverture de mur porteur', 'Dalle béton, terrasse, muret', 'Reprise de fissures et enduits', 'Cloisons, doublages, plâtrerie'],
    sections: [
      {
        title: 'Ouvertures et réaménagement',
        text: [
          'Ouvrir une cuisine sur le séjour, créer une porte ou agrandir une fenêtre : sur un mur porteur, l’ouverture se fait avec un étaiement provisoire et un linteau ou une poutre IPN correctement dimensionnés. Sur une échoppe ou une maison en pierre, nous respectons le bâti ancien.',
          'Nous montons aussi les cloisons en plaques de plâtre ou en carreaux, les doublages isolants et les faux plafonds.',
        ],
      },
      {
        title: 'Fissures, enduits et extérieurs',
        text: [
          'Les sols argileux de la Gironde gonflent l’hiver et se rétractent l’été : les fissures en escalier sur les façades sont fréquentes. Nous diagnostiquons la fissure, la traitons (agrafage, injection, reprise d’enduit) et vous orientons vers une étude de sol si elle est structurelle.',
          'Dalles de garage ou d’abri, terrasses, murets et murs de clôture, seuils, escaliers extérieurs : nous réalisons les petits et moyens ouvrages en béton et en maçonnerie.',
        ],
      },
    ],
    faqs: [
      ['Faut-il une autorisation pour ouvrir un mur porteur ?', 'En maison individuelle, pas d’autorisation d’urbanisme si la façade ne change pas, mais un calcul de la poutre est indispensable. En copropriété, l’accord de l’assemblée générale est obligatoire. Nous vous accompagnons dans ces démarches.'],
      ['Une fissure sur ma façade est-elle grave ?', 'Une fissure fine et stable est souvent superficielle. Une fissure qui s’élargit, traverse le mur ou suit les joints en escalier mérite un diagnostic. Nous venons la voir et vous disons franchement ce qu’il en est.'],
      ['Faites-vous les extensions de maison ?', 'Pour les petits agrandissements (véranda maçonnée, cellier, garage), oui, en lien avec un dessinateur pour le permis ou la déclaration préalable. Pour une extension importante, nous vous orientons vers un constructeur.'],
    ],
  },
  {
    slug: 'peinture',
    photo: 'peinture',
    photoAlt: 'Peintre appliquant de la peinture au rouleau sur un mur intérieur',
    short: 'Peinture',
    name: 'Peinture intérieure & extérieure',
    h1: 'Peintre en bâtiment à Bordeaux et en Gironde : intérieur et façades',
    metaTitle: 'Peintre Bordeaux & Gironde | Intérieur, façade',
    metaDescription: 'Peintre en bâtiment à Bordeaux et en Gironde : murs, plafonds, boiseries, papier peint, façades, volets, préparation soignée. Devis gratuit sous 48 h.',
    tagline: 'Un beau fini commence par une bonne préparation.',
    excerpt: 'Murs, plafonds, boiseries, papier peint, enduits, façades et volets : une peinture propre et durable, préparation comprise.',
    points: ['Murs et plafonds', 'Boiseries, portes, volets', 'Papier peint et toile de verre', 'Façades et ravalement léger'],
    sections: [
      {
        title: 'Peinture intérieure',
        text: [
          'La différence entre une peinture qui tient dix ans et une peinture qui cloque au bout d’un hiver se joue avant le premier coup de rouleau : lessivage, rebouchage, ponçage, enduit de lissage, sous-couche adaptée au support. C’est ce temps de préparation qui fait la qualité du chantier.',
          'Nous protégeons sols et meubles, travaillons pièce par pièce si vous habitez sur place et laissons le logement propre chaque soir. Peintures de qualité, faibles en COV, aux finitions mat, velours ou satin selon la pièce.',
        ],
      },
      {
        title: 'Façades, volets et boiseries extérieures',
        text: [
          'Le soleil, les pluies d’ouest et, près du Bassin, les embruns attaquent les façades et les boiseries. Nous nettoyons, traitons les fissures, appliquons une peinture ou un revêtement de façade adapté (pierre, enduit, crépi) et repeignons volets, portails et avant-toits.',
        ],
      },
    ],
    faqs: [
      ['Combien de temps pour repeindre un appartement ?', 'Comptez en général une à deux semaines pour un trois-pièces, selon l’état des murs et des plafonds. Le planning est annoncé dans le devis.'],
      ['Faut-il vider les pièces ?', 'Non. Nous regroupons les meubles au centre de la pièce et les protégeons, ainsi que les sols. Pensez seulement à ranger les objets fragiles.'],
      ['Repeindre sa façade demande-t-il une autorisation ?', 'Oui, une déclaration préalable en mairie est généralement nécessaire, surtout si la couleur change. Près d’un monument historique, l’avis de l’architecte des Bâtiments de France s’ajoute. Nous vous indiquons la démarche.'],
    ],
  },
  {
    slug: 'carrelage-sols',
    photo: 'carrelage',
    photoAlt: 'Carreleur posant un carrelage au sol',
    short: 'Carrelage',
    name: 'Carrelage, faïence & revêtements de sol',
    h1: 'Carreleur à Bordeaux et en Gironde : carrelage, faïence, parquet, sols',
    metaTitle: 'Carreleur Bordeaux & Gironde | Carrelage, parquet',
    metaDescription: 'Carreleur à Bordeaux et en Gironde : pose de carrelage, faïence, douche à l’italienne, parquet, sol vinyle, chape et ragréage. Devis gratuit sous 48 h.',
    tagline: 'Des sols droits, des joints nets, des pièces d’eau étanches.',
    excerpt: 'Carrelage sol et mur, faïence de salle de bain et de cuisine, douche à l’italienne, parquet et sol vinyle, chape et ragréage.',
    points: ['Carrelage sol et mural', 'Faïence et crédence', 'Douche à l’italienne étanche', 'Parquet, stratifié, sol vinyle'],
    sections: [
      {
        title: 'Carrelage et faïence',
        text: [
          'Un carrelage bien posé commence par un support plan : nous reprenons les sols avec une chape ou un ragréage, vérifions la planéité, puis posons en double encollage pour les grands formats. Calepinage soigné, coupes propres, joints réguliers : c’est ce qui se voit tous les jours.',
          'Dans les pièces d’eau, nous posons un système d’étanchéité sous carrelage (SPEC) avant la faïence : indispensable pour une douche à l’italienne qui ne fuira pas chez le voisin du dessous.',
        ],
      },
      {
        title: 'Parquet et revêtements de sol',
        text: [
          'Parquet massif ou contrecollé, stratifié, lames vinyle clipsables ou collées : nous vous conseillons selon la pièce, le chauffage au sol éventuel et votre budget, et nous posons les plinthes et les seuils de finition.',
        ],
      },
    ],
    faqs: [
      ['Peut-on poser du carrelage sur un ancien carrelage ?', 'Oui, si l’ancien est sain, bien adhérent et plan, avec une préparation adaptée (primaire d’accrochage). Cela évite une dépose bruyante. Nous vérifions le support lors de la visite.'],
      ['Combien de temps pour refaire une salle de bain ?', 'Une à trois semaines selon l’ampleur : simple remplacement de la faïence ou rénovation complète avec plomberie, électricité et douche à l’italienne.'],
      ['Fournissez-vous le carrelage ?', 'Comme vous préférez : nous pouvons le fournir, ou poser celui que vous avez choisi. Nous vous indiquons alors les quantités à commander, chutes comprises.'],
    ],
  },
  {
    slug: 'menuiserie',
    photo: 'menuiserie',
    photoAlt: 'Menuisier travaillant le bois',
    short: 'Menuiserie',
    name: 'Menuiserie : portes, fenêtres, placards',
    h1: 'Menuisier à Bordeaux et en Gironde : portes, fenêtres, placards, agencement',
    metaTitle: 'Menuisier Bordeaux & Gironde | Portes, fenêtres',
    metaDescription: 'Menuisier à Bordeaux et en Gironde : fenêtres et portes, volets, placards sur mesure, escaliers, terrasses bois, réparations. Devis gratuit sous 48 h.',
    tagline: 'Des ouvertures qui ferment bien, des rangements qui tombent juste.',
    excerpt: 'Fenêtres, portes intérieures et d’entrée, volets, placards et dressings sur mesure, terrasses bois, réglages et réparations.',
    points: ['Fenêtres et portes-fenêtres', 'Portes intérieures et d’entrée', 'Placards et dressings sur mesure', 'Terrasses et aménagements bois'],
    sections: [
      {
        title: 'Fenêtres, portes et volets',
        text: [
          'Remplacer des fenêtres simple vitrage par du double vitrage PVC, aluminium ou bois, c’est gagner en confort, en silence et sur la facture de chauffage. Nous posons en rénovation (sur dormant existant) ou en dépose totale selon l’état des menuiseries, avec une étanchéité soignée.',
          'Portes d’entrée isolantes et sécurisées, portes intérieures, volets battants ou roulants, motorisation : nous fournissons et posons, ou réparons et réglons l’existant.',
        ],
      },
      {
        title: 'Agencement sur mesure',
        text: [
          'Placards sous escalier, dressings sous combles, bibliothèques, habillages : nous agençons les espaces perdus avec des rangements adaptés au centimètre. Nous réalisons aussi les terrasses en bois, les pergolas et les clôtures.',
        ],
      },
    ],
    faqs: [
      ['Pouvez-vous réparer une fenêtre au lieu de la changer ?', 'Souvent, oui : réglage des ferrures, remplacement des joints ou d’une poignée, reprise d’une pièce de bois abîmée. Nous ne proposons le remplacement que lorsque la réparation n’est plus raisonnable.'],
      ['Faut-il une autorisation pour changer ses fenêtres ?', 'À l’identique, généralement non. Si l’aspect change (matériau, couleur, petits bois), une déclaration préalable est demandée, et l’avis de l’architecte des Bâtiments de France en secteur protégé.'],
      ['Les fenêtres neuves ouvrent-elles droit à des aides ?', 'Les aides évoluent chaque année et dépendent de vos revenus et du logement. Nous vous indiquons les dispositifs en vigueur au moment du devis.'],
    ],
  },
  {
    slug: 'couverture-toiture',
    photo: 'couverture',
    photoAlt: 'Couvreurs posant des tuiles neuves sur une toiture en réfection',
    short: 'Toiture',
    name: 'Toiture, gouttières & démoussage',
    h1: 'Travaux de toiture en Gironde : réparation, gouttières, démoussage',
    metaTitle: 'Toiture Bordeaux & Gironde | Réparation, gouttières',
    metaDescription: 'Travaux de toiture à Bordeaux et en Gironde : réparation de fuite, remplacement de tuiles, gouttières, démoussage et traitement hydrofuge. Devis gratuit sous 48 h.',
    tagline: 'Une maison au sec, du faîtage à la gouttière.',
    excerpt: 'Tuiles cassées, fuite, faîtage, gouttières et descentes, démoussage et hydrofuge : nous entretenons et réparons votre toiture.',
    points: ['Réparation de fuite et de tuiles', 'Faîtage, rives et solins', 'Gouttières et descentes', 'Démoussage et hydrofuge'],
    sections: [
      {
        title: 'Réparation et entretien de toiture',
        text: [
          'Tuiles cassées par la grêle ou une branche, faîtage descellé par le vent, solin de cheminée décollé, fuite au plafond après une grosse pluie : nous cherchons la cause exacte et réparons ce qui doit l’être. La plupart des fuites viennent d’un point précis ; une réfection complète n’est proposée que si la couverture est vraiment en fin de vie.',
          'Tuile canal des échoppes bordelaises, tuile mécanique des pavillons, ardoise : chaque matériau a ses règles de pose, que nous respectons.',
        ],
      },
      {
        title: 'Gouttières et démoussage',
        text: [
          'Une gouttière qui déborde envoie l’eau sur la façade et au pied des murs. Nous nettoyons, réparons ou remplaçons gouttières et descentes (zinc ou PVC). Pour la mousse, nous démoussons à la brosse et au produit, sans haute pression qui abîme les tuiles, puis appliquons un hydrofuge si nécessaire.',
        ],
      },
    ],
    faqs: [
      ['Intervenez-vous après une tempête ?', 'Oui. Nous mettons d’abord la maison hors d’eau (bâchage, remplacement provisoire des tuiles), puis nous fournissons photos et devis pour votre déclaration à l’assurance.'],
      ['Tous les combien faut-il démousser ?', 'En moyenne tous les cinq à dix ans selon l’exposition et la présence d’arbres. Un traitement anti-mousse préventif espace les interventions.'],
      ['Faites-vous la réfection complète de toiture ?', 'Pour les grands chantiers de couverture, nous travaillons avec un couvreur partenaire et coordonnons l’ensemble des travaux, charpente et zinguerie comprises.'],
    ],
  },
  {
    slug: 'petits-travaux',
    photo: 'petitstravaux',
    photoAlt: 'Caisse à outils et perceuse pour de petits travaux',
    short: 'Petits travaux',
    name: 'Petits travaux & dépannage',
    h1: 'Petits travaux et dépannage à domicile à Bordeaux et en Gironde',
    metaTitle: 'Petits travaux Bordeaux & Gironde | Dépannage maison',
    metaDescription: 'Petits travaux et dépannage à Bordeaux et en Gironde : montage de meubles, fixations, réparations, remise en état de logement avant location. Devis gratuit.',
    tagline: 'Les petits travaux que personne ne veut faire, on les fait bien.',
    excerpt: 'Montage de meubles, fixations, réglages, petites réparations, remise en état d’un logement avant location ou vente : un artisan pour tout.',
    points: ['Montage de meubles et cuisines', 'Fixations : étagères, TV, tringles', 'Petites réparations du quotidien', 'Remise en état avant location ou vente'],
    sections: [
      {
        title: 'Un seul artisan pour toutes les petites réparations',
        text: [
          'Une porte qui frotte, une étagère à fixer, une cuisine en kit à monter, un joint de silicone à refaire, une prise à déplacer et un robinet qui goutte : pour ces petits travaux, il est difficile de trouver un plombier, un électricien et un menuisier qui se déplacent. Nous faisons tout en une seule intervention.',
          'Préparez la liste de ce qui doit être fait : nous chiffrons l’ensemble et regroupons les tâches pour limiter le temps passé et votre facture.',
        ],
      },
      {
        title: 'Propriétaires bailleurs, agences et syndics',
        text: [
          'Remise en état entre deux locataires (peinture, sols, petites réparations, sanitaires), travaux suite à l’état des lieux, préparation d’un bien à la vente, interventions dans les parties communes : nous intervenons rapidement et vous envoyons photos avant et après.',
        ],
      },
    ],
    faqs: [
      ['Vous déplacez-vous pour une petite intervention ?', 'Oui. Nous essayons de regrouper plusieurs petites tâches dans une même visite, ce qui rend l’intervention plus économique pour vous.'],
      ['Travaillez-vous pour les agences immobilières ?', 'Oui, pour les propriétaires bailleurs, les agences, les syndics et les gestionnaires de biens : remises en état, dépannages, travaux entre deux locations.'],
      ['Les petits travaux ouvrent-ils droit au crédit d’impôt ?', 'Certains petits travaux de bricolage relèvent des services à la personne sous conditions ; les travaux de rénovation relèvent d’autres dispositifs. Nous vous indiquons ce qui s’applique à votre cas.'],
    ],
  },
]

export const serviceBySlug = Object.fromEntries(SERVICES.map((service) => [service.slug, service]))
