import { useEffect, useState } from 'react'
import { ArrowRight, Gift, Sparkles, Star } from 'lucide-react'
import { IMG } from '../assets/images'
import './Hero.css'
import Santa from '../assets/santa.png'

function getTimeLeft() {
  const now = new Date()
  const isToday = now.getMonth() === 11 && now.getDate() === 25
  let target = new Date(now.getFullYear(), 11, 25, 0, 0, 0)
  if (now > target) target = new Date(now.getFullYear() + 1, 11, 25, 0, 0, 0)
  const diff = Math.max(target - now, 0)

  return {
    isToday,
    days: Math.floor(diff / 86400000),
    hours: Math.floor(diff / 3600000) % 24,
    mins: Math.floor(diff / 60000) % 60,
    secs: Math.floor(diff / 1000) % 60,
  }
}

const pad = (n) => String(n).padStart(2, '0')

const SPARKLES = [Sparkles, Star, Sparkles, Star, Sparkles, Star]

export default function Hero() {
  const [time, setTime] = useState(getTimeLeft)

  useEffect(() => {
    const id = setInterval(() => setTime(getTimeLeft()), 1000)
    return () => clearInterval(id)
  }, [])

  const countdown = [
    ['days', time.days],
    ['hours', time.hours],
    ['min', time.mins],
    ['sec', time.secs],
  ]

  return (
    <section id="home" className="hero">
      <div className="container hero__inner">
        {/* ---------- 3D sahna ---------- */}
        <div className="hero__visual">
          <div className="hero__glow" />
          <div className="hero__ring hero__ring--outer" />
          <div className="hero__ring hero__ring--inner" />

          {SPARKLES.map((Icon, i) => (
            <Icon key={i} className={`hero__sparkle hero__sparkle--${i + 1}`} size={18} />
          ))}

          <img className="hero__balloon hero__balloon--1" src={IMG.balloon} alt="" draggable="false" />
          <img className="hero__balloon hero__balloon--2" src={IMG.balloon} alt="" draggable="false" />
          <img className="hero__balloon hero__balloon--3" src={IMG.balloon} alt="" draggable="false" />

          <div className="hero__shadow" />
          <img className="hero__tree" src={IMG.tree} alt="Christmas tree" draggable="false" />
          <img className="hero__santa" src={Santa} alt="Santa Claus" draggable="false" />

          <img className="hero__gift hero__gift--1" src={IMG.gift} alt="" draggable="false" />
          <img className="hero__gift hero__gift--2" src={IMG.gift} alt="" draggable="false" />
          <img className="hero__gift hero__gift--3" src={IMG.gift} alt="" draggable="false" />
        </div>

        {/* ---------- Matn ---------- */}
        <div className="hero__content">
          <span className="hero__badge">
            <Gift size={15} />
            {time.isToday
              ? "It's Christmas today!"
              : `${time.days} ${time.days === 1 ? 'day' : 'days'} until Christmas`}
          </span>

          <h1 className="hero__title">Merry Christmas and Happy New Year!</h1>

          <p className="hero__text">
            Christmas and a new year is about to begin, all good wishes and successes.
          </p>

          <a href="#celebrate" className="hero__btn">
            <span>Get Started</span>
            <ArrowRight size={18} className="hero__btn-icon" />
          </a>

          <ul className="hero__countdown" aria-label="Time left until Christmas">
            {countdown.map(([label, value]) => (
              <li key={label} className="hero__time">
                <strong>{pad(value)}</strong>
                <span>{label}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}