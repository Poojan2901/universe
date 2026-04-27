import { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { PASSWORD } from '../../data/vault'

export default function PasswordGate({ onUnlock }) {
  const [value, setValue] = useState('')
  const [error, setError] = useState(false)
  const [shaking, setShaking] = useState(false)

  const tryUnlock = () => {
    if (value.toLowerCase().trim() === PASSWORD.toLowerCase()) {
      onUnlock()
    } else {
      setError(true)
      setShaking(true)
      setTimeout(() => { setShaking(false); setError(false); setValue('') }, 800)
    }
  }

  const handleKey = (e) => {
    if (e.key === 'Enter') tryUnlock()
  }

  return (
    <div className="flex flex-col items-center">

      {/* Lock icon */}
      <motion.div
        animate={{ scale: [1, 1.05, 1] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="text-5xl mb-6"
      >
        🔐
      </motion.div>

      <h3 className="text-2xl text-white font-light mb-2">
        Secret Vault
      </h3>
      <p className="text-white/30 text-sm mb-8 text-center max-w-xs">
        You know the password. Think about what I'd choose. 💜
      </p>

      {/* Hint */}
      <div
        className="px-3 py-1.5 rounded-full text-xs mb-6"
        style={{
          background: 'rgba(249,168,212,0.08)',
          border: '1px solid rgba(249,168,212,0.2)',
          color: 'rgba(249,168,212,0.6)',
        }}
      >
        hint: eight latters, four digts, no space, all lowercase
      </div>

      {/* Input */}
      <motion.div
        animate={shaking ? { x: [-8, 8, -8, 8, 0] } : { x: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-xs"
      >
        <input
          type="text"
          value={value}
          onChange={(e) => setValue(e.target.value)}
          onKeyDown={handleKey}
          placeholder="enter password…"
          className="w-full px-5 py-3 rounded-2xl text-sm text-center text-white/80 placeholder-white/20 outline-none transition-all duration-300"
          style={{
            background: 'rgba(255,255,255,0.04)',
            border: `1px solid ${error
              ? 'rgba(239,68,68,0.5)'
              : 'rgba(255,255,255,0.1)'}`,
          }}
        />

        <AnimatePresence>
          {error && (
            <motion.p
              initial={{ opacity: 0, y: -4 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0 }}
              className="text-red-400/70 text-xs text-center mt-2"
            >
              nope 😅 think harder
            </motion.p>
          )}
        </AnimatePresence>
      </motion.div>

      {/* Unlock button */}
      <motion.button
        whileHover={{ scale: 1.04 }}
        whileTap={{ scale: 0.96 }}
        onClick={tryUnlock}
        className="mt-5 px-8 py-3 rounded-full text-sm transition-all duration-300"
        style={{
          background: value ? 'rgba(249,168,212,0.15)' : 'rgba(255,255,255,0.04)',
          border: `1px solid ${value ? 'rgba(249,168,212,0.4)' : 'rgba(255,255,255,0.08)'}`,
          color: value ? '#f9a8d4' : 'rgba(255,255,255,0.2)',
        }}
      >
        Unlock 🔓
      </motion.button>
    </div>
  )
}