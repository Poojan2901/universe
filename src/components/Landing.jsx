import { useEffect, useRef, useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import useTypingEffect from '../hooks/useTypingEffect'

function Starfield() {
  const canvasRef = useRef(null)
  const mouseRef = useRef({ x: 0, y: 0 })

  useEffect(() => {
    const canvas = canvasRef.current
    const ctx = canvas.getContext('2d')
    canvas.width = window.innerWidth
    canvas.height = window.innerHeight

    const stars = Array.from({ length: 200 }, () => ({
      x: Math.random() * canvas.width,
      y: Math.random() * canvas.height,
      r: Math.random() * 1.5 + 0.3,
      alpha: Math.random(),
      speed: Math.random() * 0.3 + 0.05,
    }))

    const onMouseMove = (e) => {
      mouseRef.current = { x: e.clientX, y: e.clientY }
    }
    window.addEventListener('mousemove', onMouseMove)

    let animId
    const draw = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height)

      // Mouse glow
      const grd = ctx.createRadialGradient(
        mouseRef.current.x, mouseRef.current.y, 0,
        mouseRef.current.x, mouseRef.current.y, 180
      )
      grd.addColorStop(0, 'rgba(255,180,220,0.07)')
      grd.addColorStop(1, 'transparent')
      ctx.fillStyle = grd
      ctx.fillRect(0, 0, canvas.width, canvas.height)

      stars.forEach((s) => {
        s.alpha += s.speed * 0.02
        if (s.alpha > 1) s.speed *= -1
        if (s.alpha < 0) s.speed *= -1
        ctx.beginPath()
        ctx.arc(s.x, s.y, s.r, 0, Math.PI * 2)
        ctx.fillStyle = `rgba(255,255,255,${s.alpha})`
        ctx.fill()
      })

      animId = requestAnimationFrame(draw)
    }
    draw()

    const onResize = () => {
      canvas.width = window.innerWidth
      canvas.height = window.innerHeight
    }
    window.addEventListener('resize', onResize)

    return () => {
      cancelAnimationFrame(animId)
      window.removeEventListener('mousemove', onMouseMove)
      window.removeEventListener('resize', onResize)
    }
  }, [])

  return <canvas ref={canvasRef} className="fixed inset-0 z-0" />
}

export default function Landing({ onEnter }) {
  const { displayed, done } = useTypingEffect(
    "This is not just a website… it's our story.",
    55,
    1200
  )
  const [showButton, setShowButton] = useState(false)

  useEffect(() => {
    if (done) {
      const t = setTimeout(() => setShowButton(true), 600)
      return () => clearTimeout(t)
    }
  }, [done])

  return (
    <div className="relative min-h-screen bg-black flex flex-col items-center justify-center overflow-hidden">
      <Starfield />

      <div className="relative z-10 text-center px-6 max-w-2xl">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ duration: 2 }}
          className="mb-2 text-pink-300 text-sm tracking-widest uppercase"
        >
          ✦ Our Universe ✦
        </motion.div>

        <h1 className="text-2xl md:text-4xl font-light text-white leading-relaxed min-h-[3.5rem]">
          {displayed}
          <span className="animate-pulse text-pink-400">|</span>
        </h1>

        <AnimatePresence>
          {showButton && (
            <motion.button
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.8 }}
              onClick={onEnter}
              className="mt-10 px-8 py-3 border border-pink-400/50 text-pink-300 rounded-full text-sm tracking-widest hover:bg-pink-400/10 transition-all duration-300 hover:border-pink-400 hover:shadow-[0_0_30px_rgba(244,114,182,0.2)]"
            >
              Enter Our Universe
            </motion.button>
          )}
        </AnimatePresence>
      </div>

      {/* Heartbeat pulse ring */}
      <motion.div
        className="fixed z-0 rounded-full border border-pink-500/10"
        style={{ width: 300, height: 300 }}
        animate={{ scale: [1, 1.8, 1], opacity: [0.15, 0, 0.15] }}
        transition={{ duration: 3, repeat: Infinity, ease: 'easeInOut' }}
      />
    </div>
  )
}