import { useEffect, useRef, useState } from 'react'
import { ArrowRight, Heart, Sparkles, Star } from 'lucide-react'
import './Love.css'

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
      { threshold: 0.2 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return [ref, seen]
}

/* SVG sovg'a qutisi */
function Box({ x, y, w, h, body, ribbon = '#d62839', delay = 0 }) {
  const cx = x + w / 2
  return (
    <g className="love__gift" style={{ animationDelay: `${delay}s` }}>
      <rect x={x} y={y} width={w} height={h} rx="2" fill={body} />
      <rect x={cx - 3} y={y} width="6" height={h} fill={ribbon} />
      <rect x={x} y={y + h * 0.36} width={w} height="6" fill={ribbon} />
      <ellipse cx={cx - 6} cy={y - 3} rx="7" ry="4.5" fill={ribbon} />
      <ellipse cx={cx + 6} cy={y - 3} rx="7" ry="4.5" fill={ribbon} />
      <circle cx={cx} cy={y - 1} r="3" fill={ribbon} />
    </g>
  )
}

/* Paypoq (kamin ustida osilgan) */
function Stocking({ cx, delay }) {
  return (
    <g transform={`translate(${cx} 70)`}>
      <g className="love__stocking" style={{ animationDelay: `${delay}s` }}>
        <rect x="-9" y="-2" width="18" height="9" rx="3" fill="#ffffff" />
        <path
          d="M-8 7 H8 V27 Q8 37 -2 41 L-14 47 Q-22 45 -18 37 L-8 29 Z"
          fill="#d62839"
        />
      </g>
    </g>
  )
}

function Fireplace() {
  return (
    <svg
      className="love__svg"
      viewBox="0 0 320 300"
      role="img"
      aria-label="Christmas fireplace"
    >
      <defs>
        <pattern id="loveBrick" width="32" height="20" patternUnits="userSpaceOnUse">
          <rect width="32" height="20" fill="#e4733d" />
          <path
            d="M0 0H32M0 10H32M0 20H32M16 0V10M0 10V20M32 10V20"
            stroke="#b9482a"
            strokeWidth="1.5"
            fill="none"
          />
        </pattern>
        <radialGradient id="loveFireGlow" cx="50%" cy="60%" r="55%">
          <stop offset="0%" stopColor="#ff9a3c" stopOpacity="0.75" />
          <stop offset="100%" stopColor="#ff9a3c" stopOpacity="0" />
        </radialGradient>
      </defs>

      {/* Kamin tanasi */}
      <rect x="64" y="70" width="192" height="150" fill="url(#loveBrick)" />
      <rect x="64" y="70" width="192" height="150" fill="none" stroke="#b9482a" strokeWidth="2" />

      {/* Olov joyi */}
      <rect x="104" y="96" width="112" height="124" rx="4" fill="#2a0d0d" />
      <circle className="love__fire-glow" cx="160" cy="170" r="70" fill="url(#loveFireGlow)" />

      {/* Alanga */}
      <path
        className="love__flame love__flame--1"
        d="M160 206 C128 206 120 172 138 148 C142 162 150 164 152 156 C154 140 160 130 160 116 C176 136 196 162 190 186 C188 198 176 206 160 206Z"
        fill="#e8372f"
      />
      <path
        className="love__flame love__flame--2"
        d="M160 206 C142 206 138 186 148 170 C152 178 158 178 160 170 C168 180 178 190 172 198 C170 204 166 206 160 206Z"
        fill="#ff8a2b"
      />
      <path
        className="love__flame love__flame--3"
        d="M160 206 C150 206 148 196 154 188 C158 192 162 192 164 186 C170 194 170 206 160 206Z"
        fill="#ffd35c"
      />

      {/* Uchqunlar */}
      <circle className="love__ember love__ember--1" cx="146" cy="150" r="2" fill="#ffd35c" />
      <circle className="love__ember love__ember--2" cx="172" cy="146" r="1.8" fill="#ff9a3c" />
      <circle className="love__ember love__ember--3" cx="160" cy="140" r="1.5" fill="#ffd35c" />
      <circle className="love__ember love__ember--4" cx="182" cy="156" r="1.6" fill="#ff9a3c" />

      {/* O'tinlar */}
      <rect x="116" y="198" width="88" height="12" rx="6" fill="#6b3a22" />
      <rect x="126" y="190" width="68" height="11" rx="5.5" fill="#85492a" transform="rotate(-6 160 196)" />

      {/* Tokcha (mantel) */}
      <rect x="48" y="48" width="224" height="24" rx="5" fill="#6f5e5e" />
      <rect x="48" y="48" width="224" height="7" rx="3.5" fill="#8f7c7c" />

      {/* Poydevor */}
      <rect x="46" y="220" width="228" height="20" rx="4" fill="#5a4a4a" />
      <rect x="46" y="220" width="228" height="5" rx="2.5" fill="#6f5e5e" />

      {/* Tokcha ustidagi sovg'alar */}
      <Box x={70} y={14} w={46} h={34} body="#e8b84a" delay={0} />
      <Box x={124} y={26} w={30} h={22} body="#3fa34d" delay={-0.8} />
      <Box x={196} y={14} w={46} h={34} body="#e8b84a" delay={-1.6} />

      {/* Paypoqlar */}
      <Stocking cx={92} delay={0} />
      <Stocking cx={126} delay={-0.5} />
      <Stocking cx={160} delay={-1} />
      <Stocking cx={194} delay={-1.5} />
      <Stocking cx={228} delay={-2} />

      {/* Yon tomondagi sovg'alar */}
      <Box x={14} y={184} w={52} h={54} body="#f1ecec" delay={-0.4} />
      <Box x={256} y={170} w={46} h={68} body="#f1ecec" delay={-1.2} />
    </svg>
  )
}

