# East Ride — Backend

Supabase project ID: `nppmmjwqzbpkzxudldwj`
Dashboard: https://supabase.com/dashboard/project/nppmmjwqzbpkzxudldwj

---

## Folder structure

```
backend/
├── migrations/
│   └── 001_initial_schema.sql   — All tables, RLS policies, triggers
└── functions/
    ├── send-otp/
    │   └── index.ts             — Edge Function: generate + email OTP via EmailJS
    └── verify-otp/
        └── index.ts             — Edge Function: verify OTP code, return session
```

---

## 1. Run the SQL migration

1. Open https://supabase.com/dashboard/project/nppmmjwqzbpkzxudldwj/sql
2. Paste the full contents of `migrations/001_initial_schema.sql`
3. Click **Run**

This creates: `profiles`, `otp_codes`, `rides`, `fare_offers`, `driver_locations` with RLS enabled.

---

## 2. Set up EmailJS

You need three things from your EmailJS account (https://www.emailjs.com):

### a. Create an Email Service
1. Go to **Email Services** → **Add New Service**
2. Choose Gmail (or any provider)
3. Connect your sender email
4. Note the **Service ID** e.g. `service_eastride`

### b. Create an Email Template
1. Go to **Email Templates** → **Create New Template**
2. Set **To Email**: `{{to_email}}`
3. Set **Subject**: `Your East Ride verification code`
4. Set **Body**:
```
Hi,

Your East Ride verification code is:

{{otp_code}}

This code expires in {{expires_in}}.

If you didn't request this, ignore this email.

— The East Ride Team
```
5. Note the **Template ID** e.g. `template_otp`

### c. Get your API keys
1. Go to **Account** → **API Keys**
2. Note your **Public Key** (user_id)
3. Note your **Private Key** (accessToken) — needed for server-side sending

---

## 3. Deploy Edge Functions

### Install Supabase CLI
```bash
npm install -g supabase
```

### Login and link project
```bash
supabase login
supabase link --project-ref nppmmjwqzbpkzxudldwj
```

### Set environment secrets
```bash
supabase secrets set EMAILJS_SERVICE_ID=service_eastride
supabase secrets set EMAILJS_TEMPLATE_ID=template_otp
supabase secrets set EMAILJS_PUBLIC_KEY=your_emailjs_public_key
supabase secrets set EMAILJS_PRIVATE_KEY=your_emailjs_private_key
```

> `SUPABASE_URL` and `SUPABASE_SERVICE_ROLE_KEY` are injected automatically — you don't need to set them.

### Deploy functions
```bash
supabase functions deploy send-otp --project-ref nppmmjwqzbpkzxudldwj
supabase functions deploy verify-otp --project-ref nppmmjwqzbpkzxudldwj
```

### Your function URLs will be:
```
https://nppmmjwqzbpkzxudldwj.supabase.co/functions/v1/send-otp
https://nppmmjwqzbpkzxudldwj.supabase.co/functions/v1/verify-otp
```

---

## 4. Update frontend .env

```env
VITE_SUPABASE_URL=https://nppmmjwqzbpkzxudldwj.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
VITE_MAPBOX_TOKEN=pk.your_mapbox_token_here
```

Get the anon key from:
https://supabase.com/dashboard/project/nppmmjwqzbpkzxudldwj/settings/api

---

## 5. Update auth.ts to call Edge Functions

The frontend `src/lib/auth.ts` needs to call the Edge Functions instead of Supabase Auth OTP directly. Update the two functions:

```ts
export async function sendEmailOtp(email: string) {
  const res = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/send-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ email }),
    }
  )
  const data = await res.json()
  return { error: data.error ?? null }
}

export async function verifyEmailOtp(email: string, code: string) {
  const res = await fetch(
    `${import.meta.env.VITE_SUPABASE_URL}/functions/v1/verify-otp`,
    {
      method: 'POST',
      headers: {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${import.meta.env.VITE_SUPABASE_ANON_KEY}`,
      },
      body: JSON.stringify({ email, code }),
    }
  )
  const data = await res.json()
  return { error: data.error ?? null }
}
```

---

## 6. Test the full OTP flow

1. Enter email on signup page → `send-otp` is called → code stored in `otp_codes` → EmailJS sends the email
2. User enters 6-digit code → `verify-otp` is called → code checked → session returned
3. Profile created in `profiles` table

---

## Tables summary

| Table | Purpose |
|---|---|
| `profiles` | User accounts (name, phone, role) |
| `otp_codes` | 6-digit codes with 10-min expiry |
| `rides` | Trip records with fare and status |
| `fare_offers` | Negotiation log per ride |
| `driver_locations` | Real-time driver positions |
