// Driver — Incoming ride request screen
import { useEffect, useState } from 'react'
import { useNavigate, useLocation } from 'react-router-dom'
import { supabase } from '../../lib/supabase'

const REQUEST_TIMEOUT = 30 // seconds driver has to respond

export default function IncomingRequest() {
  const navigate = useNavigate()
  const location = useLocation()
  const {
    rideId,
    pickup      = 'Aroma Junction, Awka',
    destination = 'COOU, Igbariam campus',
    vehicle     = 'car',
    fare        = 7500,
    distanceKm  = 27.4,
    durationMin = 38,
    toPickupKm  = 1.2,
    toPickupMin = 4,
  } = (location.state as {
    rideId?: string
    pickup?: string; destination?: string; vehicle?: string
    fare?: number; distanceKm?: number; durationMin?: number
    toPickupKm?: number; toPickupMin?: number
  }) ?? {}

  const [timeLeft, setTimeLeft] = useState(REQUEST_TIMEOUT)
  const [showCounter, setShowCounter] = useState(false)
  const [counterAmount, setCounterAmount] = useState(fare)
  const [submitting, setSubmitting] = useState(false)
  const [actionError, setActionError] = useState<string | null>(null)

  // Countdown timer
  useEffect(() => {
    if (timeLeft <= 0) {
      navigate(-1) // auto-decline when timer expires
      return
    }
    const t = setTimeout(() => setTimeLeft(s => s - 1), 1000)
    return () => clearTimeout(t)
  }, [timeLeft])

  const handleAccept = async () => {
    if (submitting) return
    setActionError(null)

    if (rideId) {
      setSubmitting(true)
      const { data: { user } } = await supabase.auth.getUser()
      if (!user) {
        setSubmitting(false)
        setActionError('You must be signed in as a driver to accept a ride.')
        return
      }

      const { error } = await supabase
        .from('rides')
        .update({
          driver_id: user.id,
          status: 'accepted',
          final_fare: fare,
          accepted_at: new Date().toISOString(),
        } as never)
        .eq('id', rideId)
        .eq('status', 'searching')

      setSubmitting(false)
      if (error) {
        setActionError('Could not accept ride. It may have already been taken.')
        return
      }
    }

    navigate('/driver/ride-active', { state: { rideId, pickup, destination, fare, distanceKm, durationMin } })
  }

  const handleDecline = async () => {
    if (submitting) return
    setActionError(null)

    if (rideId) {
      const { data: { user } } = await supabase.auth.getUser()
      if (user) {
        // Only cancel if this driver was already assigned; otherwise dismiss locally
        await supabase
          .from('rides')
          .update({ status: 'cancelled' } as never)
          .eq('id', rideId)
          .eq('driver_id', user.id)
      }
    }

    navigate(-1)
  }

  const handleCounterOffer = () => setShowCounter(true)

  const handleSendCounter = async () => {
    if (submitting) return
    if (!Number.isFinite(counterAmount) || counterAmount <= 0) {
      setActionError('Enter a valid counter-offer amount.')
      return
    }
    setActionError(null)

    if (rideId) {
      setSubmitting(true)
      const { error } = await supabase
        .from('fare_offers')
        .insert({
          ride_id: rideId,
          from_role: 'driver',
          amount: Math.round(counterAmount),
          status: 'pending',
        } as never)

      setSubmitting(false)
      if (error) {
        setActionError('Failed to send counter-offer. Please try again.')
        return
      }
    }

    navigate(-1)
  }

  const vehicleLabel = vehicle === 'car' ? 'Car' : 'Keke'

  return (
    <div style={{ minHeight: '100svh', background: '#F5F1FF', display: 'flex', flexDirection: 'column' }}>

      {/* Header */}
      <div style={{
        background: '#39236B', borderRadius: '0 0 20px 20px',
        padding: '28px 20px 20px',
        display: 'flex', alignItems: 'center', gap: '14px',
      }}>
        <button
          onClick={() => navigate(-1)}
          style={{
            width: '40px', height: '40px', borderRadius: '12px',
            background: 'rgba(255,255,255,0.15)', border: 'none', cursor: 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
          }}
        >
          <svg width="18" height="18" viewBox="0 0 18 18" fill="none">
            <path d="M11 4 L6 9 L11 14" stroke="#fff" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round"/>
          </svg>
        </button>
        <span style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '20px', color: '#fff' }}>
          Incoming request
        </span>
      </div>

      {/* Content */}
      <div style={{ flex: 1, padding: '24px 20px 160px', display: 'flex', flexDirection: 'column', gap: '16px' }}>

        {/* Title */}
        <div style={{ display: 'flex', flexDirection: 'column', gap: '6px' }}>
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '12px', fontWeight: 700,
            letterSpacing: '0.12em', color: '#6941C6', textTransform: 'uppercase',
          }}>
            New Ride / {vehicleLabel}
          </p>
          <h1 style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '28px', lineHeight: '34px', color: '#24202D' }}>
            A rider needs a lift
          </h1>
          <p style={{ fontFamily: 'var(--font-body)', fontSize: '14px', color: '#6b6375' }}>
            Review the trip and the rider's offer.
          </p>
        </div>

        {/* Fare card */}
        <div style={{
          background: '#39236B', borderRadius: '18px', padding: '20px',
          display: 'flex', alignItems: 'flex-start', justifyContent: 'space-between',
          position: 'relative', overflow: 'hidden',
        }}>
          <div>
            <p style={{
              fontFamily: 'var(--font-body)', fontSize: '11px', fontWeight: 700,
              letterSpacing: '0.12em', color: '#F9C846', textTransform: 'uppercase', marginBottom: '10px',
            }}>
              Rider's Offer
            </p>
            <p style={{ fontFamily: 'var(--font-display)', fontWeight: 900, fontSize: '44px', color: '#fff', lineHeight: 1, marginBottom: '6px' }}>
              ₦{fare.toLocaleString('en-NG')}
            </p>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '13px', color: 'rgba(255,255,255,0.65)' }}>
              Total trip fare
            </p>
          </div>

          {/* Countdown badge */}
          <div style={{
            background: '#F9C846', borderRadius: '999px', padding: '8px 14px',
            display: 'flex', alignItems: 'center', gap: '6px',
            flexShrink: 0,
          }}>
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none" aria-hidden="true">
              <circle cx="7" cy="7" r="6" stroke="#39236B" strokeWidth="1.5" fill="none"/>
              <path d="M7 4 L7 7 L9.5 8.5" stroke="#39236B" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"/>
            </svg>
            <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '13px', color: '#39236B' }}>
              {timeLeft}s left
            </span>
          </div>

          {/* Timer bar */}
          <div style={{
            position: 'absolute', bottom: 0, left: 0,
            height: '3px', background: 'rgba(255,255,255,0.15)',
            width: '100%',
          }}>
            <div style={{
              height: '100%',
              background: '#F9C846',
              width: `${(timeLeft / REQUEST_TIMEOUT) * 100}%`,
              transition: 'width 1s linear',
            }} />
          </div>
        </div>

        {/* Route card */}
        <div style={{ background: '#fff', borderRadius: '16px', overflow: 'hidden', boxShadow: '0 2px 8px rgba(57,35,107,0.07)' }}>
          <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px', borderBottom: '1px solid #f0ecf8' }}>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', gap: '2px', flexShrink: 0 }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '50%', background: '#6941C6' }} />
              <div style={{ width: '2px', height: '24px', background: '#d1c8e8' }} />
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '3px' }}>Pickup</p>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{pickup}</p>
            </div>
          </div>
          <div style={{ padding: '16px', display: 'flex', alignItems: 'center', gap: '12px' }}>
            <div style={{ flexShrink: 0 }}>
              <div style={{ width: '10px', height: '10px', borderRadius: '2px', background: '#39236B' }} />
            </div>
            <div>
              <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '3px' }}>Destination</p>
              <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '15px', color: '#24202D' }}>{destination}</p>
            </div>
          </div>
        </div>

        {/* Distance metrics */}
        <div style={{
          background: '#fff', borderRadius: '16px', padding: '16px 20px',
          display: 'flex', gap: '0',
          boxShadow: '0 2px 8px rgba(57,35,107,0.07)',
        }}>
          <div style={{ flex: 1, borderRight: '1px solid #f0ecf8', paddingRight: '16px' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '6px' }}>To Pickup</p>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px', color: '#24202D' }}>
              {toPickupKm} km · {toPickupMin} min
            </p>
          </div>
          <div style={{ flex: 1, paddingLeft: '16px' }}>
            <p style={{ fontFamily: 'var(--font-body)', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', color: '#9e8fc0', textTransform: 'uppercase', marginBottom: '6px' }}>Trip Distance</p>
            <p style={{ fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '16px', color: '#24202D' }}>
              {distanceKm} km · {durationMin} min
            </p>
          </div>
        </div>

        {/* Counter-offer input (shown when driver taps Counter-offer) */}
        {showCounter && (
          <div style={{
            background: '#fff', borderRadius: '16px', padding: '16px 20px',
            boxShadow: '0 2px 8px rgba(57,35,107,0.07)',
            display: 'flex', flexDirection: 'column', gap: '12px',
          }}>
            <p style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '14px', color: '#24202D' }}>
              Your counter-offer
            </p>
            <div style={{
              display: 'flex', alignItems: 'center', gap: '12px',
              background: '#F5F1FF', borderRadius: '12px', padding: '12px 16px',
            }}>
              <span style={{ fontFamily: 'var(--font-body)', fontWeight: 700, fontSize: '16px', color: '#39236B' }}>₦</span>
              <input
                type="number"
                value={counterAmount}
                onChange={e => setCounterAmount(Number(e.target.value))}
                style={{
                  flex: 1, border: 'none', outline: 'none', background: 'transparent',
                  fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '22px', color: '#24202D',
                }}
              />
            </div>
            <button
              onClick={handleSendCounter}
              disabled={submitting}
              style={{
                width: '100%', padding: '14px', borderRadius: '12px',
                background: submitting ? '#d1c8e8' : '#39236B',
                color: submitting ? '#9e8fc0' : '#fff',
                border: 'none', cursor: submitting ? 'default' : 'pointer',
                fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '15px',
              }}
            >
              {submitting ? 'Sending...' : 'Send counter-offer'}
            </button>
          </div>
        )}
      </div>

      {/* Fixed bottom actions */}
      <div style={{
        position: 'fixed', bottom: 0, left: 0, right: 0,
        padding: '16px 20px 36px',
        background: 'linear-gradient(to top, #F5F1FF 80%, transparent)',
        display: 'flex', flexDirection: 'column', gap: '10px',
      }}>
        {actionError && (
          <p style={{
            fontFamily: 'var(--font-body)', fontSize: '13px', color: '#ef4444',
            textAlign: 'center', margin: 0,
          }}>
            {actionError}
          </p>
        )}
        {/* Accept */}
        <button
          onClick={handleAccept}
          disabled={submitting}
          style={{
            width: '100%', padding: '18px', borderRadius: '16px',
            background: submitting ? '#d1c8e8' : '#39236B',
            color: submitting ? '#9e8fc0' : '#fff',
            fontFamily: 'var(--font-heading)', fontWeight: 800, fontSize: '17px',
            border: 'none', cursor: submitting ? 'default' : 'pointer',
            display: 'flex', alignItems: 'center', justifyContent: 'center', gap: '8px',
            boxShadow: '0 4px 20px rgba(57,35,107,0.25)',
          }}
        >
          {submitting ? 'Accepting...' : <>Accept ₦{fare.toLocaleString('en-NG')} <span style={{ fontSize: '20px' }}>→</span></>}
        </button>

        {/* Decline + Counter-offer */}
        <div style={{ display: 'flex', gap: '10px' }}>
          <button
            onClick={handleDecline}
            disabled={submitting}
            style={{
              flex: 1, padding: '16px', borderRadius: '14px',
              background: '#fff', color: '#6941C6',
              fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '15px',
              border: '2px solid #d1c8e8', cursor: submitting ? 'default' : 'pointer',
            }}
          >
            Decline
          </button>
          <button
            onClick={handleCounterOffer}
            disabled={submitting}
            style={{
              flex: 1, padding: '16px', borderRadius: '14px',
              background: '#fff', color: '#6941C6',
              fontFamily: 'var(--font-heading)', fontWeight: 700, fontSize: '15px',
              border: '2px solid #d1c8e8', cursor: submitting ? 'default' : 'pointer',
            }}
          >
            Counter-offer
          </button>
        </div>
      </div>
    </div>
  )
}
