import { useState, useEffect } from 'react'
import { motion } from 'framer-motion'
import { MapContainer, TileLayer, useMap } from 'react-leaflet'
import { places } from '../data/places'
import CustomPin from './map/CustomPin'
import PlaceCard from './map/PlaceCard'

// Dark map tiles
const DARK_TILE = 'https://{s}.basemaps.cartocdn.com/dark_all/{z}/{x}/{y}{r}.png'
const TILE_ATTR = '&copy; <a href="https://carto.com/">CARTO</a>'

// Center map on all places
function getCenter() {
  const avgLat = places.reduce((s, p) => s + p.lat, 0) / places.length
  const avgLng = places.reduce((s, p) => s + p.lng, 0) / places.length
  return [avgLat, avgLng]
}

// Fly to selected place
function MapFlyTo({ place }) {
  const map = useMap()
  useEffect(() => {
    if (place) {
      map.flyTo([place.lat, place.lng], 15, { duration: 1.2 })
    }
  }, [place])
  return null
}

// Legend item
function LegendDot({ color, emoji, label }) {
  return (
    <div className="flex items-center gap-2">
      <div
        className="w-6 h-6 rounded-full flex items-center justify-center text-xs"
        style={{ background: `${color}25`, border: `1px solid ${color}50` }}
      >
        {emoji}
      </div>
      <span className="text-xs text-white/40">{label}</span>
    </div>
  )
}

export default function OurMap() {
  const [selected, setSelected] = useState(null)
  const center = getCenter()

  return (
    <section className="relative bg-black min-h-screen py-24 overflow-hidden">

      {/* Header */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={{ once: true }}
        transition={{ duration: 0.8 }}
        className="text-center mb-12 px-6"
      >
        <div className="text-pink-400/60 text-xs tracking-widest uppercase mb-4">
          ✦ Our Journey ✦
        </div>
        <h2 className="text-4xl md:text-6xl font-light text-white mb-4">
          Every place we've been
        </h2>
        <p className="text-white/30 text-sm max-w-sm mx-auto">
          Tap any pin to relive the memory
        </p>
      </motion.div>

      {/* Map container */}
      <motion.div
        initial={{ opacity: 0, scale: 0.98 }}
        whileInView={{ opacity: 1, scale: 1 }}
        viewport={{ once: true }}
        transition={{ duration: 1 }}
        className="relative mx-4 md:mx-12 rounded-3xl overflow-hidden"
        style={{
          height: '60vh',
          minHeight: 400,
          border: '1px solid rgba(255,255,255,0.08)',
          boxShadow: '0 0 80px rgba(236,72,153,0.08)',
        }}
      >
        <MapContainer
          center={center}
          zoom={13}
          style={{ width: '100%', height: '100%' }}
          zoomControl={false}
          scrollWheelZoom={false}
        >
          <TileLayer url={DARK_TILE} attribution={TILE_ATTR} />
          <MapFlyTo place={selected} />
          {places.map((place) => (
            <CustomPin
              key={place.id}
              place={place}
              onClick={setSelected}
            />
          ))}
        </MapContainer>

        {/* Legend overlay */}
        <div
          className="absolute bottom-4 left-4 z-[999] rounded-2xl p-3 flex flex-col gap-2"
          style={{
            background: 'rgba(0,0,0,0.75)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <LegendDot color="#f9a8d4" emoji="💫" label="First meeting" />
          <LegendDot color="#fbbf24" emoji="🍕" label="Date spots" />
          <LegendDot color="#fb7185" emoji="🫶" label="Special places" />
        </div>

        {/* Place count */}
        <div
          className="absolute top-4 right-4 z-[999] rounded-2xl px-3 py-2"
          style={{
            background: 'rgba(0,0,0,0.75)',
            border: '1px solid rgba(255,255,255,0.08)',
            backdropFilter: 'blur(12px)',
          }}
        >
          <span className="text-xs text-white/50">
            {places.length} places · our universe
          </span>
        </div>
      </motion.div>

      {/* Place list below map */}
      <div className="mt-10 px-6 md:px-12 max-w-4xl mx-auto">
        <p className="text-xs text-white/30 tracking-widest uppercase mb-5">
          All our places
        </p>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-3">
          {places.map((place, i) => (
            <motion.div
              key={place.id}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ duration: 0.4, delay: i * 0.07 }}
              onClick={() => setSelected(place)}
              className="flex items-center gap-3 p-3 rounded-2xl cursor-pointer transition-all duration-300 group"
              style={{
                background: selected?.id === place.id
                  ? `${place.color}12`
                  : 'rgba(255,255,255,0.03)',
                border: `1px solid ${selected?.id === place.id
                  ? place.color + '35'
                  : 'rgba(255,255,255,0.07)'}`,
              }}
            >
              <div
                className="w-9 h-9 rounded-xl flex items-center justify-center text-lg flex-shrink-0"
                style={{ background: `${place.color}20` }}
              >
                {place.emoji}
              </div>
              <div className="min-w-0">
                <div className="text-sm text-white/80 truncate group-hover:text-white transition-colors">
                  {place.name}
                </div>
                <div className="text-xs text-white/30 truncate">{place.date}</div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>

      {/* Memory card popup */}
      <PlaceCard place={selected} onClose={() => setSelected(null)} />

      <div className="absolute bottom-0 left-0 right-0 h-24 bg-gradient-to-b from-transparent to-black pointer-events-none" />
    </section>
  )
}