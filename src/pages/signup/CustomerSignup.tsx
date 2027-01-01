// Customer signup — Step 1 of 2: Create your account
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useLocation, useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { sendEmailOtp } from '../../lib/auth'

const schema = z.object({
  fullName: z.string().min(2, 'Enter your full name'),
  email: z.string().email('Enter a valid email address'),
  phone: z.string().min(10, 'Enter a valid phone number').max(11, 'Phone number too long').regex(/^\d+$/, 'Numbers only'),
})

type FormData = z.infer<typeof schema>

export default function CustomerSignup() {
  const navigate = useNavigate()
  const location = useLocation()
  const role: 'customer' | 'driver' =
    location.pathname.startsWith('/signup/driver') ||
    (location.state as { role?: string } | null)?.role === 'driver'
      ? 'driver'
      : 'customer'
  const verifyPath = role === 'driver' ? '/signup/driver/verify' : '/signup/customer/verify'
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setServerError(null)

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL

    // Dev bypass: if Supabase isn't configured yet, skip OTP and go straight to verify
    if (!supabaseUrl || supabaseUrl === 'your_supabase_url_here') {
      navigate(verifyPath, {
        state: { email: data.email, fullName: data.fullName, phone: data.phone, role },
      })
      setLoading(false)
      return
    }

    const { error } = await sendEmailOtp(data.email)
    setLoading(false)

    if (error) {
      setServerError('Failed to send code. Please check your email and try again.')
      return
    }

    navigate(verifyPath, {
      state: { email: data.email, fullName: data.fullName, phone: data.phone, role },
    })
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
        background: '#39236B',
        borderRadius: '0 0 20px 20px',
        padding: '28px 24px 20px',
        display: 'flex',
        alignItems: 'center',
        gap: '14px',
      }}>
        {/* Back button */}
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

      {/* Form */}
      <form
        onSubmit={handleSubmit(onSubmit)}
        style={{
          flex: 1,
          padding: '32px 24px 120px',
          display: 'flex',
          flexDirection: 'column',
          gap: '24px',
        }}
        noValidate
      >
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
            {role === 'driver' ? 'Step 1 of 3 / Account' : 'Step 1 of 2 / Account'}
          </p>

          <h1 style={{
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '32px',
            lineHeight: '38px',
            color: '#24202D',
          }}>
            Create your account
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)',
            fontSize: '15px',
            lineHeight: '23px',
            color: '#6b6375',
          }}>
            We'll send a six-digit code to your email address.
          </p>
        </div>

        {/* Fields */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '20px' }}>

          {/* Full name */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="fullName"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '15px',
                color: '#24202D',
              }}
            >
              Full name
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              background: '#fff',
              borderRadius: '14px',
              padding: '0 16px',
              border: `1.5px solid ${errors.fullName ? '#e53e3e' : 'transparent'}`,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}>
              <svg width="20" height="20" viewBox="0 0 20 20" fill="none" aria-hidden="true">
                <circle cx="10" cy="6" r="3.5" stroke="#6941C6" strokeWidth="1.8"/>
                <path d="M3 18 C3 14 6.1 11 10 11 C13.9 11 17 14 17 18"
                  stroke="#6941C6" strokeWidth="1.8" strokeLinecap="round"/>
              </svg>
              <input
                id="fullName"
                type="text"
                placeholder="Enter your full name"
                autoComplete="name"
                {...register('fullName')}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  color: '#24202D',
                  padding: '16px 0',
                }}
              />
            </div>
            {errors.fullName && (
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#e53e3e' }}>
                {errors.fullName.message}
              </p>
            )}
          </div>

          {/* Email */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="email"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '15px',
                color: '#24202D',
              }}
            >
              Email address
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '14px',
              padding: '0 16px',
              border: `1.5px solid ${errors.email ? '#e53e3e' : 'transparent'}`,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}>
              <input
                id="email"
                type="email"
                placeholder="name@example.com"
                autoComplete="email"
                {...register('email')}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  color: '#24202D',
                  padding: '16px 0',
                }}
              />
            </div>
            {errors.email && (
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#e53e3e' }}>
                {errors.email.message}
              </p>
            )}
          </div>

          {/* Phone */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="phone"
              style={{
                fontFamily: 'var(--font-body)',
                fontWeight: 700,
                fontSize: '15px',
                color: '#24202D',
              }}
            >
              Phone number
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              gap: '0',
              background: '#fff',
              borderRadius: '14px',
              padding: '0 16px',
              border: `1.5px solid ${errors.phone ? '#e53e3e' : 'transparent'}`,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}>
              {/* Phone icon */}
              <svg width="18" height="20" viewBox="0 0 18 20" fill="none" aria-hidden="true" style={{ flexShrink: 0 }}>
                <rect x="3" y="1" width="12" height="18" rx="3" stroke="#6941C6" strokeWidth="1.8"/>
                <circle cx="9" cy="16.5" r="1" fill="#6941C6"/>
              </svg>

              {/* Country code */}
              <span style={{
                fontFamily: 'var(--font-body)',
                fontSize: '15px',
                fontWeight: 600,
                color: '#24202D',
                padding: '16px 10px 16px 8px',
                flexShrink: 0,
              }}>
                +234
              </span>

              {/* Divider */}
              <div style={{ width: '1px', height: '24px', background: '#e0d8f0', flexShrink: 0 }} />

              <input
                id="phone"
                type="tel"
                placeholder="801 234 5678"
                autoComplete="tel"
                maxLength={11}
                {...register('phone')}
                style={{
                  flex: 1,
                  border: 'none',
                  outline: 'none',
                  background: 'transparent',
                  fontFamily: 'var(--font-body)',
                  fontSize: '15px',
                  color: '#24202D',
                  padding: '16px 0 16px 12px',
                }}
              />
            </div>
            {errors.phone && (
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#e53e3e' }}>
                {errors.phone.message}
              </p>
            )}
          </div>
        </div>
      </form>

      {/* Fixed bottom — Send email code */}
      <div style={{
        position: 'fixed',
        bottom: 0, left: 0, right: 0,
        padding: '16px 24px 40px',
        background: 'linear-gradient(to top, #F5F1FF 70%, transparent)',
      }}>
        {serverError && (
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '13px', color: '#e53e3e',
            textAlign: 'center', marginBottom: '10px',
          }}>
            {serverError}
          </p>
        )}
        <button
          onClick={handleSubmit(onSubmit)}
          disabled={!isValid || loading}
          style={{
            width: '100%',
            padding: '18px',
            borderRadius: '16px',
            background: isValid && !loading ? '#39236B' : '#d1c8e8',
            color: isValid && !loading ? '#fff' : '#9e8fc0',
            fontFamily: 'var(--font-heading)',
            fontWeight: 800,
            fontSize: '17px',
            border: 'none',
            cursor: isValid && !loading ? 'pointer' : 'default',
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            gap: '8px',
            transition: 'background 0.25s, color 0.25s, transform 0.15s',
          }}
          onMouseDown={e => { if (isValid && !loading) e.currentTarget.style.transform = 'scale(0.97)' }}
          onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
        >
          {loading ? 'Sending...' : <>Send email code <span style={{ fontSize: '20px' }}>→</span></>}
        </button>
      </div>
    </div>
  )
}
