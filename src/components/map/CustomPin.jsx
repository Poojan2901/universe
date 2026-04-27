import { divIcon } from 'leaflet'
import { Marker } from 'react-leaflet'
import { renderToStaticMarkup } from 'react-dom/server'

function PinHTML({ color, emoji }) {
  return (
    <div style={{
      display: 'flex',
      flexDirection: 'column',
      alignItems: 'center',
      cursor: 'pointer',
    }}>
      <div style={{
        width: 42,
        height: 42,
        borderRadius: '50% 50% 50% 0',
        transform: 'rotate(-45deg)',
        background: color,
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'center',
        boxShadow: `0 4px 20px ${color}80`,
        border: '2px solid rgba(255,255,255,0.3)',
      }}>
        <span style={{ transform: 'rotate(45deg)', fontSize: 18 }}>
          {emoji}
        </span>
      </div>
      <div style={{
        width: 2,
        height: 8,
        background: color,
        marginTop: 0,
        opacity: 0.6,
      }} />
    </div>
  )
}

export default function CustomPin({ place, onClick }) {
  const icon = divIcon({
    html: renderToStaticMarkup(
      <PinHTML color={place.color} emoji={place.emoji} />
    ),
    className: '',
    iconSize: [42, 58],
    iconAnchor: [21, 58],
  })

  return (
    <Marker
      position={[place.lat, place.lng]}
      icon={icon}
      eventHandlers={{ click: () => onClick(place) }}
    />
  )
}