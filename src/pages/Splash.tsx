// Onboarding flow — swipeable slides with animation
import { useEffect, useRef, useState } from 'react'
import { useNavigate } from 'react-router-dom'
import { hasValidSession } from '../lib/auth'
import OnboardSlide1 from '../components/onboarding/OnboardSlide1'
import OnboardSlide2 from '../components/onboarding/OnboardSlide2'
import OnboardSlide3 from '../components/onboarding/OnboardSlide3'
import OnboardSlide4 from '../components/onboarding/OnboardSlide4'

const TOTAL = 4 // splash (0) + 3 onboarding slides
const ONBOARDING_DONE_KEY = 'er_onboarding_done'

export default function Splash() {
  const [current, setCurrent] = useState(0)
  const [animDir, setAnimDir] = useState<'left' | 'right' | null>(null)
  const [animating, setAnimating] = useState(false)
  const [animKey, setAnimKey] = useState(0)
  const touchStartX = useRef<number | null>(null)
  const navigate = useNavigate()

  // If user has a valid 7-day session, go straight to /dashboard; otherwise skip to /home if onboarding is done
  useEffect(() => {
    hasValidSession().then(valid => {
      if (valid) {
        navigate('/dashboard', { replace: true })
      } else if (localStorage.getItem(ONBOARDING_DONE_KEY)) {
        navigate('/home', { replace: true })
      }
    })
  }, [navigate])

  const goTo = (index: number, dir: 'left' | 'right') => {
    if (animating) return
    setAnimDir(dir)
    setAnimating(true)
    setTimeout(() => {
      setCurrent(index)
      setAnimKey(k => k + 1)
      setAnimating(false)
      setAnimDir(null)
    }, 320)
  }

  const next = () => {
    if (current < TOTAL - 1) goTo(current + 1, 'left')
    else {
      localStorage.setItem(ONBOARDING_DONE_KEY, '1')
      navigate('/home')
    }
  }

  const skip = () => {
    localStorage.setItem(ONBOARDING_DONE_KEY, '1')
    navigate('/home')
  }

  const onTouchStart = (e: React.TouchEvent) => {
    touchStartX.current = e.touches[0].clientX
  }
  const onTouchEnd = (e: React.TouchEvent) => {
    if (touchStartX.current === null) return
    const diff = touchStartX.current - e.changedTouches[0].clientX
    if (Math.abs(diff) > 50) {
      if (diff > 0 && current < TOTAL - 1) goTo(current + 1, 'left')
      if (diff < 0 && current > 0) goTo(current - 1, 'right')
    }
    touchStartX.current = null
  }

  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'ArrowRight' && current < TOTAL - 1) goTo(current + 1, 'left')
      if (e.key === 'ArrowLeft' && current > 0) goTo(current - 1, 'right')
    }
    window.addEventListener('keydown', handler)
    return () => window.removeEventListener('keydown', handler)
  }, [current, animating])

  const slides = [
    <OnboardSlide1 key={`s1-${animKey}`} />,
    <OnboardSlide2 key={`s2-${animKey}`} onSkip={skip} />,
    <OnboardSlide3 key={`s3-${animKey}`} onSkip={skip} />,
    <OnboardSlide4 key={`s4-${animKey}`} onSkip={skip} />,
  ]

  const slideStyle: React.CSSProperties = {
    width: '100%',
    minHeight: '100svh',
    position: 'absolute',
    top: 0,
    left: 0,
    transition: 'opacity 320ms ease, transform 320ms cubic-bezier(0.4,0,0.2,1)',
    opacity: animating ? 0 : 1,
    transform: animating
      ? animDir === 'left' ? 'translateX(-36px)' : 'translateX(36px)'
      : 'translateX(0)',
  }

  return (
    <div
      style={{ minHeight: '100svh', position: 'relative', overflow: 'hidden', background: '#fff' }}
      onTouchStart={onTouchStart}
      onTouchEnd={onTouchEnd}
    >
      <div style={{ position: 'relative', width: '100%', minHeight: '100svh' }}>
        <div style={slideStyle}>
          {slides[current]}
        </div>
      </div>

      {/* Bottom controls — slides 2 and 3 */}
      {current >= 1 && (
        <div
          style={{
            position: 'fixed',
            bottom: 0,
            left: 0,
            right: 0,
            padding: '0 24px 40px',
            display: 'flex',
            flexDirection: 'column',
            gap: '20px',
            background: 'linear-gradient(to top, #F5F1FF 70%, transparent)',
            zIndex: 20,
          }}
        >
          {/* Dots + counter */}
          <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'space-between' }}>
            <div style={{ display: 'flex', gap: '8px', alignItems: 'center' }}>
              {Array.from({ length: TOTAL }).map((_, i) => (
                <div
                  key={i}
                  style={{
                    height: '10px',
                    borderRadius: '999px',
                    background: i === current ? '#39236B' : '#d1c8e8',
                    width: i === current ? '28px' : '10px',
                    transition: 'all 0.3s ease',
                    display: i === 0 ? 'none' : 'block', // hide dot for splash slide
                  }}
                />
              ))}
            </div>
            <span style={{
              fontSize: '13px', color: '#6941C6',
              fontFamily: 'var(--font-body)', fontWeight: 500,
            }}>
              {current} of 3
            </span>
          </div>

          {/* Next button */}
          <button
            onClick={next}
            style={{
              width: '100%',
              padding: '18px',
              borderRadius: '16px',
              background: '#39236B',
              color: '#fff',
              fontFamily: 'var(--font-heading)',
              fontWeight: 800,
              fontSize: '17px',
              border: 'none',
              cursor: 'pointer',
              display: 'flex',
              alignItems: 'center',
              justifyContent: 'center',
              gap: '8px',
              boxShadow: '0 4px 24px rgba(57,35,107,0.25)',
              transition: 'transform 0.15s ease',
            }}
            onMouseDown={e => (e.currentTarget.style.transform = 'scale(0.97)')}
            onMouseUp={e => (e.currentTarget.style.transform = 'scale(1)')}
          >
            {current === TOTAL - 1 ? 'Get Started' : 'Next'} <span style={{ fontSize: '20px' }}>→</span>
          </button>
        </div>
      )}
    </div>
  )
}
