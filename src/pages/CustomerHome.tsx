// Customer home screen — main booking screen
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'
import Map from '../components/Map'

const RECENT_DESTINATIONS = [
  { id: 1, name: 'Eke Awka Market', label: 'Recent destination' },
]

export default function CustomerHome() {
  const navigate = useNavigate()
  const [city] = useState('Awka, Anambra')

  return (
    <div style={{
      minHeight: '100svh',
      display: 'flex',
      flexDirection: 'column',
      background: '#f0ece8',
      position: 'relative',
    }}>

      {/* ── Top header bar ── */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        zIndex: 10,
        background: '#39236B',
        borderRadius: '0 0 20px 20px',
        padding: '20px 20px 18px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        {/* City selector */}
        <button
          style={{
            display: 'flex', alignItems: 'center', gap: '10px',
            background: 'none', border: 'none', cursor: 'pointer', padding: 0,
          }}
        >
          {/* Pin icon */}
          <div style={{
            width: '36px', height: '36px', borderRadius: '10px',
            background: 'rgba(255,255,255,0.15)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}>
            <svg width="16" height="20" viewBox="0 0 16 20" fill="none" aria-hidden="true">
              <path d="M8 1 C4.1 1 1 4.1 1 8 C1 13 8 19 8 19 C8 19 15 13 15 8 C15 4.1 11.9 1 8 1 Z"
                stroke="#F9C846" strokeWidth="1.8" fill="none"/>
              <circle cx="8" cy="8" r="2.5" fill="#F9C846"/>
            </svg>
          </div>
          <div style={{ textAlign: 'left' }}>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600,
              color: '#F9C846', letterSpacing: '0.08em', textTransform: 'uppercase',
              marginBottom: '2px',
            }}>
              Pickup City
            </p>
            <p style={{
              fontFamily: 'var(--font-heading)', fontSize: '17px',
              fontWeight: 800, color: '#fff',
            }}>
              {city} <span style={{ fontSize: '14px' }}>›</span>
            </p>
          </div>
        </button>

        {/* Shield / safety icon */}
        <button
          style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.15)',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
          aria-label="Safety"
        >
          <svg width="20" height="22" viewBox="0 0 20 22" fill="none" aria-hidden="true">
            <path
              d="M10 1 L18 5 L18 11 C18 16 14.5 20.5 10 22 C5.5 20.5 2 16 2 11 L2 5 Z"
              stroke="#fff" strokeWidth="1.8" strokeLinejoin="round" fill="none"
            />
            <path d="M7 11 L9.5 13.5 L14 8"
              stroke="#fff" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"
            />
          </svg>
        </button>
      </div>

      {/* ── Map (full screen behind header + bottom sheet) ── */}
      <div style={{
        position: 'absolute',
        top: 0, left: 0, right: 0,
        height: 'calc(100svh - 220px)',
      }}>
        <Map />
      </div>

      {/* ── Bottom sheet ── */}
      <div style={{
        position: 'absolute',
        bottom: 60, left: 0, right: 0,
        background: '#F5F1FF',
        borderRadius: '24px 24px 0 0',
        padding: '12px 20px 20px',
        boxShadow: '0 -4px 24px rgba(57,35,107,0.12)',
      }}>
        {/* Drag handle */}
        <div style={{
          width: '36px', height: '4px', borderRadius: '999px',
          background: '#d1c8e8', margin: '0 auto 16px',
        }} />

        {/* Book a ride row */}
        <div style={{
          display: 'flex', alignItems: 'center',
          justifyContent: 'space-between', marginBottom: '14px',
        }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: '24px', color: '#24202D',
          }}>
            Book a ride
          </h2>
          <div style={{
            background: '#F9C846', borderRadius: '999px',
            padding: '6px 14px',
            fontFamily: 'var(--font-body)', fontSize: '13px',
            fontWeight: 700, color: '#39236B',
          }}>
            3 min away
          </div>
        </div>

        {/* Where to? search bar */}
        <button
          onClick={() => navigate('/book')}
          style={{
            width: '100%', padding: '18px 16px',
            borderRadius: '14px',
            background: '#39236B',
            border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center',
            justifyContent: 'space-between',
            marginBottom: '12px',
          }}
        >
          <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
            <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
              <circle cx="8" cy="8" r="6" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8"/>
              <path d="M13 13 L17 17" stroke="rgba(255,255,255,0.7)" strokeWidth="1.8" strokeLinecap="round"/>
            </svg>
            <span style={{
              fontFamily: 'var(--font-heading)', fontWeight: 800,
              fontSize: '18px', color: '#fff',
            }}>
              Where to?
            </span>
          </div>
          <span style={{ color: '#fff', fontSize: '20px' }}>→</span>
        </button>

        {/* Recent destinations */}
        {RECENT_DESTINATIONS.map(dest => (
          <button
            key={dest.id}
            style={{
              width: '100%', padding: '14px 16px',
              borderRadius: '14px',
              background: '#fff',
              border: 'none', cursor: 'pointer',
              display: 'flex', alignItems: 'center',
              justifyContent: 'space-between',
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}
          >
            <div style={{ display: 'flex', alignItems: 'center', gap: '12px' }}>
              {/* Clock icon */}
              <div style={{
                width: '36px', height: '36px', borderRadius: '10px',
                background: '#F5F1FF',
                display: 'flex', alignItems: 'center', justifyContent: 'center',
                flexShrink: 0,
              }}>
                <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                  <circle cx="9" cy="9" r="7" stroke="#6941C6" strokeWidth="1.8"/>
                  <path d="M9 5 L9 9 L12 11" stroke="#6941C6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                </svg>
              </div>
              <div style={{ textAlign: 'left' }}>
                <p style={{
                  fontFamily: 'var(--font-body)', fontWeight: 700,
                  fontSize: '14px', color: '#24202D',
                }}>
                  {dest.name}
                </p>
                <p style={{
                  fontFamily: 'var(--font-body)', fontSize: '12px', color: '#6b6375',
                }}>
                  {dest.label}
                </p>
              </div>
            </div>
            <span style={{ color: '#9e8fc0', fontSize: '16px' }}>›</span>
          </button>
        ))}
      </div>

      {/* ── Bottom nav ── */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        height: '60px',
        background: '#fff',
        display: 'flex', alignItems: 'center',
        borderTop: '1px solid #ece8f8',
        zIndex: 20,
      }}>
        {[
          { label: 'Home', icon: 'home', active: true, path: '/dashboard' },
          { label: 'Trips', icon: 'trips', active: false, path: '/trips' },
          { label: 'Account', icon: 'account', active: false, path: '/account' },
        ].map(item => (
          <button
            key={item.label}
            onClick={() => navigate(item.path)}
            style={{
              flex: 1, display: 'flex', flexDirection: 'column',
              alignItems: 'center', justifyContent: 'center', gap: '3px',
              background: 'none', border: 'none', cursor: 'pointer',
              padding: '8px 0',
            }}
          >
            {/* Icons */}
            {item.icon === 'home' && (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <path d="M3 8 L10 2 L17 8 L17 18 L13 18 L13 13 L7 13 L7 18 L3 18 Z"
                  stroke={item.active ? '#6941C6' : '#9e8fc0'}
                  strokeWidth="1.8" strokeLinejoin="round" fill="none"/>
              </svg>
            )}
            {item.icon === 'trips' && (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <rect x="3" y="2" width="14" height="16" rx="3"
                  stroke={item.active ? '#6941C6' : '#9e8fc0'} strokeWidth="1.8" fill="none"/>
                <path d="M7 7 L13 7 M7 11 L11 11"
                  stroke={item.active ? '#6941C6' : '#9e8fc0'} strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            )}
            {item.icon === 'account' && (
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="7" r="3.5"
                  stroke={item.active ? '#6941C6' : '#9e8fc0'} strokeWidth="1.8"/>
                <path d="M3 18 C3 14 6.1 11 10 11 C13.9 11 17 14 17 18"
                  stroke={item.active ? '#6941C6' : '#9e8fc0'} strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
            )}
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 600,
              color: item.active ? '#6941C6' : '#9e8fc0',
            }}>
              {item.label}
            </span>
          </button>
        ))}
      </div>
    </div>
  )
}
