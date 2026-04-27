import { motion } from 'framer-motion'

export default function PlaylistItem({ song, index, isActive, onSelect }) {
  return (
    <motion.div
      initial={{ opacity: 0, x: -20 }}
      whileInView={{ opacity: 1, x: 0 }}
      viewport={{ once: true }}
      transition={{ duration: 0.4, delay: index * 0.08 }}
      onClick={() => onSelect(song)}
      className="flex items-center gap-4 p-3 rounded-2xl cursor-pointer transition-all duration-300 group"
      style={{
        background: isActive ? `${song.color}12` : 'transparent',
        border: `1px solid ${isActive ? song.color + '30' : 'transparent'}`,
      }}
    >
      {/* Cover thumbnail */}
      <div
        className="w-10 h-10 rounded-xl flex-shrink-0 overflow-hidden flex items-center justify-center text-lg"
        style={{ background: `${song.color}25` }}
      >
        {song.cover
          ? <img src={song.cover} alt={song.title} className="w-full h-full object-cover" />
          : '🎵'
        }
      </div>

      {/* Info */}
      <div className="flex-1 min-w-0">
        <div
          className="text-sm font-medium truncate transition-colors"
          style={{ color: isActive ? song.color : 'rgba(255,255,255,0.8)' }}
        >
          {song.title}
        </div>
        <div className="text-xs text-white/30 truncate">{song.artist}</div>
      </div>

      {/* Playing indicator */}
      {isActive && (
        <div className="flex items-end gap-0.5 h-4 flex-shrink-0">
          {[1, 2, 3].map((b) => (
            <motion.div
              key={b}
              className="w-0.5 rounded-full"
              style={{ background: song.color }}
              animate={{ height: ['40%', '100%', '60%', '100%', '40%'] }}
              transition={{ duration: 0.8, repeat: Infinity, delay: b * 0.15 }}
            />
          ))}
        </div>
      )}
    </motion.div>
  )
}