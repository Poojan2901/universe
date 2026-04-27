import { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { useInView } from 'framer-motion'
import { playlist } from '../data/music'
import VinylDisk from './music/VinylDisk'
import ProgressBar from './music/ProgressBar'
import PlaylistItem from './music/PlaylistItem'

export default function MusicPlayer() {
  const [current, setCurrent] = useState(playlist[0])
  const [isPlaying, setIsPlaying] = useState(false)
  const [currentTime, setCurrentTime] = useState(0)
  const [duration, setDuration] = useState(0)
  const [volume, setVolume] = useState(0.8)
  const [showNote, setShowNote] = useState(false)

  const audioRef = useRef(null)
  const sectionRef = useRef(null)
  const isInView = useInView(sectionRef, { amount: 0.4 })

  // Auto-play when section comes into view
  useEffect(() => {
    if (isInView && !isPlaying && audioRef.current?.src) {
      audioRef.current.play().catch(() => {})
      setIsPlaying(true)
    }
    if (!isInView && isPlaying) {
      audioRef.current?.pause()
      setIsPlaying(false)
    }
  }, [isInView])

  // Audio event listeners
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return

    const onTime = () => setCurrentTime(audio.currentTime)
    const onLoad = () => setDuration(audio.duration)
    const onEnd = () => playNext()

    audio.addEventListener('timeupdate', onTime)
    audio.addEventListener('loadedmetadata', onLoad)
    audio.addEventListener('ended', onEnd)
    return () => {
      audio.removeEventListener('timeupdate', onTime)
      audio.removeEventListener('loadedmetadata', onLoad)
      audio.removeEventListener('ended', onEnd)
    }
  }, [current])

  // Change track
  useEffect(() => {
    const audio = audioRef.current
    if (!audio) return
    audio.src = current.src
    audio.volume = volume
    setCurrentTime(0)
    setShowNote(false)
    if (isPlaying) {
      audio.play().catch(() => {})
    }
    // Show note after 1.5s
    const t = setTimeout(() => setShowNote(true), 1500)
    return () => clearTimeout(t)
  }, [current])

  const togglePlay = () => {
    const audio = audioRef.current
    if (!audio) return
    if (isPlaying) {
      audio.pause()
    } else {
      audio.play().catch(() => {})
    }
    setIsPlaying(p => !p)
  }

  const playNext = () => {
    const idx = playlist.findIndex(s => s.id === current.id)
    setCurrent(playlist[(idx + 1) % playlist.length])
  }

  const playPrev = () => {
    const idx = playlist.findIndex(s => s.id === current.id)
    setCurrent(playlist[(idx - 1 + playlist.length) % playlist.length])
  }

  const selectSong = (song) => {
    setCurrent(song)
    setIsPlaying(true)
    setTimeout(() => audioRef.current?.play().catch(() => {}), 100)
  }

  const handleSeek = (time) => {
    if (audioRef.current) {
      audioRef.current.currentTime = time
      setCurrentTime(time)
    }
  }

  const handleVolume = (e) => {
    const v = parseFloat(e.target.value)
    setVolume(v)
    if (audioRef.current) audioRef.current.volume = v
  }

  return (
    <section
      ref={sectionRef}
      className="relative bg-black min-h-screen px-6 py-24 overflow-hidden"
    >
      <audio ref={audioRef} />

      {/* Ambient color blob */}
      <motion.div
        className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 rounded-full pointer-events-none"
        animate={{ background: `radial-gradient(circle, ${current.color}12 0%, transparent 65%)` }}
        transition={{ duration: 1.5 }}
        style={{ width: 600, height: 600 }}
      />

      <div className="relative z-10 max-w-4xl mx-auto">

        {/* Header */}
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          transition={{ duration: 0.8 }}
          className="text-center mb-16"
        >
          <div className="text-pink-400/60 text-xs tracking-widest uppercase mb-4">
            ✦ Our Music Universe ✦
          </div>
          <h2 className="text-4xl md:text-6xl font-light text-white">
            Songs of us
          </h2>
        </motion.div>

        <div className="flex flex-col md:flex-row gap-12 items-start">

          {/* Left — Vinyl + Controls */}
          <div className="flex-1 flex flex-col items-center">

            <VinylDisk
              cover={current.cover}
              color={current.color}
              isPlaying={isPlaying}
            />

            {/* Song info */}
            <motion.div
              key={current.id}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              className="text-center mt-8 mb-6"
            >
              <h3 className="text-xl text-white font-light mb-1">{current.title}</h3>
              <p className="text-white/40 text-sm">{current.artist}</p>
            </motion.div>

            {/* Personal note */}
            <AnimatePresence>
              {showNote && (
                <motion.div
                  initial={{ opacity: 0, y: 8 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -8 }}
                  className="text-center mb-6 px-4 py-3 rounded-2xl max-w-xs"
                  style={{
                    background: `${current.color}10`,
                    border: `1px solid ${current.color}25`,
                  }}
                >
                  <p className="text-sm italic leading-relaxed" style={{ color: current.color }}>
                    "{current.note}"
                  </p>
                </motion.div>
              )}
            </AnimatePresence>

            {/* Progress */}
            <div className="w-full max-w-xs mb-5">
              <ProgressBar
                current={currentTime}
                duration={duration}
                onSeek={handleSeek}
                color={current.color}
              />
            </div>

            {/* Controls */}
            <div className="flex items-center gap-6 mb-5">
              <button
                onClick={playPrev}
                className="text-white/40 hover:text-white/80 transition-colors text-lg"
              >
                ⏮
              </button>
              <motion.button
                whileHover={{ scale: 1.08 }}
                whileTap={{ scale: 0.94 }}
                onClick={togglePlay}
                className="w-14 h-14 rounded-full flex items-center justify-center text-xl transition-all"
                style={{ background: current.color, color: '#000' }}
              >
                {isPlaying ? '⏸' : '▶'}
              </motion.button>
              <button
                onClick={playNext}
                className="text-white/40 hover:text-white/80 transition-colors text-lg"
              >
                ⏭
              </button>
            </div>

            {/* Volume */}
            <div className="flex items-center gap-3 w-full max-w-xs">
              <span className="text-white/30 text-xs">🔈</span>
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={handleVolume}
                className="flex-1 h-1 rounded-full appearance-none cursor-pointer"
                style={{ accentColor: current.color }}
              />
              <span className="text-white/30 text-xs">🔊</span>
            </div>
          </div>

          {/* Right — Playlist */}
          <div className="flex-1 w-full">
            <p className="text-xs text-white/30 tracking-widest uppercase mb-4 px-1">
              Playlist
            </p>
            <div className="space-y-1">
              {playlist.map((song, i) => (
                <PlaylistItem
                  key={song.id}
                  song={song}
                  index={i}
                  isActive={song.id === current.id}
                  onSelect={selectSong}
                />
              ))}
            </div>
          </div>

        </div>
      </div>

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  )
}