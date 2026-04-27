import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { hiddenStars } from '../../data/vault'

export default function HiddenStars({ foundCount, onFind }) {
  const [found, setFound] = useState([])

  const handleFind = (star) => {
    if (found.includes(star.id)) return
    setFound(f => [...f, star.id])
    onFind(found.length + 1)
  }

  return (
    <>
      {hiddenStars.map((star) => {
        const isFound = found.includes(star.id)
        return (
          <motion.button
            key={star.id}
            onClick={() => handleFind(star)}
            className="fixed z-30 cursor-pointer"
            style={{ top: star.top, left: star.left }}
            animate={{
              opacity: isFound ? [1, 0] : [0.08, 0.25, 0.08],
              scale:   isFound ? [1, 1.8, 0] : 1,
            }}
            transition={isFound
              ? { duration: 0.5 }
              : { duration: 3 + star.id, repeat: Infinity, ease: 'easeInOut' }
            }
            title="✨"
          >
            <span style={{ fontSize: 18, filter: 'blur(0.5px)' }}>✦</span>
          </motion.button>
        )
      })}

      {/* Found toast */}
      <AnimatePresence>
        {foundCount > 0 && foundCount < hiddenStars.length && (
          <motion.div
            key={foundCount}
            initial={{ opacity: 0, y: 20, x: '-50%' }}
            animate={{ opacity: 1, y: 0, x: '-50%' }}
            exit={{ opacity: 0, y: -10, x: '-50%' }}
            className="fixed bottom-8 left-1/2 z-50 px-4 py-2 rounded-full text-xs"
            style={{
              background: 'rgba(249,168,212,0.15)',
              border: '1px solid rgba(249,168,212,0.3)',
              color: '#f9a8d4',
            }}
          >
            ✦ found {foundCount} of {hiddenStars.length} hidden stars
          </motion.div>
        )}
      </AnimatePresence>
    </>
  )
}