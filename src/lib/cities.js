/**
 * Communes desservies : chacune a sa page /artisan-<slug>/, qui vise les
 * recherches « artisan + ville », « électricien + ville », « plombier +
 * ville », « travaux de rénovation + ville ».
 *
 * Pour que Google ne les prenne pas pour des pages satellites (pénalisées),
 * chaque commune a un texte propre : le bâti local, ce qui use les logements
 * à cet endroit, les travaux qu'on y fait le plus, les communes voisines. En
 * ajouter une : copier une entrée, écrire un vrai `habitat` et un vrai
 * `climate`, choisir le secteur.
 */
export const AREAS = {
  metropole: {
    name: 'Bordeaux Métropole',
    intro: 'Échoppes en pierre, maisons de ville, pavillons et appartements : rénovation, dépannage et mise aux normes, le cœur de notre activité.',
  },
  bassin: {
    name: 'Bassin d’Arcachon & Val de l’Eyre',
    intro: 'Villas sous les pins et maisons de vacances : menuiseries, peintures et installations éprouvées par l’air marin et l’humidité.',
  },
  medoc: {
    name: 'Médoc',
    intro: 'Longères, maisons de bourg et villas balnéaires, du vignoble jusqu’à la côte : rénovation complète et entretien du bâti ancien.',
  },
  libournais: {
    name: 'Libournais & Entre-deux-Mers',
    intro: 'Pierre de taille, bastides et bâtiments viticoles, de Libourne à Créon : maçonnerie à la chaux, électricité et plomberie à remettre à niveau.',
  },
  sud: {
    name: 'Sud-Gironde & Graves',
    intro: 'Des Graves au Langonnais, maisons de bourg, villas boisées et propriétés viticoles : aménagements, extensions et dépannages.',
  },
  nord: {
    name: 'Haute-Gironde & Cubzaguais',
    intro: 'Du Cubzaguais au Blayais, le long de l’estuaire : maisons de pierre à assainir et pavillons récents à aménager.',
  },
}

