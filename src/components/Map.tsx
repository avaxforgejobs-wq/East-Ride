// Mapbox GL map component — South East Nigeria focused
import { useEffect, useRef } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

// ── Set your Mapbox public token here ──
// Get one free at https://account.mapbox.com/
mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN ?? ''

interface Props {
  onLocate?: () => void
}

// South East Nigeria state capitals approximate coords
const SE_CITIES: { name: string; state: string; lng: number; lat: number; isSelected?: boolean }[] = [
  { name: 'Awka',      state: 'ANAMBRA', lng: 7.0693, lat: 6.2104, isSelected: true },
  { name: 'Enugu',     state: 'ENUGU',   lng: 7.4951, lat: 6.5244 },
  { name: 'Owerri',    state: 'IMO',     lng: 7.0333, lat: 5.4836 },
  { name: 'Umuahia',   state: 'ABIA',    lng: 7.4919, lat: 5.5274 },
  { name: 'Abakaliki', state: 'EBONYI',  lng: 8.1127, lat: 6.3249 },
  { name: 'Onitsha',   state: '',        lng: 6.7748, lat: 6.1428 },
  { name: 'Nsukka',    state: '',        lng: 7.3959, lat: 6.8574 },
  { name: 'Aba',       state: '',        lng: 7.3667, lat: 5.1073 },
]

export default function Map({ onLocate }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return

    if (!mapboxgl.accessToken) {
      console.warn('Mapbox token missing — set VITE_MAPBOX_TOKEN in .env')
      return
    }

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [7.1,  6.1], // centred on Anambra/SE Nigeria
      zoom: 7.2,
      minZoom: 6,
      maxZoom: 14,
      attributionControl: false,
    })

    mapRef.current = map

    map.on('load', () => {
      // Add city markers
      SE_CITIES.forEach(city => {
        const el = document.createElement('div')
        el.style.cssText = `
          width: ${city.isSelected ? '14px' : '8px'};
          height: ${city.isSelected ? '14px' : '8px'};
          border-radius: 50%;
          background: ${city.isSelected ? '#39236B' : '#6941C6'};
          border: ${city.isSelected ? '3px solid #F5F1FF' : '2px solid #fff'};
          box-shadow: 0 2px 6px rgba(57,35,107,0.4);
          cursor: pointer;
        `

        new mapboxgl.Marker({ element: el })
          .setLngLat([city.lng, city.lat])
          .addTo(map)
      })
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  const handleLocate = () => {
    if (!mapRef.current) return
    navigator.geolocation.getCurrentPosition(
      pos => {
        mapRef.current?.flyTo({
          center: [pos.coords.longitude, pos.coords.latitude],
          zoom: 13,
          duration: 1200,
        })
      },
      () => {
        // fallback to Awka
        mapRef.current?.flyTo({ center: [7.0693, 6.2104], zoom: 11, duration: 1200 })
      }
    )
    onLocate?.()
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {/* SOUTH EAST badge */}
      <div style={{
        position: 'absolute', top: '12px', left: '12px',
        background: '#fff',
        borderRadius: '999px',
        padding: '6px 14px',
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        fontSize: '12px',
        color: '#24202D',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
        letterSpacing: '0.05em',
      }}>
        SOUTH EAST
      </div>

      {/* 5 STATES label */}
      <div style={{
        position: 'absolute', top: '12px', right: '12px',
        fontFamily: 'var(--font-body)',
        fontWeight: 700,
        fontSize: '12px',
        color: '#39236B',
        letterSpacing: '0.05em',
      }}>
        5 STATES
      </div>

      {/* Drivers nearby pill */}
      <div style={{
        position: 'absolute', bottom: '12px', left: '12px',
        background: '#fff',
        borderRadius: '999px',
        padding: '8px 14px',
        display: 'flex', alignItems: 'center', gap: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)',
      }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6941C6' }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: '#24202D' }}>
          3 drivers nearby
        </span>
      </div>

      {/* Locate button */}
      <button
        onClick={handleLocate}
        aria-label="Centre map on my location"
        style={{
          position: 'absolute', bottom: '12px', right: '12px',
          width: '44px', height: '44px',
          borderRadius: '14px',
          background: '#fff',
          border: 'none',
          cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 8px rgba(0,0,0,0.12)',
        }}
      >
        <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
          <circle cx="10" cy="10" r="3" stroke="#39236B" strokeWidth="2"/>
          <path d="M10 1 L10 4 M10 16 L10 19 M1 10 L4 10 M16 10 L19 10"
            stroke="#39236B" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="10" cy="10" r="7" stroke="#39236B" strokeWidth="1.5" strokeDasharray="2 2"/>
        </svg>
      </button>
    </div>
  )
}
