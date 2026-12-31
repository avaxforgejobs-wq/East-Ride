// Mapbox GL map component — South East Nigeria focused
import { useEffect, useRef, useState } from 'react'
import mapboxgl from 'mapbox-gl'
import 'mapbox-gl/dist/mapbox-gl.css'

mapboxgl.accessToken = import.meta.env.VITE_MAPBOX_TOKEN ?? ''

interface Props {
  onLocate?: (coords: { lat: number; lng: number }) => void
}

const SE_CITIES: { name: string; lng: number; lat: number; isSelected?: boolean }[] = [
  { name: 'Awka',      lng: 7.0693, lat: 6.2104, isSelected: true },
  { name: 'Enugu',     lng: 7.4951, lat: 6.5244 },
  { name: 'Owerri',    lng: 7.0333, lat: 5.4836 },
  { name: 'Umuahia',   lng: 7.4919, lat: 5.5274 },
  { name: 'Abakaliki', lng: 8.1127, lat: 6.3249 },
  { name: 'Onitsha',   lng: 6.7748, lat: 6.1428 },
  { name: 'Nsukka',    lng: 7.3959, lat: 6.8574 },
  { name: 'Aba',       lng: 7.3667, lat: 5.1073 },
]

export default function Map({ onLocate }: Props) {
  const containerRef = useRef<HTMLDivElement>(null)
  const mapRef = useRef<mapboxgl.Map | null>(null)
  const [showModal, setShowModal] = useState(false)

  useEffect(() => {
    if (!containerRef.current || mapRef.current) return
    if (!mapboxgl.accessToken) {
      console.warn('Mapbox token missing — set VITE_MAPBOX_TOKEN in .env')
      return
    }

    const map = new mapboxgl.Map({
      container: containerRef.current,
      style: 'mapbox://styles/mapbox/light-v11',
      center: [7.1, 6.1],
      zoom: 7.2,
      minZoom: 6,
      maxZoom: 14,
      attributionControl: true,
    })

    mapRef.current = map

    map.on('load', () => {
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

      // Auto-locate if permission is already granted
      navigator.permissions?.query({ name: 'geolocation' }).then(result => {
        if (result.state === 'granted') {
          doLocate()
        }
      }).catch(() => {})
    })

    return () => {
      map.remove()
      mapRef.current = null
    }
  }, [])

  const [permDenied, setPermDenied] = useState(false)

  const doLocate = () => {
    if (!('geolocation' in navigator)) {
      setPermDenied(true)
      return
    }
    navigator.geolocation.getCurrentPosition(
      pos => {
        const { longitude, latitude } = pos.coords

        document.getElementById('user-loc-marker')?.remove()

        const el = document.createElement('div')
        el.id = 'user-loc-marker'
        el.style.cssText = `
          width: 16px; height: 16px; border-radius: 50%;
          background: #6941C6; border: 3px solid #fff;
          animation: pulse-loc 1.5s ease-out infinite;
        `
        if (!document.getElementById('pulse-loc-style')) {
          const s = document.createElement('style')
          s.id = 'pulse-loc-style'
          s.textContent = `@keyframes pulse-loc {
            0%   { box-shadow: 0 0 0 0 rgba(105,65,198,0.4); }
            70%  { box-shadow: 0 0 0 12px rgba(105,65,198,0); }
            100% { box-shadow: 0 0 0 0 rgba(105,65,198,0); }
          }`
          document.head.appendChild(s)
        }

        new mapboxgl.Marker({ element: el })
          .setLngLat([longitude, latitude])
          .addTo(mapRef.current!)

        mapRef.current?.flyTo({ center: [longitude, latitude], zoom: 14, duration: 1400, essential: true })
        onLocate?.({ lat: latitude, lng: longitude })
      },
      err => {
        if (err.code === err.PERMISSION_DENIED) {
          setPermDenied(true)
          setShowModal(true)
        }
      },
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleLocateClick = () => {
    // Check if permission already granted — skip modal if so
    if (navigator.permissions) {
      navigator.permissions.query({ name: 'geolocation' }).then(result => {
        if (result.state === 'granted') {
          doLocate()
        } else {
          setShowModal(true)
        }
      })
    } else {
      setShowModal(true)
    }
  }

  const handleAllow = () => {
    setShowModal(false)
    doLocate()
  }

  return (
    <div style={{ position: 'relative', width: '100%', height: '100%' }}>
      <div ref={containerRef} style={{ width: '100%', height: '100%' }} />

      {/* SOUTH EAST badge */}
      <div style={{
        position: 'absolute', top: '12px', left: '12px',
        background: '#fff', borderRadius: '999px', padding: '6px 14px',
        fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '12px',
        color: '#24202D', boxShadow: '0 2px 8px rgba(0,0,0,0.1)', letterSpacing: '0.05em',
        pointerEvents: 'none',
      }}>
        SOUTH EAST
      </div>

      {/* 5 STATES */}
      <div style={{
        position: 'absolute', top: '12px', right: '12px',
        fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '12px',
        color: '#39236B', letterSpacing: '0.05em', pointerEvents: 'none',
      }}>
        5 STATES
      </div>

      {/* Drivers nearby */}
      <div style={{
        position: 'absolute', bottom: '16px', left: '12px',
        background: '#fff', borderRadius: '999px', padding: '8px 14px',
        display: 'flex', alignItems: 'center', gap: '8px',
        boxShadow: '0 2px 8px rgba(0,0,0,0.1)', pointerEvents: 'none',
      }}>
        <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#6941C6' }} />
        <span style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: '#24202D' }}>
          3 drivers nearby
        </span>
      </div>

      {/* ── Locate / crosshair button — bottom-right of map ── */}
      <button
        onClick={handleLocateClick}
        aria-label="Find my location"
        style={{
          position: 'absolute', bottom: '100px', right: '12px',
          width: '44px', height: '44px', borderRadius: '14px',
          background: '#fff', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
          boxShadow: '0 2px 10px rgba(0,0,0,0.15)',
          zIndex: 5,
        }}
      >
        <svg width="22" height="22" viewBox="0 0 22 22" fill="none" aria-hidden="true">
          <circle cx="11" cy="11" r="9" stroke="#39236B" strokeWidth="1.8" fill="none"/>
          <circle cx="11" cy="11" r="3.5" stroke="#39236B" strokeWidth="1.8" fill="none"/>
          <line x1="11" y1="1"  x2="11" y2="5"  stroke="#39236B" strokeWidth="1.8" strokeLinecap="round"/>
          <line x1="11" y1="17" x2="11" y2="21" stroke="#39236B" strokeWidth="1.8" strokeLinecap="round"/>
          <line x1="1"  y1="11" x2="5"  y2="11" stroke="#39236B" strokeWidth="1.8" strokeLinecap="round"/>
          <line x1="17" y1="11" x2="21" y2="11" stroke="#39236B" strokeWidth="1.8" strokeLinecap="round"/>
        </svg>
      </button>

      {/* ── Location permission modal ── */}
      {showModal && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(36,32,45,0.55)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
            backdropFilter: 'blur(2px)',
          }}
          onClick={() => setShowModal(false)}
        >
          <div
            onClick={e => e.stopPropagation()}
            style={{
              background: '#fff', borderRadius: '24px 24px 0 0',
              padding: '28px 24px 44px',
              width: '100%', maxWidth: '480px',
              display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
              animation: 'slideUp 0.28s cubic-bezier(0.22,1,0.36,1)',
            }}
          >
            <style>{`@keyframes slideUp { from { transform: translateY(100%); opacity: 0; } to { transform: translateY(0); opacity: 1; } }`}</style>

            {/* Icon */}
            <div style={{
              width: '64px', height: '64px', borderRadius: '50%',
              background: '#F5F1FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="28" height="28" viewBox="0 0 28 28" fill="none" aria-hidden="true">
                <circle cx="14" cy="14" r="11" stroke="#6941C6" strokeWidth="2" fill="none"/>
                <circle cx="14" cy="14" r="4.5" stroke="#6941C6" strokeWidth="2" fill="none"/>
                <line x1="14" y1="1"  x2="14" y2="5"  stroke="#6941C6" strokeWidth="2" strokeLinecap="round"/>
                <line x1="14" y1="23" x2="14" y2="27" stroke="#6941C6" strokeWidth="2" strokeLinecap="round"/>
                <line x1="1"  y1="14" x2="5"  y2="14" stroke="#6941C6" strokeWidth="2" strokeLinecap="round"/>
                <line x1="23" y1="14" x2="27" y2="14" stroke="#6941C6" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>

            {/* Title */}
            <h2 style={{
              fontFamily: 'var(--font-heading)', fontWeight: 800,
              fontSize: '20px', color: '#24202D', textAlign: 'center', margin: 0,
            }}>
              {permDenied ? 'Location access blocked' : 'Allow location access'}
            </h2>

            {/* Body */}
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '14px',
              lineHeight: '22px', color: '#6b6375', textAlign: 'center', margin: 0,
            }}>
              {permDenied
                ? 'You\'ve blocked location access. To enable it, go to your browser settings and allow location for this site.'
                : 'East Ride needs your location to show drivers nearby and centre the map on you.'}
            </p>

            {/* Buttons */}
            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              {!permDenied && (
                <button
                  onClick={handleAllow}
                  style={{
                    width: '100%', padding: '16px', borderRadius: '14px',
                    background: '#39236B', color: '#fff', border: 'none', cursor: 'pointer',
                    fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px',
                  }}
                >
                  Enable location
                </button>
              )}
              <button
                onClick={() => { setShowModal(false); setPermDenied(false) }}
                style={{
                  width: '100%', padding: '16px', borderRadius: '14px',
                  background: '#F5F1FF', color: '#39236B', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '15px',
                }}
              >
                {permDenied ? 'OK' : 'Cancel'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
