import { motion } from 'framer-motion'
import { secretMessage } from '../../data/games'

export default function SecretReveal({ unlockedCount }) {
  if (unlockedCount === 0) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
      className="mt-10 relative"
    >
      <div className="absolute inset-0 rounded-3xl"
        style={{
          background: 'linear-gradient(135deg, rgba(236,72,153,0.08), rgba(167,139,250,0.08))',
          border: '1px solid rgba(236,72,153,0.2)',
        }}
      />
      <div className="relative p-6 text-center">
        <motion.div
          animate={{ rotate: [0, 10, -10, 0] }}
          transition={{ duration: 2, repeat: Infinity, repeatDelay: 3 }}
          className="text-3xl mb-4"
        >
          💌
        </motion.div>
        <p className="text-xs text-pink-400/60 tracking-widest uppercase mb-4">
          🔓 Secret unlocked
        </p>
        <p className="text-white/80 text-base leading-relaxed italic max-w-sm mx-auto">
          "{secretMessage}"
        </p>
        {unlockedCount >= 2 && (
          <motion.p
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 0.5 }}
            className="text-white/30 text-xs mt-4"
          >
            You found both secrets 💜 You really do know me.
          </motion.p>
        )}
      </div>
    </motion.div>
  )
}