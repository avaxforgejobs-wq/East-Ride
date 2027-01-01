// Driver onboarding — Step 3 of 3: Verification pending
import { useLocation, useNavigate } from 'react-router-dom'
import { getCachedLocation } from '../../lib/location'

export default function DriverVerification() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as { fullName?: string; city?: string } | null
  const cached = getCachedLocation()

  const driverName = state?.fullName?.trim() || 'Chinedu Okafor'
  const driverCity =
    state?.city ||
    [cached?.city, cached?.state].filter(Boolean).join(', ') ||
    'Awka, Anambra'

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div style={{
        background: '#39236B',
        borderRadius: '0 0 22px 22px',
        padding: '28px 20px 20px',
        display: 'flex',
        alignItems: 'center',
        justifyContent: 'space-between',
      }}>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px', color: '#fff' }}>
          Verification
        </span>

        <div style={{
          background: '#F9C846', borderRadius: '999px', padding: '6px 14px',
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#39236B',
        }}>
          3 of 3
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '24px 20px 32px', display: 'flex', flexDirection: 'column', gap: '20px' }}>

        {/* Hero status card */}
        <div style={{
          background: '#39236B',
          borderRadius: '22px',
          padding: '32px 20px 28px',
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          textAlign: 'center',
          boxShadow: '0 8px 24px rgba(57,35,107,0.18)',
        }}>
          {/* Clock badge */}
          <div style={{
            width: '76px', height: '76px', borderRadius: '50%',
            background: 'rgba(255,255,255,0.08)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: '18px',
          }}>
            <div style={{
              width: '56px', height: '56px', borderRadius: '50%',
              background: '#F9C846',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
            }}>
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" aria-hidden="true">
                <circle cx="12" cy="12" r="9" stroke="#2E1D57" strokeWidth="2.2"/>
                <path d="M12 7.5V12L15 13.8" stroke="#2E1D57" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
          </div>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700,
            letterSpacing: '0.12em', color: '#F9C846', textTransform: 'uppercase',
            marginBottom: '8px',
          }}>
            Application Submitted
          </p>

          <h1 style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '28px',
            lineHeight: '34px', color: '#fff', marginBottom: '8px',
          }}>
            Verification pending
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '14px',
            color: 'rgba(255,255,255,0.88)', marginBottom: '12px',
          }}>
            We’re reviewing your documents.
          </p>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 600,
            color: 'rgba(255,255,255,0.72)',
          }}>
            {driverName} · {driverCity}
          </p>
        </div>

        {/* What happens next */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <h2 style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px',
            color: '#2E1D57',
          }}>
            What happens next?
          </h2>

          {/* Step 1: Documents submitted */}
          <div style={{
            background: '#fff', borderRadius: '16px', padding: '14px 16px',
            border: '1px solid #ece6f8', boxShadow: '0 2px 8px rgba(57,35,107,0.05)',
            display: 'flex', alignItems: 'center', gap: '14px',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: '#F5F1FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M4 9.5L7.2 12.7L14 5.8" stroke="#6941C6" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D', marginBottom: '2px' }}>
                Documents submitted
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375' }}>
                We received your three required files.
              </p>
            </div>
          </div>

          {/* Step 2: Documents under review */}
          <div style={{
            background: '#fff', borderRadius: '16px', padding: '14px 16px',
            border: '1px solid #ece6f8', boxShadow: '0 2px 8px rgba(57,35,107,0.05)',
            display: 'flex', alignItems: 'center', gap: '14px',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: '#F9C846', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <path d="M9 1.8L14.5 4.2V8.6C14.5 12.1 12.2 15.1 9 16.2C5.8 15.1 3.5 12.1 3.5 8.6V4.2L9 1.8Z" stroke="#39236B" strokeWidth="1.7" strokeLinejoin="round"/>
                <path d="M6.8 9L8.3 10.5L11.4 7.4" stroke="#39236B" strokeWidth="1.7" strokeLinecap="round" strokeLinejoin="round"/>
              </svg>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D', marginBottom: '2px' }}>
                Documents under review
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375' }}>
                We’ll notify you if anything needs updating.
              </p>
            </div>
          </div>

          {/* Step 3: Go online after approval */}
          <div style={{
            background: '#fff', borderRadius: '16px', padding: '14px 16px',
            border: '1px solid #ece6f8', boxShadow: '0 2px 8px rgba(57,35,107,0.05)',
            display: 'flex', alignItems: 'center', gap: '14px',
          }}>
            <div style={{
              width: '40px', height: '40px', borderRadius: '12px',
              background: '#F5F1FF', display: 'flex', alignItems: 'center', justifyContent: 'center',
              flexShrink: 0,
            }}>
              <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
                <rect x="4" y="8" width="10" height="7.5" rx="2" stroke="#6941C6" strokeWidth="1.6"/>
                <path d="M6.2 8V6C6.2 4.5 7.4 3.2 9 3.2C10.6 3.2 11.8 4.5 11.8 6V8" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
              </svg>
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D', marginBottom: '2px' }}>
                Go online after approval
              </p>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375' }}>
                You can accept rides once you’re approved.
              </p>
            </div>
          </div>
        </div>

        {/* Bottom actions */}
        <div style={{ marginTop: 'auto', paddingTop: '8px', display: 'flex', flexDirection: 'column', gap: '12px', alignItems: 'center' }}>
          <button
            type="button"
            onClick={() => navigate('/driver/incoming')}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '14px',
              color: '#6941C6', padding: '6px 12px',
            }}
          >
            Preview approved account
          </button>

          <button
            type="button"
            onClick={() => navigate('/home')}
            style={{
              width: '100%', padding: '16px', borderRadius: '16px',
              background: '#fff', color: '#6941C6',
              border: '1.5px solid #6941C6', cursor: 'pointer',
              fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '15px',
            }}
          >
            Get help
          </button>
        </div>
      </div>
    </div>
  )
}
