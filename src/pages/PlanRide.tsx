// Plan your ride — route selection page
import { useCallback, useEffect, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'
import { addRecentPlace, getCachedLocation, getRecentPlaces, reverseGeocode, searchPlaces, setCachedLocation, type PlaceSuggestion, type RecentPlace } from '../lib/location'

export default function PlanRide() {
  const navigate = useNavigate()
  const location = useLocation()
  const initialDest = (location.state as { destination?: string } | null)?.destination ?? ''
  const cached = getCachedLocation()
  const [pickup, setPickup]           = useState(cached?.placeName ?? '')
  const [pickupCoords, setPickupCoords] = useState<{ lat: number; lng: number } | null>(
    cached ? { lat: cached.lat, lng: cached.lng } : null
  )
  const [locating, setLocating]       = useState(false)
  const [destination, setDestination] = useState(initialDest)
  const [destinationCoords, setDestinationCoords] = useState<{ lat: number; lng: number } | null>(null)
  const [editing, setEditing]         = useState<'pickup' | 'destination' | null>(null)
  const [suggestions, setSuggestions] = useState<PlaceSuggestion[]>([])
  const [searching, setSearching]     = useState(false)
  const [recentPlaces, setRecentPlaces] = useState<RecentPlace[]>([])

  useEffect(() => {
    getRecentPlaces().then(setRecentPlaces)
  }, [])

  // Debounced place autocomplete when typing pickup or destination
  useEffect(() => {
    if (!editing) {
      setSuggestions([])
      return
    }
    const query = editing === 'destination' ? destination : pickup
    if (query.trim().length < 2) {
      setSuggestions([])
      return
    }

    let cancelled = false
    setSearching(true)
    const t = setTimeout(async () => {
      const results = await searchPlaces(query, pickupCoords)
      if (!cancelled) {
        setSuggestions(results)
        setSearching(false)
      }
    }, 250)

    return () => {
      cancelled = true
      clearTimeout(t)
    }
  }, [editing, pickup, destination, pickupCoords])

  const handleSelectSuggestion = (place: PlaceSuggestion) => {
    if (editing === 'destination') {
      setDestination(place.fullAddress)
      setDestinationCoords({ lat: place.lat, lng: place.lng })
    } else if (editing === 'pickup') {
      setPickup(place.fullAddress)
      setPickupCoords({ lat: place.lat, lng: place.lng })
    }
    setSuggestions([])
    setEditing(null)
  }

  const locatePickup = useCallback(() => {
    if (!('geolocation' in navigator) || locating) return
    setLocating(true)
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude: lat, longitude: lng } = pos.coords
        setPickupCoords({ lat, lng })
        const geo = await reverseGeocode(lng, lat)
        const address = geo?.placeName ?? `${lat.toFixed(4)}, ${lng.toFixed(4)}`
        setPickup(address)
        setCachedLocation({
          lat,
          lng,
          placeName: address,
          city: geo?.city,
          state: geo?.state,
        })
        setLocating(false)
      },
      () => setLocating(false),
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }, [locating])

  useEffect(() => {
    navigator.permissions?.query({ name: 'geolocation' }).then(result => {
      if (result.state === 'granted') {
        locatePickup()
      }
    }).catch(() => {})
  }, []) // eslint-disable-line react-hooks/exhaustive-deps

  const handleSeeOptions = () => {
    if (!pickup || !destination) return
    addRecentPlace(destination)
    navigate('/ride-options', { state: { pickup, destination, pickupCoords, destinationCoords } })
  }

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>

      {/* Header — fixed */}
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
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <path d="M11 4 L6 9 L11 14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
          </button>
          <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px', color: '#fff' }}>
            Plan your ride
          </span>
        </div>

        {/* Step badge */}
        <div style={{
          background: '#F9C846', borderRadius: '999px', padding: '6px 14px',
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#39236B',
        }}>
          1 of 3
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '110px 20px 140px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            Your Route
          </p>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '30px', lineHeight: '36px', color: '#24202D' }}>
            Where are you going?
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '23px', color: '#6b6375' }}>
            Plan a ride anywhere in the South East.
          </p>
        </div>

        {/* Route card */}
        <div style={{
          background: '#fff', borderRadius: '18px',
          padding: '0', overflow: 'hidden',
          boxShadow: '0 2px 12px rgba(57,35,107,0.08)',
        }}>
          {/* Pickup row */}
          <div
            style={{
              padding: '16px 16px',
              display: 'flex', alignItems: 'center', gap: '12px',
              borderBottom: '1px solid #f0ecf8',
              cursor: 'pointer',
              background: editing === 'pickup' ? '#faf8ff' : '#fff',
            }}
            onClick={() => {
              if (!pickup) {
                locatePickup()
              } else {
                setEditing(editing === 'pickup' ? null : 'pickup')
              }
            }}
          >
            {/* Route line + dot */}
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#6941C6' }} />
              <div style={{ width: '2px', height: '20px', background: '#d1c8e8' }} />
            </div>

            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '4px' }}>Pickup</p>
              {editing === 'pickup' ? (
                <input
                  autoFocus
                  value={pickup}
                  onChange={e => { setPickup(e.target.value); setPickupCoords(null) }}
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D', border: 'none', outline: 'none', background: 'transparent', width: '100%' }}
                />
              ) : (
                <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: pickup ? '#24202D' : '#9e8fc0' }}>
                  {locating ? 'Getting current location...' : pickup || 'Tap to use current location'}
                </p>
              )}
            </div>

            {/* Locate icon */}
            <button
              type="button"
              onClick={e => { e.stopPropagation(); locatePickup() }}
              aria-label="Use current location for pickup"
              style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: '#F5F1FF', border: 'none', cursor: 'pointer',
                display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                opacity: locating ? 0.5 : 1,
              }}
            >
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <circle cx="9" cy="9" r="7" stroke="#6941C6" strokeWidth="1.6" fill="none"/>
                <circle cx="9" cy="9" r="2.5" stroke="#6941C6" strokeWidth="1.6" fill="none"/>
                <line x1="9" y1="1" x2="9" y2="3.5" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="9" y1="14.5" x2="9" y2="17" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="1" y1="9" x2="3.5" y2="9" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
                <line x1="14.5" y1="9" x2="17" y2="9" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </button>
          </div>

          {/* Destination row */}
          <div
            style={{
              padding: '16px 16px',
              display: 'flex', alignItems: 'center', gap: '12px',
              cursor: 'pointer',
              background: editing === 'destination' ? '#faf8ff' : '#fff',
            }}
            onClick={() => setEditing(editing === 'destination' ? null : 'destination')}
          >
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', flexShrink: 0 }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#39236B' }} />
            </div>

            <div style={{ flex: 1 }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '4px' }}>Destination</p>
              {editing === 'destination' ? (
                <input
                  autoFocus
                  placeholder="Search destination"
                  value={destination}
                  onChange={e => { setDestination(e.target.value); setDestinationCoords(null) }}
                  style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D', border: 'none', outline: 'none', background: 'transparent', width: '100%' }}
                />
              ) : (
                <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{destination || 'Enter destination'}</p>
              )}
            </div>

            {/* Checkmark */}
            {destination && (
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                <path d="M3 9 L7.5 13.5 L15 5" stroke="#6941C6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            )}
          </div>
        </div>

        {/* Autocomplete suggestions */}
        {editing && (searching || suggestions.length > 0) && (
          <div style={{
            background: '#fff', borderRadius: '16px', overflow: 'hidden',
            boxShadow: '0 4px 16px rgba(57,35,107,0.1)',
          }}>
            {searching && suggestions.length === 0 ? (
              <p style={{ padding: '14px 16px', fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375', margin: 0 }}>
                Searching locations...
              </p>
            ) : (
              suggestions.map((place, idx) => (
                <button
                  key={place.id}
                  type="button"
                  onClick={() => handleSelectSuggestion(place)}
                  style={{
                    width: '100%', padding: '13px 16px', background: '#fff', border: 'none',
                    borderBottom: idx < suggestions.length - 1 ? '1px solid #f0ecf8' : 'none',
                    cursor: 'pointer', display: 'flex', alignItems: 'center', gap: '12px', textAlign: 'left',
                  }}
                >
                  <div style={{
                    width: '32px', height: '32px', borderRadius: '10px',
                    background: '#F5F1FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <svg width="15" height="17" viewBox="0 0 16 20" fill="none" aria-hidden="true">
                      <path d="M8 1 C4.1 1 1 4.1 1 8 C1 13 8 19 8 19 C8 19 15 13 15 8 C15 4.1 11.9 1 8 1 Z" stroke="#6941C6" strokeWidth="1.8" fill="none"/>
                      <circle cx="8" cy="8" r="2.2" fill="#6941C6"/>
                    </svg>
                  </div>
                  <div style={{ minWidth: 0, flex: 1 }}>
                    <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '14px', color: '#24202D', margin: 0 }}>
                      {place.name}
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-body)', fontSize: '12px', color: '#6b6375', margin: 0,
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {place.fullAddress}
                    </p>
                  </div>
                </button>
              ))
            )}
          </div>
        )}

        {/* Recent places */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '22px', color: '#24202D' }}>
            Recent places
          </h2>

          {recentPlaces.length === 0 ? (
            <div style={{
              width: '100%', padding: '18px 16px', borderRadius: '14px',
              background: '#fff', boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
              textAlign: 'center',
            }}>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#6b6375', margin: 0 }}>
                No recent places
              </p>
            </div>
          ) : (
            recentPlaces.map(place => (
              <button
                key={place.id}
                onClick={() => setDestination(place.name)}
                style={{
                  width: '100%', padding: '14px 16px', borderRadius: '14px',
                  background: '#fff', border: 'none', cursor: 'pointer',
                  display: 'flex', alignItems: 'center', justifyContent: 'space-between',
                  boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
                }}
              >
                <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
                  <div style={{
                    width: '36px', height: '36px', borderRadius: '10px',
                    background: '#F5F1FF', display: 'flex', alignItems: 'center', justifyContent: 'center', flexShrink: 0,
                  }}>
                    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                      <circle cx="9" cy="9" r="7" stroke="#6941C6" strokeWidth="1.8"/>
                      <path d="M9 5 L9 9 L12 11" stroke="#6941C6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                    </svg>
                  </div>
                  <div style={{ textAlign: 'left' }}>
                    <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '14px', color: '#24202D' }}>{place.name}</p>
                    <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#6b6375' }}>{place.sub}</p>
                  </div>
                </div>
                <span style={{ color: '#9e8fc0', fontSize: '18px' }}>→</span>
              </button>
            ))
          )}
        </div>
      </div>

      {/* Fixed bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 20px 32px',
        background: 'linear-gradient(to top, #F5F1FF 70%, transparent)',
      }}>
        <button
          onClick={handleSeeOptions}
          disabled={!pickup || !destination}
          style={{
            width: '100%', padding: '18px', borderRadius: '16px',
            background: pickup && destination ? '#39236B' : '#d1c8e8',
            color: pickup && destination ? '#fff' : '#9e8fc0',
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px',
            border: 'none', cursor: pickup && destination ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            transition: 'background 0.2s, transform 0.15s',
          }}
          onMouseDown={e => { if (pickup && destination) e.currentTarget.style.transform = 'scale(0.97)' }}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          See ride options <span style={{ fontSize: '20px' }}>→</span>
        </button>
      </div>
    </div>
  )
}
