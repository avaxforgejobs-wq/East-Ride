// Supabase database types
// Run `supabase gen types typescript --project-id YOUR_PROJECT_ID` to regenerate from live schema

export type UserRole = 'customer' | 'driver'
export type RideStatus = 'searching' | 'accepted' | 'in_progress' | 'completed' | 'cancelled'
export type OfferStatus = 'pending' | 'accepted' | 'countered' | 'rejected' | 'expired'

export interface Database {
  public: {
    Tables: {
      profiles: {
        Row: {
          id: string           // matches auth.users.id
          full_name: string
          phone: string
          email: string
          role: UserRole
          avatar_url: string | null
          city: string | null
          state: string | null
          created_at: string
          updated_at: string
        }
        Insert: Omit<Database['public']['Tables']['profiles']['Row'], 'created_at' | 'updated_at'>
        Update: Partial<Database['public']['Tables']['profiles']['Insert']>
      }

      rides: {
        Row: {
          id: string
          customer_id: string
          driver_id: string | null
          pickup_address: string
          pickup_lat: number
          pickup_lng: number
          destination_address: string
          destination_lat: number
          destination_lng: number
          distance_km: number
          duration_min: number
          vehicle_type: 'car' | 'keke'
          customer_offer: number
          final_fare: number | null
          status: RideStatus
          created_at: string
          accepted_at: string | null
          completed_at: string | null
        }
        Insert: Omit<Database['public']['Tables']['rides']['Row'], 'id' | 'created_at' | 'driver_id' | 'final_fare' | 'accepted_at' | 'completed_at'>
        Update: Partial<Database['public']['Tables']['rides']['Row']>
      }

      fare_offers: {
        Row: {
          id: string
          ride_id: string
          from_role: UserRole      // who made this offer
          amount: number
          status: OfferStatus
          created_at: string
        }
        Insert: Omit<Database['public']['Tables']['fare_offers']['Row'], 'id' | 'created_at'>
        Update: Partial<Database['public']['Tables']['fare_offers']['Row']>
      }

      driver_locations: {
        Row: {
          driver_id: string
          lat: number
          lng: number
          is_available: boolean
          updated_at: string
        }
        Insert: Database['public']['Tables']['driver_locations']['Row']
        Update: Partial<Database['public']['Tables']['driver_locations']['Row']>
      }
    }
  }
}
