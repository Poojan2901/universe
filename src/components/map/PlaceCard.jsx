import { motion, AnimatePresence } from 'framer-motion'
import { useEffect } from 'react'

export default function PlaceCard({ place, onClose }) {
  useEffect(() => {
    const onKey = (e) => { if (e.key === 'Escape') onClose() }
    window.addEventListener('keydown', onKey)
    return () => window.removeEventListener('keydown', onKey)
  }, [onClose])

  return (
    <AnimatePresence>
      {place && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={onClose}
          className="fixed inset-0 z-[1000] flex items-end md:items-center justify-center p-4 md:p-6"
          style={{ background: 'rgba(0,0,0,0.75)', backdropFilter: 'blur(10px)' }}
        >
          <motion.div
            initial={{ opacity: 0, y: 60, scale: 0.95 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 60, scale: 0.95 }}
            transition={{ type: 'spring', damping: 28, stiffness: 320 }}
            onClick={(e) => e.stopPropagation()}
            className="w-full max-w-sm rounded-3xl overflow-hidden"
            style={{
              background: 'rgba(12,12,18,0.97)',
              border: `1px solid ${place.color}35`,
              boxShadow: `0 0 50px ${place.color}25`,
            }}
          >
            {/* Image */}
            <div className="relative aspect-video overflow-hidden">
              {place.image ? (
                <img
                  src={place.image}
                  alt={place.name}
                  className="w-full h-full object-cover"
                  onError={(e) => {
                    e.target.style.display = 'none'
                    e.target.nextSibling.style.display = 'flex'
                  }}
                />
              ) : null}
              <div
                className="absolute inset-0 hidden items-center justify-center text-5xl"
                style={{ background: `linear-gradient(135deg, ${place.color}30, ${place.color}10)` }}
              >
                {place.emoji}
              </div>
              <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-transparent to-transparent" />

              {/* Emoji badge */}
              <div
                className="absolute top-3 left-3 w-9 h-9 rounded-full flex items-center justify-center text-lg"
                style={{ background: `${place.color}30`, border: `1px solid ${place.color}50` }}
              >
                {place.emoji}
              </div>

              {/* Close */}
              <button
                onClick={onClose}
                className="absolute top-3 right-3 w-8 h-8 rounded-full bg-black/40 flex items-center justify-center text-white/60 hover:bg-black/60 transition-colors text-sm"
              >
                ✕
              </button>
            </div>

            {/* Content */}
            <div className="p-5">
              <div
                className="text-xs tracking-widest uppercase mb-2 font-medium"
                style={{ color: place.color }}
              >
                {place.date}
              </div>
              <h3 className="text-lg text-white font-light mb-3 leading-snug">
                {place.name}
              </h3>
              <p className="text-white/55 text-sm leading-relaxed italic">
                "{place.caption}"
              </p>

              {/* Type badge */}
              <div className="mt-4 flex items-center gap-2">
                <div
                  className="px-3 py-1 rounded-full text-xs font-medium"
                  style={{
                    background: `${place.color}15`,
                    color: place.color,
                    border: `1px solid ${place.color}25`,
                  }}
                >
                  {place.type === 'first' ? '⭐ First meeting'
                    : place.type === 'date' ? '🗓 Our date spot'
                    : '💫 Special place'}
                </div>
              </div>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  )
}