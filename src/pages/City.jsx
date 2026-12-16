import { AREAS, CITIES, cityBySlug, cityPath, ofCity, atCity } from '../lib/cities'
import { SERVICES } from '../lib/services'
import { PHOTOS } from '../lib/photos'
import { COMPANY } from '../lib/company'
import PageHero from '../components/PageHero'
import Faq from '../components/Faq'
import Contact from '../components/Contact'
import Backdrop from '../components/Backdrop'
import { Icon } from '../components/Icons'

export default function City({ route }) {
  const city = cityBySlug[route.slug]
  const area = AREAS[city.area]
  const nearby = city.nearby.map((slug) => cityBySlug[slug]).filter(Boolean)
  const sameArea = CITIES.filter((other) => other.area === city.area && other.slug !== city.slug && !city.nearby.includes(other.slug))

  const faqs = [
    [`Intervenez-vous rapidement ${atCity(city.name)} ?`, `Oui. ${city.name} fait partie de notre secteur ${area.name} : nous y passons régulièrement. Pour une panne électrique, une fuite d’eau ou un dégât à mettre en sécurité, appelez-nous : nous intervenons au plus vite.`],
    [`Le devis est-il gratuit ${atCity(city.name)} ?`, `Oui, la visite et le devis sont gratuits et sans engagement ${atCity(city.name)} (${city.postalCode}) comme dans toute la Gironde. Vous recevez un chiffrage détaillé sous 48 h.`],
    [`Quels travaux réalisez-vous ${atCity(city.name)} ?`, `Électricité et mise aux normes, plomberie et chauffe-eau, maçonnerie, peinture intérieure et extérieure, carrelage et sols, menuiserie, réparation de toiture et gouttières, et tous les petits travaux de la maison.`],
  ]

  return (
    <>
      <PageHero breadcrumb={route.breadcrumb} kicker={`${area.name} · ${city.postalCode}`} title={`Artisan multiservice ${atCity(city.name)}`} image={PHOTOS.hero}>
        <p>Électricité, plomberie, maçonnerie, peinture, carrelage, menuiserie et petits travaux {atCity(city.name)} et dans les communes voisines. Devis gratuit sous 48 h.</p>
      </PageHero>

      <div className="article-layout has-backdrop">
        <Backdrop variant="page" />
        <article className="article">
          <section>
            <h2>Les logements {ofCity(city.name)}</h2>
            <p>{city.habitat}</p>
            <p>{city.climate}</p>
          </section>
          <section>
            <h2>Nos prestations {atCity(city.name)}</h2>
            <div className="service-cards">
              {SERVICES.map((service) => (
                <a className="service-card" key={service.slug} href={`/${service.slug}/`}>
                  <h3>{service.name}</h3>
                  <p>{service.excerpt}</p>
                  <span className="service-card-more">En savoir plus <Icon.Arrow /></span>
                </a>
              ))}
            </div>
          </section>
          <section>
            <h2>Un artisan de la Gironde, pas un démarcheur</h2>
            <p>{COMPANY.name} vient sur rendez-vous, regarde les travaux avec vous et vous remet un devis écrit que vous avez le temps de comparer. Méfiez-vous des démarcheurs qui « passent dans le quartier » et découvrent soudain une installation dangereuse : un artisan sérieux ne vous fera jamais signer dans l’heure.</p>
          </section>
        </article>

        <aside className="article-aside">
          <div className="aside-card aside-primary">
            <h2>Artisan {atCity(city.name)}</h2>
            <ul className="check-list">
              <li><Icon.Check />Visite et devis gratuits</li>
              <li><Icon.Check />Réponse sous 48 h</li>
              <li><Icon.Check />Intervention d’urgence</li>
              <li><Icon.Check />Garantie décennale</li>
            </ul>
            <a className="btn btn-accent" href="#contact">Demander un devis</a>
          </div>
          {nearby.length > 0 && (
            <div className="aside-card">
              <h2>Communes voisines</h2>
              <ul className="link-list">
                {nearby.map((other) => <li key={other.slug}><a href={cityPath(other)}><Icon.Pin />Artisan {other.name}</a></li>)}
              </ul>
            </div>
          )}
        </aside>
      </div>

      <section className="faq" id="faq" aria-labelledby="faq-title">
        <p className="small-title center">Questions fréquentes</p>
        <h2 className="center" id="faq-title">Artisan multiservice {atCity(city.name)} : vos questions</h2>
        <Faq items={faqs} />
      </section>

      {sameArea.length > 0 && (
        <section className="city-links" aria-labelledby="area-title">
          <h2 id="area-title" className="center">Nous intervenons aussi dans le secteur {area.name}</h2>
          <ul className="chip-list">
            {sameArea.map((other) => <li key={other.slug}><a href={cityPath(other)}>Artisan {other.name}</a></li>)}
          </ul>
        </section>
      )}

      <Contact title={`Un artisan ${atCity(city.name)} ?`} lead={`Panne, fuite, pièce à rénover ou petits travaux ${atCity(city.name)} ? Appelez-nous ou écrivez-nous : visite sur place et devis gratuit sous 48 h.`} />
    </>
  )
}
