import { useEffect, useRef, useState } from 'react'
import { Heart, Send } from 'lucide-react'
import './Wishes.css'

/*
  Xabar Netlify Function orqali Telegram ga yuboriladi.
  Bot token va chat id brauzerga CHIQMAYDI — ular Netlify Environment variables da turadi:
    TELEGRAM_BOT_TOKEN
    TELEGRAM_CHAT_ID
  (funksiya: netlify/functions/send-wish.mjs)
*/
const ENDPOINT = '../../.netlify/functions/send-wish'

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

function Envelope({ open }) {
  return (
    <svg
      className={`wishes__envelope ${open ? 'is-open' : ''}`}
      viewBox="0 0 300 250"
      role="img"
      aria-label="Christmas envelope"
    >
      <ellipse className="wishes__env-shadow" cx="150" cy="236" rx="96" ry="9" fill="rgba(0,0,0,0.38)" />

      <g className="wishes__env">
        {/* Orqa tomon */}
        <rect x="30" y="60" width="240" height="150" rx="6" fill="#d99a33" />

        {/* Xat */}
        <g className="wishes__letter">
          <rect x="52" y="74" width="196" height="120" rx="6" fill="#fff7e6" />
          <path
            d="M72 102h110M72 122h140M72 142h92"
            stroke="#e6c88f"
            strokeWidth="5"
            strokeLinecap="round"
          />
        </g>

        {/* Yon uchburchaklar */}
        <polygon points="30,60 150,140 30,210" fill="#c98a28" />
        <polygon points="270,60 150,140 270,210" fill="#c98a28" />

        {/* Pastki qopqoq */}
        <polygon
          points="30,210 150,118 270,210"
          fill="#d62f45"
          stroke="#d62f45"
          strokeWidth="4"
          strokeLinejoin="round"
        />
        <text x="150" y="192" textAnchor="middle" className="wishes__script" fontSize="24" fill="#fff">
          Merry Christmas
        </text>

        {/* Yuqori qopqoq (ochiladi) */}
        <g className="wishes__flap">
          <polygon
            className="wishes__flap-shape"
            points="30,60 270,60 150,150"
            fill="#e23a50"
            stroke="#e23a50"
            strokeWidth="4"
            strokeLinejoin="round"
          />
          <g className="wishes__flap-text" fill="#fff" textAnchor="middle">
            <text x="150" y="98" className="wishes__script" fontSize="28">
              25
            </text>
            <text x="150" y="116" className="wishes__script" fontSize="14">
              December
            </text>
          </g>
        </g>
      </g>
    </svg>
  )
}

export default function Wishes() {
  const [ref, seen] = useReveal()
  const [text, setText] = useState('')
  const [status, setStatus] = useState('idle') // idle | sending | sent | error
  const [hover, setHover] = useState(false)

  const open = hover || status === 'sending' || status === 'sent'

  const submit = async (e) => {
    e.preventDefault()
    const message = text.trim()
    if (!message || status === 'sending') return

    setStatus('sending')
    try {
      const res = await fetch(ENDPOINT, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ message }),
      })
      const data = await res.json().catch(() => ({}))
      if (!res.ok || !data.ok) throw new Error(data.error || 'Request failed')

      setText('')
      setStatus('sent')
    } catch {
      setStatus('error')
    }
  }

  const writeAnother = () => setStatus('idle')

  return (
    <section
      id="wishes"
      ref={ref}
      className={`section wishes ${seen ? 'is-visible' : ''}`}
    >
      <div className="container">
        <div className="wishes__panel">
          {/* ---------- Forma ---------- */}
          <div className="wishes__content">
            <h2 className="wishes__title">Send Good Wishes!</h2>

            {status === 'sent' ? (
              <div className="wishes__done" role="status" aria-live="polite">
                <svg className="wishes__check" viewBox="0 0 52 52" aria-hidden="true">
                  <circle className="wishes__check-circle" cx="26" cy="26" r="24" />
                  <path className="wishes__check-mark" d="M15 27 l8 8 l15 -17" />
                </svg>
                <p className="wishes__done-title">Your message already sent!</p>
                <p className="wishes__done-text">
                  Thank you for your good wishes <Heart size={13} fill="currentColor" className="wishes__done-heart" />
                </p>
                <button type="button" className="wishes__again" onClick={writeAnother}>
                  Write another
                </button>
              </div>
            ) : (
              <form className="wishes__form" onSubmit={submit}>
                <input
                  className="wishes__input"
                  type="text"
                  name="message"
                  placeholder="Write your message"
                  maxLength={500}
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value)
                    if (status === 'error') setStatus('idle')
                  }}
                  disabled={status === 'sending'}
                  aria-label="Your message"
                  autoComplete="off"
                />

                <button
                  type="submit"
                  className="wishes__btn"
                  disabled={status === 'sending' || !text.trim()}
                >
                  {status === 'sending' ? (
                    <>
                      <span className="wishes__spinner" aria-hidden="true" />
                      <span>Sending...</span>
                    </>
                  ) : (
                    <>
                      <span>Send Message</span>
                      <Send size={15} className="wishes__btn-icon" />
                    </>
                  )}
                </button>

                {status === 'error' && (
                  <p className="wishes__error" role="alert">
                    Something went wrong. Please try again.
                  </p>
                )}
              </form>
            )}
          </div>

          {/* ---------- Konvert ---------- */}
          <div
            className="wishes__visual"
            onMouseEnter={() => setHover(true)}
            onMouseLeave={() => setHover(false)}
            onClick={() => setHover((h) => !h)}
          >
            <div className="wishes__glow" />
            <Envelope open={open} />

            {status === 'sent' && (
              <div className="wishes__burst" aria-hidden="true">
                {Array.from({ length: 10 }, (_, i) => {
                  const angle = (i / 10) * Math.PI * 2
                  const r = 110 + (i % 3) * 30
                  return (
                    <Heart
                      key={i}
                      size={14 + (i % 3) * 4}
                      fill="currentColor"
                      className={`wishes__burst-heart ${i % 2 ? 'is-gold' : ''}`}
                      style={{
                        '--dx': `${Math.cos(angle) * r}px`,
                        '--dy': `${Math.sin(angle) * r - 20}px`,
                        animationDelay: `${i * 0.04}s`,
                      }}
                    />
                  )
                })}
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  )
}