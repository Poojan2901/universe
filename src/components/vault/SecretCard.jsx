import { motion, AnimatePresence } from 'framer-motion'
import { useEffect, useState } from 'react'

// ── Diary photo viewer ────────────────────────────────────────────────────────
function DiaryViewer({ photos, color, onClose }) {
  const [page, setPage] = useState(0)
  const [dir,  setDir]  = useState(1)   // 1 = forward, -1 = backward

  const goTo = (i) => {
    setDir(i > page ? 1 : -1)
    setPage(i)
  }

  const prev = () => { if (page > 0) goTo(page - 1) }
  const next = () => { if (page < photos.length - 1) goTo(page + 1) }

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === 'Escape')       onClose()
      if (e.key === 'ArrowRight')   next()
      if (e.key === 'ArrowLeft')    prev()
    }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [page])

  return (
    <motion.div
      initial={{ opacity: 0 }}
      animate={{ opacity: 1 }}
      exit={{ opacity: 0 }}
      onClick={onClose}
      className="fixed inset-0 z-[60] flex items-center justify-center p-4"
      style={{ background: 'rgba(0,0,0,0.93)', backdropFilter: 'blur(20px)' }}
    >
      <motion.div
        initial={{ opacity: 0, scale: 0.88, y: 30 }}
        animate={{ opacity: 1, scale: 1, y: 0 }}
        exit={{ opacity: 0, scale: 0.88, y: 30 }}
        transition={{ type: 'spring', damping: 26, stiffness: 300 }}
        onClick={(e) => e.stopPropagation()}
        className="relative flex flex-col items-center"
        style={{ maxWidth: 480, width: '100%' }}
      >
        {/* Diary page wrapper */}
        <div
          className="relative w-full rounded-2xl overflow-hidden"
          style={{
            background:   '#fdf8f0',   // warm paper colour
            boxShadow:    `0 30px 80px rgba(0,0,0,0.7), 0 0 0 1px rgba(0,0,0,0.15), inset 0 0 40px rgba(0,0,0,0.04)`,
            border:       `1px solid rgba(255,255,255,0.08)`,
          }}
        >
          {/* Diary spine line */}
          <div style={{
            position:   'absolute',
            left:       44,
            top:        0,
            bottom:     0,
            width:      1,
            background: `${color}40`,
            zIndex:     2,
          }} />

          {/* Spiral holes */}
          {[14, 30, 46, 62, 78].map((pct, i) => (
            <div key={i} style={{
              position:     'absolute',
              left:         19,
              top:          `${pct}%`,
              width:        12,
              height:       12,
              borderRadius: '50%',
              background:   '#e8ddd0',
              border:       '1px solid #c8b8a0',
              zIndex:       3,
              transform:    'translateY(-50%)',
            }} />
          ))}

          {/* Page counter top */}
          <div style={{
            position:   'absolute',
            top:        12,
            right:      16,
            fontSize:   10,
            color:      '#b0a090',
            letterSpacing: '0.1em',
            zIndex:     4,
            fontFamily: 'Georgia, serif',
          }}>
            {page + 1} / {photos.length}
          </div>

          {/* Photo with page-turn animation */}
          <div style={{ paddingLeft: 52, minHeight: 400, display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
            <AnimatePresence mode="wait" custom={dir}>
              <motion.div
                key={page}
                custom={dir}
                initial={{ opacity: 0, x: dir * 60 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: dir * -60 }}
                transition={{ duration: 0.3, ease: 'easeInOut' }}
                style={{ width: '100%', padding: '20px 16px 20px 12px' }}
              >
                <img
                  src={photos[page]}
                  alt={`Page ${page + 1}`}
                  style={{
                    width:        '100%',
                    height:       'auto',
                    display:      'block',
                    borderRadius: 8,
                    boxShadow:    '0 4px 20px rgba(0,0,0,0.12)',
                    objectFit:    'contain',
                  }}
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
                {/* Fallback */}
                <div style={{
                  display:        'none',
                  height:         300,
                  alignItems:     'center',
                  justifyContent: 'center',
                  color:          '#b0a090',
                  fontSize:       13,
                  fontFamily:     'Georgia, serif',
                  fontStyle:      'italic',
                }}>
                  📷 photo coming soon...
                </div>
              </motion.div>
            </AnimatePresence>
          </div>

          {/* Horizontal ruled lines at bottom — diary feel */}
          <div style={{ paddingLeft: 52, paddingRight: 16, paddingBottom: 20 }}>
            {[0,1,2].map(i => (
              <div key={i} style={{
                height:        1,
                background:    '#e8ddd0',
                marginBottom:  10,
                borderRadius:  1,
              }} />
            ))}
            <div style={{
              fontFamily:  'Georgia, serif',
              fontSize:    11,
              color:       '#b0a090',
              fontStyle:   'italic',
              textAlign:   'right',
            }}>
              — Pinu 💜
            </div>
          </div>
        </div>

        {/* Navigation — only show if more than 1 photo */}
        {photos.length > 1 && (
          <div className="flex items-center gap-6 mt-5">
            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={prev}
              disabled={page === 0}
              style={{
                width:      40,
                height:     40,
                borderRadius: '50%',
                background:   page === 0 ? 'rgba(255,255,255,0.05)' : `${color}20`,
                border:       `1px solid ${page === 0 ? 'rgba(255,255,255,0.08)' : color + '50'}`,
                color:        page === 0 ? 'rgba(255,255,255,0.2)' : color,
                fontSize:     16,
                cursor:       page === 0 ? 'not-allowed' : 'pointer',
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
              }}
            >
              ←
            </motion.button>

            {/* Dot indicators */}
            <div className="flex gap-2">
              {photos.map((_, i) => (
                <motion.div
                  key={i}
                  onClick={() => goTo(i)}
                  whileHover={{ scale: 1.3 }}
                  style={{
                    width:        i === page ? 20 : 7,
                    height:       7,
                    borderRadius: 99,
                    background:   i === page ? color : 'rgba(255,255,255,0.2)',
                    cursor:       'pointer',
                    transition:   'all 0.3s',
                  }}
                />
              ))}
            </div>

            <motion.button
              whileHover={{ scale: 1.1 }} whileTap={{ scale: 0.9 }}
              onClick={next}
              disabled={page === photos.length - 1}
              style={{
                width:      40,
                height:     40,
                borderRadius: '50%',
                background:   page === photos.length - 1 ? 'rgba(255,255,255,0.05)' : `${color}20`,
                border:       `1px solid ${page === photos.length - 1 ? 'rgba(255,255,255,0.08)' : color + '50'}`,
                color:        page === photos.length - 1 ? 'rgba(255,255,255,0.2)' : color,
                fontSize:     16,
                cursor:       page === photos.length - 1 ? 'not-allowed' : 'pointer',
                display:      'flex',
                alignItems:   'center',
                justifyContent: 'center',
              }}
            >
              →
            </motion.button>
          </div>
        )}

        <p style={{ color: 'rgba(255,255,255,0.2)', fontSize: 11, marginTop: 16 }}>
          tap outside to close · {photos.length > 1 ? '← → to turn pages' : ''}
        </p>
      </motion.div>
    </motion.div>
  )
}

// ── Main SecretCard modal ─────────────────────────────────────────────────────
export default function SecretCard({ secret, onClose }) {
  const [showDiary, setShowDiary] = useState(false)

  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape' && !showDiary) onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose, showDiary])

  // Reset diary page when a new secret opens
  useEffect(() => { setShowDiary(false) }, [secret])

  const hasPhotos = secret?.photos?.length > 0

  return (
    <>
      <AnimatePresence>
        {secret && !showDiary && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
            className="fixed inset-0 z-50 flex items-center justify-center p-6"
            style={{ background: 'rgba(0,0,0,0.88)', backdropFilter: 'blur(16px)' }}
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.8, y: 40 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.8, y: 40 }}
              transition={{ type: 'spring', damping: 24, stiffness: 280 }}
              onClick={(e) => e.stopPropagation()}
              className="relative max-w-md w-full rounded-3xl p-8 text-center"
              style={{
                background: 'rgba(10,10,16,0.98)',
                border:     `1px solid ${secret.color}35`,
                boxShadow:  `0 0 80px ${secret.color}20`,
              }}
            >
              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-4 right-4 w-8 h-8 rounded-full bg-white/5 flex items-center justify-center text-white/40 hover:text-white/70 transition-colors text-sm"
              >
                ✕
              </button>

              {/* Emoji */}
              <motion.div
                animate={{ rotate: [0, 8, -8, 0] }}
                transition={{ duration: 3, repeat: Infinity, repeatDelay: 2 }}
                className="text-5xl mb-6"
              >
                {secret.emoji}
              </motion.div>

              {/* Type badge */}
              <div
                className="inline-block px-3 py-1 rounded-full text-xs tracking-widest uppercase mb-4 font-medium"
                style={{
                  background: `${secret.color}15`,
                  color:       secret.color,
                  border:      `1px solid ${secret.color}25`,
                }}
              >
                {secret.type === 'future' ? '✨ future plans' : '💌 secret message'}
              </div>

              {/* Title */}
              <h3 className="text-xl text-white font-light mb-5 leading-snug">
                {secret.title}
              </h3>

              {/* Divider */}
              <div className="w-8 h-px mx-auto mb-5" style={{ background: secret.color }} />

              {/* Content */}
              <p className="text-base leading-relaxed italic" style={{ color: 'rgba(255,255,255,0.75)' }}>
                "{secret.content}"
              </p>

              {/* Open handwritten diary button */}
              {hasPhotos && (
                <motion.button
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.97 }}
                  onClick={() => setShowDiary(true)}
                  className="mt-7 flex items-center gap-2 mx-auto px-5 py-2.5 rounded-full text-sm font-medium transition-all"
                  style={{
                    background: `${secret.color}18`,
                    border:     `1px solid ${secret.color}45`,
                    color:       secret.color,
                    cursor:      'pointer',
                  }}
                >
                  📖 Open handwritten {secret.photos.length > 1 ? `pages (${secret.photos.length})` : 'page'}
                </motion.button>
              )}

              <p className="text-white/15 text-xs mt-6">tap anywhere to close</p>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Diary viewer layer */}
      <AnimatePresence>
        {secret && showDiary && (
          <DiaryViewer
            photos={secret.photos}
            color={secret.color}
            onClose={() => setShowDiary(false)}
          />
        )}
      </AnimatePresence>
    </>
  )
}