import { useEffect, useRef, useState } from 'react'

/**
 * Musique d'ambiance : une vidéo YouTube lue sans image, en boucle.
 *
 * Les navigateurs interdisent le son avant toute action du visiteur : la
 * musique démarre donc au premier clic, toucher ou appui sur une touche, et le
 * bouton flottant permet de la couper ou de la relancer. Si le visiteur la
 * coupe, elle ne redémarre plus sur les autres pages (choix gardé dans le
 * navigateur). D'une page à l'autre, la lecture reprend où elle en était.
 *
 * Changer de musique : remplacer VIDEO_ID par l'identifiant de la vidéo
 * (ce qui suit « v= » dans l'adresse YouTube).
 */
const VIDEO_ID = 'sTJ1XwGDcA4'
const OFF_KEY = 'jd-music-off'
const TIME_KEY = 'jd-music-time'
const VOLUME = 40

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
  const [playing, setPlaying] = useState(false)

  const start = () => {
    if (player.current) { player.current.playVideo(); return }
    loadApi().then((YT) => {
      if (player.current) return
      const startAt = Math.floor(Number(storage(sessionStorage, TIME_KEY)) || 0)
      player.current = new YT.Player(host.current, {
        host: 'https://www.youtube-nocookie.com',
        videoId: VIDEO_ID,
        width: 1,
        height: 1,
        playerVars: { autoplay: 1, controls: 0, loop: 1, playlist: VIDEO_ID, start: startAt, playsinline: 1 },
        events: {
          onReady: (event) => { event.target.setVolume(VOLUME); event.target.playVideo() },
          onStateChange: (event) => setPlaying(event.data === YT.PlayerState.PLAYING),
        },
      })
    })
  }

  // Premier geste du visiteur : lancement, sauf s'il a coupé la musique.
  useEffect(() => {
    if (storage(localStorage, OFF_KEY) === '1') return undefined
    const events = ['pointerdown', 'keydown', 'touchstart']
    const onFirst = (event) => {
      if (event.target.closest?.('.music-toggle')) return
      events.forEach((name) => window.removeEventListener(name, onFirst, true))
      start()
    }
    events.forEach((name) => window.addEventListener(name, onFirst, true))
    return () => events.forEach((name) => window.removeEventListener(name, onFirst, true))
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

  const toggle = () => {
    if (playing) {
      player.current?.pauseVideo()
      storage(localStorage, OFF_KEY, '1')
    } else {
      storage(localStorage, OFF_KEY, null)
      start()
    }
  }

  return (
    <>
      <div className="music-host" aria-hidden="true"><div ref={host} /></div>
      <button
        type="button"
        className={`music-toggle${playing ? ' is-playing' : ''}`}
        onClick={toggle}
        aria-pressed={playing}
        aria-label={playing ? 'Couper la musique' : 'Lancer la musique'}
        title={playing ? 'Couper la musique' : 'Lancer la musique'}
      >
        <svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M9 18V5l12-2v13" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" /><circle cx="6" cy="18" r="3" /><circle cx="18" cy="16" r="3" /></svg>
        {!playing && <span className="music-off" aria-hidden="true" />}
        {playing && <span className="music-bars" aria-hidden="true"><i /><i /><i /></span>}
      </button>
    </>
  )
}
