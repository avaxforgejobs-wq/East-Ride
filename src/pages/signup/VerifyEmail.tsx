// Step 2 of 2 — Verify email OTP
import { useEffect, useRef, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { verifyEmailOtp, upsertProfile, sendEmailOtp, saveSessionExpiry } from '../../lib/auth'

const CODE_LENGTH = 6
const RESEND_SECONDS = 30
const EMAIL_KEY = 'er_verify_email'

type CodeState = 'idle' | 'valid' | 'invalid'

export default function VerifyEmail() {
  const navigate = useNavigate()
  const location = useLocation()
  const state    = location.state as { email?: string; fullName?: string; phone?: string; role?: 'customer' | 'driver'; mode?: 'signup' | 'login' } | null

  // Persist email across refreshes via sessionStorage
  const emailFromState = state?.email
  const email = (() => {
    if (emailFromState) { sessionStorage.setItem(EMAIL_KEY, emailFromState); return emailFromState }
    return sessionStorage.getItem(EMAIL_KEY) ?? 'name@example.com'
  })()
  const fullName = state?.fullName ?? ''
  const phone    = state?.phone    ?? ''
  const isLogin  = state?.mode === 'login' || location.pathname === '/login/verify'
  const role: 'customer' | 'driver' =
    state?.role ?? (location.pathname.startsWith('/signup/driver') ? 'driver' : 'customer')
  const nextPath = isLogin
    ? '/dashboard'
    : role === 'driver'
    ? '/signup/driver/documents'
    : '/signup/customer/profile'

  const [digits, setDigits] = useState<string[]>(Array(CODE_LENGTH).fill(''))
  const [countdown, setCountdown] = useState(RESEND_SECONDS)
  const [canResend, setCanResend] = useState(false)
  const [resending, setResending] = useState(false)
  const [resendError, setResendError] = useState<string | null>(null)
  const [verifying, setVerifying] = useState(false)
  const [codeState, setCodeState] = useState<CodeState>('idle')
  const inputRefs = useRef<(HTMLInputElement | null)[]>([])

  useEffect(() => {
    if (countdown <= 0) { setCanResend(true); return }
    const t = setTimeout(() => setCountdown(c => c - 1), 1000)
    return () => clearTimeout(t)
  }, [countdown])

  const runVerify = async (token: string) => {
    if (verifying || codeState === 'valid') return
    setVerifying(true)
    const { error } = await verifyEmailOtp(email, token)
    setVerifying(false)
    if (!error) {
      if (!isLogin) {
        await upsertProfile({ fullName, phone, email, role })
      }
      saveSessionExpiry()
      setCodeState('valid')
      sessionStorage.removeItem(EMAIL_KEY)
    } else {
      setCodeState('invalid')
    }
  }

  const handleChange = (index: number, value: string) => {
    const digit = value.replace(/\D/g, '').slice(-1)
    const next = [...digits]
    next[index] = digit
    setDigits(next)
    setCodeState('idle')
    if (digit && index < CODE_LENGTH - 1) {
      inputRefs.current[index + 1]?.focus()
    }
    if (next.every(d => d !== '')) {
      runVerify(next.join(''))
    }
  }

  const handleKeyDown = (index: number, e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Backspace') {
      setCodeState('idle')
      if (!digits[index] && index > 0) {
        inputRefs.current[index - 1]?.focus()
      }
    }
  }

  const handlePaste = (e: React.ClipboardEvent) => {
    e.preventDefault()
    const pasted = e.clipboardData.getData('text').replace(/\D/g, '').slice(0, CODE_LENGTH)
    const next = [...digits]
    pasted.split('').forEach((d, i) => { next[i] = d })
    setDigits(next)
    setCodeState('idle')
    inputRefs.current[Math.min(pasted.length, CODE_LENGTH - 1)]?.focus()
    if (next.every(d => d !== '')) {
      runVerify(next.join(''))
    }
  }

  const handleResend = async () => {
    if (!canResend || resending) return
    setResending(true)
    setResendError(null)

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    if (supabaseUrl && supabaseUrl !== 'your_supabase_url_here') {
      const { error } = await sendEmailOtp(email)
      if (error) {
        setResending(false)
        setResendError('Failed to resend code. Please try again.')
        return
      }
    }

    setResending(false)
    setCountdown(RESEND_SECONDS)
    setCanResend(false)
    setDigits(Array(CODE_LENGTH).fill(''))
    setCodeState('idle')
    inputRefs.current[0]?.focus()
  }

  const isComplete = digits.every(d => d !== '')

  const handleVerify = async () => {
    if (!isComplete || verifying) return
    if (codeState === 'valid') {
      navigate(nextPath, { state: { fullName } })
      return
    }
    if (codeState === 'invalid') return
    setVerifying(true)
    const token = digits.join('')
    const { error } = await verifyEmailOtp(email, token)
    setVerifying(false)
    if (!error) {
      if (!isLogin) {
        await upsertProfile({ fullName, phone, email, role })
      }
      saveSessionExpiry()
      setCodeState('valid')
      sessionStorage.removeItem(EMAIL_KEY)
      setTimeout(() => navigate(nextPath, { state: { fullName } }), 400)
    } else {
      setCodeState('invalid')
    }
  }

  const boxBorder = (digit: string) => {
    if (codeState === 'valid') return '2px solid #22c55e'
    if (codeState === 'invalid') return '2px solid #ef4444'
    if (digit) return '2px solid #6941C6'
    return '2px solid #e0d8f0'
  }

  const boxShadow = (digit: string) => {
    if (codeState === 'valid') return '0 0 0 3px rgba(34,197,94,0.15)'
    if (codeState === 'invalid') return '0 0 0 3px rgba(239,68,68,0.15)'
    if (digit) return '0 0 0 3px rgba(105,65,198,0.12)'
    return 'none'
  }

  const buttonActive = isComplete && codeState !== 'invalid'

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>

      {/* Header — back button only, no text or badge */}
      <div style={{
        background: '#39236B',
        borderRadius: '0 0 20px 20px',
        padding: '28px 24px 20px',
        display: 'flex',
        alignItems: 'center',
      }}>
        <button
          onClick={() => navigate(-1)}
          aria-label="Go back"
          style={{
            width: '40px', height: '40px',
            borderRadius: '12px',
            background: 'rgba(255,255,255,0.15)',
            border: 'none',
            cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none" aria-hidden="true">
            <path d="M11 4 L6 9 L11 14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '32px 24px 120px', display: 'flex', flexDirection: 'column', gap: '24px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            {isLogin ? 'Log in / Verify Email' : role === 'driver' ? 'Step 1 of 3 / Verify Email' : 'Step 2 of 2 / Account'}
          </p>
          <h1 style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800,
            fontSize: '32px', lineHeight: '38px', color: '#24202D',
          }}>
            Check your email
          </h1>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '15px',
            lineHeight: '23px', color: '#6b6375',
          }}>
            Enter the six-digit code sent to your email address.
          </p>
        </div>

        {/* Email display + change — smaller text, no overflow */}
        <div style={{
          background: '#fff', borderRadius: '14px', padding: '12px 14px',
          display: 'flex', alignItems: 'center', justifyContent: 'space-between',
          gap: '12px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
          overflow: 'hidden',
        }}>
          <span style={{
            fontFamily: 'var(--font-body)', fontSize: '12px',
            color: '#24202D', fontWeight: 500,
            overflow: 'hidden', textOverflow: 'ellipsis', whiteSpace: 'nowrap',
            flex: 1,
          }}>
            {email}
          </span>
          <button
            onClick={() => navigate(-1)}
            style={{
              background: 'none', border: 'none', cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontWeight: 700,
              fontSize: '12px', color: '#6941C6', padding: 0,
              whiteSpace: 'nowrap', flexShrink: 0,
            }}
          >
            Change email
          </button>
        </div>

        {/* OTP inputs */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '12px' }}>
          <label style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>
            Verification code
          </label>

          <div style={{ display: 'flex', gap: '7px', width: '100%' }} onPaste={handlePaste}>
            {digits.map((digit, i) => (
              <input
                key={i}
                ref={el => { inputRefs.current[i] = el }}
                type="text"
                inputMode="numeric"
                maxLength={1}
                value={digit}
                onChange={e => handleChange(i, e.target.value)}
                onKeyDown={e => handleKeyDown(i, e)}
                aria-label={`Digit ${i + 1}`}
                aria-invalid={codeState === 'invalid'}
                style={{
                  flex: 1,
                  minWidth: 0,       // allow shrinking below content width
                  height: '50px',
                  borderRadius: '12px',
                  border: boxBorder(digit),
                  background: codeState === 'valid'
                    ? 'rgba(34,197,94,0.06)'
                    : codeState === 'invalid'
                    ? 'rgba(239,68,68,0.06)'
                    : '#fff',
                  textAlign: 'center',
                  fontFamily: 'var(--font-heading)',
                  fontWeight: 800,
                  fontSize: '20px',
                  color: '#24202D',
                  outline: 'none',
                  transition: 'border-color 0.2s, box-shadow 0.2s, background 0.2s',
                  boxShadow: boxShadow(digit),
                  padding: 0,
                }}
              />
            ))}
          </div>

          {codeState === 'invalid' && (
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#ef4444', fontWeight: 500 }}>
              Incorrect code. Please try again.
            </p>
          )}
          {codeState === 'valid' && (
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#22c55e', fontWeight: 500 }}>
              Code verified!
            </p>
          )}

          {codeState !== 'valid' && (
            <>
              <p
                style={{
                  fontFamily: 'var(--font-body)', fontSize: '13px',
                  color: canResend && !resending ? '#6941C6' : '#9e8fc0',
                  cursor: canResend && !resending ? 'pointer' : 'default',
                }}
                onClick={handleResend}
              >
                {resending
                  ? 'Resending...'
                  : canResend
                  ? 'Resend code'
                  : `Resend available in ${countdown} second${countdown !== 1 ? 's' : ''}`}
              </p>
              {resendError && (
                <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#ef4444' }}>
                  {resendError}
                </p>
              )}
            </>
          )}
        </div>

        {/* Can't find email hint */}
        <div style={{
          background: '#fff', borderRadius: '14px', padding: '16px',
          boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
        }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontWeight: 700,
            fontSize: '14px', color: '#6941C6', marginBottom: '4px',
          }}>
            Can't find the email?
          </p>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: '#6b6375', lineHeight: '20px' }}>
            Check your spam or junk folder.
          </p>
        </div>
      </div>

      {/* Fixed bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 24px 40px',
        background: 'linear-gradient(to top, #F5F1FF 70%, transparent)',
      }}>
        <button
          onClick={handleVerify}
          disabled={!buttonActive}
          style={{
            width: '100%', padding: '18px',
            borderRadius: '16px',
            background: buttonActive ? '#39236B' : '#d1c8e8',
            color: buttonActive ? '#fff' : '#9e8fc0',
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px',
            border: 'none',
            cursor: buttonActive ? 'pointer' : 'default',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            transition: 'background 0.25s, color 0.25s, transform 0.15s',
          }}
          onMouseDown={e => { if (buttonActive) e.currentTarget.style.transform = 'scale(0.97)' }}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          Verify email <span style={{ fontSize: '20px' }}>→</span>
        </button>
      </div>
    </div>
  )
}
