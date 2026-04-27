import { motion } from 'framer-motion'
import useLoveStats from '../hooks/useLoveStats'
import StatCard from './stats/StatCard'
import MeetupCountdown from './stats/MeetupCountdown'
import MilestoneBanner from './stats/MilestoneBanner'

export default function LoveStats() {
  const stats = useLoveStats()

  return (
    <section className="relative bg-black min-h-screen px-6 py-24 overflow-hidden">

      {/* Ambient glow */}
      <div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        style={{
          width: 600,
          height: 600,
          background: 'radial-gradient(circle, rgba(249,168,212,0.05) 0%, transparent 70%)',
        }}
      />

      <div className="relative z-10 max-w-2xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-14"
        >
          <div className="text-pink-400/60 text-xs tracking-widest uppercase mb-4">
            ✦ Us, in numbers ✦
          </div>
          <h2 className="text-4xl md:text-6xl font-light text-white mb-4">
            Live love stats
          </h2>
          <p className="text-white/30 text-sm">
            every number is real. every second counts.
          </p>
        </motion.div>

        {/* Main stat — days together */}
        <div className="mb-4">
          <StatCard
            label="days of us"
            value={stats.totalDays}
            emoji="💜"
            color="#f9a8d4"
            delay={0}
            large
          />
        </div>

        {/* Grid stats */}
        <div className="grid grid-cols-2 gap-4 mb-4">
          <StatCard
            label="weeks together"
            value={stats.totalWeeks}
            emoji="📅"
            color="#a78bfa"
            delay={0.1}
          />
          <StatCard
            label="months of chaos"
            value={stats.totalMonths}
            emoji="🌙"
            color="#6ee7b7"
            delay={0.15}
          />
          <StatCard
            label="hours talked (approx)"
            value={stats.hoursTalked}
            emoji="🎙️"
            color="#fbbf24"
            delay={0.2}
          />
          <StatCard
            label="total minutes"
            value={stats.totalMinutes}
            emoji="⏱️"
            color="#fb7185"
            delay={0.25}
          />
        </div>

        {/* Milestone progress */}
        <div className="mb-4">
          <MilestoneBanner
            last={stats.lastMilestone}
            next={stats.nextMilestone}
            totalDays={stats.totalDays}
          />
        </div>

        {/* Countdown to next meetup */}
        <MeetupCountdown />

        {/* Live ticker */}
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8 }}
          className="text-center mt-8"
        >
          <p className="text-white/15 text-xs tabular-nums">
            {stats.totalSeconds.toLocaleString()} seconds and counting 🫶
          </p>
        </motion.div>

      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  )
}