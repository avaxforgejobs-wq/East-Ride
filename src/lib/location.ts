// Geolocation and Mapbox reverse-geocoding helpers
import { supabase } from './supabase'

export interface ReverseGeocodeResult {
  placeName: string
  city?: string
  state?: string
}

export interface CachedLocation {
  lat: number
  lng: number
  placeName?: string
  city?: string
  state?: string
}

const LOC_CACHE_KEY = 'er_user_location'

export function getCachedLocation(): CachedLocation | null {
  try {
    const raw = localStorage.getItem(LOC_CACHE_KEY)
    return raw ? (JSON.parse(raw) as CachedLocation) : null
  } catch {
    return null
  }
}

export function setCachedLocation(loc: CachedLocation): void {
  try {
    localStorage.setItem(LOC_CACHE_KEY, JSON.stringify(loc))
  } catch {
    // Ignore storage errors
  }
}

interface MapboxContextItem {
  id: string
  text: string
}

interface MapboxFeature {
  place_name?: string
  text?: string
  place_type?: string[]
  context?: MapboxContextItem[]
}

/**
 * Reverse-geocode [lng, lat] into a readable address + city/state using Mapbox.
 */
export async function reverseGeocode(lng: number, lat: number): Promise<ReverseGeocodeResult | null> {
  const token = import.meta.env.VITE_MAPBOX_TOKEN as string | undefined
  if (!token) return null

  try {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?types=address,poi,neighborhood,locality,place&limit=1&access_token=${token}`
    const res = await fetch(url)
    if (!res.ok) return null

    const data = (await res.json()) as { features?: MapboxFeature[] }
    const feature = data.features?.[0]
    if (!feature) return null

    const city =
      feature.context?.find(c => c.id.startsWith('place.') || c.id.startsWith('locality.'))?.text ??
      (feature.place_type?.includes('place') ? feature.text : undefined)
    const state = feature.context?.find(c => c.id.startsWith('region.'))?.text

    const shortLabel = [feature.text, city].filter(Boolean).join(', ')
    return {
      placeName: shortLabel || feature.place_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      city,
      state,
    }
  } catch {
    return null
  }
}

/**
 * Persist the signed-in user's city/state on their profile (best-effort).
 */
export async function saveUserCityState(city?: string, state?: string): Promise<void> {
  if (!city && !state) return
  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (!user) return

    await supabase
      .from('profiles')
      .update({
        ...(city ? { city } : {}),
        ...(state ? { state } : {}),
      } as never)
      .eq('id', user.id)
  } catch {
    // Non-blocking
  }
}
