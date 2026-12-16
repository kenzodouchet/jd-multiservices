import { useEffect, useRef, useState } from 'react'
import { COMPANY, CONTACT } from '../lib/company'
import { PHOTOS, HERO_SRCSET, HERO_SIZES } from '../lib/photos'
import { AREAS, CITIES, cityBySlug, cityPath } from '../lib/cities'
import { WHY_ITEMS, METHOD_STEPS, HOME_FAQS } from '../lib/content'
import { Icon } from '../components/Icons'
import Backdrop from '../components/Backdrop'
import Services from '../components/Services'
import Showcase from '../components/Showcase'
import Faq from '../components/Faq'
import Contact from '../components/Contact'
import Reviews from '../components/Reviews'

function Counter({ to, suffix }) {
  const [value, setValue] = useState(to)
  const ref = useRef(null)
  const started = useRef(false)

  // Le HTML pré-rendu affiche la valeur finale (lisible sans JavaScript et
  // par Google) ; l'animation repart de zéro quand le compteur devient visible.
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.isIntersecting && !started.current) {
        started.current = true
        const duration = 1800
        const start = performance.now()
        const tick = (now) => {
          const progress = Math.min(Math.max((now - start) / duration, 0), 1)
          setValue(Math.floor(progress * to))
          if (progress < 1) requestAnimationFrame(tick)
        }
        requestAnimationFrame(tick)
      }
    }, { threshold: 0.4 })
    observer.observe(el)
    return () => observer.disconnect()
  }, [to])

  return <span ref={ref} className="counter-number">{value}{suffix}</span>
}

// Grandes communes mises en avant sur l'accueil ; la liste complète est sur /zones-intervention/.
const MAIN_CITIES = ['bordeaux', 'merignac', 'pessac', 'talence', 'arcachon', 'libourne', 'lesparre-medoc', 'langon']

const citiesByArea = Object.keys(AREAS).map((key) => ({ key, ...AREAS[key], cities: CITIES.filter((city) => city.area === key) }))

