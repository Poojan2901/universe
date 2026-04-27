import { motion } from 'framer-motion'

export default function VinylDisk({ cover, color, isPlaying }) {
  return (
    <div className="relative flex items-center justify-center" style={{ width: 220, height: 220 }}>

      {/* Outer glow */}
      <motion.div
        className="absolute inset-0 rounded-full"
        animate={{ opacity: isPlaying ? [0.3, 0.6, 0.3] : 0.1 }}
        transition={{ duration: 2, repeat: Infinity, ease: 'easeInOut' }}
        style={{
          background: `radial-gradient(circle, ${color}40 0%, transparent 70%)`,
          filter: 'blur(16px)',
          transform: 'scale(1.3)',
        }}
      />

      {/* Vinyl record */}
      <motion.div
        className="relative rounded-full overflow-hidden"
        style={{
          width: 200,
          height: 200,
          background: 'radial-gradient(circle at 30% 30%, #2a2a2a, #0a0a0a)',
        }}
        animate={{ rotate: isPlaying ? 360 : 0 }}
        transition={{
          duration: 3,
          repeat: isPlaying ? Infinity : 0,
          ease: 'linear',
        }}
      >
        {/* Vinyl grooves */}
        {[40, 60, 75, 88].map((r, i) => (
          <div
            key={i}
            className="absolute rounded-full border"
            style={{
              width: `${r}%`,
              height: `${r}%`,
              top: `${(100 - r) / 2}%`,
              left: `${(100 - r) / 2}%`,
              borderColor: 'rgba(255,255,255,0.04)',
            }}
          />
        ))}

        {/* Cover art in center */}
        <div
          className="absolute rounded-full overflow-hidden"
          style={{
            width: '42%',
            height: '42%',
            top: '29%',
            left: '29%',
            border: `2px solid ${color}60`,
          }}
        >
          {cover ? (
            <img src={cover} alt="cover" className="w-full h-full object-cover" />
          ) : (
            <div
              className="w-full h-full flex items-center justify-center text-xl"
              style={{ background: `linear-gradient(135deg, ${color}40, ${color}15)` }}
            >
              🎵
            </div>
          )}
        </div>

        {/* Center hole */}
        <div
          className="absolute rounded-full"
          style={{
            width: 10,
            height: 10,
            top: '50%',
            left: '50%',
            transform: 'translate(-50%, -50%)',
            background: '#1a1a1a',
            border: '1px solid rgba(255,255,255,0.15)',
          }}
        />
      </motion.div>

      {/* Tonearm */}
      <motion.div
        className="absolute"
        style={{
          width: 80,
          height: 3,
          top: '18%',
          right: '2%',
          transformOrigin: 'right center',
          background: `linear-gradient(to left, rgba(255,255,255,0.3), rgba(255,255,255,0.1))`,
          borderRadius: 4,
        }}
        animate={{ rotate: isPlaying ? -18 : -8 }}
        transition={{ duration: 0.6, ease: 'easeInOut' }}
      />
    </div>
  )
}