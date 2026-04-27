import { motion } from 'framer-motion'

export default function MilestoneBanner({ last, next, totalDays }) {
  if (!next) return null

  const progress = last
    ? ((totalDays - last.days) / (next.days - last.days)) * 100
    : (totalDays / next.days) * 100

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.6, delay: 0.5 }}
      className="rounded-3xl p-5"
      style={{
        background: 'rgba(167,139,250,0.06)',
        border: '1px solid rgba(167,139,250,0.18)',
      }}
    >
      <div className="flex items-center justify-between mb-3">
        <div>
          <div className="text-xs text-violet-400/60 tracking-widest uppercase mb-1">
            Next milestone
          </div>
          <div className="text-white/80 text-sm font-light">
            {next.emoji} {next.label}
          </div>
        </div>
        <div className="text-right">
          <div className="text-2xl text-violet-300 font-light tabular-nums">
            {next.days - totalDays}
          </div>
          <div className="text-xs text-white/30">days to go</div>
        </div>
      </div>

      {/* Progress bar */}
      <div
        className="h-1.5 rounded-full overflow-hidden"
        style={{ background: 'rgba(167,139,250,0.15)' }}
      >
        <motion.div
          initial={{ width: 0 }}
          whileInView={{ width: `${Math.min(progress, 100)}%` }}
          viewport={{ once: true }}
          transition={{ duration: 1.2, delay: 0.8, ease: 'easeOut' }}
          className="h-full rounded-full"
          style={{ background: 'rgba(167,139,250,0.7)' }}
        />
      </div>

      {last && (
        <div className="flex justify-between mt-1.5">
          <span className="text-xs text-white/20">{last.emoji} {last.days}d</span>
          <span className="text-xs text-white/20">{next.emoji} {next.days}d</span>
        </div>
      )}
    </motion.div>
  )
}