import { useEffect, useRef, useState } from 'react'

/**
 * Musique d'ambiance : une vidéo YouTube lue sans image, en boucle.
 *
 * Aucun navigateur (surtout sur téléphone) ne laisse un site jouer du son
 * avant que le visiteur ait touché la page. On fait donc au mieux :
 * - dès l'ouverture, la musique démarre en sourdine (autorisé partout) ;
 * - au premier toucher, clic ou appui sur une touche, le son s'active tout de
 *   suite, sans relancer la lecture ;
 * - en attendant, le bouton flottant clignote pour inviter à activer le son.
 *
 * Seuls `click`, `touchend`, `pointerup` et `keydown` comptent comme geste
 * pour les téléphones : `touchstart` ou `pointerdown` ne suffisent pas.
 *
 * Si le visiteur coupe la musique, elle ne redémarre plus sur les autres pages
 * (choix gardé dans le navigateur). D'une page à l'autre, la lecture reprend
 * où elle en était.
 *
 * Changer de musique : remplacer VIDEO_ID par l'identifiant de la vidéo
 * (ce qui suit « v= » dans l'adresse YouTube).
 */
const VIDEO_ID = 'sTJ1XwGDcA4'
const OFF_KEY = 'jd-music-off'
const TIME_KEY = 'jd-music-time'
const VOLUME = 40
const GESTURES = ['click', 'touchend', 'pointerup', 'keydown']

let apiPromise
function loadApi() {
  if (window.YT?.Player) return Promise.resolve(window.YT)
  apiPromise ??= new Promise((resolve) => {
    const previous = window.onYouTubeIframeAPIReady
    window.onYouTubeIframeAPIReady = () => { previous?.(); resolve(window.YT) }
    const script = document.createElement('script')
    script.src = 'https://www.youtube.com/iframe_api'
    document.head.appendChild(script)
  })
  return apiPromise
}

const storage = (store, key, value) => {
  try {
    if (value === undefined) return store.getItem(key)
    if (value === null) store.removeItem(key)
    else store.setItem(key, value)
  } catch { /* stockage indisponible */ }
  return null
}

export default function MusicPlayer() {
  const host = useRef(null)
  const player = useRef(null)
  const ready = useRef(false)
  const wantSound = useRef(false)
  const [playing, setPlaying] = useState(false)
  const [muted, setMuted] = useState(true)

  /** Active le son et la lecture. Appelé dans le geste lui-même : rien d'asynchrone avant. */
  const soundOn = () => {
    wantSound.current = true
    const p = player.current
    if (!p || !ready.current) return
    p.unMute()
    p.setVolume(VOLUME)
    p.playVideo()
    setMuted(false)
  }

  const create = () => {
    if (player.current) return
    loadApi().then((YT) => {
      if (player.current) return
      const startAt = Math.floor(Number(storage(sessionStorage, TIME_KEY)) || 0)
      player.current = new YT.Player(host.current, {
        host: 'https://www.youtube-nocookie.com',
        videoId: VIDEO_ID,
        width: 200,
        height: 113,
        playerVars: { autoplay: 1, mute: 1, controls: 0, loop: 1, playlist: VIDEO_ID, start: startAt, playsinline: 1, disablekb: 1 },
        events: {
          onReady: (event) => {
            ready.current = true
            if (wantSound.current) {
              event.target.unMute()
              event.target.setVolume(VOLUME)
              setMuted(false)
            } else {
              event.target.mute()
            }
            event.target.playVideo()
          },
          onStateChange: (event) => {
            setPlaying(event.data === YT.PlayerState.PLAYING)
            if (event.data === YT.PlayerState.PLAYING) setMuted(event.target.isMuted())
          },
        },
      })
    })
  }

  // Dès l'ouverture : lecture en sourdine, puis son au premier geste.
  useEffect(() => {
    if (storage(localStorage, OFF_KEY) === '1') return undefined
    create()
    const onGesture = (event) => {
      if (event.target.closest?.('.music-toggle')) return
      GESTURES.forEach((name) => window.removeEventListener(name, onGesture, true))
      soundOn()
    }
    GESTURES.forEach((name) => window.addEventListener(name, onGesture, true))
    return () => GESTURES.forEach((name) => window.removeEventListener(name, onGesture, true))
  }, [])

  // Position mémorisée pour reprendre au même endroit sur la page suivante.
  useEffect(() => {
    if (!playing) return undefined
    const id = setInterval(() => {
      const time = player.current?.getCurrentTime?.()
      if (time) storage(sessionStorage, TIME_KEY, String(time))
    }, 1000)
    return () => clearInterval(id)
  }, [playing])

  const audible = playing && !muted

  const toggle = () => {
    if (audible) {
      player.current?.pauseVideo()
      storage(localStorage, OFF_KEY, '1')
      return
    }
    storage(localStorage, OFF_KEY, null)
    if (!player.current) create()
    soundOn()
  }

  return (
    <>
      <div className="music-host" aria-hidden="true"><div ref={host} /></div>
      <button
        type="button"
        className={`music-toggle${audible ? ' is-playing' : ''}${playing && muted ? ' is-waiting' : ''}`}
        onClick={toggle}
        aria-pressed={audible}
        aria-label={audible ? 'Couper la musique' : 'Activer la musique'}
        title={audible ? 'Couper la musique' : 'Activer la musique'}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
        {!audible && <span className="music-off" aria-hidden="true" />}
        {audible && <span className="music-bars" aria-hidden="true"><i /><i /><i /></span>}
      </button>
    </>
  )
}
