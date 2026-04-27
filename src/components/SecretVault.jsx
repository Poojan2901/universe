import { useState } from 'react'
import { motion } from 'framer-motion'
import PasswordGate from './vault/PasswordGate'
import VaultContent from './vault/VaultContent'
import HiddenStars from './vault/HiddenStars'

export default function SecretVault() {
  const [unlocked, setUnlocked] = useState(false)
  const [starsFound, setStarsFound] = useState(0)

  return (
    <>
      {/* Hidden stars float over the entire page */}
      <HiddenStars
        foundCount={starsFound}
        onFind={setStarsFound}
      />

      <section className="relative bg-black min-h-screen px-6 py-24 overflow-hidden">

        {/* Ambient glow */}
        <div
          className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
          style={{
            width: 500,
            height: 500,
            background: 'radial-gradient(circle, rgba(249,168,212,0.05) 0%, transparent 70%)',
          }}
        />

        <div className="relative z-10 max-w-md mx-auto">

          {/* Header */}
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
            className="text-center mb-12"
          >
            <div className="text-pink-400/60 text-xs tracking-widest uppercase mb-4">
              ✦ Hidden ✦
            </div>
            <h2 className="text-4xl md:text-5xl font-light text-white mb-4">
              Secret Vault
            </h2>
            <p className="text-white/30 text-sm">
              some things are just for you 🔐
            </p>
          </motion.div>

          {/* Stars found counter */}
          {starsFound > 0 && (
            <motion.div
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mb-6"
            >
              <span
                className="text-xs px-3 py-1.5 rounded-full"
                style={{
                  background: 'rgba(249,168,212,0.08)',
                  border: '1px solid rgba(249,168,212,0.2)',
                  color: 'rgba(249,168,212,0.7)',
                }}
              >
                ✦ {starsFound} / 5 hidden stars found
              </span>
            </motion.div>
          )}

          {/* Main panel */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.6, delay: 0.2 }}
            className="rounded-3xl p-8"
            style={{
              background: 'rgba(255,255,255,0.02)',
              border: '1px solid rgba(255,255,255,0.07)',
            }}
          >
            {unlocked
              ? <VaultContent />
              : <PasswordGate onUnlock={() => setUnlocked(true)} />
            }
          </motion.div>

          {/* Hint about hidden stars */}
          {!unlocked && (
            <motion.p
              initial={{ opacity: 0 }}
              whileInView={{ opacity: 1 }}
              viewport={{ once: true }}
              transition={{ delay: 1 }}
              className="text-center text-white/15 text-xs mt-6"
            >
              psst… there are hidden stars scattered across the page ✦
            </motion.p>
          )}
        </div>

        <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-black pointer-events-none" />
      </section>
    </>
  )
}