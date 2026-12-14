import { useCallback, useEffect, useRef, useState } from 'react'
import { Heart } from 'lucide-react'
import { IMG } from '../assets/images'
import './New.css'

/* Scroll ga kelganda bir marta animatsiya ishga tushadi */
function useReveal() {
  const ref = useRef(null)
  const [seen, setSeen] = useState(false)

  useEffect(() => {
    const el = ref.current
    if (!el || !('IntersectionObserver' in window)) {
      setSeen(true)
      return
    }
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setSeen(true)
          io.disconnect()
        }
      },
      { threshold: 0.15 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return [ref, seen]
}

/* ---------- SVG rasmlar (xohlasangiz item.img orqali PNG bilan almashtiring) ---------- */
function Wreath() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <circle cx="50" cy="46" r="30" fill="none" stroke="#2c7a3a" strokeWidth="17" />
      <circle cx="50" cy="46" r="30" fill="none" stroke="#49b258" strokeWidth="9" strokeDasharray="7 6" />
      {Array.from({ length: 10 }, (_, i) => {
        const a = (i * Math.PI * 2) / 10
        return (
          <circle
            key={i}
            cx={50 + 30 * Math.cos(a)}
            cy={46 + 30 * Math.sin(a)}
            r="3"
            fill={i % 2 ? '#ffc857' : '#e8434f'}
          />
        )
      })}
      <path d="M50 76 L36 94 L46 90 L50 78Z" fill="#d62839" />
      <path d="M50 76 L64 94 L54 90 L50 78Z" fill="#d62839" />
      <ellipse cx="42" cy="75" rx="9" ry="5.5" fill="#e8434f" transform="rotate(-20 42 75)" />
      <ellipse cx="58" cy="75" rx="9" ry="5.5" fill="#e8434f" transform="rotate(20 58 75)" />
      <circle cx="50" cy="76" r="4" fill="#b8233a" />
    </svg>
  )
}

function Reindeer() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="#8a5a2b" strokeWidth="5" strokeLinecap="round">
        <line x1="34" y1="70" x2="32" y2="90" />
        <line x1="44" y1="72" x2="44" y2="90" />
        <line x1="58" y1="72" x2="58" y2="90" />
        <line x1="68" y1="70" x2="70" y2="90" />
      </g>
      <path d="M26 60 Q20 56 22 50" stroke="#b9703f" strokeWidth="5" fill="none" strokeLinecap="round" />
      <ellipse cx="50" cy="64" rx="24" ry="14" fill="#b9703f" />
      <path d="M62 56 Q70 40 72 34" stroke="#b9703f" strokeWidth="12" strokeLinecap="round" fill="none" />
      <path
        d="M70 22 L66 8 M66 8 L58 8 M68 15 L62 14 M76 22 L80 8 M80 8 L88 9 M78 15 L84 14"
        stroke="#8a5a2b"
        strokeWidth="3"
        strokeLinecap="round"
        fill="none"
      />
      <ellipse cx="65" cy="25" rx="4" ry="6" fill="#b9703f" transform="rotate(-30 65 25)" />
      <circle cx="74" cy="32" r="11" fill="#c9804d" />
      <ellipse cx="82" cy="37" rx="7" ry="5" fill="#d9966a" />
      <circle cx="87" cy="36" r="3.2" fill="#e8372f" />
      <circle cx="76" cy="28" r="1.8" fill="#2b1a10" />
      <rect x="38" y="44" width="16" height="14" rx="2" fill="#d62839" />
      <rect x="45" y="44" width="2.5" height="14" fill="#ffc857" />
      <rect x="38" y="50" width="16" height="2.5" fill="#ffc857" />
    </svg>
  )
}

function SnowGlobe() {
  const flakes = [
    [36, 34, 0],
    [60, 30, -0.6],
    [48, 24, -1.2],
    [70, 46, -1.8],
    [30, 52, -0.9],
    [58, 44, -2.1],
  ]
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <defs>
        <radialGradient id="newGlobeGrad" cx="40%" cy="35%" r="70%">
          <stop offset="0" stopColor="#5b86d6" />
          <stop offset="1" stopColor="#1b3470" />
        </radialGradient>
      </defs>
      <rect x="26" y="78" width="48" height="14" rx="5" fill="#8a4b2a" />
      <rect x="26" y="78" width="48" height="4" rx="2" fill="#a8603a" />
      <circle cx="50" cy="48" r="34" fill="url(#newGlobeGrad)" />
      <ellipse cx="50" cy="73" rx="24" ry="7" fill="#f4f7ff" />
      <rect x="40" y="56" width="20" height="16" fill="#c9553a" />
      <polygon points="37,56 50,44 63,56" fill="#7a3a2a" />
      <rect x="47" y="63" width="6" height="9" fill="#ffd35c" />
      {flakes.map(([cx, cy, d], i) => (
        <circle
          key={i}
          className="new__flake"
          cx={cx}
          cy={cy}
          r="1.6"
          fill="#fff"
          style={{ animationDelay: `${d}s` }}
        />
      ))}
      <path d="M28 36 Q32 24 44 19" stroke="#fff" strokeWidth="3" strokeLinecap="round" fill="none" opacity="0.45" />
    </svg>
  )
}

