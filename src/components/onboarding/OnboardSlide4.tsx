// Slide 4 — Know who's picking you up

interface Props {
  onSkip: () => void
}

export default function OnboardSlide4({ onSkip }: Props) {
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

        {/* Purple card */}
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
            Before You Ride
          </p>

          {/* White inner card */}
          <div
            className="onboard-animate-2"
            style={{
              background: '#fff',
              borderRadius: '14px',
              padding: '16px 20px 16px',
              display: 'flex',
              flexDirection: 'column',
              alignItems: 'center',
              gap: '12px',
            }}
          >
            {/* Shield icon */}
            <div style={{
              width: '48px', height: '48px',
              borderRadius: '50%',
              background: '#F5F1FF',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="32" height="32" viewBox="0 0 32 32" fill="none" aria-hidden="true">
                <path
                  d="M16 3 L28 8 L28 16 C28 22.5 22.5 28 16 30 C9.5 28 4 22.5 4 16 L4 8 Z"
                  fill="none"
                  stroke="#6941C6"
                  strokeWidth="2.5"
                  strokeLinejoin="round"
                />
                <path
                  d="M11 16 L14.5 19.5 L21 13"
                  stroke="#6941C6"
                  strokeWidth="2.5"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>

            {/* Title */}
            <p style={{
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '18px',
              color: '#24202D',
              textAlign: 'center',
            }}>
              Match your ride
            </p>

            {/* Driver · Car · Plate row */}
            <div style={{
              width: '100%',
              background: '#F5F1FF',
              borderRadius: '12px',
              padding: '11px 14px',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'space-between',
            }}>
              <div style={{ display: 'flex', alignItems: 'center', gap: '10px' }}>
                <svg width="22" height="16" viewBox="0 0 22 16" fill="none" aria-hidden="true">
                  <path d="M3 10 L5 4 L17 4 L19 10" stroke="#6941C6" strokeWidth="1.5" strokeLinecap="round" fill="none"/>
                  <rect x="1" y="10" width="20" height="5" rx="2" fill="none" stroke="#6941C6" strokeWidth="1.5"/>
                  <circle cx="5.5" cy="15" r="2" fill="#6941C6"/>
                  <circle cx="16.5" cy="15" r="2" fill="#6941C6"/>
                  <rect x="6" y="4" width="4" height="4" rx="1" fill="#6941C6" opacity="0.3"/>
                  <rect x="12" y="4" width="4" height="4" rx="1" fill="#6941C6" opacity="0.3"/>
                </svg>
                <span style={{
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  fontWeight: 500,
                  color: '#24202D',
                }}>
                  Driver · Car · Plate
                </span>
              </div>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M3 9 L7.5 13.5 L15 5" stroke="#6941C6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>
        </div>

        {/* Text block */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p className="onboard-animate-2" style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.1em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            Ride Safely
          </p>

          <h2 className="onboard-animate-3" style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: '32px', lineHeight: '36px', color: '#24202D',
          }}>
            Know who's picking you up
          </h2>

          <p className="onboard-animate-4" style={{
            fontFamily: 'var(--font-body)', fontSize: '15px',
            lineHeight: '23px', color: '#6b6375',
          }}>
            Check your driver's name, vehicle and plate before you get in.
          </p>
        </div>
      </div>
    </div>
  )
}
