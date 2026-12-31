// Supabase Edge Function — generate OTP and send via EmailJS
// Deploy: supabase functions deploy send-otp --project-ref nppmmjwqzbpkzxudldwj

import { serve } from 'https://deno.land/std@0.168.0/http/server.ts'
import { createClient } from 'https://esm.sh/@supabase/supabase-js@2'

const corsHeaders = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Headers': 'authorization, x-client-info, apikey, content-type',
}

serve(async (req) => {
  if (req.method === 'OPTIONS') return new Response('ok', { headers: corsHeaders })

  try {
    const { email } = await req.json()
    if (!email) return new Response(JSON.stringify({ error: 'Email required' }), { status: 400 })

    // Generate a 6-digit OTP
    const code = Math.floor(100000 + Math.random() * 900000).toString()

    // Store in Supabase using service role
    const supabase = createClient(
      Deno.env.get('SUPABASE_URL')!,
      Deno.env.get('SUPABASE_SERVICE_ROLE_KEY')!
    )

    // Invalidate any existing unused codes for this email
    await supabase
      .from('otp_codes')
      .update({ used: true })
      .eq('email', email)
      .eq('used', false)

    // Insert new code
    const { error: insertError } = await supabase
      .from('otp_codes')
      .insert({ email, code })

    if (insertError) throw insertError

    // Send via EmailJS REST API
    const emailjsRes = await fetch('https://api.emailjs.com/api/v1.0/email/send', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        service_id:  Deno.env.get('EMAILJS_SERVICE_ID'),
        template_id: Deno.env.get('EMAILJS_TEMPLATE_ID'),
        user_id:     Deno.env.get('EMAILJS_PUBLIC_KEY'),
        accessToken: Deno.env.get('EMAILJS_PRIVATE_KEY'),
        template_params: {
          to_email: email,
          otp_code: code,
          app_name: 'East Ride',
          expires:  '10 minutes',
        },
      }),
    })

    if (!emailjsRes.ok) {
      const errText = await emailjsRes.text()
      throw new Error(`EmailJS error: ${errText}`)
    }

    return new Response(JSON.stringify({ success: true }), {
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  } catch (err) {
    return new Response(JSON.stringify({ error: (err as Error).message }), {
      status: 500,
      headers: { ...corsHeaders, 'Content-Type': 'application/json' },
    })
  }
})
