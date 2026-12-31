// Fare offer — step 3 of 3
import { useMemo, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { calculateFare, detectCityKey } from '../utils/fare'

const STEP = 50 // adjust in ₦50 steps for precision

export default function FareOffer() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    pickup      = 'Aroma Junction, Awka',
    destination = 'COOU, Igbariam campus',
    vehicle     = 'car',
    distanceKm  = 10,
    durationMin = 38,
  } = (location.state as {
    pickup?: string; destination?: string; vehicle?: string
    distanceKm?: number; durationMin?: number
  }) ?? {}

  // Calculate fares from the algorithm
  const { recommendedFare, minimumFare } = useMemo(
    () => calculateFare(distanceKm, durationMin, vehicle, detectCityKey(pickup)),
    [distanceKm, durationMin, vehicle, pickup]
  )

  const [fare, setFare] = useState(recommendedFare)

  const decrement = () => setFare(f => Math.max(minimumFare, f - STEP))
  const increment = () => setFare(f => f + STEP)

  const belowMin = fare < minimumFare
  const offerStatus = belowMin
    ? `Minimum offer is ₦${minimumFare.toLocaleString('en-NG')}`
    : 'Your offer meets the minimum fare.'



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
            Fare offer
          </span>
        </div>
        <div style={{
          background: '#F9C846', borderRadius: '999px', padding: '6px 14px',
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#39236B',
        }}>
          3 of 3
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '110px 20px 140px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase' }}>
            Price in Naira
          </p>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '30px', lineHeight: '36px', color: '#24202D' }}>
            Offer your fare
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '23px', color: '#6b6375' }}>
            Choose what you'd like to pay for this trip.
          </p>
        </div>

        {/* Fare card */}
        <div style={{
          background: '#39236B', borderRadius: '20px',
          padding: '24px 20px 20px',
          display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '16px',
          position: 'relative', overflow: 'hidden',
        }}>
          {/* Suggested offer pill */}
          <div style={{
            background: '#F9C846', borderRadius: '999px', padding: '7px 20px',
            fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '12px',
            letterSpacing: '0.1em', color: '#39236B', textTransform: 'uppercase',
          }}>
            Suggested Offer
          </div>

          {/* Amount row */}
          <div style={{ display: 'flex', alignItems: 'center', gap: '16px', width: '100%', justifyContent: 'center' }}>
            <button
              onClick={decrement}
              aria-label="Decrease fare"
              style={{
                width: '52px', height: '52px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '28px', color: '#fff', lineHeight: 1 }}>−</span>
            </button>

            <span style={{
              fontFamily: 'var(--font-display)', fontWeight: 900,
              fontSize: '48px', color: '#fff', letterSpacing: '-1px', lineHeight: 1,
              minWidth: '160px', textAlign: 'center',
            }}>
              ₦{fare.toLocaleString('en-NG')}
            </span>

            <button
              onClick={increment}
              aria-label="Increase fare"
              style={{
                width: '52px', height: '52px', borderRadius: '14px',
                background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}
            >
              <span style={{ fontSize: '28px', color: '#fff', lineHeight: 1 }}>+</span>
            </button>
          </div>

          {/* Step hint */}
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.7)' }}>
            Adjust in ₦{STEP} steps · Min ₦{minimumFare.toLocaleString('en-NG')}
          </p>

          {/* Divider */}
          <div style={{ width: '100%', height: '1px', background: 'rgba(255,255,255,0.15)' }} />

          {/* Offer status */}
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.08em', textTransform: 'uppercase',
            color: belowMin ? '#ff8080' : '#F9C846',
          }}>
            {belowMin ? offerStatus : 'Your Offer · Not yet charged'}
          </p>
        </div>

        {/* Route summary card */}
        <div style={{ background: '#fff', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(57,35,107,0.07)' }}>
          <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #f0ecf8' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#6941C6' }} />
              <div style={{ width: '2px', height: '20px', background: '#d1c8e8' }} />
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '3px' }}>Pickup</p>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{pickup}</p>
            </div>
          </div>
          <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#39236B' }} />
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '3px' }}>Destination</p>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{destination}</p>
            </div>
          </div>
        </div>

        {/* Info hint */}
        <div style={{
          background: '#fff', borderRadius: '14px', padding: '14px 16px',
          display: 'flex', alignItems: 'flex-start', gap: '12px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" style={{ flexShrink: 0, marginTop: '1px' }}>
            <circle cx="9" cy="9" r="8" stroke="#6941C6" strokeWidth="1.6" fill="none"/>
            <line x1="9" y1="8" x2="9" y2="13" stroke="#6941C6" strokeWidth="1.8" strokeLinecap="round"/>
            <circle cx="9" cy="5.5" r="1" fill="#6941C6"/>
          </svg>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', lineHeight: '20px', color: '#6b6375' }}>
            Drivers may accept your fare or send a different price. You decide which offer to take.
          </p>
        </div>
      </div>

      {/* Fixed bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 20px 32px',
        background: 'linear-gradient(to top, #F5F1FF 80%, transparent)',
      }}>
        <button
          onClick={() => navigate('/finding-driver', { state: { pickup, destination, vehicle, fare } })}
          disabled={belowMin}
          style={{
            width: '100%', padding: '18px', borderRadius: '16px',
            background: belowMin ? '#d1c8e8' : '#39236B',
            color: belowMin ? '#9e8fc0' : '#fff',
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px',
            border: 'none', cursor: belowMin ? 'default' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            transition: 'transform 0.15s',
            boxShadow: belowMin ? 'none' : '0 4px 20px rgba(57,35,107,0.25)',
          }}
          onMouseDown={e => { if (!belowMin) e.currentTarget.style.transform = 'scale(0.97)' }}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Find a driver <span style={{ fontSize: '20px' }}>→</span>
        </button>
      </div>
    </div>
  )
}
