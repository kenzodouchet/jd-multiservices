/**
 * Plan du site : chaque entrée devient un fichier HTML pré-rendu au build
 * (dist/<chemin>/index.html), avec son titre, sa description et son fil
 * d'Ariane. Le sitemap.xml est généré à partir de cette même liste.
 */
import { COMPANY } from './company'
import { SERVICES } from './services'
import { CITIES, cityPath, atCity } from './cities'

const HOME_CRUMB = { name: 'Accueil', path: '/' }
const ZONES_CRUMB = { name: 'Zones d’intervention', path: '/zones-intervention/' }

/** Coupe une description trop longue au dernier mot entier avant `max`. */
function clip(text, max = 160) {
  if (text.length <= max) return text
  return `${text.slice(0, text.lastIndexOf(' ', max - 1)).replace(/[,;:]$/, '')}…`
}

function cityTitle(city) {
  const long = `Artisan multiservice ${city.name} (${city.postalCode}) | Travaux`
  return long.length <= 60 ? long : `Artisan ${city.name} (${city.postalCode}) | ${COMPANY.name}`
}

export const ROUTES = [
  {
    path: '/',
    page: 'home',
    title: `Artisan multiservice Bordeaux & Gironde | ${COMPANY.name}`,
    description: 'Artisan multiservice à Bordeaux et en Gironde : électricité, plomberie, maçonnerie, peinture, carrelage, menuiserie, toiture, petits travaux. Devis gratuit sous 48 h.',
    priority: '1.0',
  },
  ...SERVICES.map((service) => ({
    path: `/${service.slug}/`,
    page: 'service',
    slug: service.slug,
    title: service.metaTitle,
    description: service.metaDescription,
    breadcrumb: [HOME_CRUMB, { name: service.name, path: `/${service.slug}/` }],
    priority: '0.9',
  })),
  {
    path: '/zones-intervention/',
    page: 'zones',
    title: `Artisan en Gironde : communes desservies | ${COMPANY.name}`,
    description: `Artisan multiservice dans toute la Gironde : Bordeaux Métropole, Bassin d’Arcachon, Médoc, Libournais, Sud-Gironde et Haute-Gironde. ${CITIES.length} communes, devis gratuit.`,
    breadcrumb: [HOME_CRUMB, ZONES_CRUMB],
    priority: '0.8',
  },
  ...CITIES.map((city) => ({
    path: cityPath(city),
    page: 'city',
    slug: city.slug,
    title: cityTitle(city),
    description: clip(`Artisan multiservice ${atCity(city.name)} (${city.postalCode}) : électricité, plomberie, maçonnerie, peinture, carrelage, menuiserie, toiture. Devis gratuit sous 48 h.`),
    breadcrumb: [HOME_CRUMB, ZONES_CRUMB, { name: `Artisan ${city.name}`, path: cityPath(city) }],
    priority: '0.7',
  })),
  {
    path: '/mentions-legales/',
    page: 'legal',
    title: `Mentions légales | ${COMPANY.name}`,
    description: `Mentions légales du site ${COMPANY.name} : éditeur, hébergeur, données personnelles.`,
    breadcrumb: [HOME_CRUMB, { name: 'Mentions légales', path: '/mentions-legales/' }],
    noindex: true,
  },
]

export const NOT_FOUND = {
  path: '/404.html',
  page: 'notfound',
  title: `Page introuvable | ${COMPANY.name}`,
  description: 'Cette page n’existe pas ou a été déplacée.',
  noindex: true,
}

/** Retrouve la route d'un chemin, avec ou sans barre finale. */
export function findRoute(pathname) {
  const path = pathname.endsWith('/') || pathname.endsWith('.html') ? pathname : `${pathname}/`
  return ROUTES.find((route) => route.path === path) ?? NOT_FOUND
}
