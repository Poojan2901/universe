import { useState, useEffect } from 'react'
import { motion, AnimatePresence } from 'framer-motion'

const lines = [
  { text: "You made it to the end.",                       delay: 0,     color: "rgba(255,255,255,0.4)" },
  { text: "Or maybe…",                                     delay: 3000,  color: "rgba(255,255,255,0.4)" },
  { text: "this is just the beginning.",                   delay: 5500,  color: "rgba(255,255,255,0.6)" },
  { text: "Every photo.",                                  delay: 9000,  color: "rgba(249,168,212,0.6)" },
  { text: "Every song.",                                   delay: 11000, color: "rgba(167,139,250,0.6)" },
  { text: "Every late night.",                             delay: 13000, color: "rgba(110,231,183,0.6)" },
  { text: "Every fight we got through.",                   delay: 15000, color: "rgba(251,191,36,0.6)"  },
  { text: "Every moment I almost didn't say it.",          delay: 17500, color: "rgba(251,113,133,0.6)" },
  { text: "It was all leading here.",                      delay: 20500, color: "rgba(255,255,255,0.5)" },
  { text: "To you.",                                       delay: 23500, color: "rgba(255,255,255,0.7)" },
  { text: "I love you 3000 My Kiraa",                      delay: 25000, color: "rgba(255,255,255,0.7)" },
  { text: "In this universe…",                             delay: 27000, color: "rgba(255,255,255,0.5)" },
  { text: "it was always YOU and will be YOU.",            delay: 30000, color: "#f9a8d4",  large: true },
]

function useTypingLine(text, startDelay, speed = 50) {
  const [displayed, setDisplayed] = useState('')
  const [started, setStarted] = useState(false)
  const [done, setDone] = useState(false)

  useEffect(() => {
    const startTimer = setTimeout(() => {
      setStarted(true)
      let i = 0
      const interval = setInterval(() => {
        setDisplayed(text.slice(0, i + 1))
        i++
        if (i >= text.length) {
          clearInterval(interval)
          setDone(true)
        }
      }, speed)
      return () => clearInterval(interval)
    }, startDelay)

    return () => clearTimeout(startTimer)
  }, [])

  return { displayed, started, done }
}

function FinaleLine({ line, isLast }) {
  const { displayed, started } = useTypingLine(line.text, line.delay, isLast ? 80 : 50)

  if (!started) return null

  return (
    <motion.div
      initial={{ opacity: 0, y: 8 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.6 }}
      className={`mb-4 ${isLast ? 'mt-8' : ''}`}
    >
      <span
        className="font-light leading-relaxed"
        style={{
          color: line.color,
          fontSize: line.large ? 'clamp(2rem, 6vw, 4rem)' : 'clamp(1rem, 3vw, 1.4rem)',
          letterSpacing: line.large ? '-0.02em' : 'normal',
        }}
      >
        {displayed}
        {!line.large && (
          <span className="animate-pulse opacity-60" style={{ color: line.color }}>|</span>
        )}
      </span>
    </motion.div>
  )
}

function Starfield() {
  return (
    <div className="fixed inset-0 pointer-events-none">
      {Array.from({ length: 120 }).map((_, i) => (
        <motion.div
          key={i}
          className="absolute rounded-full bg-white"
          style={{
            width:  Math.random() * 1.5 + 0.5,
            height: Math.random() * 1.5 + 0.5,
            left:   `${Math.random() * 100}%`,
            top:    `${Math.random() * 100}%`,
          }}
          animate={{ opacity: [0.05, Math.random() * 0.4 + 0.1, 0.05] }}
          transition={{
            duration: 2 + Math.random() * 4,
            repeat: Infinity,
            delay: Math.random() * 5,
          }}
        />
      ))}
    </div>
  )
}

export default function Finale({ onRestart }) {
  const [showButton, setShowButton] = useState(false)
  const [restarting, setRestarting] = useState(false)
  const totalDuration = lines[lines.length - 1].delay + 3000

  useEffect(() => {
    const t = setTimeout(() => setShowButton(true), totalDuration)
    return () => clearTimeout(t)
  }, [])

  const handleRestart = () => {
    setRestarting(true)
    setTimeout(() => onRestart(), 1500)
  }

  return (
    <AnimatePresence>
      <motion.section
        initial={{ opacity: 0 }}
        animate={{ opacity: restarting ? 0 : 1 }}
        transition={{ duration: restarting ? 1.5 : 2 }}
        className="relative min-h-screen bg-black flex items-center justify-center px-8 py-24 overflow-hidden"
      >
        <Starfield />

        {/* Ambient center glow */}
        <motion.div
          className="fixed inset-0 pointer-events-none"
          animate={{
            background: [
              'radial-gradient(ellipse at center, rgba(249,168,212,0.03) 0%, transparent 60%)',
              'radial-gradient(ellipse at center, rgba(167,139,250,0.04) 0%, transparent 60%)',
              'radial-gradient(ellipse at center, rgba(249,168,212,0.03) 0%, transparent 60%)',
            ]
          }}
          transition={{ duration: 8, repeat: Infinity, ease: 'easeInOut' }}
        />

        <div className="relative z-10 max-w-2xl mx-auto text-left">

          {/* Lines */}
          {lines.map((line, i) => (
            <FinaleLine
              key={i}
              line={line}
              isLast={i === lines.length - 1}
            />
          ))}

          {/* Heart pulse after last line */}
          <AnimatePresence>
            {showButton && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 2 }}
                className="mt-16"
              >
                {/* Beating heart */}
                {/* <motion.div
                  className="text-4xl mb-10"
                  animate={{ scale: [1, 1.15, 1, 1.1, 1] }}
                  transition={{ duration: 1, repeat: Infinity, ease: 'easeInOut' }}
                >
                  💜
                </motion.div> */}

                {/* Restart button */}
                <motion.button
                  initial={{ opacity: 0, y: 16 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.8, duration: 0.8 }}
                  whileHover={{ scale: 1.04 }}
                  whileTap={{ scale: 0.96 }}
                  onClick={handleRestart}
                  className="px-8 py-3 rounded-full text-sm tracking-widest transition-all duration-500"
                  style={{
                    border: '1px solid rgba(249,168,212,0.35)',
                    color: 'rgba(249,168,212,0.8)',
                    background: 'rgba(249,168,212,0.05)',
                  }}
                >
                  Start Again 🔁
                </motion.button>

                {/* Final whisper */}
                <motion.p
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 2, duration: 2 }}
                  className="mt-8 text-xs text-white/15 italic"
                >
                  made with every bit of love I have. all of it. 🫶
                </motion.p>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </motion.section>
    </AnimatePresence>
  )
}