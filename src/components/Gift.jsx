import { useEffect, useRef, useState } from 'react'
import { Heart } from 'lucide-react'
import { IMG } from '../assets/images'
import './Gift.css'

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
function Gingerbread() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="#d9694a" strokeWidth="11" strokeLinecap="round">
        <line x1="40" y1="46" x2="22" y2="58" />
        <line x1="60" y1="46" x2="78" y2="58" />
        <line x1="44" y1="66" x2="36" y2="88" />
        <line x1="56" y1="66" x2="64" y2="88" />
      </g>
      <rect x="37" y="38" width="26" height="34" rx="11" fill="#d9694a" />
      <circle cx="50" cy="26" r="15" fill="#e07a58" />
      <circle cx="44" cy="24" r="2" fill="#fff" />
      <circle cx="56" cy="24" r="2" fill="#fff" />
      <path d="M44 31 Q50 36 56 31" stroke="#fff" strokeWidth="2" fill="none" strokeLinecap="round" />
      <circle cx="50" cy="50" r="2.4" fill="#fff" />
      <circle cx="50" cy="59" r="2.4" fill="#fff" />
      <path
        d="M16 58 l4 -2 l3 3 M84 58 l-4 -2 l-3 3 M32 86 l4 -2 M68 86 l-4 -2"
        stroke="#fff"
        strokeWidth="2"
        fill="none"
        strokeLinecap="round"
      />
    </svg>
  )
}

function SantaHat() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d="M20 72 Q22 30 60 26 Q76 25 80 42 Q82 58 84 72 Z" fill="#e8434f" />
      <path d="M30 60 Q34 38 56 32" stroke="#f5707a" strokeWidth="4" fill="none" strokeLinecap="round" opacity="0.7" />
      <rect x="14" y="66" width="76" height="20" rx="10" fill="#ffffff" />
      <circle cx="74" cy="22" r="9" fill="#ffffff" />
      <polygon
        points="52,69 54.6,74.6 60.7,75.3 56.2,79.4 57.4,85.4 52,82.4 46.6,85.4 47.8,79.4 43.3,75.3 49.4,74.6"
        fill="#ffc857"
      />
    </svg>
  )
}

function CandyStick() {
  const d = 'M38 92 L38 38 Q38 14 58 14 Q78 14 78 36'
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <path d={d} stroke="#ffffff" strokeWidth="13" strokeLinecap="round" fill="none" />
      <path d={d} stroke="#e8434f" strokeWidth="13" fill="none" strokeDasharray="7 11" />
      <ellipse cx="28" cy="70" rx="11" ry="7" fill="#3fa34d" transform="rotate(-24 28 70)" />
      <ellipse cx="48" cy="70" rx="11" ry="7" fill="#58bd62" transform="rotate(24 48 70)" />
      <circle cx="38" cy="71" r="4" fill="#2f8a3b" />
    </svg>
  )
}

function Snowman() {
  return (
    <svg viewBox="0 0 100 100" aria-hidden="true">
      <g stroke="#d62839" strokeWidth="4" strokeLinecap="round">
        <line x1="30" y1="62" x2="12" y2="52" />
        <line x1="70" y1="62" x2="88" y2="52" />
      </g>
      <circle cx="50" cy="72" r="22" fill="#f4dbe9" />
      <circle cx="50" cy="42" r="16" fill="#fbeef5" />
      <path d="M36 32 Q50 6 64 32 Z" fill="#e8434f" />
      <rect x="34" y="29" width="32" height="7" rx="3.5" fill="#ffffff" />
      <circle cx="50" cy="9" r="4.5" fill="#ffffff" />
      <circle cx="44" cy="42" r="1.9" fill="#333" />
      <circle cx="56" cy="42" r="1.9" fill="#333" />
      <polygon points="50,45 61,47.5 50,50" fill="#ff9a3c" />
      <rect x="35" y="55" width="30" height="7" rx="3.5" fill="#d62839" />
      <circle cx="50" cy="70" r="2.2" fill="#d62839" />
      <circle cx="50" cy="80" r="2.2" fill="#d62839" />
    </svg>
  )
}

const ITEMS = [
  { id: 'gingerbread', name: 'Gingerbread', price: 15, Art: Gingerbread },
  { id: 'hat', name: 'Santa Claus Hat', price: 22, Art: SantaHat },
  { id: 'candy', name: 'Candy Stick', price: 12, Art: CandyStick },
  { id: 'tree', name: 'Christmas Tree', price: 48, img: IMG.tree },
  { id: 'snowman', name: 'Snowman', price: 35, Art: Snowman },
]

export default function Gift() {
  const [ref, seen] = useReveal()
  const [liked, setLiked] = useState(() => new Set())

  const toggleLike = (id) =>
    setLiked((prev) => {
      const next = new Set(prev)
      next.has(id) ? next.delete(id) : next.add(id)
      return next
    })

  return (
    <section
      id="gifts"
      ref={ref}
      className={`section gift ${seen ? 'is-visible' : ''}`}
    >
      <div className="container">
        <h2 className="gift__heading">Share A Gift</h2>

        <ul className="gift__grid">
          {ITEMS.map((item, i) => {
            const isLiked = liked.has(item.id)
            return (
              <li key={item.id} className="gift__card" style={{ '--i': i }}>
                <button
                  type="button"
                  className={`gift__like ${isLiked ? 'is-liked' : ''}`}
                  aria-pressed={isLiked}
                  aria-label={`${isLiked ? 'Remove' : 'Add'} ${item.name} ${isLiked ? 'from' : 'to'} favorites`}
                  onClick={() => toggleLike(item.id)}
                >
                  <Heart size={15} fill={isLiked ? 'currentColor' : 'none'} />
                </button>

                <div className="gift__art" style={{ '--d': `${-i * 0.8}s` }}>
                  {item.img ? (
                    <img src={item.img} alt={item.name} draggable="false" />
                  ) : (
                    <item.Art />
                  )}
                </div>

                <strong className="gift__price">${item.price}</strong>
                <span className="gift__name">{item.name}</span>
              </li>
            )
          })}
        </ul>
      </div>
    </section>
  )
}