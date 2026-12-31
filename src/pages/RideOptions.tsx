// Ride options — choose vehicle type
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { calculateFare, detectCityKey } from '../utils/fare'

type VehicleType = 'car' | 'keke'

interface RouteInfo {
  distanceKm: number
  durationMin: number
  loading: boolean
  error: boolean
}

async function fetchRoute(pickup: string, destination: string, token: string): Promise<{ distanceKm: number; durationMin: number }> {
  // Geocode both places using Mapbox Geocoding API
  const geocode = async (place: string) => {
    const res = await fetch(
      `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(place)}.json?country=NG&proximity=7.0693,6.2104&access_token=${token}`
    )
    const data = await res.json()
    const [lng, lat] = data.features[0]?.center ?? [7.0693, 6.2104]
    return { lng, lat }
  }

  const [origin, dest] = await Promise.all([geocode(pickup), geocode(destination)])

  // Get driving route from Mapbox Directions API
  const res = await fetch(
    `https://api.mapbox.com/directions/v5/mapbox/driving/${origin.lng},${origin.lat};${dest.lng},${dest.lat}?overview=false&access_token=${token}`
  )
  const data = await res.json()
  const route = data.routes?.[0]

  return {
    distanceKm:  route ? Math.round((route.distance / 1000) * 10) / 10 : 10,
    durationMin: route ? Math.round(route.duration / 60) : 38,
  }
}

const VEHICLES = [
  {
    id: 'car' as VehicleType,
    name: 'Car',
    riders: 'Up to 4 riders',
    detail: '27.4 km · 38 min est.',
    detailColor: '#6941C6',
    icon: (
      <svg width="36" height="28" viewBox="0 0 36 28" fill="none" aria-hidden="true">
        <path d="M4 18 L7 8 L29 8 L32 18" stroke="#6941C6" strokeWidth="2" strokeLinecap="round" fill="none"/>
        <rect x="2" y="18" width="32" height="8" rx="4" fill="none" stroke="#6941C6" strokeWidth="2"/>
        <rect x="8" y="8" width="7" height="7" rx="1.5" fill="#6941C6" opacity="0.25"/>
        <rect x="21" y="8" width="7" height="7" rx="1.5" fill="#6941C6" opacity="0.25"/>
        <circle cx="9"  cy="26" r="4" fill="#6941C6"/>
        <circle cx="27" cy="26" r="4" fill="#6941C6"/>
        <circle cx="9"  cy="26" r="1.5" fill="#F5F1FF"/>
        <circle cx="27" cy="26" r="1.5" fill="#F5F1FF"/>
      </svg>
    ),
  },
  {
    id: 'keke' as VehicleType,
    name: 'Keke',
    riders: 'Up to 3 riders',
    detail: '55 min est. trip',
    detailColor: '#6b6375',
    icon: (
      <svg width="36" height="28" viewBox="0 0 36 28" fill="none" aria-hidden="true">
        {/* Keke (tricycle) */}
        <rect x="8" y="6" width="20" height="14" rx="3" fill="none" stroke="#6b6375" strokeWidth="2"/>
        <path d="M4 20 L8 20" stroke="#6b6375" strokeWidth="2" strokeLinecap="round"/>
        <path d="M4 14 L8 10" stroke="#6b6375" strokeWidth="2" strokeLinecap="round"/>
        <circle cx="9"  cy="24" r="3.5" fill="none" stroke="#6b6375" strokeWidth="2"/>
        <circle cx="27" cy="24" r="3.5" fill="none" stroke="#6b6375" strokeWidth="2"/>
        <rect x="12" y="10" width="12" height="7" rx="1.5" fill="#6b6375" opacity="0.2"/>
        <line x1="18" y1="6" x2="18" y2="10" stroke="#6b6375" strokeWidth="1.5"/>
      </svg>
    ),
  },
]

