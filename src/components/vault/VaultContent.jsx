import { useState } from 'react'
import { motion } from 'framer-motion'
import { secrets } from '../../data/vault'
import SecretCard from './SecretCard'

export default function VaultContent() {
  const [selected, setSelected] = useState(null)

  return (
    <div>
      <motion.div
        initial={{ opacity: 0, scale: 0.9 }}
        animate={{ opacity: 1, scale: 1 }}
        transition={{ duration: 0.5 }}
        className="text-center mb-8"
      >
        <div className="text-3xl mb-3">🔓</div>
        <h3 className="text-xl text-white font-light mb-2">
          You found it
        </h3>
        <p className="text-white/40 text-sm">
          {secrets.length} secrets, just for you
        </p>
      </motion.div>

      <div className="grid grid-cols-1 gap-3">
        {secrets.map((secret, i) => (
          <motion.div
            key={secret.id}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            onClick={() => setSelected(secret)}
            className="flex items-center gap-4 p-4 rounded-2xl cursor-pointer transition-all duration-300 group"
            style={{
              background: 'rgba(255,255,255,0.03)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {/* Emoji */}
            <div
              className="w-11 h-11 rounded-xl flex items-center justify-center text-xl flex-shrink-0"
              style={{ background: `${secret.color}18` }}
            >
              {secret.emoji}
            </div>

            {/* Info */}
            <div className="flex-1 min-w-0">
              <div
                className="text-sm font-light text-white/80 group-hover:text-white transition-colors truncate"
              >
                {secret.title}
              </div>
              <div className="text-xs mt-0.5" style={{ color: secret.color + '80' }}>
                {secret.type === 'future' ? 'future plans' : 'secret message'}
              </div>
            </div>

            {/* Arrow */}
            <motion.div
              className="text-white/20 group-hover:text-white/50 transition-colors text-sm flex-shrink-0"
              animate={{ x: [0, 3, 0] }}
              transition={{ duration: 1.5, repeat: Infinity, delay: i * 0.2 }}
            >
              →
            </motion.div>
          </motion.div>
        ))}
      </div>

      <SecretCard secret={selected} onClose={() => setSelected(null)} />
    </div>
  )
}