// Auth service — calls Supabase Edge Functions for OTP via EmailJS
import { supabase } from './supabase'

const FUNCTIONS_URL = `${import.meta.env.VITE_SUPABASE_URL}/functions/v1`
const ANON_KEY      = import.meta.env.VITE_SUPABASE_ANON_KEY as string

async function callFunction(name: string, body: object): Promise<{ error: string | null; data?: unknown }> {
  try {
    const res = await fetch(`${FUNCTIONS_URL}/${name}`, {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${ANON_KEY}`,
      },
      body: JSON.stringify(body),
    })
    const json = await res.json()
    return { error: json.error ?? null, data: json }
  } catch (err) {
    return { error: (err as Error).message }
  }
}

/**
 * Step 1 — Send 6-digit OTP to email via EmailJS Edge Function.
 */
export async function sendEmailOtp(email: string): Promise<{ error: string | null }> {
  return callFunction('send-otp', { email })
}

/**
 * Step 2 — Verify the 6-digit code the user entered.
 */
export async function verifyEmailOtp(
  email: string,
  code: string
): Promise<{ error: string | null }> {
  return callFunction('verify-otp', { email, code })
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
  } as never)

  return { error: error?.message ?? null }
}

export async function getCurrentUser() {
  const { data: { user } } = await supabase.auth.getUser()
  return user
}

const SESSION_EXPIRY_KEY = 'er_session_expires_at'
const SEVEN_DAYS_MS = 7 * 24 * 60 * 60 * 1000

export function saveSessionExpiry(): void {
  try {
    localStorage.setItem(SESSION_EXPIRY_KEY, String(Date.now() + SEVEN_DAYS_MS))
  } catch {
    // Ignore storage errors
  }
}

export function clearSessionExpiry(): void {
  try {
    localStorage.removeItem(SESSION_EXPIRY_KEY)
  } catch {
    // Ignore storage errors
  }
}

export async function hasValidSession(): Promise<boolean> {
  try {
    const raw = localStorage.getItem(SESSION_EXPIRY_KEY)
    if (!raw) return false
    const expiresAt = Number(raw)
    if (!Number.isFinite(expiresAt) || Date.now() > expiresAt) {
      clearSessionExpiry()
      await supabase.auth.signOut()
      return false
    }

    const supabaseUrl = import.meta.env.VITE_SUPABASE_URL
    if (!supabaseUrl || supabaseUrl === 'your_supabase_url_here') {
      return true
    }

    const { data: { session } } = await supabase.auth.getSession()
    return Boolean(session)
  } catch {
    return false
  }
}

export async function signOut() {
  clearSessionExpiry()
  await supabase.auth.signOut()
}
