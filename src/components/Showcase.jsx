import { useCallback, useEffect, useRef, useState } from 'react'
import { PHOTOS } from '../lib/photos'
import Backdrop from './Backdrop'

const AUTOPLAY_MS = 5000

const CATEGORIES = {
  electricite: 'Électricité',
  plomberie: 'Plomberie',
  maconnerie: 'Maçonnerie',
  finitions: 'Finitions',
  renovation: 'Rénovation',
  toiture: 'Toiture',
}

// Exemples de travaux (photos Unsplash, voir PHOTOS.md). À remplacer par de
// vraies photos de chantier dès que possible, avec la commune dans le titre
// et l'alt (« Rénovation d'une salle de bain à Mérignac ») : c'est
// excellent pour le référencement local et Google Images.
const ITEMS = [
  { src: PHOTOS.salledebain, category: 'renovation', title: 'Salle de bain rénovée', alt: 'Salle de bain rénovée avec douche vitrée et double vasque' },
  { src: PHOTOS.electricite, category: 'electricite', title: 'Contrôle d’un tableau électrique', alt: 'Électricien testant un tableau électrique' },
  { src: PHOTOS.plomberie, category: 'plomberie', title: 'Plomberie sous évier', alt: 'Plombier intervenant sur la tuyauterie sous un évier' },
  { src: PHOTOS.maconnerie, category: 'maconnerie', title: 'Montage d’un mur en parpaings', alt: 'Maçon montant un mur en parpaings à la truelle' },
  { src: PHOTOS.peinture, category: 'finitions', title: 'Peinture d’un mur intérieur', alt: 'Rouleau de peinture sur un mur intérieur blanc' },
  { src: PHOTOS.carrelage, category: 'finitions', title: 'Joints de carrelage', alt: 'Réalisation des joints d’un carrelage de sol' },
  { src: PHOTOS.chantier, category: 'renovation', title: 'Pièce en cours de rénovation', alt: 'Pièce en démolition avec étais, avant rénovation' },
  { src: PHOTOS.interieur, category: 'renovation', title: 'Séjour rénové', alt: 'Salon lumineux après rénovation' },
  { src: PHOTOS.couverture, category: 'toiture', title: 'Réparation de toiture', alt: 'Couvreurs posant des tuiles sur une toiture' },
]

