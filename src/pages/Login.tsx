// Log in — Email, password, and remember me
import { useState } from 'react'
import { useForm } from 'react-hook-form'
import { useNavigate } from 'react-router-dom'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import { supabase } from '../lib/supabase'
import { saveSessionExpiry } from '../lib/auth'

const REMEMBER_EMAIL_KEY = 'er_remember_email'

const schema = z.object({
  email: z.string().email('Enter a valid email address'),
  password: z.string().min(6, 'Password must be at least 6 characters'),
})

type FormData = z.infer<typeof schema>

export default function Login() {
  const navigate = useNavigate()
  const savedEmail = localStorage.getItem(REMEMBER_EMAIL_KEY) ?? ''
  const [remember, setRemember] = useState(Boolean(savedEmail))
  const [showPassword, setShowPassword] = useState(false)
  const [loading, setLoading] = useState(false)
  const [serverError, setServerError] = useState<string | null>(null)

  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    mode: 'onChange',
    defaultValues: {
      email: savedEmail,
      password: '',
    },
  })

  const onSubmit = async (data: FormData) => {
    setLoading(true)
    setServerError(null)

    if (remember) {
      localStorage.setItem(REMEMBER_EMAIL_KEY, data.email)
    } else {
      localStorage.removeItem(REMEMBER_EMAIL_KEY)
    }

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    if (!supabaseUrl || supabaseUrl === 'your_supabase_url_here') {
      saveSessionExpiry()
      setLoading(false)
      navigate('/dashboard')
      return
    }

    const { error } = await supabase.auth.signInWithPassword({
      email: data.email,
      password: data.password,
    })

    setLoading(false)

    if (error) {
      setServerError(error.message || 'Invalid email or password.')
      return
    }

    saveSessionExpiry()
    navigate('/dashboard')
  }

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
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
        <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            Welcome Back
          </p>

          <h1 style={{
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '32px',
            lineHeight: '38px', color: '#24202D',
          }}>
            Log in to East Ride
          </h1>

          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '15px', lineHeight: '23px',
            color: '#6b6375',
          }}>
            Enter your email and password to continue.
          </p>
        </div>

        <div style={{ display: 'flex', flexDirection: 'column', gap: '18px' }}>
          {/* Email */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="login-email"
              style={{
                fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px',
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
                id="login-email"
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

          {/* Password */}
          <div style={{ display: 'flex', flexDirection: 'column', gap: '8px' }}>
            <label
              htmlFor="login-password"
              style={{
                fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px',
                color: '#24202D',
              }}
            >
              Password
            </label>
            <div style={{
              display: 'flex',
              alignItems: 'center',
              background: '#fff',
              borderRadius: '14px',
              padding: '0 16px',
              border: `1.5px solid ${errors.password ? '#e53e3e' : 'transparent'}`,
              boxShadow: '0 1px 4px rgba(0,0,0,0.06)',
            }}>
              <input
                id="login-password"
                type={showPassword ? 'text' : 'password'}
                placeholder="Enter your password"
                autoComplete="current-password"
                {...register('password')}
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
              <button
                type="button"
                onClick={() => setShowPassword(s => !s)}
                style={{
                  background: 'none', border: 'none', cursor: 'pointer', padding: '4px 0 4px 10px',
                  fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#6941C6',
                }}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && (
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '12px', color: '#e53e3e' }}>
                {errors.password.message}
              </p>
            )}
          </div>

          {/* Remember me */}
          <label
            style={{
              display: 'flex',
              alignItems: 'center',
              gap: '10px',
              cursor: 'pointer',
              userSelect: 'none',
            }}
          >
            <input
              type="checkbox"
              checked={remember}
              onChange={e => setRemember(e.target.checked)}
              style={{
                width: '18px',
                height: '18px',
                accentColor: '#6941C6',
                cursor: 'pointer',
              }}
            />
            <span style={{
              fontFamily: 'var(--font-body)', fontSize: '14px', fontWeight: 600,
              color: '#24202D',
            }}>
              Remember me
            </span>
          </label>
        </div>

        <p style={{
          fontFamily: 'var(--font-body)', fontSize: '14px', color: '#6b6375', textAlign: 'center',
        }}>
          Don’t have an account?{' '}
          <button
            type="button"
            onClick={() => navigate('/home')}
            style={{
              background: 'none', border: 'none', padding: 0, cursor: 'pointer',
              fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '14px', color: '#6941C6',
            }}
          >
            Sign up
          </button>
        </p>
      </form>

      {/* Fixed bottom */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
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
          type="button"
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
          {loading ? 'Logging in...' : <>Log in <span style={{ fontSize: '20px' }}>→</span></>}
        </button>
      </div>
    </div>
  )
}