export const CITIES = [
  // --- Bordeaux Métropole -------------------------------------------------
  {
    slug: 'bordeaux', name: 'Bordeaux', postalCode: '33000', area: 'metropole',
    habitat: 'Échoppes et maisons de ville en pierre blonde, appartements anciens à hauts plafonds dans les immeubles du centre classé, chartreuses et maisons de maître : à Bordeaux, on rénove surtout de l’ancien, avec ses murs épais et ses parquets d’origine.',
    climate: 'Tableaux électriques d’époque, plomberie en plomb ou en cuivre fatigué, salles d’eau à créer dans des volumes étroits : les chantiers type. Dans le périmètre UNESCO, les travaux visibles depuis la rue passent par l’avis de l’architecte des Bâtiments de France : nous préparons le dossier avec vous.',
    nearby: ['le-bouscat', 'talence', 'begles', 'merignac', 'lormont', 'cenon', 'floirac', 'bruges'],
  },
  {
    slug: 'merignac', name: 'Mérignac', postalCode: '33700', area: 'metropole',
    habitat: 'Pavillons des années 1960 à 1990, échoppes du côté d’Arlac et de Capeyron, maisons récentes à Beutre et au Burck.',
    climate: 'Beaucoup de pavillons arrivent à l’âge d’une rénovation complète : installation électrique sans différentiel, chauffe-eau entartré, salle de bains d’origine, sols carrelés à remplacer.',
    nearby: ['bordeaux', 'pessac', 'le-haillan', 'eysines', 'saint-medard-en-jalles', 'martignas-sur-jalle'],
  },
  {
    slug: 'pessac', name: 'Pessac', postalCode: '33600', area: 'metropole',
    habitat: 'Maisons de quartier en pierre et en brique, cité Frugès signée Le Corbusier, pavillons de l’Alouette et de Saige, propriétés sous les pins du côté de Cap de Bos.',
    climate: 'Les sols sableux et argileux des quartiers ouest font travailler les maisons : fissures de façade à reprendre, enduits et peintures extérieures à refaire, gouttières encombrées d’aiguilles de pin.',
    nearby: ['talence', 'merignac', 'gradignan', 'canejan', 'cestas', 'bordeaux'],
  },
  {
    slug: 'talence', name: 'Talence', postalCode: '33400', area: 'metropole',
    habitat: 'Échoppes doubles et simples, chartreuses, maisons bourgeoises autour du parc Peixotto et pavillons du côté de Thouars, sans oublier les nombreux logements étudiants.',
    climate: 'Rafraîchissement entre deux locations, mise en conformité électrique, cuisine et salle d’eau à refaire : les propriétaires bailleurs sont nombreux. Sur les échoppes mitoyennes, nous prévenons le voisinage avant le chantier.',
    nearby: ['bordeaux', 'pessac', 'gradignan', 'villenave-d-ornon', 'begles'],
  },
  {
    slug: 'begles', name: 'Bègles', postalCode: '33130', area: 'metropole',
    habitat: 'Échoppes ouvrières, maisons de bord de Garonne et anciens ateliers reconvertis en lofts, avec leurs verrières et leurs grands volumes.',
    climate: 'La proximité de la Garonne entretient l’humidité dans les murs en pierre : remontées capillaires, enduits qui cloquent, peintures intérieures à reprendre avec des produits respirants.',
    nearby: ['bordeaux', 'talence', 'villenave-d-ornon', 'floirac'],
  },
  {
    slug: 'villenave-d-ornon', name: 'Villenave-d’Ornon', postalCode: '33140', area: 'metropole',
    habitat: 'Lotissements pavillonnaires, maisons girondines de plain-pied et quelques domaines viticoles des Graves.',
    climate: 'Des pavillons des années 1970-1980 à moderniser : radiateurs électriques énergivores à remplacer, menuiseries simple vitrage, extension ou garage à transformer en pièce de vie.',
    nearby: ['begles', 'talence', 'gradignan', 'cadaujac', 'leognan'],
  },
  {
    slug: 'gradignan', name: 'Gradignan', postalCode: '33170', area: 'metropole',
    habitat: 'Maisons individuelles sous les arbres, propriétés anciennes du bourg et résidences des années 1970.',
    climate: 'Commune très boisée et ombragée : façades verdies à nettoyer et repeindre, terrasses et allées à refaire, gouttières à dégager chaque automne.',
    nearby: ['talence', 'pessac', 'villenave-d-ornon', 'canejan', 'leognan', 'cestas'],
  },
  {
    slug: 'le-bouscat', name: 'Le Bouscat', postalCode: '33110', area: 'metropole',
    habitat: 'Maisons bourgeoises, chartreuses et échoppes aux moulures, cheminées et parquets anciens, dans des rues résidentielles calmes.',
    climate: 'Rénovations soignées où l’on garde le cachet : électricité refaite sans saigner les moulures, peintures intérieures haut de gamme, menuiseries bois restaurées plutôt que remplacées.',
    nearby: ['bordeaux', 'bruges', 'eysines', 'le-haillan', 'merignac'],
  },
  {
    slug: 'bruges', name: 'Bruges', postalCode: '33520', area: 'metropole',
    habitat: 'Pavillons, maisons récentes et petits collectifs entre la rocade et les marais.',
    climate: 'Sols humides des marais et nappe proche : ventilation des pièces d’eau, joints et carrelages de salle de bains à refaire, petits travaux d’aménagement dans les logements récents.',
    nearby: ['le-bouscat', 'bordeaux', 'eysines', 'blanquefort'],
  },
  {
    slug: 'eysines', name: 'Eysines', postalCode: '33320', area: 'metropole',
    habitat: 'Anciennes maisons de maraîchers, pavillons et lotissements récents, avec souvent un grand terrain.',
    climate: 'Les maisons de maraîchers se transforment : cloisons abattues, combles aménagés, électricité et plomberie entièrement reprises ; côté pavillons, terrasses, clôtures et abris de jardin.',
    nearby: ['le-haillan', 'le-bouscat', 'bruges', 'blanquefort', 'saint-medard-en-jalles', 'merignac'],
  },
  {
    slug: 'le-haillan', name: 'Le Haillan', postalCode: '33185', area: 'metropole',
    habitat: 'Quartiers pavillonnaires et maisons individuelles, à deux pas de la zone aéronautique.',
    climate: 'Familles qui s’agrandissent : chambre supplémentaire, cuisine ouverte, prises et éclairages à ajouter, borne de recharge pour véhicule électrique dans le garage.',
    nearby: ['eysines', 'merignac', 'saint-medard-en-jalles', 'le-bouscat'],
  },
  {
    slug: 'saint-medard-en-jalles', name: 'Saint-Médard-en-Jalles', postalCode: '33160', area: 'metropole',
    habitat: 'Grande commune entre forêt et Jalle : villas sous les pins, maisons de bourg et quartiers résidentiels étendus.',
    climate: 'Terrains argileux qui gonflent l’hiver et se rétractent l’été : fissures à surveiller et à reprendre en maçonnerie, dallages et murets à consolider, façades à repeindre.',
    nearby: ['le-haillan', 'eysines', 'martignas-sur-jalle', 'blanquefort', 'merignac'],
  },
  {
    slug: 'blanquefort', name: 'Blanquefort', postalCode: '33290', area: 'metropole',
    habitat: 'Porte du Médoc : maisons de bourg en pierre, propriétés viticoles et pavillons.',
    climate: 'Entre maisons anciennes à assainir et pavillons à moderniser : remplacement de chaudières vieillissantes, salles de bains adaptées aux seniors, reprise d’enduits à la chaux.',
    nearby: ['bruges', 'eysines', 'saint-medard-en-jalles', 'le-bouscat'],
  },
  {
    slug: 'lormont', name: 'Lormont', postalCode: '33310', area: 'metropole',
    habitat: 'Maisons du vieux bourg accrochées au coteau, pavillons et résidences de la rive droite.',
    climate: 'Sur le coteau, les murs de soutènement et les escaliers extérieurs demandent de la maçonnerie ; dans les résidences, rénovation d’appartements et mise aux normes électriques.',
    nearby: ['cenon', 'bordeaux', 'floirac', 'ambares-et-lagrave'],
  },
  {
    slug: 'cenon', name: 'Cenon', postalCode: '33150', area: 'metropole',
    habitat: 'Échoppes du bas Cenon, maisons du coteau et pavillons des hauts de Garonne.',
    climate: 'Échoppes à rénover de fond en comble, avec leurs pièces en enfilade à redistribuer, et pavillons dont l’isolation et les menuiseries sont à revoir.',
    nearby: ['lormont', 'floirac', 'bordeaux'],
  },
  {
    slug: 'floirac', name: 'Floirac', postalCode: '33270', area: 'metropole',
    habitat: 'Maisons des coteaux, échoppes de la plaine et quartiers neufs des bords de Garonne.',
    climate: 'Dans les logements neufs, finitions et aménagements : placards, étagères, luminaires, peinture. Sur les coteaux, ruissellement à canaliser et maçonneries extérieures à entretenir.',
    nearby: ['cenon', 'bordeaux', 'begles', 'lormont'],
  },
  {
    slug: 'ambares-et-lagrave', name: 'Ambarès-et-Lagrave', postalCode: '33440', area: 'metropole',
    habitat: 'Maisons de bourg, longères et lotissements entre la Dordogne et la Garonne.',
    climate: 'Plaine humide entre deux fleuves : murs anciens à assainir, ventilation à installer, et longères à rénover en gardant pierre apparente et poutres.',
    nearby: ['lormont', 'saint-andre-de-cubzac'],
  },
  {
    slug: 'martignas-sur-jalle', name: 'Martignas-sur-Jalle', postalCode: '33127', area: 'metropole',
    habitat: 'Commune résidentielle en lisière de forêt, faite surtout de maisons individuelles avec jardin.',
    climate: 'Aménagements extérieurs très demandés : terrasses, clôtures, éclairage de jardin ; à l’intérieur, salles de bains à moderniser dans les maisons des années 1980.',
    nearby: ['saint-medard-en-jalles', 'merignac'],
  },
  // --- Sud-Gironde & Graves -------------------------------------------------
  {
    slug: 'cestas', name: 'Cestas', postalCode: '33610', area: 'sud',
    habitat: 'Grandes parcelles boisées, villas et maisons individuelles réparties dans plusieurs hameaux.',
    climate: 'Maisons éloignées les unes des autres : un artisan qui sait tout faire évite de multiplier les intervenants pour une extension, une cuisine ou une rénovation électrique.',
    nearby: ['pessac', 'canejan', 'gradignan', 'merignac'],
  },
  {
    slug: 'canejan', name: 'Canéjan', postalCode: '33610', area: 'sud',
    habitat: 'Maisons individuelles et lotissements boisés entre Pessac et Cestas.',
    climate: 'Sous les arbres, l’humidité et l’ombre usent les boiseries et les peintures extérieures ; à l’intérieur, mise à jour des tableaux électriques et des chauffe-eau.',
    nearby: ['cestas', 'gradignan', 'pessac'],
  },
  {
    slug: 'leognan', name: 'Léognan', postalCode: '33850', area: 'sud',
    habitat: 'Châteaux et chais des Pessac-Léognan, maisons de bourg en pierre et villas récentes.',
    climate: 'Maisons en pierre à rénover dans les règles (enduits à la chaux, joints refaits), dépendances à transformer en logement ou en gîte, électricité des chais à remettre aux normes.',
    nearby: ['gradignan', 'villenave-d-ornon', 'cadaujac', 'canejan'],
  },
  {
    slug: 'cadaujac', name: 'Cadaujac', postalCode: '33140', area: 'sud',
    habitat: 'Bourg des Graves au bord de la Garonne : maisons anciennes, pavillons et propriétés viticoles.',
    climate: 'Proximité du fleuve et terres basses : rez-de-chaussée à protéger de l’humidité, sols à refaire, réseaux électriques à surélever ou à sécuriser.',
    nearby: ['villenave-d-ornon', 'leognan', 'begles'],
  },
  {
    slug: 'langon', name: 'Langon', postalCode: '33210', area: 'sud',
    habitat: 'Maisons de ville en pierre, échoppes et propriétés du Sauternais et des Graves.',
    climate: 'Centre ancien où beaucoup de maisons de ville changent de main : rénovations complètes, plomberie à reprendre, appartements créés à l’étage des commerces.',
    nearby: ['cadaujac'],
  },
  // --- Bassin d'Arcachon ----------------------------------------------------
  {
    slug: 'arcachon', name: 'Arcachon', postalCode: '33120', area: 'bassin',
    habitat: 'Villas de la Ville d’Hiver aux boiseries ouvragées, maisons de la Ville d’Été, résidences et appartements du front de mer.',
    climate: 'L’air salin attaque ferrures, volets et peintures : menuiseries à entretenir, façades à repeindre souvent. Les villas classées demandent l’avis de l’architecte des Bâtiments de France.',
    nearby: ['la-teste-de-buch', 'gujan-mestras'],
  },
  {
    slug: 'la-teste-de-buch', name: 'La Teste-de-Buch', postalCode: '33260', area: 'bassin',
    habitat: 'Villas sous les pins de Pyla et de Cazaux, maisons du centre et pavillons.',
    climate: 'Résidences secondaires à préparer avant la saison : rafraîchissement, petites réparations, plomberie remise en eau, terrasses bois à poncer et à huiler.',
    nearby: ['arcachon', 'gujan-mestras'],
  },
  {
    slug: 'gujan-mestras', name: 'Gujan-Mestras', postalCode: '33470', area: 'bassin',
    habitat: 'Maisons ostréicoles, cabanes des ports et villas résidentielles.',
    climate: 'Embruns et humidité permanente : boiseries et bardages à protéger, installations électriques extérieures étanches, cabanes à rénover sans dénaturer.',
    nearby: ['la-teste-de-buch', 'arcachon', 'biganos'],
  },
  {
    slug: 'biganos', name: 'Biganos', postalCode: '33380', area: 'bassin',
    habitat: 'Pavillons et maisons récentes au fond du Bassin, entre la Leyre et la forêt.',
    climate: 'Maisons jeunes à aménager : garage converti, dressing, suite parentale, pergola ; le sol sableux impose des fondations soignées pour les extensions.',
    nearby: ['gujan-mestras', 'andernos-les-bains'],
  },
  {
    slug: 'andernos-les-bains', name: 'Andernos-les-Bains', postalCode: '33510', area: 'bassin',
    habitat: 'Villas balnéaires anciennes, maisons de vacances et résidences principales sous les pins.',
    climate: 'Maisons de vacances qui deviennent résidences principales : chauffage à installer, isolation, cuisine et salle de bains à mettre au goût du jour.',
    nearby: ['lege-cap-ferret', 'biganos'],
  },
  {
    slug: 'lege-cap-ferret', name: 'Lège-Cap-Ferret', postalCode: '33950', area: 'bassin',
    habitat: 'Villas et cabanes de la presqu’île, souvent en bois, nichées dans les pins et les dunes.',
    climate: 'Bois et sel ne font pas bon ménage : bardages, terrasses et menuiseries à entretenir chaque année, quincaillerie inox, interventions planifiées hors saison pour l’accès.',
    nearby: ['andernos-les-bains'],
  },
  // --- Médoc ----------------------------------------------------------------
  {
    slug: 'castelnau-de-medoc', name: 'Castelnau-de-Médoc', postalCode: '33480', area: 'medoc',
    habitat: 'Maisons de bourg, longères médocaines et propriétés viticoles.',
    climate: 'Longères à rénover entièrement : réseaux électriques et plomberie à reprendre, murs en pierre à assainir, granges à aménager en pièces de vie.',
    nearby: ['blanquefort', 'lesparre-medoc'],
  },
  {
    slug: 'lesparre-medoc', name: 'Lesparre-Médoc', postalCode: '33340', area: 'medoc',
    habitat: 'Capitale du Médoc : maisons de ville en pierre, fermes et châteaux viticoles.',
    climate: 'Peu d’artisans sur place et des maisons anciennes nombreuses : un seul intervenant pour la maçonnerie, l’électricité, la plomberie et les finitions simplifie beaucoup les chantiers.',
    nearby: ['castelnau-de-medoc', 'soulac-sur-mer'],
  },
  {
    slug: 'soulac-sur-mer', name: 'Soulac-sur-Mer', postalCode: '33780', area: 'medoc',
    habitat: 'Villas balnéaires « soulacaises » en brique et pierre, aux balcons et frises décoratives.',
    climate: 'Face à l’océan, joints de brique, balcons et menuiseries souffrent du sel et du vent : façades à restaurer, peintures marines, volets à remplacer.',
    nearby: ['lesparre-medoc'],
  },
  // --- Libournais & Entre-deux-Mers ----------------------------------------
  {
    slug: 'libourne', name: 'Libourne', postalCode: '33500', area: 'libournais',
    habitat: 'Bastide aux maisons de pierre, châteaux du Pomerol et du Saint-Émilion, pavillons en périphérie.',
    climate: 'Dans la bastide, appartements anciens à rénover et immeubles à diviser ; près de la Dordogne et de l’Isle, caves et rez-de-chaussée à protéger de l’humidité.',
    nearby: ['saint-emilion', 'creon'],
  },
  {
    slug: 'saint-emilion', name: 'Saint-Émilion', postalCode: '33330', area: 'libournais',
    habitat: 'Cité médiévale classée, maisons en pierre calcaire et chais des grands crus.',
    climate: 'Secteur protégé : maçonnerie à la chaux, menuiseries bois à l’identique, travaux soumis à l’architecte des Bâtiments de France. Gîtes et chambres d’hôtes à aménager pour l’œnotourisme.',
    nearby: ['libourne'],
  },
  {
    slug: 'creon', name: 'Créon', postalCode: '33670', area: 'libournais',
    habitat: 'Bastide de l’Entre-deux-Mers, maisons de bourg et fermes viticoles.',
    climate: 'Fermes et maisons de bourg à remettre à niveau : électricité vétuste, fosse ou raccordement à revoir, sols anciens à refaire en carrelage ou en parquet.',
    nearby: ['libourne', 'floirac'],
  },
  // --- Haute-Gironde -------------------------------------------------------
  {
    slug: 'saint-andre-de-cubzac', name: 'Saint-André-de-Cubzac', postalCode: '33240', area: 'nord',
    habitat: 'Maisons de bourg, lotissements récents et propriétés du Cubzaguais.',
    climate: 'Commune qui grandit vite : maisons neuves à finir et à équiper (clôtures, terrasses, luminaires), maisons de bourg à rénover pour les nouveaux arrivants.',
    nearby: ['ambares-et-lagrave', 'blaye'],
  },
  {
    slug: 'blaye', name: 'Blaye', postalCode: '33390', area: 'nord',
    habitat: 'Maisons de ville en pierre au pied de la citadelle Vauban, propriétés viticoles des Côtes de Blaye.',
    climate: 'Face à l’estuaire, le vent et l’humidité éprouvent façades et menuiseries ; abords de la citadelle classée soumis à l’avis de l’ABF pour les travaux visibles.',
    nearby: ['saint-andre-de-cubzac'],
  },
]

export const cityBySlug = Object.fromEntries(CITIES.map((city) => [city.slug, city]))

/** Chemin de la page d'une commune. */
export const cityPath = (city) => `/artisan-${city.slug}/`

/** « de Bordeaux », « d’Arcachon », « du Bouscat » : la préposition correcte devant une commune. */
export function ofCity(name) {
  if (name.startsWith('Le ')) return `du ${name.slice(3)}`
  if (/^[AEÉÈIOUYH]/i.test(name)) return `d’${name}`
  return `de ${name}`
}

/** « à Bordeaux », « au Bouscat ». */
export const atCity = (name) => (name.startsWith('Le ') ? `au ${name.slice(3)}` : `à ${name}`)
