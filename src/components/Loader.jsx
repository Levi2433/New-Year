import { useEffect, useState } from 'react'
import './Loader.css'

const MIN_TIME = 2000
const MAX_TIME = 8000

const wait = (ms) => new Promise((resolve) => setTimeout(resolve, ms))

const loadImage = (img) =>
  img.complete
    ? Promise.resolve()
    : new Promise((resolve) => {
        img.addEventListener('load', resolve, { once: true })
        img.addEventListener('error', resolve, { once: true })
      })

export default function Loader() {
  const [done, setDone] = useState(false)
  const [hidden, setHidden] = useState(false)

  useEffect(() => {
    let active = true
    document.body.style.overflow = 'hidden'

    const images = [...document.images].filter((img) => img.loading !== 'lazy')
    const assets = Promise.all([document.fonts.ready, ...images.map(loadImage)])

    Promise.all([wait(MIN_TIME), Promise.race([assets, wait(MAX_TIME)])]).then(() => {
      if (!active) return
      setDone(true)
      document.body.style.overflow = ''
    })

    return () => {
      active = false
      document.body.style.overflow = ''
    }
  }, [])

  if (hidden) return null

  return (
    <div
      className={`loader ${done ? 'loader--done' : ''}`}
      role="status"
      aria-label="Loading"
      onTransitionEnd={(e) => done && e.target === e.currentTarget && setHidden(true)}
    >
      {Array.from({ length: 30 }, (_, i) => (
        <i
          key={i}
          className="loader__snow"
          style={{
            left: `${(i * 37) % 100}%`,
            width: 3 + (i % 4) * 2,
            height: 3 + (i % 4) * 2,
            animationDuration: `${4 + (i % 5)}s`,
            animationDelay: `-${(i * 0.7) % 6}s`,
          }}
        />
      ))}

      <div className="loader__stage">
        <div className="loader__orbit">
          <span />
        </div>
        <div className="loader__jump">
          <div className="loader-gift">
            {['front', 'back', 'left', 'right', 'bottom'].map((side) => (
              <div key={side} className={`loader-gift__face loader-gift__${side}`} />
            ))}
            <div className="loader-gift__lid">
              {['front', 'back', 'left', 'right', 'top'].map((side) => (
                <div key={side} className={`loader-gift__face loader-lid__${side}`} />
              ))}
              <div className="loader-gift__bow">
                <span />
                <span />
              </div>
            </div>
          </div>
        </div>
        <div className="loader__shadow" />
      </div>

      <p className="loader__text">
        {[...'Merry Christmas'].map((char, i) => (
          <span key={i} style={{ animationDelay: `${i * 0.08}s` }}>
            {char === ' ' ? '\u00a0' : char}
          </span>
        ))}
      </p>
    </div>
  )
}