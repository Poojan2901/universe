import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { cardPairs } from '../../data/games'

function buildDeck(pairs) {
  const deck = pairs.flatMap((card) => [
    { ...card, uid: `${card.id}-a` },
    { ...card, uid: `${card.id}-b` },
  ])
  for (let i = deck.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1))
    ;[deck[i], deck[j]] = [deck[j], deck[i]]
  }
  return deck
}

export default function CardGame({ onComplete }) {
  const [cards,   setCards]   = useState(() => buildDeck(cardPairs))
  const [flipped, setFlipped] = useState([])
  const [matched, setMatched] = useState([])
  const [moves,   setMoves]   = useState(0)
  const [won,     setWon]     = useState(false)
  const [locked,  setLocked]  = useState(false)

  useEffect(() => {
    if (matched.length > 0 && matched.length === cardPairs.length) {
      setTimeout(() => { setWon(true); onComplete?.() }, 600)
    }
  }, [matched])

  useEffect(() => {
    if (flipped.length !== 2) return
    setLocked(true)
    setMoves(m => m + 1)
    const [uidA, uidB] = flipped
    const cardA = cards.find(c => c.uid === uidA)
    const cardB = cards.find(c => c.uid === uidB)
    if (cardA && cardB && cardA.id === cardB.id) {
      setMatched(m => [...m, cardA.id])
      setFlipped([])
      setLocked(false)
    } else {
      setTimeout(() => { setFlipped([]); setLocked(false) }, 950)
    }
  }, [flipped])

  const handleFlip = (uid) => {
    if (locked) return
    if (flipped.includes(uid)) return
    if (flipped.length >= 2) return
    const card = cards.find(c => c.uid === uid)
    if (matched.includes(card?.id)) return
    setFlipped(f => [...f, uid])
  }

  const reset = () => {
    setCards(buildDeck(cardPairs))
    setFlipped([])
    setMatched([])
    setMoves(0)
    setWon(false)
    setLocked(false)
  }

  if (won) {
    return (
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        className="text-center py-8"
      >
        <div className="text-5xl mb-4">🎉</div>
        <h3 className="text-2xl font-light text-white mb-2">You got them all!</h3>
        <p className="text-white/50 text-sm mb-6">{moves} moves · not bad 😏</p>
        <motion.div
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
          className="px-4 py-3 rounded-2xl text-sm text-violet-300 border border-violet-400/30 bg-violet-400/5 max-w-xs mx-auto mb-4"
        >
          🔓 Another secret unlocked!
        </motion.div>
        <button onClick={reset} className="text-xs text-white/30 hover:text-white/60 transition-colors underline">
          play again
        </button>
      </motion.div>
    )
  }

  return (
    <div>
      <div className="flex justify-between items-center mb-5">
        <p className="text-xs text-white/40">Match the pairs 💜</p>
        <p className="text-xs text-white/40">{moves} moves</p>
      </div>

      <div className="grid grid-cols-4 gap-3">
        {cards.map((card) => {
          const isFlipped = flipped.includes(card.uid)
          const isMatched = matched.includes(card.id)
          const show      = isFlipped || isMatched

          return (
            <motion.div
              key={card.uid}
              whileHover={!show && !locked ? { scale: 1.06 } : {}}
              whileTap={!show && !locked ? { scale: 0.94 } : {}}
              onClick={() => handleFlip(card.uid)}
              className="aspect-square rounded-2xl flex flex-col items-center justify-center select-none"
              style={{
                cursor: show || locked ? 'default' : 'pointer',
                background: show
                  ? isMatched ? 'rgba(16,185,129,0.15)' : 'rgba(167,139,250,0.15)'
                  : 'rgba(255,255,255,0.05)',
                border: `1px solid ${show
                  ? isMatched ? 'rgba(16,185,129,0.5)' : 'rgba(167,139,250,0.5)'
                  : 'rgba(255,255,255,0.08)'}`,
                transition: 'background 0.3s, border 0.3s',
                boxShadow: isMatched ? '0 0 14px rgba(16,185,129,0.25)' : 'none',
              }}
            >
              <AnimatePresence mode="wait">
                {show ? (
                  <motion.div
                    key="front"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="text-center pointer-events-none"
                  >
                    <div className="text-2xl mb-1">{card.emoji}</div>
                    <div className="text-white/50 text-xs leading-tight px-1">{card.label}</div>
                  </motion.div>
                ) : (
                  <motion.div
                    key="back"
                    initial={{ opacity: 0, scale: 0.5 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.5 }}
                    transition={{ duration: 0.2 }}
                    className="text-pink-300/40 text-2xl pointer-events-none"
                  >
                    💜
                  </motion.div>
                )}
              </AnimatePresence>
            </motion.div>
          )
        })}
      </div>
    </div>
  )
}