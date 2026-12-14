import { useEffect, useRef, useState } from 'react'
import { BellRing, Gift, Heart, Snowflake } from 'lucide-react'
import { IMG } from '../assets/images'
import './Celebrate.css'

const ITEMS = [
  {
    key: 'gifts',
    title: 'Surprise gifts',
    text: 'They are the best gifts there is.',
    img: IMG.gift,
    Icon: Gift,
  },
  {
    key: 'ornaments',
    title: 'Ornaments',
    text: 'Give a moment to decorate',
    img: IMG.bell,
    Icon: BellRing,
  },
  {
    key: 'love',
    title: 'Lots of love',
    text: 'Give away feelings that last forever',
    img: IMG.socks,
    Icon: Heart,
  },
]

export default function Celebrate() {
  const sectionRef = useRef(null)
  const [visible, setVisible] = useState(false)

  // Bo'lim ko'ringanda kartalar ketma-ket paydo bo'ladi
  useEffect(() => {
    const el = sectionRef.current
    if (!el) return undefined

    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setVisible(true)
          io.disconnect()
        }
      },
      { threshold: 0.25 },
    )
    io.observe(el)
    return () => io.disconnect()
  }, [])

  return (
    <section
      id="celebrate"
      ref={sectionRef}
      className={`section celebrate ${visible ? 'celebrate--visible' : ''}`}
    >
      <div className="container">
        <header className="celebrate__head">
          <div className="celebrate__ornament" aria-hidden="true">
            <span />
            <Snowflake size={20} />
            <span />
          </div>
          <h2 className="celebrate__title">
            Start Giving This
            <br />
            Christmas
          </h2>
        </header>

        <ul className="celebrate__grid">
          {ITEMS.map(({ key, title, text, img, Icon }) => (
            <li key={key} className={`celebrate__card celebrate__card--${key}`}>
              <span className="celebrate__badge" aria-hidden="true">
                <Icon size={15} />
              </span>
              <div className="celebrate__img-wrap">
                <img className="celebrate__img" src={img} alt="" draggable="false" />
              </div>
              <h3 className="celebrate__card-title">{title}</h3>
              <p className="celebrate__card-text">{text}</p>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}