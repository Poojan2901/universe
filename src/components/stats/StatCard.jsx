import { motion } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

function useCountUp(target, duration = 1200) {
  const [value, setValue] = useState(0)
  const prev = useRef(0)

  useEffect(() => {
    const start = prev.current
    const diff = target - start
    if (diff === 0) return
    const startTime = performance.now()

    const tick = (now) => {
      const elapsed = now - startTime
      const progress = Math.min(elapsed / duration, 1)
      const ease = 1 - Math.pow(1 - progress, 3)
      setValue(Math.floor(start + diff * ease))
      if (progress < 1) requestAnimationFrame(tick)
      else { setValue(target); prev.current = target }
    }

    requestAnimationFrame(tick)
  }, [target])

  return value
}

export default function StatCard({ label, value, suffix = '', color, emoji, delay = 0, large = false }) {
  const animated = useCountUp(value)

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay }}
      className="rounded-3xl p-5 flex flex-col justify-between"
      style={{
        background: `${color}08`,
        border: `1px solid ${color}20`,
        minHeight: large ? 160 : 130,
      }}
    >
      <div className="text-xl mb-2">{emoji}</div>

      <div>
        <div
          className="font-light leading-none mb-2"
          style={{
            fontSize: large ? 52 : 36,
            color,
            fontVariantNumeric: 'tabular-nums',
          }}
        >
          {animated.toLocaleString()}
          <span className="text-lg opacity-60 ml-1">{suffix}</span>
        </div>
        <div className="text-xs text-white/40 tracking-wide">{label}</div>
      </div>
    </motion.div>
  )
}