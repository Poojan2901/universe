import { useRef } from 'react'
import { motion, useScroll, useTransform } from 'framer-motion'
import { chapters } from '../data/chapters'
import ChatBubble from './ChatBubble'

function ChapterCard({ chapter, index }) {
  const ref = useRef(null)
  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ['start end', 'end start'],
  })

  const y = useTransform(scrollYProgress, [0, 1], [60, -60])
  const opacity = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0, 1, 1, 0])
  const scale = useTransform(scrollYProgress, [0, 0.2, 0.8, 1], [0.95, 1, 1, 0.95])

  const isEven = index % 2 === 0

  return (
    <motion.div
      ref={ref}
      style={{ opacity, scale }}
      className="relative min-h-screen flex items-center justify-center px-6 py-24"
    >
      {/* Parallax background number */}
      <motion.div
        style={{ y }}
        className="absolute text-[20vw] font-bold select-none pointer-events-none"
        style={{ y, color: chapter.color + '08', top: '10%', left: isEven ? '5%' : 'auto', right: isEven ? 'auto' : '5%' }}
      >
        {String(chapter.id).padStart(2, '0')}
      </motion.div>

      <div className={`relative z-10 w-full max-w-4xl flex flex-col ${isEven ? 'md:flex-row' : 'md:flex-row-reverse'} gap-12 items-center`}>

        {/* Left/Right: Chapter info */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? -50 : 50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7 }}
          className="flex-1 text-center md:text-left"
        >
          <div
            className="text-xs tracking-widest uppercase mb-3 font-medium"
            style={{ color: chapter.color }}
          >
            Chapter {chapter.id} · {chapter.date}
          </div>

          <h2 className="text-3xl md:text-5xl font-light text-white mb-6 leading-tight">
            {chapter.title}
          </h2>

          <div
            className="w-12 h-px mb-6"
            style={{ background: chapter.accent }}
          />

          <p className="text-white/50 text-sm italic leading-relaxed">
            "{chapter.memory}"
          </p>
        </motion.div>

        {/* Right/Left: Chat bubbles */}
        <motion.div
          initial={{ opacity: 0, x: isEven ? 50 : -50 }}
          whileInView={{ opacity: 1, x: 0 }}
          viewport={{ once: true, margin: '-80px' }}
          transition={{ duration: 0.7, delay: 0.1 }}
          className="flex-1 w-full"
        >
          <div
            className="rounded-3xl p-6 backdrop-blur-sm"
            style={{
              background: `linear-gradient(135deg, ${chapter.color}15, ${chapter.accent}10)`,
              border: `1px solid ${chapter.color}25`,
            }}
          >
            {/* Chat header */}
            <div className="flex items-center gap-2 mb-5 pb-4 border-b border-white/10">
              <div
                className="w-2 h-2 rounded-full animate-pulse"
                style={{ background: chapter.color }}
              />
              <span className="text-xs text-white/40 tracking-wide">
                {chapter.date}
              </span>
            </div>

            {/* Messages */}
            <div>
              {chapter.messages.map((msg, i) => (
                <ChatBubble key={i} message={msg} index={i} />
              ))}
            </div>
          </div>
        </motion.div>

      </div>
    </motion.div>
  )
}

function TimelineDivider() {
  return (
    <div className="flex justify-center py-4">
      <div className="flex flex-col items-center gap-1">
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
        <div className="w-1.5 h-1.5 rounded-full bg-white/30" />
        <div className="w-px h-12 bg-gradient-to-b from-transparent via-white/20 to-transparent" />
      </div>
    </div>
  )
}

export default function Timeline() {
  return (
    <section className="relative bg-black overflow-hidden">

      {/* Section header */}
      <motion.div
        initial={{ opacity: 0, y: 40 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center pt-24 pb-8 px-6"
      >
        <div className="text-pink-400/60 text-xs tracking-widest uppercase mb-4">
          ✦ Our Story ✦
        </div>
        <h2 className="text-4xl md:text-6xl font-light text-white">
          How we happened
        </h2>
      </motion.div>

      {/* Chapters */}
      {chapters.map((chapter, index) => (
        <div key={chapter.id}>
          <ChapterCard chapter={chapter} index={index} />
          {index < chapters.length - 1 && <TimelineDivider />}
        </div>
      ))}

      {/* Bottom fade */}
      <div className="h-32 bg-gradient-to-b from-transparent to-black" />
    </section>
  )
}