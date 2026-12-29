// Slide 2 — Book a ride nearby

interface Props {
  onSkip: () => void
}

export default function OnboardSlide2({ onSkip }: Props) {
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
      <div style={{ padding: '24px 24px 0', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Route preview card */}
        <div
          className="onboard-animate-card"
          style={{
            background: '#39236B',
            borderRadius: '20px',
            padding: '20px',
            display: 'flex',
            flexDirection: 'column',
            gap: '14px',
            position: 'relative',
            overflow: 'hidden',
          }}
        >
          {/* Yellow dot accent */}
          <div aria-hidden="true" style={{
            position: 'absolute', top: '16px', right: '16px',
            width: '10px', height: '10px', borderRadius: '50%', background: '#F9C846',
          }} />

          {/* Decorative arc */}
          <svg aria-hidden="true" style={{ position: 'absolute', top: 0, right: 0, opacity: 0.15 }}
            width="80" height="80" viewBox="0 0 80 80" fill="none">
            <circle cx="80" cy="0" r="60" stroke="#fff" strokeWidth="12" fill="none" />
          </svg>

          <p className="onboard-animate-1" style={{
            fontSize: '11px', fontWeight: 700, letterSpacing: '0.12em',
            color: '#F9C846', textTransform: 'uppercase', fontFamily: 'var(--font-body)',
          }}>
            Route Preview
          </p>

          {/* Map mockup */}
          <div style={{ background: '#e8ede0', borderRadius: '12px', height: '150px', overflow: 'hidden' }}>
            <svg width="100%" height="100%" viewBox="-30 0 380 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">
              <rect x="0" y="0" width="320" height="180" fill="#e8ede0" />
              {/* Road network */}
              <path d="M0 55 Q80 50 160 85 Q240 120 320 105" stroke="#fff" strokeWidth="14" fill="none" />
              <path d="M0 95 Q80 90 160 125 Q240 160 320 145" stroke="#fff" strokeWidth="9" fill="none" />
              <path d="M55 0 Q65 55 75 85 Q85 115 95 180" stroke="#fff" strokeWidth="11" fill="none" />
              <path d="M195 0 Q205 55 215 85 Q225 115 235 180" stroke="#fff" strokeWidth="9" fill="none" />
              {/* Green patch */}
              {/* <rect x="100" y="100" width="60" height="40" rx="6" fill="#c8dba0" opacity="0.6" /> */}

              {/* Curved route line */}
              <path
                d="M68 138 C90 115 150 110 192 68"
                stroke="#6941C6" strokeWidth="2.5" strokeLinecap="round" fill="none"
              />

              {/* Origin — yellow circle with car */}
              <circle cx="68" cy="138" r="18" fill="#F9C846" />
              {/* Car body */}
              <rect x="57" y="142" width="22" height="9" rx="2.5" fill="#39236B" />
              {/* Car cabin */}
              <path d="M60 142 L63 135 L73 135 L76 142 Z" fill="#39236B" />
              {/* Windscreen */}
              <path d="M63 141 L65 136.5 L71 136.5 L73 141 Z" fill="#6941C6" opacity="0.6" />
              {/* Wheels */}
              <circle cx="61" cy="151" r="3.5" fill="#24202D" />
              <circle cx="75" cy="151" r="3.5" fill="#24202D" />
              <circle cx="61" cy="151" r="1.4" fill="#F5F1FF" />
              <circle cx="75" cy="151" r="1.4" fill="#F5F1FF" />

              {/* Destination dot */}
              <circle cx="192" cy="68" r="9" fill="#39236B" />
              <circle cx="192" cy="68" r="4.5" fill="#fff" />

              {/* Destination label */}
              <rect x="118" y="40" width="100" height="20" rx="5" fill="white" opacity="0.92" />
              <text x="168" y="54" textAnchor="middle" fontSize="9" fill="#24202D"
                fontFamily="Inter, sans-serif" fontWeight="500">
                Aroma Junction
              </text>
            </svg>
          </div>

          {/* Route label */}
          <div style={{
            background: '#fff', borderRadius: '12px', padding: '10px 14px',
            display: 'flex', alignItems: 'center', gap: '8px',
            marginTop: '8px',
          }}>
            <div style={{ width: '7px', height: '7px', borderRadius: '50%', background: '#6941C6', flexShrink: 0 }} />
            <span style={{ fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600, color: '#24202D', whiteSpace: 'nowrap', overflow: 'hidden', textOverflow: 'ellipsis' }}>
              Aroma Junction → COOU, Igbariam
            </span>
          </div>
        </div>

        {/* Text block with staggered animations */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <p className="onboard-animate-2" style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.1em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            Book Rides
          </p>

          <h2 className="onboard-animate-3" style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: '32px', lineHeight: '36px', color: '#24202D',
          }}>
            Book a ride nearby
          </h2>

          <p className="onboard-animate-4" style={{
            fontFamily: 'var(--font-body)', fontSize: '15px',
            lineHeight: '23px', color: '#6b6375',
          }}>
            Set your pickup and destination to find a ride across South East Nigeria.
          </p>
        </div>
      </div>
    </div>
  )
}
