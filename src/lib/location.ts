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
  address?: string
  place_type?: string[]
  context?: MapboxContextItem[]
}

export interface RecentPlace {
  id: string
  name: string
  sub: string
}

export interface PlaceSuggestion {
  id: string
  name: string
  fullAddress: string
  lat: number
  lng: number
}

const RECENT_PLACES_KEY = 'er_recent_places'

/**
 * Reverse-geocode [lng, lat] into a street-level address + city/state using Mapbox.
 */
export async function reverseGeocode(lng: number, lat: number): Promise<ReverseGeocodeResult | null> {
  const token = import.meta.env.VITE_MAPBOX_TOKEN as string | undefined
  if (!token) return null

  try {
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${lng},${lat}.json?limit=5&access_token=${token}`
    const res = await fetch(url)
    if (!res.ok) return null

    const data = (await res.json()) as { features?: MapboxFeature[] }
    const features = data.features ?? []
    if (features.length === 0) return null

    const priority = ['address', 'poi', 'neighborhood', 'locality', 'place']
    const feature =
      priority
        .map(type => features.find(f => f.place_type?.includes(type)))
        .find(Boolean) ?? features[0]

    const city =
      feature.context?.find(c => c.id.startsWith('place.') || c.id.startsWith('locality.'))?.text ??
      features.find(f => f.place_type?.includes('place'))?.text
    const state = feature.context?.find(c => c.id.startsWith('region.'))?.text

    const street = feature.address
      ? `${feature.address} ${feature.text ?? ''}`.trim()
      : feature.text

    const shortLabel = Array.from(new Set([street, city].filter(Boolean))).join(', ')
    return {
      placeName: shortLabel || feature.place_name || `${lat.toFixed(4)}, ${lng.toFixed(4)}`,
      city,
      state,
    }
  } catch {
    return null
  }
}

interface MapboxSearchFeature {
  id: string
  text?: string
  place_name?: string
  center?: [number, number]
}

/**
 * Search places in Nigeria via Mapbox Geocoding autocomplete.
 */
export async function searchPlaces(
  query: string,
  proximity?: { lat: number; lng: number } | null
): Promise<PlaceSuggestion[]> {
  const trimmed = query.trim()
  const token = import.meta.env.VITE_MAPBOX_TOKEN as string | undefined
  if (!trimmed || trimmed.length < 2 || !token) return []

  try {
    const prox = proximity ? `&proximity=${proximity.lng},${proximity.lat}` : ''
    const url = `https://api.mapbox.com/geocoding/v5/mapbox.places/${encodeURIComponent(trimmed)}.json?country=NG&autocomplete=true&limit=6${prox}&access_token=${token}`
    const res = await fetch(url)
    if (!res.ok) return []

    const data = (await res.json()) as { features?: MapboxSearchFeature[] }
    return (data.features ?? [])
      .filter(f => Array.isArray(f.center) && f.center.length === 2)
      .map(f => ({
        id: f.id,
        name: f.text || f.place_name || trimmed,
        fullAddress: f.place_name || f.text || trimmed,
        lng: f.center![0],
        lat: f.center![1],
      }))
  } catch {
    return []
  }
}

/**
 * Load real recent destinations from Supabase rides (if signed in) + localStorage.
 */
export async function getRecentPlaces(): Promise<RecentPlace[]> {
  const merged: RecentPlace[] = []
  const seen = new Set<string>()

  const pushUnique = (id: string, name: string, sub: string) => {
    const key = name.trim().toLowerCase()
    if (!key || seen.has(key)) return
    seen.add(key)
    merged.push({ id, name: name.trim(), sub })
  }

  try {
    const { data: { user } } = await supabase.auth.getUser()
    if (user) {
      const { data } = await supabase
        .from('rides')
        .select('id, destination_address')
        .eq('customer_id', user.id)
        .order('created_at', { ascending: false })
        .limit(5)

      if (Array.isArray(data)) {
        for (const row of data as { id: string; destination_address: string }[]) {
          pushUnique(row.id, row.destination_address, 'Recent ride')
        }
      }
    }
  } catch {
    // Non-blocking
  }

  try {
    const raw = localStorage.getItem(RECENT_PLACES_KEY)
    const local = raw ? (JSON.parse(raw) as RecentPlace[]) : []
    for (const item of local) {
      pushUnique(item.id, item.name, item.sub || 'Recent destination')
    }
  } catch {
    // Ignore storage errors
  }

  return merged.slice(0, 5)
}

/**
 * Save a destination to localStorage recent places.
 */
export function addRecentPlace(name: string, sub = 'Recent destination'): void {
  const trimmed = name.trim()
  if (!trimmed) return
  try {
    const raw = localStorage.getItem(RECENT_PLACES_KEY)
    const existing = raw ? (JSON.parse(raw) as RecentPlace[]) : []
    const filtered = existing.filter(p => p.name.toLowerCase() !== trimmed.toLowerCase())
    const next: RecentPlace[] = [
      { id: String(Date.now()), name: trimmed, sub },
      ...filtered,
    ].slice(0, 5)
    localStorage.setItem(RECENT_PLACES_KEY, JSON.stringify(next))
  } catch {
    // Ignore storage errors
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
