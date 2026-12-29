// Role selection — "Why are you joining East Ride?"
import { useState } from 'react'
import { useNavigate } from 'react-router-dom'

type Role = 'customer' | 'driver' | null

export default function RoleSelect() {
  const [selected, setSelected] = useState<Role>(null)
  const navigate = useNavigate()

  const handleContinue = () => {
    if (!selected) return
    // Navigate based on role — routes to be built later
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
    </div>
  )
}
