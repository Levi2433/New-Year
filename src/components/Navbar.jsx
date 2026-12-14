import { useEffect, useState } from 'react'
import { Moon, Sun, Menu, X } from 'lucide-react'
import { IMG } from '../assets/images'
import "./Navbar.css";
import Santa from '../assets/santa.png'
const LINKS = [
  { id: 'home', label: 'Home' },
  { id: 'celebrate', label: 'Celebrate' },
  { id: 'gifts', label: 'Gifts' },
  { id: 'new', label: 'New' },
]

const BULBS = Array.from({ length: 24 })

export default function Navbar({ theme, onToggleTheme }) {
  const [scrolled, setScrolled] = useState(false)
  const [open, setOpen] = useState(false)
  const [active, setActive] = useState('home')

  // Scroll bo'lganda navbar shishasimon fon oladi
  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20)
    onScroll()
    window.addEventListener('scroll', onScroll, { passive: true })
    return () => window.removeEventListener('scroll', onScroll)
  }, [])

  // Scroll spy: qaysi bo'limdaligimizni aniqlaydi (faqat mavjud id lar uchun)
  useEffect(() => {
    const targets = LINKS.map((l) => document.getElementById(l.id)).filter(Boolean)
    if (!targets.length) return undefined

    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id)
        })
      },
      { rootMargin: '-45% 0px -50% 0px' },
    )
    targets.forEach((t) => io.observe(t))
    return () => io.disconnect()
  }, [])

  const handleLink = (id) => {
    setActive(id)
    setOpen(false)
  }

  const className = [
    'navbar',
    scrolled ? 'navbar--scrolled' : '',
    open ? 'navbar--open' : '',
  ]
    .filter(Boolean)
    .join(' ')

  return (
    <header className={className}>
      {/* Yonib-o'chib turuvchi girlyanda */}
      <div className="navbar__garland" aria-hidden="true">
        {BULBS.map((_, i) => (
          <span key={i} className="navbar__bulb" />
        ))}
      </div>

      <div className="container navbar__inner">
        <a href="#home" className="navbar__logo" onClick={() => handleLink('home')}>
          <img src={Santa} alt="" width="38" height="38" />
          <span>Christmas</span>
        </a>

        <nav className="navbar__nav" id="nav-menu" aria-label="Asosiy menyu">
          <ul className="navbar__list">
            {LINKS.map((link) => (
              <li key={link.id}>
                <a
                  href={`#${link.id}`}
                  className={`navbar__link ${active === link.id ? 'navbar__link--active' : ''}`}
                  onClick={() => handleLink(link.id)}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>

        <div className="navbar__actions">
          <button
            type="button"
            className="navbar__icon-btn"
            onClick={onToggleTheme}
            aria-label={theme === 'dark' ? 'Yorug‘ rejimga o‘tish' : 'Qorong‘i rejimga o‘tish'}
          >
            <span key={theme} className="navbar__theme-icon">
              {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
            </span>
          </button>

          <button
            type="button"
            className="navbar__icon-btn navbar__burger"
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="nav-menu"
            aria-label="Menyuni ochish"
          >
            {open ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
    </header>
  )
}