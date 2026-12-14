import { useEffect, useRef } from 'react'
import { createPortal } from 'react-dom'
import './SnowPile.css'

const STEP = 6
const MAX = 70
const CAP = 320

export default function SnowPile() {
  const anchorRef = useRef(null)
  const canvasRef = useRef(null)

  useEffect(() => {
    const anchor = anchorRef.current
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    const mouse = { x: -999, y: -999, down: false, dir: 1, tilt: 0, trail: [] }
    let box = anchor.getBoundingClientRect()
    let heights = []
    let bits = []
    let load = 0
    let raf = 0

    const near = () =>
      mouse.x >= box.left && mouse.x <= box.right && mouse.y > box.bottom - MAX - 40 && mouse.y <= box.bottom + 10

    const resize = () => {
      const dpr = window.devicePixelRatio || 1
      canvas.width = window.innerWidth * dpr
      canvas.height = window.innerHeight * dpr
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0)
      heights = Array.from(
        { length: Math.ceil(anchor.clientWidth / STEP) + 1 },
        (_, i) => heights[i] ?? 30 + Math.sin(i / 7) * 8 + Math.random() * 4,
      )
    }

    const addSnow = (x, amount) => {
      const i = Math.round((x - box.left) / STEP)
      if (i >= 0 && i < heights.length) heights[i] = Math.min(MAX, heights[i] + amount)
    }

    const scoop = (speed) => {
      heights.forEach((value, i) => {
        const x = box.left + i * STEP
        const floor = Math.max(0, box.bottom - mouse.y - 6)
        if (load >= CAP || Math.abs(x - mouse.x) > 24 || value <= floor) return
        const take = Math.min(value - floor, CAP - load, speed * 0.25, 5)
        heights[i] -= take
        load += take
      })
    }

    const move = (e) => {
      const dx = e.clientX - mouse.x
      const dy = e.clientY - mouse.y
      mouse.x = e.clientX
      mouse.y = e.clientY
      if (load < 10 && Math.abs(dx) > 2) mouse.dir = Math.sign(dx)
      mouse.tilt = Math.max(-0.5, Math.min(0.3, dy * 0.04))
      mouse.trail = [...mouse.trail, { x: e.clientX, y: e.clientY, t: e.timeStamp }].slice(-6)
      if (mouse.down) scoop(Math.hypot(dx, dy))
      document.body.classList.toggle('shoveling', mouse.down || near())
    }

    const down = (e) => {
      mouse.x = e.clientX
      mouse.y = e.clientY
      mouse.trail = []
      mouse.down = near()
      if (mouse.down) e.preventDefault()
      document.body.classList.toggle('shoveling', mouse.down)
    }

    const up = (e) => {
      if (!mouse.down) return
      mouse.down = false
      const first = mouse.trail.find((p) => e.timeStamp - p.t < 120)
      const time = first ? Math.max(16, e.timeStamp - first.t) / 16 : 1
      let vx = first ? (e.clientX - first.x) / time : 0
      let vy = first ? (e.clientY - first.y) / time : 0
      const speed = Math.hypot(vx, vy)
      const thrown = speed > 5
      if (thrown) {
        const boost = Math.max(28, speed * 1.4) / speed
        vx *= boost
        vy = vy * boost - 4
      }
      const count = Math.ceil(load / 4)
      for (let i = 0; i < count; i++) {
        bits.push({
          x: mouse.x - mouse.dir * Math.random() * 50,
          y: mouse.y - Math.random() * 30,
          vx: thrown ? vx * (0.8 + Math.random() * 0.4) : Math.random() * 2 - 1,
          vy: thrown ? vy * (0.8 + Math.random() * 0.4) : Math.random() * -2,
          r: 3 + Math.random() * 5,
          amount: thrown ? 0 : load / count,
        })
      }
      load = 0
    }

    const block = (e) => mouse.down && e.preventDefault()

    const shape = (points, from, to) => {
      const ys = points.map((p) => p[1])
      const fill = ctx.createLinearGradient(0, Math.min(...ys), 0, Math.max(...ys))
      fill.addColorStop(0, from)
      fill.addColorStop(1, to)
      ctx.fillStyle = fill
      ctx.beginPath()
      points.forEach(([x, y]) => ctx.lineTo(x, y))
      ctx.closePath()
      ctx.fill()
    }

    const line = (points, width, color) => {
      ctx.lineWidth = width
      ctx.strokeStyle = color
      ctx.beginPath()
      points.forEach(([x, y]) => ctx.lineTo(x, y))
      ctx.stroke()
    }

    const ball = (x, y, r, shade) => {
      const fill = ctx.createRadialGradient(x - r / 3, y - r / 3, 1, x, y, r)
      fill.addColorStop(0, '#fff')
      fill.addColorStop(1, shade)
      ctx.fillStyle = fill
      ctx.beginPath()
      ctx.arc(x, y, r, 0, Math.PI * 2)
      ctx.fill()
    }

    const drawShovel = () => {
      ctx.save()
      ctx.translate(mouse.x, mouse.y)
      ctx.scale(mouse.dir * 1.25, 1.25)
      ctx.rotate(mouse.tilt)
      ctx.lineCap = ctx.lineJoin = 'round'
      ctx.shadowColor = '#0007'
      ctx.shadowBlur = 14
      ctx.shadowOffsetY = 10
      line([[-52, -16], [-118, -70]], 10, '#6b3f1d')
      ctx.shadowColor = 'transparent'
      line([[-52, -18], [-118, -72]], 6, '#c98a4b')
      line([[-52, -20], [-118, -74]], 2, '#f0c08a')
      line([[-118, -70], [-136, -74], [-130, -92], [-116, -86], [-118, -70]], 9, '#8f1d30')
      line([[-118, -72], [-136, -76], [-130, -94], [-116, -88], [-118, -72]], 4, '#ff6b7d')
      shape([[0, 0], [-52, 0], [-64, -20], [-12, -20]], '#8f1d30', '#d9364d')
      shape([[-52, 0], [-64, -20], [-66, -42], [-54, -24]], '#ff6b7d', '#a8243a')
      shape([[-64, -20], [-12, -20], [-66, -42]], '#ff8593', '#b92a41')
      const size = load / CAP
      if (size > 0.02) {
        for (const [x, y, r] of [[-46, -18, 17], [-28, -14, 16], [-13, -9, 12], [-38, -28, 14], [-54, -24, 11]]) {
          ball(x, y - size * 6, r * (0.4 + size * 0.7), '#b8d0ee')
        }
      }
      shape([[0, 0], [-54, -24], [-52, 0]], '#ff5468', '#c22b43')
      shape([[0, 0], [-52, 0], [-52, 7], [-4, 4]], '#a8243a', '#6e1524')
      line([[-64, -20], [-66, -42], [-54, -24], [0, 0]], 3, '#ffb3bd')
      line([[0, 0], [-12, -20]], 4, '#e8eef7')
      ctx.restore()
    }

    const tick = () => {
      box = anchor.getBoundingClientRect()
      const light = document.documentElement.dataset.theme === 'light'

      for (let k = 0; k < heights.length / 60; k++) {
        addSnow(box.left + Math.random() * box.width, 0.7)
      }

      for (let i = 1; i < heights.length; i++) {
        const diff = heights[i] - heights[i - 1]
        if (Math.abs(diff) > 5) {
          heights[i] -= diff * 0.1
          heights[i - 1] += diff * 0.1
        }
      }

      ctx.clearRect(0, 0, window.innerWidth, window.innerHeight)

      const fill = ctx.createLinearGradient(0, box.bottom - MAX, 0, box.bottom)
      fill.addColorStop(0, light ? '#dceaff' : '#fff')
      fill.addColorStop(1, light ? '#a9c6ee' : '#c3d6f0')
      ctx.fillStyle = fill
      ctx.beginPath()
      ctx.moveTo(box.left, box.bottom)
      heights.forEach((value, i) => ctx.lineTo(Math.min(box.right, box.left + i * STEP), box.bottom - value))
      ctx.lineTo(box.right, box.bottom)
      ctx.fill()

      bits = bits.filter((p) => {
        p.x += p.vx
        p.y += p.vy
        p.vy += 0.25
        ball(p.x, p.y, p.r, '#b8d0ee')
        if (p.amount && p.vy > 0 && p.y > box.bottom - 20) {
          addSnow(p.x, p.amount)
          return false
        }
        return p.x > -20 && p.x < window.innerWidth + 20 && p.y < window.innerHeight + 20
      })

      if (mouse.down || near()) drawShovel()
      raf = requestAnimationFrame(tick)
    }

    const events = { pointermove: move, pointerdown: down, pointerup: up, pointercancel: up }
    Object.entries(events).forEach(([name, fn]) => window.addEventListener(name, fn))
    window.addEventListener('touchmove', block, { passive: false })
    window.addEventListener('resize', resize)
    resize()
    tick()

    return () => {
      cancelAnimationFrame(raf)
      Object.entries(events).forEach(([name, fn]) => window.removeEventListener(name, fn))
      window.removeEventListener('touchmove', block)
      window.removeEventListener('resize', resize)
      document.body.classList.remove('shoveling')
    }
  }, [])

  return (
    <>
      <div ref={anchorRef} className="snowpile" />
      {createPortal(<canvas ref={canvasRef} className="snowpile-canvas" aria-hidden="true" />, document.body)}
    </>
  )
}