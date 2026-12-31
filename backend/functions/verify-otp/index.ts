// Supabase Edge Function — verify OTP code
// Deploy: supabase functions deploy verify-otp --project-ref nppmmjwqzbpkzxudldwj

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const { email, code } = await req.json()
    if (!email || !code) return new Response(JSON.stringify({ error: 'Email and code required' }), { status: 400 })

    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // Find a valid, unused, non-expired code
    const { data, error } = await supabase
      .from('otp_codes')
      .select('id, code, expires_at')
      .eq('email', email)
      .eq('used', false)
      .gt('expires_at', new Date().toISOString())
      .order('created_at', { ascending: false })
      .limit(1)
      .single()

    if (error || !data) {
      return new Response(JSON.stringify({ error: 'Code not found or expired' }), {
        status: 400, headers: corsHeaders,
      })
    }

    if (data.code !== code) {
      return new Response(JSON.stringify({ error: 'Incorrect code' }), {
        status: 400, headers: corsHeaders,
      })
    }

    // Mark code as used
    await supabase.from('otp_codes').update({ used: true }).eq('id', data.id)

    // Sign the user in with Supabase Auth (magic link session)
    const { data: authData, error: authError } = await supabase.auth.admin.generateLink({
      type: 'magiclink',
      email,
    })

    if (authError) throw authError

    return new Response(JSON.stringify({
      success: true,
      action_link: authData.properties.action_link,
    }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
