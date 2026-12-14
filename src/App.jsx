import { useEffect, useState } from 'react'
import Loader from './components/Loader'
import Music from './components/Music'
import Snowfall from './components/Snowfall'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Love from './components/Love'
import Gift from './components/Gift'
import New from './components/New'
import Wishes from './components/Wishes'
import Footer from './components/Footer'
import SnowPile from './components/SnowPile'

const STORAGE_KEY = 'christmas-theme'

function getInitialTheme() {
  try {
    return localStorage.getItem(STORAGE_KEY) || 'dark'
  } catch {
    return 'dark'
  }
}

export default function App() {
  const [theme, setTheme] = useState(getInitialTheme)

  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme)
    try {
      localStorage.setItem(STORAGE_KEY, theme)
    } catch {}
  }, [theme])

  const toggleTheme = () => setTheme((t) => (t === 'dark' ? 'light' : 'dark'))

  return (
    <div className="app">
      <Loader />
      <Music />
      <Snowfall theme={theme} />
      <Navbar theme={theme} onToggleTheme={toggleTheme} />
      <main>
        <Hero />
        <Love />
        <Gift />
        <New />
        <Wishes />
      </main>
      <SnowPile />
      <Footer />
    </div>
  )
}