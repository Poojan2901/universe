import { useRef } from 'react'

export default function ProgressBar({ current, duration, onSeek, color }) {
  const barRef = useRef(null)

  const handleClick = (e) => {
    if (!barRef.current || !duration) return
    const rect = barRef.current.getBoundingClientRect()
    const ratio = (e.clientX - rect.left) / rect.width
    onSeek(ratio * duration)
  }

  const fmt = (s) => {
    if (!s || isNaN(s)) return '0:00'
    const m = Math.floor(s / 60)
    const sec = Math.floor(s % 60)
    return `${m}:${sec.toString().padStart(2, '0')}`
  }

  const progress = duration ? (current / duration) * 100 : 0

  return (
    <div>
      <div
        ref={barRef}
        onClick={handleClick}
        className="relative h-1 rounded-full cursor-pointer group"
        style={{ background: 'rgba(255,255,255,0.1)' }}
      >
        <div
          className="absolute left-0 top-0 h-full rounded-full transition-all duration-100"
          style={{ width: `${progress}%`, background: color }}
        />
        {/* Scrubber dot */}
        <div
          className="absolute top-1/2 -translate-y-1/2 w-3 h-3 rounded-full opacity-0 group-hover:opacity-100 transition-opacity"
          style={{ left: `calc(${progress}% - 6px)`, background: color }}
        />
      </div>
      <div className="flex justify-between mt-1.5">
        <span className="text-xs text-white/30">{fmt(current)}</span>
        <span className="text-xs text-white/30">{fmt(duration)}</span>
      </div>
    </div>
  )
}