export default function Love() {
  const [ref, seen] = useReveal()
  const [hearts, setHearts] = useState([])
  const [sent, setSent] = useState(false)
  const timers = useRef([])

  useEffect(() => () => timers.current.forEach(clearTimeout), [])

  const sendWish = () => {
    const stamp = Date.now()
    const batch = Array.from({ length: 9 }, (_, i) => ({
      id: `${stamp}-${i}`,
      batch: stamp,
      dx: (Math.random() - 0.5) * 180,
      dy: -(70 + Math.random() * 100),
      size: 14 + Math.random() * 14,
      delay: i * 0.05,
    }))
    setHearts((h) => [...h, ...batch])
    setSent(true)

    timers.current.push(
      setTimeout(() => setHearts((h) => h.filter((x) => x.batch !== stamp)), 1800),
      setTimeout(() => setSent(false), 2200),
    )
  }

  return (
    <section
      id="celebrate"
      ref={ref}
      className={`section love ${seen ? 'is-visible' : ''}`}
    >
      <div className="container love__inner">
        {/* ---------- Matn ---------- */}
        <div className="love__content">
          <h2 className="love__title">Celebrate With A Lot Of Love</h2>

          <p className="love__text">
            In this holidays, celebrate with much love and peace, offering many blessings
            to our loved ones, friends and neighbors, wishing them a good Christmas message.
          </p>

          <div className="love__action">
            <button type="button" className="love__btn" onClick={sendWish}>
              <span>{sent ? 'Wishes sent!' : 'Send Good Wishes'}</span>
              <ArrowRight size={17} className="love__btn-icon" />
            </button>

            {hearts.map((h) => (
              <Heart
                key={h.id}
                className="love__heart"
                fill="currentColor"
                size={h.size}
                style={{
                  '--dx': `${h.dx}px`,
                  '--dy': `${h.dy}px`,
                  animationDelay: `${h.delay}s`,
                }}
              />
            ))}
          </div>
        </div>

        {/* ---------- Kamin ---------- */}
        <div className="love__visual">
          <div className="love__glow" />
          <Sparkles className="love__sparkle love__sparkle--1" size={20} />
          <Star className="love__sparkle love__sparkle--2" size={16} />
          <Sparkles className="love__sparkle love__sparkle--3" size={18} />
          <Fireplace />
        </div>
      </div>
    </section>
  )
}