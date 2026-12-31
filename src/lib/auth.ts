// Auth service — OTP sent via EmailJS Edge Function, verified via Supabase
import { supabase } from './supabase'

const FUNCTIONS_URL = `https://nppmmjwqzbpkzxudldwj.supabase.co/functions/v1`

/**
 * Step 1 — Generate OTP and send via EmailJS (through Edge Function).
 */
export async function sendEmailOtp(email: string): Promise<{ error: string | null }> {
  try {
    const res = await fetch(`${FUNCTIONS_URL}/send-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email }),
    })
    const data = await res.json()
    if (!res.ok) return { error: data.error ?? 'Failed to send code' }
    return { error: null }
  } catch {
    return { error: 'Network error. Please try again.' }
  }
}

/**
 * Step 2 — Verify the 6-digit code the user entered.
 * On success, the Edge Function returns a Supabase magic link which we
 * use to establish a real session.
 */
export async function verifyEmailOtp(
  email: string,
  code: string
): Promise<{ error: string | null }> {
  try {
    const res = await fetch(`${FUNCTIONS_URL}/verify-otp`, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ email, code }),
    })
    const data = await res.json()
    if (!res.ok) return { error: data.error ?? 'Incorrect code' }

    // Exchange the magic link for a real Supabase session
    const url = new URL(data.action_link)
    const token = url.searchParams.get('token') ?? ''
    const type  = (url.searchParams.get('type') ?? 'magiclink') as 'magiclink'

    const { error: sessionError } = await supabase.auth.verifyOtp({ email, token, type })
    if (sessionError) return { error: sessionError.message }

    return { error: null }
  } catch {
    return { error: 'Network error. Please try again.' }
  }
}

/**
 * Create or update the user profile after verification.
 */
export async function upsertProfile(data: {
  fullName: string
  phone: string
  email: string
  role: 'customer' | 'driver'
}): Promise<{ error: string | null }> {
  const { data: { user } } = await supabase.auth.getUser()
  if (!user) return { error: 'Not authenticated' }

  const { error } = await supabase.from('profiles').upsert({
    id:        user.id,
    full_name: data.fullName,
    phone:     data.phone,
    email:     data.email,
    role:      data.role,
  })

  return { error: error?.message ?? null }
}

/**
 * Get the current session user.
 */
export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

/**
 * Sign out.
 */
export async function signOut() {
  await supabase.auth.signOut()
}