export default function RideOptions() {
  const navigate = useNavigate()
  const location = useLocation()
  const { pickup = 'Aroma Junction, Awka', destination = 'COOU, Igbariam campus' } =
    (location.state as { pickup?: string; destination?: string }) ?? {}

  const [selected, setSelected] = useState<VehicleType>('car')
  const [route, setRoute] = useState<RouteInfo>({ distanceKm: 10, durationMin: 38, loading: true, error: false })

  useEffect(() => {
    const token = import.meta.env.VITE_MAPBOX_TOKEN
    if (!token) { setRoute(r => ({ ...r, loading: false })); return }

    fetchRoute(pickup, destination, token)
      .then(({ distanceKm, durationMin }) => setRoute({ distanceKm, durationMin, loading: false, error: false }))
      .catch(() => setRoute(r => ({ ...r, loading: false, error: true })))
  }, [pickup, destination])

  // Calculate fares for each vehicle using real distance/duration
  const cityKey = detectCityKey(pickup)
  const carFare  = calculateFare(route.distanceKm, route.durationMin, 'car',  cityKey)
  const kekeFare = calculateFare(route.distanceKm, route.durationMin, 'keke', cityKey)

  const selectedVehicle = selected === 'car'
    ? { name: 'Car',  fare: carFare  }
    : { name: 'Keke', fare: kekeFare }

  const VEHICLES = [
    {
      id: 'car' as VehicleType,
      name: 'Car',
      riders: 'Up to 4 riders',
      detail: route.loading ? 'Calculating...' : `${route.distanceKm} km · ${route.durationMin} min est.`,
      detailColor: '#6941C6',
      fare: carFare,
      icon: (
        <svg width="36" height="28" viewBox="0 0 36 28" fill="none" aria-hidden="true">
          <path d="M4 18 L7 8 L29 8 L32 18" stroke="#6941C6" strokeWidth="2" strokeLinecap="round" fill="none"/>
          <rect x="2" y="18" width="32" height="8" rx="4" fill="none" stroke="#6941C6" strokeWidth="2"/>
          <rect x="8" y="8" width="7" height="7" rx="1.5" fill="#6941C6" opacity="0.25"/>
          <rect x="21" y="8" width="7" height="7" rx="1.5" fill="#6941C6" opacity="0.25"/>
          <circle cx="9"  cy="26" r="4" fill="#6941C6"/>
          <circle cx="27" cy="26" r="4" fill="#6941C6"/>
          <circle cx="9"  cy="26" r="1.5" fill="#F5F1FF"/>
          <circle cx="27" cy="26" r="1.5" fill="#F5F1FF"/>
        </svg>
      ),
    },
    {
      id: 'keke' as VehicleType,
      name: 'Keke',
      riders: 'Up to 3 riders',
      detail: route.loading ? 'Calculating...' : `${route.durationMin + 17} min est. trip`,
      detailColor: '#6b6375',
      fare: kekeFare,
      icon: (
        <svg width="36" height="28" viewBox="0 0 36 28" fill="none" aria-hidden="true">
          <rect x="8" y="6" width="20" height="14" rx="3" fill="none" stroke="#6b6375" strokeWidth="2"/>
          <path d="M4 20 L8 20" stroke="#6b6375" strokeWidth="2" strokeLinecap="round"/>
          <path d="M4 14 L8 10" stroke="#6b6375" strokeWidth="2" strokeLinecap="round"/>
          <circle cx="9"  cy="24" r="3.5" fill="none" stroke="#6b6375" strokeWidth="2"/>
          <circle cx="27" cy="24" r="3.5" fill="none" stroke="#6b6375" strokeWidth="2"/>
          <rect x="12" y="10" width="12" height="7" rx="1.5" fill="#6b6375" opacity="0.2"/>
          <line x1="18" y1="6" x2="18" y2="10" stroke="#6b6375" strokeWidth="1.5"/>
        </svg>
      ),
    },
  ]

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
            Ride options
          </span>
        </div>
        <div style={{
          background: '#F9C846', borderRadius: '999px', padding: '6px 14px',
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#39236B',
        }}>
          2 of 3
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '110px 20px 140px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700, letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase' }}>
            Vehicle Type
          </p>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '30px', lineHeight: '36px', color: '#24202D' }}>
            Choose a ride
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '23px', color: '#6b6375' }}>
            Compare nearby options for your trip.
          </p>
        </div>

        {/* Route summary card */}
        <div style={{ background: '#fff', borderRadius: '18px', overflow: 'hidden', boxShadow: '0 2px 12px rgba(57,35,107,0.08)' }}>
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

        {/* Vehicle options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {VEHICLES.map(v => (
            <button
              key={v.id}
              onClick={() => setSelected(v.id)}
              style={{
                width: '100%', padding: '16px', borderRadius: '16px',
                background: '#fff',
                border: `2px solid ${selected === v.id ? '#6941C6' : 'transparent'}`,
                cursor: 'pointer', textAlign: 'left',
                display: 'flex', alignItems: 'center', gap: '14px',
                boxShadow: selected === v.id ? '0 0 0 4px rgba(105,65,198,0.1)' : '0 1px 4px rgba(0,0,0,0.06)',
                transition: 'border-color 0.2s, box-shadow 0.2s',
              }}
            >
              {/* Vehicle icon */}
              <div style={{
                width: '56px', height: '48px', borderRadius: '12px',
                background: selected === v.id ? '#F5F1FF' : '#f7f5ff',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
              }}>
                {v.icon}
              </div>

              {/* Info */}
              <div style={{ flex: 1 }}>
                <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px', color: '#24202D', marginBottom: '2px' }}>{v.name}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375', marginBottom: '3px' }}>{v.riders}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 600, color: v.detailColor }}>{v.detail}</p>
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', fontWeight: 700, color: '#39236B', marginTop: '2px' }}>
                  ₦{v.fare.recommendedFare.toLocaleString('en-NG')} suggested
                </p>
              </div>

              {/* Radio */}
              <div style={{
                width: '24px', height: '24px', borderRadius: '50%', flexShrink: 0,
                border: `2px solid ${selected === v.id ? '#6941C6' : '#d1c8e8'}`,
                background: selected === v.id ? '#6941C6' : 'transparent',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                transition: 'all 0.2s',
              }}>
                {selected === v.id && (
                  <svg width="12" height="12" viewBox="0 0 12 12" fill="none">
                    <path d="M2 6 L5 9 L10 3" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
                  </svg>
                )}
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Fixed bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 20px 32px',
        background: 'linear-gradient(to top, #F5F1FF 80%, transparent)',
      }}>
        <button
          onClick={() => navigate('/fare-offer', { state: {
            pickup,
            destination,
            vehicle: selected,
            distanceKm:  route.distanceKm,
            durationMin: route.durationMin,
          } })}
          style={{
            width: '100%', padding: '18px', borderRadius: '16px',
            background: '#39236B', color: '#fff',
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            transition: 'transform 0.15s',
            boxShadow: '0 4px 20px rgba(57,35,107,0.25)',
          }}
          onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Continue with {selectedVehicle.name} <span style={{ fontSize: '20px' }}>→</span>        </button>
      </div>
    </div>
  )
}
