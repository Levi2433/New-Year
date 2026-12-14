import { useEffect, useRef, useState } from 'react'

const FREQ = { C: 523.25, D: 587.33, E: 659.25, F: 698.46, G: 783.99 }
const VERSE = 'E E E2 E E E2 E G C1.5 D.5 E4 F F F1.5 F.5 F E E E.5 E.5'
const SONG = `${VERSE} E D D E D2 G2 ${VERSE} G G F D C4`.split(' ')
const BEAT = 0.3

export default function Music() {
  const [playing, setPlaying] = useState(false)
  const audio = useRef(null)
  const button = useRef(null)

  useEffect(() => {
    const ctx = new AudioContext()
    audio.current = ctx
    let index = 0
    let time = 0.1

    const play = (freq, start, length, volume) => {
      const osc = ctx.createOscillator()
      const gain = ctx.createGain()
      osc.frequency.value = freq
      gain.gain.setValueAtTime(volume, start)
      gain.gain.exponentialRampToValueAtTime(0.001, start + length)
      osc.connect(gain).connect(ctx.destination)
      osc.start(start)
      osc.stop(start + length)
    }

    const timer = setInterval(() => {
      while (time < ctx.currentTime + 0.5) {
        const note = SONG[index]
        const length = Number(note.slice(1) || 1) * BEAT
        play(FREQ[note[0]], time, length + 0.3, 0.12)
        play(FREQ[note[0]] * 2, time, length, 0.03)
        time += length
        index = (index + 1) % SONG.length
        if (!index) time += BEAT * 4
      }
    }, 100)

    const events = ['pointerdown', 'keydown', 'touchend']
    const unlock = (e) => {
      if (!button.current?.contains(e.target)) ctx.resume()
      events.forEach((name) => window.removeEventListener(name, unlock))
    }
    events.forEach((name) => window.addEventListener(name, unlock))
    ctx.onstatechange = () => setPlaying(ctx.state === 'running')
    ctx.resume()

    return () => {
      clearInterval(timer)
      events.forEach((name) => window.removeEventListener(name, unlock))
      ctx.onstatechange = null
      ctx.close()
    }
  }, [])

  const toggle = () => (playing ? audio.current.suspend() : audio.current.resume())

  return (
    <button
      ref={button}
      onClick={toggle}
      aria-label={playing ? 'Pause music' : 'Play music'}
      style={{
        position: 'fixed',
        right: 24,
        bottom: 24,
        zIndex: 1000,
        width: 52,
        height: 52,
        border: 0,
        borderRadius: '50%',
        background: '#e0394f',
        fontSize: 22,
        cursor: 'pointer',
        boxShadow: '0 8px 24px #e0394f66',
      }}
    >
      {playing ? '🔊' : '🔇'}
    </button>
  )
}