import { useEffect, useRef, useState } from 'react'
import Santa from '../assets/santa.png'
import './Footer.css'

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

/* Osilgan shar */
function Ornament({ className, body, stripe, flake }) {
  return (
    <svg className={`footer__orn ${className}`} viewBox="0 0 80 112" aria-hidden="true">
      <circle cx="40" cy="7" r="5" fill="none" stroke="#c9a24a" strokeWidth="2" />
      <rect x="29" y="11" width="22" height="13" rx="3" fill="#d9b45f" />
      <circle cx="40" cy="68" r="38" fill={body} />
      {stripe && (
        <>
          <path d="M3 62 Q40 82 77 62 L77 72 Q40 92 3 72 Z" fill={stripe} />
        </>
      )}
      {flake && (
        <g stroke="#fff" strokeWidth="3" strokeLinecap="round">
          <line x1="40" y1="52" x2="40" y2="82" />
          <line x1="27" y1="59" x2="53" y2="75" />
          <line x1="53" y1="59" x2="27" y2="75" />
          <circle cx="40" cy="67" r="3.5" fill="#fff" stroke="none" />
        </g>
      )}
      <ellipse cx="26" cy="50" rx="8" ry="15" fill="#fff" opacity="0.28" transform="rotate(25 26 50)" />
    </svg>
  )
}

function PlayIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" aria-hidden="true">
      <path d="M3 2.5v19L13 12z" fill="#00d3ff" />
      <path d="M3 2.5L16.5 10 13 12z" fill="#00f076" />
      <path d="M3 21.5L16.5 14 13 12z" fill="#ff3a44" />
      <path d="M16.5 10l4 2-4 2-3.5-2z" fill="#ffd400" />
    </svg>
  )
}

function AppleIcon() {
  return (
    <svg viewBox="0 0 24 24" width="20" height="20" fill="#fff" aria-hidden="true">
      <path d="M16.5 12.6c0-2.2 1.8-3.2 1.9-3.3-1-1.5-2.6-1.7-3.2-1.7-1.4-.1-2.6.8-3.3.8s-1.7-.8-2.8-.7c-1.4 0-2.8.9-3.5 2.1-1.5 2.6-.4 6.5 1.1 8.6.7 1 1.6 2.2 2.7 2.1 1.1 0 1.5-.7 2.8-.7s1.7.7 2.8.7 1.9-1 2.6-2.1c.8-1.2 1.1-2.3 1.2-2.4-.1 0-2.3-.9-2.3-3.4zM14.4 6.1c.6-.7 1-1.7.9-2.7-.9 0-1.9.6-2.5 1.3-.6.6-1 1.6-.9 2.6.9.1 1.9-.5 2.5-1.2z" />
    </svg>
  )
}

const COLUMNS = [
  { title: 'Our Services', links: ['Pricing', 'Discounts', 'Shipping mode'] },
  { title: 'Support', links: ['FAQs', 'Support center', 'Contact Us'] },
]

export default function Footer() {
  const [ref, seen] = useReveal()

  return (
    <footer ref={ref} className={`footer ${seen ? 'is-visible' : ''}`}>
      <Ornament className="footer__orn--green" body="#4b9a4a" flake />
      <Ornament className="footer__orn--red" body="#d62f45" stripe="#49a84f" />

      <div className="container">
        <div className="footer__grid">
          <div className="footer__col footer__brand" style={{ '--i': 0 }}>
            <a href="#home" className="footer__logo">
              <img src={Santa} alt="" draggable="false" />
              <span>Christmas</span>
            </a>
            <p>This Christmas give a lot of love</p>
          </div>

          {COLUMNS.map((col, i) => (
            <nav key={col.title} className="footer__col" style={{ '--i': i + 1 }} aria-label={col.title}>
              <h3>{col.title}</h3>
              <ul>
                {col.links.map((link) => (
                  <li key={link}>
                    <a href="#" className="footer__link">
                      {link}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="footer__col" style={{ '--i': 3 }}>
            <h3>Available On</h3>
            <div className="footer__stores">
              <a href="#" className="footer__store" aria-label="Get it on Google Play">
                <PlayIcon />
                <span>
                  <small>GET IT ON</small>
                  <b>Google Play</b>
                </span>
              </a>
              <a href="#" className="footer__store" aria-label="Download on the App Store">
                <AppleIcon />
                <span>
                  <small>Download on the</small>
                  <b>App Store</b>
                </span>
              </a>
            </div>
          </div>
        </div>

        <p className="footer__copy">© {new Date().getFullYear()} Christmas. All rights reserved.</p>
      </div>
    </footer>
  )
}