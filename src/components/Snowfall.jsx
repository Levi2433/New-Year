import { useEffect, useRef } from 'react'
import '../components/Snowfall.css'


const LAYERS = [
  { count: 70, size: [1, 2.2], speed: [0.35, 0.9], alpha: 0.5, depth: 0.5, crystal: false, glow: 0 },
  { count: 38, size: [2.4, 4], speed: [0.9, 1.6], alpha: 0.8, depth: 1, crystal: false, glow: 0 },
  { count: 14, size: [6, 11], speed: [0.7, 1.3], alpha: 0.92, depth: 1.6, crystal: true, glow: 6 },
]

const rand = (min, max) => min + Math.random() * (max - min)

export default function Snowfall({ theme }) {
  const canvasRef = useRef(null)
  const colorRef = useRef('255,255,255')

  // Tema o'zgarganda qor rangi ham o'zgaradi (oq fonda ko'k-muzdek qor)
  useEffect(() => {
    colorRef.current = theme === 'dark' ? '255,255,255' : '96,158,230'
  }, [theme])

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    if (!ctx) return
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const dpr = Math.min(window.devicePixelRatio || 1, 2)
    let w = 0
    let h = 0
    let raf = 0
    let wind = 0
    let windTarget = 0
    let mouseX = -999
    let mouseY = -999
    let flakes = []
    let bursts = []

    const makeFlake = (layer, anywhere = true) => ({
      x: rand(0, w),
      y: anywhere ? rand(0, h) : rand(-30, -5),
      r: rand(layer.size[0], layer.size[1]),
      vy: rand(layer.speed[0], layer.speed[1]),
      alpha: layer.alpha,
      depth: layer.depth,
      crystal: layer.crystal,
      glow: layer.glow,
      phase: rand(0, Math.PI * 2),
      sway: rand(0.006, 0.02),
      rot: rand(0, Math.PI * 2),
      spin: rand(-0.02, 0.02),
    })

    const build = () => {
      const scale = Math.min(1, w / 1200 + 0.35)
      flakes = LAYERS.flatMap((layer) =>
        Array.from({ length: Math.round(layer.count * scale) }, () => makeFlake(layer)),
      )
    }

    const resize = () => {
      const prevW = w
      w = window.innerWidth
      h = window.innerHeight
      canvas.width = w * dpr
      canvas.height = h * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      if (!flakes.length || prevW !== w) build()
    }

    const onMove = (e) => {
      mouseX = e.clientX
      mouseY = e.clientY
      windTarget = (e.clientX / w - 0.5) * 3
    }

    const onLeave = () => {
      mouseX = -999
      mouseY = -999
      windTarget = 0
    }

    const onDown = (e) => {
      for (let i = 0; i < 22; i++) {
        const angle = rand(-Math.PI, 0)
        const speed = rand(1, 4.2)
        bursts.push({
          x: e.clientX,
          y: e.clientY,
          vx: Math.cos(angle) * speed,
          vy: Math.sin(angle) * speed,
          r: rand(1.2, 3),
          life: 1,
        })
      }
    }

    const drawCrystal = (f, rgb) => {
      ctx.save()
      ctx.translate(f.x, f.y)
      ctx.rotate(f.rot)
      ctx.strokeStyle = `rgba(${rgb},${f.alpha})`
      ctx.lineWidth = 1.1
      ctx.lineCap = 'round'
      ctx.shadowColor = `rgba(${rgb},0.9)`
      ctx.shadowBlur = f.glow
      for (let i = 0; i < 6; i++) {
        ctx.rotate(Math.PI / 3)
        ctx.beginPath()
        ctx.moveTo(0, 0)
        ctx.lineTo(0, f.r)
        ctx.moveTo(0, f.r * 0.55)
        ctx.lineTo(f.r * 0.3, f.r * 0.82)
        ctx.moveTo(0, f.r * 0.55)
        ctx.lineTo(-f.r * 0.3, f.r * 0.82)
        ctx.stroke()
      }
      ctx.restore()
    }

    const tick = () => {
      const rgb = colorRef.current
      ctx.clearRect(0, 0, w, h)
      wind += (windTarget - wind) * 0.03

      for (const f of flakes) {
        f.phase += f.sway
        f.x += Math.sin(f.phase) * 0.4 * f.depth + wind * f.depth
        f.y += f.vy
        f.rot += f.spin

        // kursor qor donalarini itaradi
        const dx = f.x - mouseX
        const dy = f.y - mouseY
        const d2 = dx * dx + dy * dy
        if (d2 < 9000) {
          const d = Math.sqrt(d2) || 1
          const push = (1 - d / 95) * 3.2 * f.depth
          f.x += (dx / d) * push
          f.y += (dy / d) * push * 0.6
        }

        if (f.y > h + 14) {
          f.y = -14
          f.x = rand(0, w)
        }
        if (f.x > w + 14) f.x = -14
        if (f.x < -14) f.x = w + 14

        if (f.crystal) {
          drawCrystal(f, rgb)
        } else {
          ctx.beginPath()
          ctx.fillStyle = `rgba(${rgb},${f.alpha})`
          ctx.arc(f.x, f.y, f.r, 0, Math.PI * 2)
          ctx.fill()
        }
      }

      // bosganda chiqadigan qor zarralari
      bursts = bursts.filter((p) => p.life > 0)
      for (const p of bursts) {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.08
        p.life -= 0.018
        ctx.beginPath()
        ctx.fillStyle = `rgba(${rgb},${Math.max(p.life, 0)})`
        ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2)
        ctx.fill()
      }

      raf = requestAnimationFrame(tick)
    }

    resize()
    raf = requestAnimationFrame(tick)
    window.addEventListener('resize', resize)
    window.addEventListener('pointermove', onMove, { passive: true })
    window.addEventListener('pointerdown', onDown, { passive: true })
    document.addEventListener('pointerleave', onLeave)

    return () => {
      cancelAnimationFrame(raf)
      window.removeEventListener('resize', resize)
      window.removeEventListener('pointermove', onMove)
      window.removeEventListener('pointerdown', onDown)
      document.removeEventListener('pointerleave', onLeave)
    }
  }, [])

  return <canvas ref={canvasRef} className="snowfall" aria-hidden="true" />
}