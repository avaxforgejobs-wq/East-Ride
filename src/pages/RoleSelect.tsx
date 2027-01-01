// Role selection — "Why are you joining East Ride?"
import { useEffect, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { reverseGeocode, setCachedLocation } from '../lib/location'
import { hasValidSession } from '../lib/auth'

type Role = 'customer' | 'driver' | null

export default function RoleSelect() {
  const [selected, setSelected] = useState<Role>(null)
  const [showLocModal, setShowLocModal] = useState(false)
  const navigate = useNavigate()

  // Redirect to dashboard if a 7-day session is active; otherwise show location modal unless permission is already granted
  useEffect(() => {
    let cancelled = false
    let t: ReturnType<typeof setTimeout> | undefined
    const schedulePrompt = () => {
      if (!cancelled) t = setTimeout(() => setShowLocModal(true), 600)
    }

    hasValidSession().then(valid => {
      if (cancelled) return
      if (valid) {
        navigate('/dashboard', { replace: true })
        return
      }
      if (navigator.permissions) {
        navigator.permissions
          .query({ name: 'geolocation' })
          .then(result => {
            if (result.state !== 'granted') {
              schedulePrompt()
            }
          })
          .catch(schedulePrompt)
      } else {
        schedulePrompt()
      }
    })

    return () => {
      cancelled = true
      if (t) clearTimeout(t)
    }
  }, [navigate])

  const handleAllowLocation = () => {
    setShowLocModal(false)
    navigator.geolocation.getCurrentPosition(
      async pos => {
        const { latitude: lat, longitude: lng } = pos.coords
        const geo = await reverseGeocode(lng, lat)
        setCachedLocation({
          lat,
          lng,
          placeName: geo?.placeName,
          city: geo?.city,
          state: geo?.state,
        })
      },
      () => {}, // denied — silent, we'll ask again on the map
      { enableHighAccuracy: true, timeout: 10000 }
    )
  }

  const handleDenyLocation = () => {
    setShowLocModal(false)
  }

  const handleContinue = () => {
    if (!selected) return
    navigate(selected === 'customer' ? '/signup/customer' : '/signup/driver')
  }

  return (
    <div
      style={{
        minHeight: '100svh',
        background: '#F5F1FF',
        display: 'flex',
        flexDirection: 'column',
      }}
    >
      {/* Header */}
      <div style={{
        background: '#fff',
        borderRadius: '0 0 20px 20px',
        padding: '28px 24px 16px',
      }}>
        <img src="/banner.png" alt="East Ride" style={{ height: '52px', width: 'auto' }} />
      </div>

      {/* Content */}
      <div style={{
        flex: 1,
        padding: '32px 24px 120px',
        display: 'flex',
        flexDirection: 'column',
        gap: '28px',
      }}>
        {/* Title block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '12px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#6941C6',
            textTransform: 'uppercase',
          }}>
            Get Started
          </p>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '32px',
            lineHeight: '38px',
            color: '#24202D',
          }}>
            Why are you joining East Ride?
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            lineHeight: '23px',
            color: '#6b6375',
          }}>
            Choose how you want to use East Ride.
          </p>
        </div>

        {/* Options */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '14px' }}>

          {/* Customer option */}
          <button
            onClick={() => setSelected('customer')}
            style={{
              background: '#fff',
              border: `2px solid ${selected === 'customer' ? '#6941C6' : 'transparent'}`,
              borderRadius: '18px',
              padding: '18px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              boxShadow: selected === 'customer'
                ? '0 0 0 4px rgba(105,65,198,0.1)'
                : '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            {/* Icon */}
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: '#F5F1FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="7" r="4" stroke="#6941C6" strokeWidth="2"/>
                <path d="M4 20 C4 16 7.6 13 12 13 C16.4 13 20 16 20 20"
                  stroke="#6941C6" strokeWidth="2" strokeLinecap="round"/>
              </svg>
            </div>

            {/* Text */}
            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '15px',
                color: '#24202D',
                marginBottom: '3px',
              }}>
                I want to book rides (Customer)
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: '#6b6375',
              }}>
                Find and book a ride nearby.
              </p>
            </div>

            {/* Radio */}
            <div style={{
              width: '22px', height: '22px',
              borderRadius: '50%',
              border: `2px solid ${selected === 'customer' ? '#6941C6' : '#c4b8e8'}`,
              background: selected === 'customer' ? '#6941C6' : 'transparent',
              flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}>
              {selected === 'customer' && (
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff' }} />
              )}
            </div>
          </button>

          {/* Driver option */}
          <button
            onClick={() => setSelected('driver')}
            style={{
              background: '#fff',
              border: `2px solid ${selected === 'driver' ? '#6941C6' : 'transparent'}`,
              borderRadius: '18px',
              padding: '18px 16px',
              display: 'flex',
              alignItems: 'center',
              gap: '14px',
              cursor: 'pointer',
              textAlign: 'left',
              transition: 'border-color 0.2s, box-shadow 0.2s',
              boxShadow: selected === 'driver'
                ? '0 0 0 4px rgba(105,65,198,0.1)'
                : '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            {/* Icon */}
            <div style={{
              width: '48px', height: '48px', borderRadius: '14px',
              background: '#F5F1FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="26" height="20" viewBox="0 0 26 20" fill="none" aria-hidden="true">
                <path d="M3 13 L6 5 L20 5 L23 13" stroke="#6941C6" strokeWidth="2" strokeLinecap="round" fill="none"/>
                <rect x="1" y="13" width="24" height="6" rx="3" fill="none" stroke="#6941C6" strokeWidth="2"/>
                <circle cx="6.5" cy="19" r="2.5" fill="#6941C6"/>
                <circle cx="19.5" cy="19" r="2.5" fill="#6941C6"/>
                <rect x="8" y="5" width="4" height="5" rx="1" fill="#6941C6" opacity="0.3"/>
                <rect x="14" y="5" width="4" height="5" rx="1" fill="#6941C6" opacity="0.3"/>
              </svg>
            </div>

            {/* Text */}
            <div style={{ flex: 1 }}>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '15px',
                color: '#24202D',
                marginBottom: '3px',
              }}>
                I want to earn as a driver (Driver)
              </p>
              <p style={{
                fontFamily: 'var(--font-body)',
                fontSize: '13px',
                color: '#6b6375',
              }}>
                Accept trips and earn by driving.
              </p>
            </div>

            {/* Radio */}
            <div style={{
              width: '22px', height: '22px',
              borderRadius: '50%',
              border: `2px solid ${selected === 'driver' ? '#6941C6' : '#c4b8e8'}`,
              background: selected === 'driver' ? '#6941C6' : 'transparent',
              flexShrink: 0,
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              transition: 'all 0.2s',
            }}>
              {selected === 'driver' && (
                <div style={{ width: '8px', height: '8px', borderRadius: '50%', background: '#fff' }} />
              )}
            </div>
          </button>

          <p style={{
            textAlign: 'center',
            fontFamily: 'var(--font-body)',
            fontSize: '14px',
            color: '#6b6375',
            marginTop: '4px',
          }}>
            Already have an account?{' '}
            <button
              type="button"
              onClick={() => navigate('/login')}
              style={{
                background: 'none',
                border: 'none',
                padding: 0,
                cursor: 'pointer',
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '14px',
                color: '#6941C6',
              }}
            >
              Log in
            </button>
          </p>
        </div>
      </div>

      {/* Fixed bottom — Continue button */}
      <div style={{
        position: 'fixed',
        bottom: 0, left: 0, right: 0,
        padding: '16px 24px 40px',
        background: 'linear-gradient(to top, #F5F1FF 70%, transparent)',
      }}>
        <button
          onClick={handleContinue}
          disabled={!selected}
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: '16px',
            background: selected ? '#39236B' : '#d1c8e8',
            color: selected ? '#fff' : '#9e8fc0',
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '17px',
            border: 'none',
            cursor: selected ? 'pointer' : 'default',
            transition: 'background 0.25s, color 0.25s, transform 0.15s',
          }}
          onMouseDown={e => { if (selected) e.currentTarget.style.transform = 'scale(0.97)' }}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Continue
        </button>
      </div>

      {/* Location permission modal */}
      {showLocModal && (
        <div
          style={{
            position: 'fixed', inset: 0, zIndex: 100,
            background: 'rgba(36,32,45,0.55)',
            display: 'flex', alignItems: 'flex-end', justifyContent: 'center',
            backdropFilter: 'blur(2px)',
          }}
        >
          <div
            style={{
              background: '#fff', borderRadius: '24px 24px 0 0',
              padding: '28px 24px 48px',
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
                <path d="M14 2 C9.0 2 5 6.0 5 11 C5 17.5 14 26 14 26 C14 26 23 17.5 23 11 C23 6.0 19.0 2 14 2 Z"
                  stroke="#6941C6" strokeWidth="2" fill="none"/>
                <circle cx="14" cy="11" r="3.5" fill="#6941C6"/>
              </svg>
            </div>

            <h2 style={{
              fontFamily: 'var(--font-heading)', fontWeight: 800,
              fontSize: '20px', color: '#24202D', textAlign: 'center', margin: 0,
            }}>
              Allow location access
            </h2>

            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '14px',
              lineHeight: '22px', color: '#6b6375', textAlign: 'center', margin: 0,
            }}>
              East Ride uses your location to find nearby drivers and calculate accurate fares across South East Nigeria.
            </p>

            <div style={{ width: '100%', display: 'flex', flexDirection: 'column', gap: '10px', marginTop: '8px' }}>
              <button
                onClick={handleAllowLocation}
                style={{
                  width: '100%', padding: '16px', borderRadius: '14px',
                  background: '#39236B', color: '#fff', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px',
                }}
              >
                Allow location
              </button>
              <button
                onClick={handleDenyLocation}
                style={{
                  width: '100%', padding: '16px', borderRadius: '14px',
                  background: '#F5F1FF', color: '#39236B', border: 'none', cursor: 'pointer',
                  fontFamily: 'var(--font-body)', fontWeight: 600, fontSize: '15px',
                }}
              >
                Not now
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  )
}
