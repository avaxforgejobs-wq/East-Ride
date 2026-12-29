// Slide 3 — Offer your fare
import { useState } from 'react'

interface Props {
  onSkip: () => void
}

export default function OnboardSlide3({ onSkip }: Props) {
  const [fare, setFare] = useState(7500)

  const decrement = () => setFare(f => Math.max(500, f - 500))
  const increment = () => setFare(f => f + 500)

  const formatted = fare.toLocaleString('en-NG')

  return (
    <div
      style={{
        minHeight: '100svh',
        background: '#F5F1FF',
        display: 'flex',
        flexDirection: 'column',
        paddingBottom: '200px',
      }}
    >
      {/* Header */}
      <div style={{
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
        padding: '28px 24px 16px',
        background: '#fff',
        borderRadius: '0 0 20px 20px',
      }}>
        <img src="/banner.png" alt="East Ride" style={{ height: '52px', width: 'auto' }} />
        <button
          onClick={onSkip}
          style={{
            background: '#F5F1FF',
            border: 'none',
            borderRadius: '12px',
            padding: '10px 20px',
            fontFamily: 'var(--font-body)',
            fontWeight: 600,
            fontSize: '15px',
            color: '#39236B',
            cursor: 'pointer',
          }}
        >
          Skip
        </button>
      </div>

      {/* Content */}
      <div style={{ padding: '24px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Fare card */}
        <div
          className="onboard-animate-card"
          style={{
            background: '#39236B',
            borderRadius: '20px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '16px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Decorative arc */}
          <svg aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, opacity: 0.15 }}
            width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle cx="80" cy="0" r="60" stroke="#fff" strokeWidth="12" fill="none" />
          </svg>

          {/* Yellow dot */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: '20px', right: '20px',
            width: '10px', height: '10px', borderRadius: '50%', background: '#F9C846',
          }} />

          {/* Eyebrow */}
          <p className="onboard-animate-1" style={{
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em',
            color: '#F9C846', textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          }}>
            Example Fare
          </p>

          {/* White inner card */}
          <div
            className="onboard-animate-2"
            style={{
              background: '#fff',
              borderRadius: '14px',
              padding: '24px 20px 20px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '16px',
            }}
          >
            {/* "Your Offer" pill */}
            <div style={{
              background: '#F5F1FF',
              borderRadius: '999px',
              padding: '6px 20px',
              fontFamily: 'var(--font-body)',
              fontSize: '12px',
              fontWeight: 700,
              letterSpacing: '0.1em',
              color: '#6941C6',
              textTransform: 'uppercase',
            }}>
              Your Offer
            </div>

            {/* Amount row */}
            <div style={{
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
              width: '100%',
              gap: '12px',
            }}>
              <button
                onClick={decrement}
                aria-label="Decrease fare"
                style={{
                  width: '44px', height: '44px',
                  borderRadius: '12px',
                  background: '#F5F1FF',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '22px',
                  color: '#39236B',
                  fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                −
              </button>

              <span style={{
                fontFamily: 'var(--font-display)',
                fontWeight: 900,
                fontSize: '42px',
                color: '#24202D',
                letterSpacing: '-1px',
                lineHeight: 1,
                flex: 1,
                textAlign: 'center',
              }}>
                ₦{formatted}
              </span>

              <button
                onClick={increment}
                aria-label="Increase fare"
                style={{
                  width: '44px', height: '44px',
                  borderRadius: '12px',
                  background: '#F5F1FF',
                  border: 'none',
                  cursor: 'pointer',
                  fontSize: '22px',
                  color: '#39236B',
                  fontWeight: 700,
                  display: 'flex', alignItems: 'center', justifyContent: 'center',
                  flexShrink: 0,
                }}
              >
                +
              </button>
            </div>

            {/* Divider */}
            <div style={{ width: '100%', height: '1px', background: '#e8e4f0' }} />

            {/* Helper text */}
            <p style={{
              fontFamily: 'var(--font-body)',
              fontSize: '14px',
              color: '#6b6375',
              textAlign: 'center',
              lineHeight: '21px',
            }}>
              Drivers may counter your offer.
            </p>
          </div>
        </div>

        {/* Text block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p className="onboard-animate-2" style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.1em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            Offer Your Fare
          </p>

          <h2 className="onboard-animate-3" style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: '32px', lineHeight: '36px', color: '#24202D',
          }}>
            Offer your fare
          </h2>

          <p className="onboard-animate-4" style={{
            fontFamily: 'var(--font-body)', fontSize: '15px',
            lineHeight: '23px', color: '#6b6375',
          }}>
            Name your price. Drivers can accept it or counter, and you choose which offer to take.
          </p>
        </div>
      </div>
    </div>
  )
}
