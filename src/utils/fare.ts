// Fare calculation utility — EastRide pricing algorithm
// All amounts in Naira. Rates are calibrated for South East Nigeria.

export interface FareResult {
  recommendedFare: number
  minimumFare: number
  breakdown: {
    baseFare: number
    distanceCost: number
    durationCost: number
    operatingFloor: number
  }
}

// City-specific pricing profiles for SE Nigeria
const CITY_PROFILES: Record<string, { ratePerKm: number; baseMultiplier: number }> = {
  anambra: { ratePerKm: 150, baseMultiplier: 1.0 },  // Awka, Onitsha
  enugu:   { ratePerKm: 140, baseMultiplier: 1.0 },  // Enugu, Nsukka
  imo:     { ratePerKm: 145, baseMultiplier: 1.0 },  // Owerri
  abia:    { ratePerKm: 140, baseMultiplier: 0.95 }, // Umuahia, Aba
  ebonyi:  { ratePerKm: 135, baseMultiplier: 0.9 },  // Abakaliki
}

const DEFAULT_PROFILE = { ratePerKm: 150, baseMultiplier: 1.0 }

// Vehicle type modifiers
const VEHICLE_MULTIPLIERS: Record<string, number> = {
  car:  1.0,
  keke: 0.65,
}

const BASE_FARE       = 300  // ₦ — trip initiation cost
const RATE_PER_MINUTE = 10   // ₦/min — time component
const SERVICE_CHARGE  = 100  // ₦ — platform fee
const MIN_FARE_RATIO  = 0.8  // minimum offer = 80% of recommended
const ROUND_TO        = 50   // round to nearest ₦50

function roundUp(amount: number, to: number): number {
  return Math.ceil(amount / to) * to
}

/**
 * Calculate recommended and minimum fares.
 *
 * @param distanceKm  - road distance from Mapbox Directions API
 * @param durationMin - estimated trip duration in minutes
 * @param vehicle     - 'car' | 'keke'
 * @param cityKey     - lowercase state name e.g. 'anambra', 'enugu'
 */
export function calculateFare(
  distanceKm: number,
  durationMin: number,
  vehicle: string = 'car',
  cityKey: string = 'anambra'
): FareResult {
  const profile    = CITY_PROFILES[cityKey] ?? DEFAULT_PROFILE
  const multiplier = VEHICLE_MULTIPLIERS[vehicle] ?? 1.0

  const baseFare     = BASE_FARE * profile.baseMultiplier * multiplier
  const distanceCost = distanceKm  * profile.ratePerKm   * multiplier
  const durationCost = durationMin * RATE_PER_MINUTE      * multiplier

  const rawRecommended = baseFare + distanceCost + durationCost + SERVICE_CHARGE

  // Operating floor: minimum the driver needs to cover fuel + costs
  const operatingFloor = roundUp(
    (BASE_FARE + distanceKm * 100) * multiplier,
    ROUND_TO
  )

  const recommendedFare = roundUp(rawRecommended, ROUND_TO)
  const minimumFare     = Math.max(operatingFloor, roundUp(rawRecommended * MIN_FARE_RATIO, ROUND_TO))

  return {
    recommendedFare,
    minimumFare,
    breakdown: {
      baseFare:     roundUp(baseFare, 1),
      distanceCost: roundUp(distanceCost, 1),
      durationCost: roundUp(durationCost, 1),
      operatingFloor,
    },
  }
}

/**
 * Detect which SE Nigeria city/state a Mapbox place name belongs to.
 * Used to pick the right city profile.
 */
export function detectCityKey(placeName: string): string {
  const lower = placeName.toLowerCase()
  if (lower.includes('awka') || lower.includes('onitsha') || lower.includes('anambra')) return 'anambra'
  if (lower.includes('enugu') || lower.includes('nsukka'))                               return 'enugu'
  if (lower.includes('owerri') || lower.includes('imo'))                                 return 'imo'
  if (lower.includes('umuahia') || lower.includes('aba') || lower.includes('abia'))      return 'abia'
  if (lower.includes('abakaliki') || lower.includes('ebonyi'))                           return 'ebonyi'
  return 'anambra' // default
}
