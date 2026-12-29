// Finding a driver — animated radar screen
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'

export default function FindingDriver() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    pickup      = 'Aroma Junction, Awka',
    destination = 'COOU, Igbariam campus',
    vehicle     = 'car',
    fare        = 7500,
  } = (location.state as { pickup?: string; destination?: string; vehicle?: string; fare?: number }) ?? {}

  const vehicleLabel = vehicle === 'car' ? 'Car' : 'Keke'
  const estTime      = vehicle === 'car' ? '38 min' : '55 min'

  // Dots orbiting the radar
  const [angle, setAngle] = useState(0)
  useEffect(() => {
    const id = setInterval(() => setAngle(a => (a + 1.2) % 360), 16)
    return () => clearInterval(id)
  }, [])

  const toRad = (deg: number) => (deg * Math.PI) / 180
  // Two dots on different orbits
  const dot1 = { r: 72, offset: 0 }
  const dot2 = { r: 48, offset: 130 }

  const dotPos = (r: number, offset: number) => ({
    x: 110 + r * Math.cos(toRad(angle + offset)),
    y: 110 + r * Math.sin(toRad(angle + offset)),
  })

  const p1 = dotPos(dot1.r, dot1.offset)
  const p2 = dotPos(dot2.r, dot2.offset)

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>

      {/* Fixed header */}
      <div style={{
        position: 'fixed', top: 0, left: 0, right: 0, zIndex: 20,
        background: '#39236B', borderRadius: '0 0 20px 20px',
        padding: '28px 20px 20px',
        display: 'flex', alignItems: 'center', justifyContent: 'space-between',
      }}>
        <div style={{ display: 'flex', alignItems: 'center', gap: '14px' }}>
          <button
            onClick={() => navigate(-1)}
            aria-label="Go back"
            style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}
          >
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
              <path d="M11 4 L6 9 L11 14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px', color: '#fff' }}>
            Finding a driver
          </span>
        </div>

        {/* Info icon */}
        <button style={{
          width: '40px', height: '40px', borderRadius: '12px',
          background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
          display: 'flex', alignItems: 'center', justifyContent: 'center',
        }}>
          <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
            <circle cx="10" cy="10" r="8" stroke="#fff" strokeWidth="1.8" fill="none"/>
            <line x1="10" y1="9" x2="10" y2="14" stroke="#fff" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="10" cy="6.5" r="1" fill="#fff"/>
          </svg>
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '110px 20px 120px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase' }}>
            Request Sent
          </p>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '30px', lineHeight: '36px', color: '#24202D' }}>
            Finding your driver
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '23px', color: '#6b6375' }}>
            We're sharing your ₦{fare.toLocaleString('en-NG')} offer with nearby {vehicle} drivers.
          </p>
        </div>

        {/* Radar animation card */}
        <div style={{
          background: '#39236B', borderRadius: '20px',
          padding: '24px 20px 20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
          overflow: 'hidden', position: 'relative',
        }}>
          <svg width="220" height="220" viewBox="0 0 220 220" aria-hidden="true">
            {/* Radar rings */}
            {[88, 66, 44].map((r, i) => (
              <circle key={i} cx="110" cy="110" r={r}
                stroke="rgba(255,255,255,0.12)" strokeWidth="1.5" fill="none"/>
            ))}
            {/* Crosshair lines */}
            <line x1="110" y1="22" x2="110" y2="198" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>
            <line x1="22"  y1="110" x2="198" y2="110" stroke="rgba(255,255,255,0.08)" strokeWidth="1"/>

            {/* Sweep sector */}
            <path
              d={`M 110 110 L ${110 + 88 * Math.cos(toRad(angle))} ${110 + 88 * Math.sin(toRad(angle))}
                  A 88 88 0 0 0 ${110 + 88 * Math.cos(toRad(angle - 60))} ${110 + 88 * Math.sin(toRad(angle - 60))} Z`}
              fill="rgba(105,65,198,0.3)"
            />

            {/* Centre car icon */}
            <circle cx="110" cy="110" r="22" fill="#F9C846"/>
            <g transform="translate(97, 100)">
              <rect x="1" y="8" width="24" height="9" rx="3" fill="#39236B"/>
              <path d="M4 8 L7 2 L19 2 L22 8 Z" fill="#39236B"/>
              <path d="M7 7.5 L9 3 L17 3 L19 7.5 Z" fill="#6941C6" opacity="0.5"/>
              <circle cx="6"  cy="17" r="3.5" fill="#24202D"/>
              <circle cx="20" cy="17" r="3.5" fill="#24202D"/>
              <circle cx="6"  cy="17" r="1.4" fill="#F9C846"/>
              <circle cx="20" cy="17" r="1.4" fill="#F9C846"/>
            </g>

            {/* Orbiting driver dots */}
            <circle cx={p1.x} cy={p1.y} r="6" fill="#F9C846"/>
            <circle cx={p2.x} cy={p2.y} r="5" fill="rgba(255,255,255,0.4)"/>
          </svg>

          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
            Contacting nearby drivers...
          </p>
        </div>

        {/* Route card */}
        <div style={{ background: '#fff', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(57,35,107,0.07)' }}>
          <div style={{ padding: '16px 16px 10px', borderBottom: '1px solid #f0ecf8' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700, letterSpacing: '0.1em', color: '#6941C6', textTransform: 'uppercase', marginBottom: '12px' }}>Your Route</p>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px', marginBottom: '10px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#6941C6', flexShrink: 0 }} />
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{pickup}</p>
            </div>
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', border: '2px solid #39236B', flexShrink: 0 }} />
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{destination}</p>
            </div>
          </div>
        </div>

        {/* Est time info */}
        <div>
          <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '15px', color: '#24202D', marginBottom: '4px' }}>
            {vehicleLabel} · Est. trip time: {estTime}
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375', lineHeight: '20px' }}>
            You can review any counteroffer before accepting.
          </p>
        </div>
      </div>

      {/* Fixed bottom — cancel */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 20px 32px',
        background: 'linear-gradient(to top, #F5F1FF 80%, transparent)',
      }}>
        <button
          onClick={() => navigate('/dashboard')}
          style={{
            width: '100%', padding: '18px', borderRadius: '16px',
            background: '#fff',
            color: '#6941C6',
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px',
            border: '2px solid #d1c8e8', cursor: 'pointer',
            transition: 'transform 0.15s',
          }}
          onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Cancel request
        </button>
      </div>
    </div>
  )
}
