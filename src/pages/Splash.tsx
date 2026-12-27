// Splash screen — first screen the user sees

export default function Splash() {
  return (
    <div
      className="flex flex-col w-full bg-white overflow-hidden"
      style={{ minHeight: '100svh' }}
    >
      {/* ── Top section: white, location pill + logo ── */}
      <div className="flex flex-col items-center flex-1 pt-16 pb-6 px-6">

        {/* Location pill */}
        <div
          style={{
            border: '1.5px solid #d1c8f0',
            borderRadius: '999px',
            padding: '10px 20px',
            fontSize: '11px',
            fontWeight: 700,
            letterSpacing: '0.12em',
            color: '#39236B',
            background: '#fff',
            alignSelf: 'center',
            marginTop: '24px',
          }}
        >
          SOUTH EAST, NG
        </div>

        {/* Logo */}
        <div
          className="flex items-center justify-center flex-1"
          style={{ width: '100%' }}
        >
          <img
            src="/banner.png"
            alt="East Ride"
            style={{ height: '160px', width: 'auto' }}
          />
        </div>
      </div>

      {/* ── Bottom card: purple ── */}
      <div
        style={{
          background: '#39236B',
          borderRadius: '24px 24px 0 0',
          padding: '36px 28px 48px',
          position: 'relative',
          overflow: 'hidden',
          minHeight: '42vh',
          display: 'flex',
          flexDirection: 'column',
          justifyContent: 'space-between',
        }}
      >
        {/* Decorative road / wave path */}
        <svg
          style={{
            position: 'absolute',
            right: 0,
            top: 0,
            height: '100%',
            width: '55%',
            opacity: 0.15,
          }}
          viewBox="0 0 200 400"
          fill="none"
          xmlns="http://www.w3.org/2000/svg"
          aria-hidden="true"
          preserveAspectRatio="xMidYMid slice"
        >
          <path
            d="M180 0 C160 60 100 80 120 160 C140 240 200 260 160 340 C140 380 100 400 80 400"
            stroke="#ffffff"
            strokeWidth="30"
            strokeLinecap="round"
            fill="none"
          />
          <path
            d="M180 0 C160 60 100 80 120 160 C140 240 200 260 160 340 C140 380 100 400 80 400"
            stroke="#8b6fc4"
            strokeWidth="2"
            strokeLinecap="round"
            strokeDasharray="8 8"
            fill="none"
          />
        </svg>

        {/* Yellow accent dot */}
        <div
          aria-hidden="true"
          style={{
            position: 'absolute',
            right: '28%',
            top: '28%',
            width: '10px',
            height: '10px',
            borderRadius: '50%',
            background: '#F9C846',
          }}
        />

        {/* Card content */}
        <div style={{ position: 'relative', zIndex: 1 }}>
          <p
            style={{
              fontSize: '11px',
              fontWeight: 700,
              letterSpacing: '0.13em',
              color: '#F9C846',
              textTransform: 'uppercase',
              marginBottom: '14px',
            }}
          >
            Made for the South East
          </p>

          <h1
            style={{
              fontSize: '38px',
              fontWeight: 900,
              color: '#ffffff',
              lineHeight: 1.1,
              marginBottom: '16px',
              letterSpacing: '-0.5px',
            }}
          >
            Your ride,<br />right here.
          </h1>

          <p
            style={{
              fontSize: '14px',
              color: 'rgba(255,255,255,0.75)',
              lineHeight: 1.6,
            }}
          >
            Find a ride across South East Nigeria.
          </p>
        </div>

        {/* Pagination indicator */}
        <div
          style={{
            display: 'flex',
            alignItems: 'center',
            gap: '6px',
            marginTop: '32px',
            position: 'relative',
            zIndex: 1,
          }}
        >
          <div style={{ height: '4px', width: '28px', borderRadius: '999px', background: '#F9C846' }} />
          <div style={{ height: '4px', width: '48px', borderRadius: '999px', background: 'rgba(255,255,255,0.25)' }} />
        </div>
      </div>
    </div>
  )
}