/** Visionneuse plein écran, ouverte au clic sur la photo centrale. */
function Lightbox({ items, index, onClose, onStep }) {
  const item = items[index]

  useEffect(() => {
    const onKey = (event) => {
      if (event.key === 'Escape') onClose()
      if (event.key === 'ArrowRight') onStep(1)
      if (event.key === 'ArrowLeft') onStep(-1)
    }
    window.addEventListener('keydown', onKey)
    const previous = document.body.style.overflow
    document.body.style.overflow = 'hidden'
    return () => {
      window.removeEventListener('keydown', onKey)
      document.body.style.overflow = previous
    }
  }, [onClose, onStep])

  return (
    <div className="lb" onClick={onClose} role="dialog" aria-modal="true" aria-label={item.title}>
      <button className="lb-close" onClick={onClose} aria-label="Fermer">✕</button>
      <button className="lb-nav lb-prev" onClick={(event) => { event.stopPropagation(); onStep(-1) }} aria-label="Photo précédente">‹</button>
      <figure className="lb-figure" onClick={(event) => event.stopPropagation()}>
        <img src={item.src} alt={item.alt} />
        <figcaption>
          <strong>{item.title}</strong>
          <span>{CATEGORIES[item.category]} · {index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button className="lb-nav lb-next" onClick={(event) => { event.stopPropagation(); onStep(1) }} aria-label="Photo suivante">›</button>
    </div>
  )
}

/**
 * Éventail de photos en perspective : la photo courante au centre, les
 * voisines en retrait de chaque côté. Défilement automatique (mis en pause au
 * survol et quand l'onglet est caché), flèches, clavier, balayage au doigt,
 * et visionneuse au clic sur la photo centrale.
 */
export default function Showcase() {
  const [current, setCurrent] = useState(0)
  const [paused, setPaused] = useState(false)
  const [open, setOpen] = useState(null)
  const [cycle, setCycle] = useState(0)
  const swipe = useRef(null)

  const items = ITEMS
  const count = items.length

  const step = useCallback((delta) => {
    setCurrent((value) => (value + delta + count) % count)
    setCycle((value) => value + 1)
  }, [count])

  const select = (index) => {
    setCurrent(index)
    setCycle((value) => value + 1)
  }

  // Défilement automatique : suspendu au survol, dans la visionneuse, ou si
  // l'onglet n'est pas visible. Le compteur `cycle` relance la barre de progression.
  const playing = !paused && open === null && count > 1
  useEffect(() => {
    if (!playing) return
    const id = setTimeout(() => step(1), AUTOPLAY_MS)
    return () => clearTimeout(id)
  }, [playing, current, cycle, step])

  useEffect(() => {
    const onVisibility = () => setPaused(document.hidden)
    document.addEventListener('visibilitychange', onVisibility)
    return () => document.removeEventListener('visibilitychange', onVisibility)
  }, [])

  // Balayage au doigt ou à la souris : un déplacement franc change de photo.
  const onPointerDown = (event) => { swipe.current = { x: event.clientX, t: Date.now() } }
  const onPointerUp = (event) => {
    if (!swipe.current) return
    const dx = event.clientX - swipe.current.x
    swipe.current = null
    if (Math.abs(dx) > 40) step(dx < 0 ? 1 : -1)
  }

  const onKeyDown = (event) => {
    if (event.key === 'ArrowRight') step(1)
    if (event.key === 'ArrowLeft') step(-1)
  }

  const item = items[current]

  return (
    <section className="realisations has-backdrop" id="realisations" aria-labelledby="realisations-title">
      <Backdrop variant="realisations" />
      <p className="small-title center">En images</p>
      <h2 className="center" id="realisations-title">Nos métiers en images, de la cave au grenier</h2>

      <p className="center-copy">Électricité, plomberie, maçonnerie, finitions, toiture : {count} exemples des travaux que nous réalisons partout en Gironde.</p>

      <div
        className="showcase"
        onMouseEnter={() => setPaused(true)}
        onMouseLeave={() => setPaused(false)}
        onPointerDown={onPointerDown}
        onPointerUp={onPointerUp}
        onPointerCancel={() => { swipe.current = null }}
        onKeyDown={onKeyDown}
        tabIndex={0}
        aria-roledescription="carrousel"
      >
        <div className="showcase-stage">
          {items.map((photo, index) => {
            // Position relative à la photo courante, en boucle : -2, -1, 0, 1, 2.
            let offset = index - current
            if (offset > count / 2) offset -= count
            if (offset < -count / 2) offset += count
            const visible = Math.abs(offset) <= 2
            const isCurrent = offset === 0
            return (
              <button
                key={photo.src}
                type="button"
                className={`showcase-card${isCurrent ? ' is-current' : ''}`}
                style={{ '--o': offset, '--ao': Math.abs(offset), zIndex: 10 - Math.abs(offset), visibility: visible ? 'visible' : 'hidden' }}
                onClick={() => (isCurrent ? setOpen(index) : select(index))}
                aria-label={`${CATEGORIES[photo.category]} : ${isCurrent ? 'agrandir' : 'afficher'} « ${photo.title} »`}
                aria-hidden={!visible}
                tabIndex={visible ? 0 : -1}
              >
                <img src={photo.src} alt={photo.alt} loading={Math.abs(offset) <= 1 ? 'eager' : 'lazy'} decoding="async" draggable="false" />
                <span className="showcase-card-cat">{CATEGORIES[photo.category]}</span>
              </button>
            )
          })}
        </div>

        <button className="showcase-arrow showcase-prev" onClick={() => step(-1)} aria-label="Photo précédente">‹</button>
        <button className="showcase-arrow showcase-next" onClick={() => step(1)} aria-label="Photo suivante">›</button>
      </div>

      <div className="showcase-caption" key={current} aria-live="polite">
        <span className="showcase-counter">{String(current + 1).padStart(2, '0')} <i>/ {String(count).padStart(2, '0')}</i></span>
        <strong>{item.title}</strong>
        <span className="showcase-cat">{CATEGORIES[item.category]}</span>
        <span className="showcase-progress" aria-hidden="true">
          <span key={cycle} className={playing ? 'is-running' : ''} style={{ animationDuration: `${AUTOPLAY_MS}ms` }} />
        </span>
      </div>

      {open !== null && (
        <Lightbox
          items={items}
          index={open}
          onClose={() => setOpen(null)}
          onStep={(delta) => setOpen((value) => (value + delta + count) % count)}
        />
      )}
    </section>
  )
}
