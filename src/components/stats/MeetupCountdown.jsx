import { motion } from 'framer-motion'
import useCountdown from '../../hooks/useCountdown'
import { config } from '../../data/loveStats'

function TimeUnit({ value, label, color }) {
  return (
    <div className="flex flex-col items-center">
      <motion.div
        key={value}
        initial={{ y: -10, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        className="text-3xl md:text-4xl font-light tabular-nums"
        style={{ color }}
      >
        {String(value).padStart(2, '0')}
      </motion.div>
      <div className="text-xs text-white/30 mt-1 tracking-widest uppercase">
        {label}
      </div>
    </div>
  )
}

export default function MeetupCountdown() {
  const { date, label, emoji } = config.nextMeetup
  const { days, hours, minutes, seconds, passed } = useCountdown(date)
  const color = '#f9a8d4'

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.7, delay: 0.3 }}
      className="rounded-3xl p-6 text-center"
      style={{
        background: 'rgba(249,168,212,0.05)',
        border: '1px solid rgba(249,168,212,0.15)',
      }}
    >
      <div className="text-2xl mb-2">{emoji}</div>
      <div className="text-xs text-pink-400/60 tracking-widest uppercase mb-6">
        {label}
      </div>

      {passed ? (
        <motion.div
          initial={{ scale: 0.8, opacity: 0 }}
          animate={{ scale: 1, opacity: 1 }}
          className="text-2xl text-white/80"
        >
          it's today 🥺 go enjoy every second
        </motion.div>
      ) : (
        <>
          <div className="flex items-center justify-center gap-6 md:gap-10">
            <TimeUnit value={days}    label="days"    color={color} />
            <div className="text-white/20 text-2xl mb-4">:</div>
            <TimeUnit value={hours}   label="hours"   color={color} />
            <div className="text-white/20 text-2xl mb-4">:</div>
            <TimeUnit value={minutes} label="mins"    color={color} />
            <div className="text-white/20 text-2xl mb-4">:</div>
            <TimeUnit value={seconds} label="secs"    color={color} />
          </div>

          <p className="text-white/20 text-xs mt-6 italic">
            every second counts 💜
          </p>
        </>
      )}
    </motion.div>
  )
}