// Driver onboarding — Document upload placeholder (awaiting final UI design)
import { useNavigate } from 'react-router-dom'

export default function DriverDocuments() {
  const navigate = useNavigate()

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>
      <div style={{
        background: '#39236B',
        borderRadius: '0 0 20px 20px',
        padding: '28px 24px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
      }}>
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
          Driver verification
        </span>
      </div>

      <div style={{ flex: 1, padding: '32px 24px', display: 'flex', flexDirection: 'column', gap: '16px' }}>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
          letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase',
        }}>
          Step 3 / Documents
        </p>
        <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '30px', lineHeight: '36px', color: '#24202D' }}>
          Upload your documents
        </h1>
        <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '23px', color: '#6b6375' }}>
          Your email is verified. Upload your driver's license, vehicle papers, and ID to start receiving ride requests.
        </p>
      </div>
    </div>
  )
}
