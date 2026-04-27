import { motion } from 'framer-motion'
import { useState } from 'react'

export default function GalaxyStar({ memory, style, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      className="absolute cursor-pointer"
      style={style}
      animate={{
        y: [0, -12, 0, 8, 0],
        x: [0, 4, 0, -4, 0],
      }}
      transition={{
        duration: 6 + Math.random() * 4,
        repeat: Infinity,
        ease: 'easeInOut',
        delay: Math.random() * 3,
      }}
      whileHover={{ scale: 1.12, zIndex: 20 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(memory)}
    >
      {/* Glow ring */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ opacity: hovered ? 1 : 0, scale: hovered ? 1.3 : 1 }}
        transition={{ duration: 0.3 }}
        style={{
          background: `radial-gradient(circle, ${memory.color}40 0%, transparent 70%)`,
          filter: 'blur(8px)',
        }}
      />

      {/* Photo circle */}
      <div
        className="relative rounded-full overflow-hidden border-2 transition-all duration-300"
        style={{
          width: style.size,
          height: style.size,
          borderColor: hovered ? memory.color : `${memory.color}50`,
          boxShadow: hovered ? `0 0 20px ${memory.color}60` : 'none',
        }}
      >
        <img
          src={memory.image}
          alt={memory.caption}
          className="w-full h-full object-cover"
          onError={(e) => {
            e.target.style.display = 'none'
            e.target.parentElement.style.background = `linear-gradient(135deg, ${memory.color}40, ${memory.color}20)`
          }}
        />
      </div>

      {/* Hover caption */}
      <motion.div
        initial={{ opacity: 0, y: 6 }}
        animate={{ opacity: hovered ? 1 : 0, y: hovered ? 0 : 6 }}
        transition={{ duration: 0.2 }}
        className="absolute left-1/2 -translate-x-1/2 mt-2 w-36 text-center pointer-events-none"
        style={{ top: '100%' }}
      >
        <div
          className="text-xs text-white/80 px-2 py-1 rounded-lg backdrop-blur-sm leading-snug"
          style={{ background: 'rgba(0,0,0,0.7)', border: `1px solid ${memory.color}30` }}
        >
          {memory.caption.slice(0, 40)}…
        </div>
      </motion.div>
    </motion.div>
  )
}