import hero from '../assets/photos/artisan-multiservice-renovation-bordeaux.webp'
import heroSmall from '../assets/photos/artisan-multiservice-renovation-bordeaux-828.webp'
import electricite from '../assets/photos/electricien-tableau-electrique.webp'
import plomberie from '../assets/photos/plombier-tuyauterie-evier.webp'
import maconnerie from '../assets/photos/macon-mur-parpaings.webp'
import peinture from '../assets/photos/peintre-rouleau-mur-interieur.webp'
import carrelage from '../assets/photos/pose-carrelage-sol.webp'
import menuiserie from '../assets/photos/menuisier-bois-atelier.webp'
import petitstravaux from '../assets/photos/outils-petits-travaux-bricolage.webp'
import salledebain from '../assets/photos/salle-de-bain-renovee.webp'
import interieur from '../assets/photos/renovation-interieur-maison.webp'
import chantier from '../assets/photos/chantier-renovation-interieur.webp'
import couverture from '../assets/photos/pose-tuiles-refection-toiture.webp'
import zinguerie from '../assets/photos/descente-gouttiere-zinc.webp'

/**
 * Images du site, un emplacement par clé.
 *
 * Photos Unsplash (licence Unsplash : usage commercial libre, sans
 * attribution obligatoire ; sources dans PHOTOS.md). Ce ne sont pas des
 * chantiers de JD Multiservices : les remplacer par de vraies photos dès que
 * possible. Déposer le fichier (WebP, 300 ko au plus, nom avec mots-clés,
 * ex. « renovation-salle-de-bain-merignac.webp ») dans src/assets/photos/ et
 * changer l'import correspondant.
 */
/** Image d'en-tête de l'accueil en deux tailles : le mobile charge la petite. */
export const HERO_SRCSET = `${heroSmall} 828w, ${hero} 1920w`
export const HERO_SIZES = '(max-width: 900px) 100vw, 1240px'

export const PHOTOS = {
  hero,
  electricite,
  plomberie,
  maconnerie,
  peinture,
  carrelage,
  menuiserie,
  petitstravaux,
  salledebain,
  interieur,
  chantier,
  couverture,
  zinguerie,
  mission: interieur,
  methode: chantier,
  expertise: salledebain,
  zones: interieur,
}
