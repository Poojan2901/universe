import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useRef, useState } from 'react'

// ── Voice Note Player ─────────────────────────────────────────────────────────
function VoicePlayer({ src, color }) {
  const audioRef   = useRef(null)
  const [playing,  setPlaying]  = useState(false)
  const [progress, setProgress] = useState(0)
  const [current,  setCurrent]  = useState(0)
  const [duration, setDuration] = useState(0)

  // Reset when a new modal opens
  useEffect(() => {
    setPlaying(false)
    setProgress(0)
    setCurrent(0)
    setDuration(0)
    if (audioRef.current) {
      audioRef.current.pause()
      audioRef.current.currentTime = 0
    }
  }, [src])

  const fmt = (s) => {
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const toggle = () => {
    const a = audioRef.current
    if (!a) return
    if (playing) { a.pause(); setPlaying(false) }
    else         { a.play();  setPlaying(true)  }
  }

  const seek = (e) => {
    const a = audioRef.current
    if (!a || !duration) return
    const rect = e.currentTarget.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    a.currentTime = ratio * duration
  }

  return (
    <div style={{
      marginTop:    16,
      padding:      '14px 16px',
      borderRadius: 18,
      background:   `${color}12`,
      border:       `1px solid ${color}35`,
      display:      'flex',
      flexDirection:'column',
      gap:          10,
    }}>
      {/* Label */}
      <div style={{ fontSize: 11, color: `${color}cc`, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
        🎙️ Voice note from Pinu
      </div>

      <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
        {/* Play / Pause button */}
        <motion.button
          whileTap={{ scale: 0.92 }}
          whileHover={{ scale: 1.08 }}
          onClick={toggle}
          style={{
            width:          44,
            height:         44,
            borderRadius:   '50%',
            background:     color,
            border:         'none',
            cursor:         'pointer',
            fontSize:       18,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            flexShrink:     0,
            boxShadow:      `0 0 16px ${color}60`,
          }}
        >
          {playing ? '⏸' : '▶️'}
        </motion.button>

        {/* Waveform-ish progress bar */}
        <div style={{ flex: 1, display: 'flex', flexDirection: 'column', gap: 6 }}>
          {/* Clickable track */}
          <div
            onClick={seek}
            style={{
              height:       6,
              borderRadius: 99,
              background:   `${color}25`,
              cursor:       'pointer',
              position:     'relative',
              overflow:     'hidden',
            }}
          >
            <motion.div
              style={{
                position:     'absolute',
                left:         0,
                top:          0,
                height:       '100%',
                borderRadius: 99,
                background:   color,
                width:        `${progress}%`,
              }}
              transition={{ duration: 0.1 }}
            />
          </div>

          {/* Time */}
          <div style={{ display: 'flex', justifyContent: 'space-between' }}>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.4)' }}>{fmt(current)}</span>
            <span style={{ fontSize: 10, color: 'rgba(255,255,255,0.25)' }}>{duration ? fmt(duration) : '--:--'}</span>
          </div>
        </div>
      </div>

      {/* Hidden audio element */}
      <audio
        ref={audioRef}
        src={src}
        onLoadedMetadata={(e) => setDuration(e.target.duration)}
        onTimeUpdate={(e) => {
          const a = e.target
          setCurrent(a.currentTime)
          setProgress(duration ? (a.currentTime / a.duration) * 100 : 0)
        }}
        onEnded={() => { setPlaying(false); setProgress(0); setCurrent(0) }}
      />
    </div>
  )
}

// ── Modal ─────────────────────────────────────────────────────────────────────
export default function MemoryModal({ memory, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {memory && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          style={{
            position:       'fixed',
            inset:          0,
            zIndex:         50,
            display:        'flex',
            alignItems:     'center',
            justifyContent: 'center',
            padding:        24,
            background:     'rgba(0,0,0,0.88)',
            backdropFilter: 'blur(14px)',
          }}
        >
          <motion.div
            initial={{ opacity: 0, scale: 0.85, y: 30 }}
            animate={{ opacity: 1, scale: 1, y: 0 }}
            exit={{ opacity: 0, scale: 0.85, y: 30 }}
            transition={{ type: 'spring', damping: 25, stiffness: 300 }}
            onClick={(e) => e.stopPropagation()}
            style={{
              position:       'relative',
              borderRadius:   28,
              overflow:       'hidden',
              background:     'rgba(12,12,18,0.97)',
              border:         `1px solid ${memory.color}35`,
              boxShadow:      `0 0 70px ${memory.color}25`,
              maxWidth:       460,
              width:          '100%',
              maxHeight:      '92vh',
              display:        'flex',
              flexDirection:  'column',
            }}
          >
            {/* Close */}
            <button
              onClick={onClose}
              style={{
                position:       'absolute',
                top:            14,
                right:          14,
                zIndex:         10,
                width:          32,
                height:         32,
                borderRadius:   '50%',
                background:     'rgba(255,255,255,0.08)',
                border:         'none',
                color:          'rgba(255,255,255,0.5)',
                cursor:         'pointer',
                fontSize:       14,
                display:        'flex',
                alignItems:     'center',
                justifyContent: 'center',
              }}
            >
              ✕
            </button>

            {/* Photo */}
            <div style={{
              width:      '100%',
              maxHeight:  '58vh',
              overflow:   'hidden',
              flexShrink: 0,
              display:    'flex',
              alignItems: 'flex-start',
              justifyContent: 'center',
              background: `linear-gradient(135deg, ${memory.color}18, ${memory.color}06)`,
              position:   'relative',
            }}>
              <img
                src={memory.image}
                alt=""
                style={{
                  width:    '100%',
                  height:   'auto',
                  display:  'block',
                  objectFit:'contain',
                }}
                onError={(e) => { e.target.style.display = 'none' }}
              />
              {/* bottom fade */}
              <div style={{
                position:   'absolute',
                bottom:     0,
                left:       0,
                right:      0,
                height:     56,
                background: 'linear-gradient(to top, rgba(12,12,18,0.97), transparent)',
                pointerEvents: 'none',
              }} />
            </div>

            {/* Content */}
            <div style={{ padding: '18px 22px 24px', overflowY: 'auto' }}>
              <p style={{
                color:      'rgba(255,255,255,0.88)',
                fontSize:   14,
                lineHeight: 1.7,
                marginBottom: memory.voiceNote ? 0 : 0,
              }}>
                "{memory.caption}"
              </p>

              {/* Voice player — shown for every memory */}
              {memory.voiceNote && (
                <VoicePlayer src={memory.voiceNote} color={memory.color} />
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}