export default function Home() {
  return (
    <>
      <section id="accueil" className="hero-wrap" aria-labelledby="hero-title">
        <div className="hero">
          <img className="hero-bg" src={PHOTOS.hero} srcSet={HERO_SRCSET} sizes={HERO_SIZES} alt="" width="1920" height="1280" fetchPriority="high" decoding="async" />
          <div className="hero-content">
            <p className="hero-kicker">Artisan multiservice · Gironde</p>
            <h1 id="hero-title">Artisan multiservice à Bordeaux et dans toute la Gironde</h1>
            <p>Électricité, plomberie, maçonnerie, peinture, carrelage, menuiserie, toiture et petits travaux : un seul artisan pour toute la maison. {COMPANY.name} intervient chez les particuliers, les syndics et les professionnels, de Bordeaux au Bassin d’Arcachon, du Médoc au Libournais.</p>
            <div className="cta-row">
              <a className="btn btn-accent" href={`tel:${CONTACT.phone}`}><Icon.Phone className="btn-icon" />Devis gratuit : {CONTACT.phoneDisplay}</a>
              <a className="btn btn-glass" href="#services">Nos prestations</a>
            </div>
          </div>
        </div>
        <div className="hero-stats">
          <div><Counter to={48} suffix=" h" /><span>pour recevoir votre devis</span></div>
          <div><Counter to={CITIES.length} suffix="+" /><span>communes desservies en Gironde</span></div>
          <div><Counter to={10} suffix=" ans" /><span>de garantie décennale sur nos travaux</span></div>
        </div>
      </section>

      <section className="mission has-backdrop" id="mission" aria-labelledby="mission-title">
        <Backdrop variant="mission" />
        <div className="mission-text">
          <p className="small-title">Artisan tous corps d’état</p>
          <h2 id="mission-title">Toute votre maison entre de bonnes mains, de la cave au grenier.</h2>
          <p className="body-copy">Refaire une salle de bain, c’est de la plomberie, de l’électricité, du carrelage et de la peinture. Rénover un appartement, c’est encore plus de métiers. Plutôt que de coordonner quatre entreprises qui se renvoient la balle, {COMPANY.name} prend en charge l’ensemble des travaux, avec un seul devis et un seul interlocuteur.</p>
          <p className="body-copy">Échoppes bordelaises, appartements du centre, pavillons des années 1970, villas du Bassin : nous connaissons le bâti de la Gironde et ses points faibles, des installations électriques d’origine à l’eau calcaire, des sols argileux aux embruns.</p>
        </div>
        <div className="mission-side">
          <div className="mission-block block-primary"><Icon.Tools className="mission-icon" /><p>Électricité, plomberie, maçonnerie, finitions.<br />Un seul interlocuteur.<br />Partout en Gironde.</p></div>
          <div className="mission-photo" style={{ backgroundImage: `url(${PHOTOS.mission})` }} role="img" aria-label="Intérieur de maison rénové"></div>
          <div className="mission-block block-dark2"><Icon.Home className="mission-icon" /><p>Nous intervenons pour les <b>particuliers</b>, les <b>propriétaires bailleurs</b>, les <b>syndics de copropriété</b>, les <b>agences immobilières</b> et les <b>professionnels</b>, d’un studio à une maison entière.</p></div>
          <a className="mission-cta" href="#contact">
            <span className="mission-cta-text"><span>Des travaux, un doute ?<br />Devis sous 48 h.</span><Icon.ArrowUp className="mission-cta-arrow" /></span>
            <span className="mission-cta-label">Nous contacter</span>
          </a>
        </div>
      </section>

      <section className="services-section has-backdrop" id="services" aria-labelledby="services-title">
        <Backdrop variant="services" />
        <p className="small-title center">Nos services</p>
        <h2 className="center" id="services-title">Tous les corps de métier du bâtiment, partout en Gironde</h2>
        <p className="center-copy">Chaque intervention est chiffrée après une visite : état des lieux, accès, matériaux, contraintes techniques. Le devis est détaillé poste par poste, sans surprise sur la facture.</p>
        <Services />
      </section>

      <Showcase />

      <section className="why has-backdrop" aria-labelledby="why-title">
        <Backdrop variant="why" />
        <h2 id="why-title">Pourquoi choisir {COMPANY.name} ?</h2>
        <p>Une entreprise à taille humaine : vous parlez à ceux qui font vos travaux.</p>
        <ul>
          {WHY_ITEMS.map(([title, text]) => (
            <li key={title}><span className="why-icon"><Icon.Check /></span><span><strong>{title}</strong>{text}</span></li>
          ))}
        </ul>
      </section>

      <Reviews />

      <section className="zones has-backdrop" id="zones" aria-labelledby="zones-title">
        <Backdrop variant="zones" />
        <p className="small-title center">Zones d’intervention</p>
        <h2 className="center" id="zones-title">Votre artisan dans toute la Gironde</h2>
        <p className="center-copy">Basés à {COMPANY.city}, nous intervenons dans tout le département. Choisissez votre secteur ou votre commune.</p>
        <div className="zones-sectors">
          {citiesByArea.map((area) => (
            <a className="zone-sector" key={area.key} href={`/zones-intervention/#${area.key}`}>
              <Icon.Pin />
              <strong>{area.name}</strong>
              <span>{area.cities.length} commune{area.cities.length > 1 ? 's' : ''}</span>
            </a>
          ))}
        </div>
        <ul className="chip-list zones-main">
          {MAIN_CITIES.map((slug) => cityBySlug[slug]).map((city) => <li key={city.slug}><a href={cityPath(city)}>Artisan {city.name}</a></li>)}
        </ul>
        <div className="center zones-more"><a className="btn btn-primary" href="/zones-intervention/">Toutes nos zones d’intervention</a></div>
      </section>

      <section className="method-section has-backdrop" id="methode" aria-labelledby="methode-title">
        <Backdrop variant="methode" />
        <p className="small-title center">Notre méthode</p>
        <h2 className="center" id="methode-title">Du premier appel aux travaux réceptionnés</h2>
        <div className="method-body">
          <div className="method-photo" style={{ backgroundImage: `url(${PHOTOS.methode})` }} role="img" aria-label="Pièce en cours de rénovation"></div>
          <div className="method-panel">
            {METHOD_STEPS.map(([title, text], index) => (
              <div className="method-step" key={title}><span>{index + 1}</span><div><h3>{title}</h3><p>{text}</p></div></div>
            ))}
            <a className="btn btn-accent" href="#contact">Demander un devis gratuit</a>
          </div>
        </div>
      </section>

      <section className="expertise has-backdrop" id="expertise" aria-labelledby="expertise-title">
        <Backdrop variant="expertise" />
        <div>
          <p className="small-title">Notre expertise</p>
          <h2 id="expertise-title">Électricité, eau, structure : chaque métier a ses règles.</h2>
          <p className="body-copy">Un circuit sans différentiel adapté, une douche à l’italienne sans étanchéité sous carrelage, un mur porteur ouvert sans poutre calculée : les erreurs de bricolage coûtent cher. Les normes (NF C 15-100 pour l’électricité, DTU pour la plomberie, le carrelage et la maçonnerie) ne sont pas une formalité : ce sont elles qui font que les travaux durent.</p>
          <p className="body-copy">Nous les appliquons sur chaque chantier, et nous vous expliquons ce que nous faisons et pourquoi.</p>
          <a className="btn btn-primary" href="/electricite/">Découvrir nos travaux d’électricité</a>
        </div>
        <div className="expertise-photo" style={{ backgroundImage: `url(${PHOTOS.expertise})` }} role="img" aria-label="Salle de bain rénovée"></div>
      </section>

      <section className="faq has-backdrop" id="faq" aria-labelledby="faq-title">
        <Backdrop variant="faq" />
        <p className="small-title center">FAQ</p>
        <h2 className="center" id="faq-title">Questions fréquentes sur vos travaux</h2>
        <Faq items={HOME_FAQS} />
      </section>

      <Contact />
    </>
  )
}
