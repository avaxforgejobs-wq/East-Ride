// Driver onboarding — Step 2 of 3: Upload documents
import { useRef, useState } from 'react'
import { useLocation, useNavigate } from 'react-router-dom'

type DocKey = 'licence' | 'registration' | 'insurance' | 'photo'

interface DocItem {
  key: DocKey
  title: string
  required: boolean
  defaultSub: string
  accept: string
}

const DOC_ITEMS: DocItem[] = [
  {
    key: 'licence',
    title: 'Driver’s licence',
    required: true,
    defaultSub: 'Required · JPG, PNG or PDF',
    accept: 'image/*,.pdf',
  },
  {
    key: 'registration',
    title: 'Vehicle registration',
    required: true,
    defaultSub: 'Required · JPG, PNG or PDF',
    accept: 'image/*,.pdf',
  },
  {
    key: 'insurance',
    title: 'Motor insurance',
    required: true,
    defaultSub: 'Required · JPG, PNG or PDF',
    accept: 'image/*,.pdf',
  },
  {
    key: 'photo',
    title: 'Driver profile photo',
    required: false,
    defaultSub: 'Optional · JPG or PNG',
    accept: 'image/jpeg,image/png,image/*',
  },
]

function DocIcon({ type }: { type: DocKey }) {
  if (type === 'licence') {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M4 2.5C4 1.95 4.45 1.5 5 1.5H10.5L14 5V15.5C14 16.05 13.55 16.5 13 16.5H5C4.45 16.5 4 16.05 4 15.5V2.5Z" stroke="#6941C6" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M10.5 1.5V5H14" stroke="#6941C6" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M6.5 9H11.5M6.5 12H10" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
      </svg>
    )
  }
  if (type === 'registration') {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M3.5 10L4.8 5.8C5 5.1 5.6 4.6 6.3 4.6H11.7C12.4 4.6 13 5.1 13.2 5.8L14.5 10M3.5 10H14.5M3.5 10C2.9 10 2.5 10.4 2.5 11V13.5C2.5 14 2.9 14.4 3.4 14.4H4.2C4.7 14.4 5.1 14 5.1 13.5V13H12.9V13.5C12.9 14 13.3 14.4 13.8 14.4H14.6C15.1 14.4 15.5 14 15.5 13.5V11C15.5 10.4 15.1 10 14.5 10" stroke="#6941C6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
        <circle cx="5.5" cy="11.5" r="0.8" fill="#6941C6"/>
        <circle cx="12.5" cy="11.5" r="0.8" fill="#6941C6"/>
      </svg>
    )
  }
  if (type === 'insurance') {
    return (
      <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
        <path d="M9 1.8L14.5 4.2V8.6C14.5 12.1 12.2 15.1 9 16.2C5.8 15.1 3.5 12.1 3.5 8.6V4.2L9 1.8Z" stroke="#6941C6" strokeWidth="1.6" strokeLinejoin="round"/>
        <path d="M6.8 9L8.3 10.5L11.4 7.4" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
      </svg>
    )
  }
  return (
    <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
      <rect x="2.5" y="3.5" width="13" height="11" rx="2" stroke="#6941C6" strokeWidth="1.6"/>
      <circle cx="6.5" cy="7.2" r="1.1" fill="#6941C6"/>
      <path d="M3.5 12.8L7.2 9.4L9.8 11.8L11.8 10L14.5 12.8" stroke="#6941C6" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
    </svg>
  )
}