const ITEMS = [
  { id: 'wreath', name: 'Christmas Wreath', price: 18, Art: Wreath },
  { id: 'reindeer', name: 'Reindeer', price: 95, Art: Reindeer },
  { id: 'globe', name: 'Snow globe', price: 20, Art: SnowGlobe },
  { id: 'bell', name: 'Jingle Bell', price: 9, img: IMG.bell },
  { id: 'socks', name: 'Warm Socks', price: 14, img: IMG.socks },
  { id: 'gift', name: 'Gift Box', price: 30, img: IMG.gift },
]

export default function NewGifts() {
  const [ref, seen] = useReveal()
  const [liked, setLiked] = useState(() => new Set())

  const trackRef = useRef(null)
  const pageRef = useRef(0)
  const pagesRef = useRef(1)
  const [page, setPage] = useState(0)
  const [pages, setPages] = useState(1)
  const [paused, setPaused] = useState(false)

  const toggleLike = (id) =>
    setLiked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  const measure = useCallback(() => {
    const el = trackRef.current
    if (!el) return
    const count = Math.max(1, Math.ceil(el.scrollWidth / el.clientWidth - 0.01))
    pagesRef.current = count
    setPages(count)
  }, [])

  useEffect(() => {
    measure()
    window.addEventListener('resize', measure)
    return () => window.removeEventListener('resize', measure)
  }, [measure])

  const goTo = useCallback((p) => {
    const el = trackRef.current
    if (!el) return
    el.scrollTo({ left: p * el.clientWidth, behavior: 'smooth' })
  }, [])

  const onScroll = () => {
    const el = trackRef.current
    if (!el) return
    const atEnd = el.scrollLeft + el.clientWidth >= el.scrollWidth - 3
    const p = atEnd ? pagesRef.current - 1 : Math.round(el.scrollLeft / el.clientWidth)
    pageRef.current = p
    setPage(p)
  }

  /* Avtomatik aylanish (sichqoncha ustida to'xtaydi) */
  useEffect(() => {
    if (paused || pages < 2) return
    if (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches) return
    const id = setInterval(() => goTo((pageRef.current + 1) % pagesRef.current), 4200)
    return () => clearInterval(id)
  }, [paused, pages, goTo])

  return (
    <section
      id="new"
      ref={ref}
      className={`section new ${seen ? 'is-visible' : ''}`}
    >
      <div className="container">
        <h2 className="new__heading">New Gifts</h2>

        <div
          className="new__carousel"
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          onTouchStart={() => setPaused(true)}
        >
          <ul className="new__track" ref={trackRef} onScroll={onScroll}>
            {ITEMS.map((item, i) => {
              const isLiked = liked.has(item.id)
              return (
                <li key={item.id} className="new__slide">
                  <article className="new__card" style={{ '--i': i % 3 }}>
                    <div className="new__top">
                      <div className="new__art" style={{ '--d': `${-i * 0.7}s` }}>
                        {item.img ? (
                          <img src={item.img} alt={item.name} draggable="false" />
                        ) : (
                          <item.Art />
                        )}
                      </div>
                    </div>

                    <strong className="new__price">${item.price}</strong>
                    <span className="new__name">{item.name}</span>

                    <button
                      type="button"
                      className={`new__like ${isLiked ? 'is-liked' : ''}`}
                      aria-pressed={isLiked}
                      aria-label={`${isLiked ? 'Remove' : 'Add'} ${item.name} ${isLiked ? 'from' : 'to'} favorites`}
                      onClick={() => toggleLike(item.id)}
                    >
                      <Heart size={15} fill={isLiked ? 'currentColor' : 'none'} />
                    </button>
                  </article>
                </li>
              )
            })}
          </ul>
        </div>

        {pages > 1 && (
          <div className="new__dots" role="tablist" aria-label="Gift pages">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                role="tab"
                aria-selected={i === page}
                aria-label={`Page ${i + 1}`}
                className={`new__dot ${i === page ? 'is-active' : ''}`}
                onClick={() => goTo(i)}
              />
            ))}
          </div>
        )}
      </div>
    </section>
  )
}