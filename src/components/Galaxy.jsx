import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { memories } from '../data/memories'
import MemoryModal from './MemoryModal'

const SIZE = 130   // every bubble: exactly 130×130px, no exceptions

function Bubble({ memory, index, onClick }) {
  const [hovered, setHovered] = useState(false)

  return (
    <motion.div
      initial={{ opacity: 0, scale: 0.5 }}
      whileInView={{ opacity: 1, scale: 1 }}
      viewport={{ once: true, margin: '-20px' }}
      transition={{ duration: 0.4, delay: (index % 10) * 0.035, ease: 'backOut' }}
      whileHover={{ scale: 1.15, zIndex: 50 }}
      onHoverStart={() => setHovered(true)}
      onHoverEnd={() => setHovered(false)}
      onClick={() => onClick(memory)}
      style={{ position: 'relative', cursor: 'pointer', width: SIZE, height: SIZE }}
    >
      {/* glow ring */}
      <motion.div
        animate={{ opacity: hovered ? 1 : 0 }}
        transition={{ duration: 0.2 }}
        style={{
          position: 'absolute',
          inset: -8,
          borderRadius: '50%',
          background: `radial-gradient(circle, ${memory.color}55 0%, transparent 70%)`,
          filter: 'blur(10px)',
          pointerEvents: 'none',
        }}
      />

      {/* circle photo — strict fixed width + height + border-radius */}
      <div style={{
        width:        SIZE,
        height:       SIZE,
        borderRadius: '50%',
        overflow:     'hidden',
        border:       `2.5px solid ${hovered ? memory.color : memory.color + '60'}`,
        boxShadow:    hovered
          ? `0 0 26px ${memory.color}80`
          : `0 0 10px ${memory.color}30`,
        transition:   'border-color 0.3s, box-shadow 0.3s',
        background:   `linear-gradient(135deg, ${memory.color}30, ${memory.color}10)`,
      }}>
        <img
          src={memory.image}
          alt=""
          style={{
            width:          '100%',
            height:         '100%',
            objectFit:      'cover',
            objectPosition: 'center top',
            display:        'block',
          }}
          onError={e => { e.target.style.display = 'none' }}
        />
      </div>

      {/* hover caption */}
      <AnimatePresence>
        {hovered && (
          <motion.div
            initial={{ opacity: 0, y: 5 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: 5 }}
            transition={{ duration: 0.15 }}
            style={{
              position:    'absolute',
              top:         SIZE + 8,
              left:        '50%',
              transform:   'translateX(-50%)',
              width:       152,
              textAlign:   'center',
              zIndex:      60,
              pointerEvents: 'none',
            }}
          >
            <div style={{
              fontSize:       11,
              color:          'rgba(255,255,255,0.92)',
              background:     'rgba(0,0,0,0.88)',
              border:         `1px solid ${memory.color}50`,
              borderRadius:   8,
              padding:        '4px 8px',
              lineHeight:     1.45,
              backdropFilter: 'blur(6px)',
            }}>
              {memory.caption.length > 50
                ? memory.caption.slice(0, 50) + '…'
                : memory.caption}
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.div>
  )
}

export default function Galaxy() {
  const [selected, setSelected] = useState(null)
  const randomMemory = () =>
    setSelected(memories[Math.floor(Math.random() * memories.length)])

  return (
    <section style={{ position: 'relative', background: '#000', minHeight: '100vh', overflow: 'hidden' }}>

      {/* starfield */}
      <div style={{ position: 'absolute', inset: 0, pointerEvents: 'none' }}>
        {Array.from({ length: 120 }).map((_, i) => {
          const a = ((i * 1664525 + 1013904223) & 0xffffffff) >>> 0
          const b = ((a * 1664525 + 1013904223) & 0xffffffff) >>> 0
          const c = ((b * 1664525 + 1013904223) & 0xffffffff) >>> 0
          return (
            <motion.div key={i}
              style={{
                position: 'absolute',
                borderRadius: '50%',
                background: '#fff',
                width:   (c / 0xffffffff) * 2 + 1,
                height:  (c / 0xffffffff) * 2 + 1,
                left:    `${(a / 0xffffffff) * 100}%`,
                top:     `${(b / 0xffffffff) * 100}%`,
                opacity: (c / 0xffffffff) * 0.3 + 0.05,
              }}
              animate={{ opacity: [0.05, 0.4, 0.05] }}
              transition={{ duration: 2 + (c / 0xffffffff) * 3, repeat: Infinity, delay: (c / 0xffffffff) * 4 }}
            />
          )
        })}
      </div>

      {/* header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }} whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }} transition={{ duration: 0.8 }}
        style={{ position: 'relative', zIndex: 10, textAlign: 'center', paddingTop: 96, paddingBottom: 40 }}
      >
        <div style={{ color: 'rgba(244,114,182,0.6)', fontSize: 11, letterSpacing: '0.2em', textTransform: 'uppercase', marginBottom: 16 }}>
          ✦ Memory Galaxy ✦
        </div>
        <h2 style={{ fontSize: 'clamp(2rem, 5vw, 3.5rem)', fontWeight: 300, color: '#fff', marginBottom: 12 }}>
          Her universe of moments
        </h2>
        <p style={{ color: 'rgba(255,255,255,0.3)', fontSize: 13, marginBottom: 28 }}>
          Hover to peek. Click to remember.
        </p>
        <motion.button
          whileHover={{ scale: 1.05 }} whileTap={{ scale: 0.97 }}
          onClick={randomMemory}
          style={{
            padding: '10px 24px', borderRadius: 99, fontSize: 13,
            border: '1px solid rgba(244,114,182,0.4)', color: 'rgb(249,168,212)',
            background: 'transparent', cursor: 'pointer', letterSpacing: '0.05em',
          }}
        >
          Random Memory 💫
        </motion.button>
      </motion.div>

      {/* ── THE GRID ── */}
      <div style={{
        position:              'relative',
        zIndex:                10,
        display:               'grid',
        // exactly SIZE px columns — browser decides how many fit
        gridTemplateColumns:   `repeat(auto-fill, ${SIZE}px)`,
        // all rows exactly SIZE px tall — no stretching ever
        gridAutoRows:          `${SIZE}px`,
        gap:                   '28px',
        justifyContent:        'center',
        alignItems:            'center',
        maxWidth:              1440,
        margin:                '0 auto',
        padding:               '0 48px 120px',
      }}>
        {memories.map((memory, i) => (
          <Bubble key={memory.id} memory={memory} index={i} onClick={setSelected} />
        ))}
      </div>

      {/* bottom fade */}
      <div style={{
        position: 'absolute', bottom: 0, left: 0, right: 0, height: 80,
        background: 'linear-gradient(to bottom, transparent, #000)',
        pointerEvents: 'none',
      }} />

      <MemoryModal memory={selected} onClose={() => setSelected(null)} />
    </section>
  )
}