export default function DriverDocuments() {
  const navigate = useNavigate()
  const location = useLocation()
  const state = location.state as { vehicleSummary?: string; fullName?: string } | null
  const vehicleSummary =
    state?.vehicleSummary ??
    'Silver Toyota Corolla · AWK 412 ER'

  const [files, setFiles] = useState<Partial<Record<DocKey, File>>>({})
  const inputRefs = useRef<Partial<Record<DocKey, HTMLInputElement | null>>>({})

  const requiredKeys = DOC_ITEMS.filter(d => d.required).map(d => d.key)
  const requiredAddedCount = requiredKeys.filter(k => Boolean(files[k])).length
  const allRequiredAdded = requiredAddedCount === requiredKeys.length

  const handleFileChange = (key: DocKey, file: File | undefined) => {
    if (!file) return
    setFiles(prev => ({ ...prev, [key]: file }))
  }

  const handleSubmit = () => {
    if (!allRequiredAdded) return
    navigate('/signup/driver/verification', {
      state: { fullName: state?.fullName },
    })
  }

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
            Documents
          </span>
        </div>

        <div style={{
          background: '#F9C846', borderRadius: '999px', padding: '6px 14px',
          fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#39236B',
        }}>
          2 of 3
        </div>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '24px 20px 150px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            Driver Onboarding
          </p>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '30px', lineHeight: '36px', color: '#2E1D57' }}>
            Upload documents
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '22px', color: '#6b6375' }}>
            Add clear photos or PDFs before submitting your application.
          </p>
        </div>

        {/* Progress card */}
        <div style={{
          background: '#fff',
          borderRadius: '16px',
          padding: '16px 18px',
          border: '1px solid #ece6f8',
          boxShadow: '0 2px 8px rgba(57,35,107,0.05)',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '14px',
            color: '#2E1D57', marginBottom: '12px',
          }}>
            {requiredAddedCount} of {requiredKeys.length} required files added
          </p>
          <div style={{
            width: '100%', height: '6px', borderRadius: '999px',
            background: '#ece6f8', overflow: 'hidden',
          }}>
            <div style={{
              width: `${(requiredAddedCount / requiredKeys.length) * 100}%`,
              height: '100%',
              borderRadius: '999px',
              background: '#6941C6',
              transition: 'width 0.25s ease',
            }} />
          </div>
        </div>

        {/* Document rows */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          {DOC_ITEMS.map(item => {
            const file = files[item.key]
            const added = Boolean(file)
            return (
              <div
                key={item.key}
                style={{
                  background: '#fff',
                  borderRadius: '16px',
                  padding: '14px 16px',
                  border: '1px solid #ece6f8',
                  boxShadow: '0 2px 8px rgba(57,35,107,0.05)',
                  display: 'flex',
                  alignItems: 'center',
                  justifyContent: 'space-between',
                  gap: '12px',
                }}
              >
                <input
                  ref={el => { inputRefs.current[item.key] = el }}
                  type="file"
                  accept={item.accept}
                  style={{ display: 'none' }}
                  onChange={e => handleFileChange(item.key, e.target.files?.[0])}
                />

                <div style={{ display: 'flex', alignItems: 'center', gap: '12px', minWidth: 0, flex: 1 }}>
                  <div style={{
                    width: '40px', height: '40px', borderRadius: '12px',
                    background: '#F5F1FF',
                    display: 'flex', alignItems: 'center', justifyContent: 'center',
                    flexShrink: 0,
                  }}>
                    <DocIcon type={item.key} />
                  </div>
                  <div style={{ minWidth: 0 }}>
                    <p style={{
                      fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px',
                      color: '#24202D', marginBottom: '2px',
                    }}>
                      {item.title}
                    </p>
                    <p style={{
                      fontFamily: 'var(--font-body)', fontSize: '13px',
                      color: '#6b6375',
                      overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
                    }}>
                      {file ? file.name : item.defaultSub}
                    </p>
                  </div>
                </div>

                <button
                  type="button"
                  onClick={() => inputRefs.current[item.key]?.click()}
                  style={{
                    flexShrink: 0,
                    borderRadius: '999px',
                    padding: '8px 14px',
                    fontFamily: 'var(--font-body)',
                    fontWeight: 700,
                    fontSize: '13px',
                    cursor: 'pointer',
                    display: 'flex',
                    alignItems: 'center',
                    gap: '6px',
                    background: added ? '#F5F1FF' : '#fff',
                    color: '#6941C6',
                    border: added ? '1.5px solid transparent' : '1.5px solid #6941C6',
                  }}
                >
                  {added ? (
                    <>
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                        <path d="M2.5 6.8L5.2 9.5L10.5 3.8" stroke="#6941C6" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round"/>
                      </svg>
                      Added
                    </>
                  ) : (
                    <>
                      <svg width="13" height="13" viewBox="0 0 13 13" fill="none" aria-hidden="true">
                        <path d="M6.5 8.8V2.5M6.5 2.5L4 5M6.5 2.5L9 5" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round" strokeLinejoin="round"/>
                        <path d="M2.5 9.5V10.5C2.5 11.1 2.9 11.5 3.5 11.5H9.5C10.1 11.5 10.5 11.1 10.5 10.5V9.5" stroke="#6941C6" strokeWidth="1.6" strokeLinecap="round"/>
                      </svg>
                      Add
                    </>
                  )}
                </button>
              </div>
            )
          })}
        </div>

        {/* Vehicle summary */}
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '13px',
          color: '#6b6375', fontWeight: 500, marginTop: '4px',
        }}>
          {vehicleSummary}
        </p>
      </div>

      {/* Fixed bottom sheet */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        background: '#fff',
        borderRadius: '24px 24px 0 0',
        padding: '16px 20px 30px',
        boxShadow: '0 -4px 24px rgba(57,35,107,0.08)',
        display: 'flex',
        flexDirection: 'column',
        gap: '12px',
      }}>
        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '13px',
          color: allRequiredAdded ? '#24202D' : '#6b6375',
          fontWeight: 500,
        }}>
          {allRequiredAdded
            ? 'All required files are ready to submit.'
            : 'Add all 3 required documents to continue.'}
        </p>

        <button
          type="button"
          onClick={handleSubmit}
          disabled={!allRequiredAdded}
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: '16px',
            background: allRequiredAdded ? '#39236B' : '#d1c8e8',
            color: allRequiredAdded ? '#fff' : '#9e8fc0',
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '17px',
            border: 'none',
            cursor: allRequiredAdded ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'background 0.2s, color 0.2s',
          }}
        >
          Submit for review <span style={{ fontSize: '20px' }}>→</span>
        </button>
      </div>
    </div>
  )
}
