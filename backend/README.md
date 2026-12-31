# East Ride — Backend

Supabase project ID: `nppmmjwqzbpkzxudldwj`

## Structure

```
backend/
├── migrations/
│   └── 001_initial_schema.sql   — All tables, RLS policies, indexes
└── functions/
    ├── send-otp/index.ts        — Generate OTP + send via EmailJS
    └── verify-otp/index.ts      — Verify code + return Supabase session
```

## Setup

### 1. Run the SQL migration

Open the Supabase SQL editor for your project:
https://supabase.com/dashboard/project/nppmmjwqzbpkzxudldwj/sql

Paste and run the contents of `migrations/001_initial_schema.sql`.

### 2. Set Edge Function secrets

Install the Supabase CLI then run:

```bash
supabase secrets set --project-ref nppmmjwqzbpkzxudldwj \
  EMAILJS_SERVICE_ID=your_service_id \
  EMAILJS_TEMPLATE_ID=your_template_id \
  EMAILJS_PUBLIC_KEY=your_emailjs_public_key \
  EMAILJS_PRIVATE_KEY=your_emailjs_private_key
```

Get these from your EmailJS dashboard at https://dashboard.emailjs.com

### 3. Create the EmailJS email template

In your EmailJS template, use these variables:

| Variable | Description |
|---|---|
| `{{to_email}}` | Recipient email address |
| `{{otp_code}}` | The 6-digit verification code |
| `{{app_name}}` | "East Ride" |
| `{{expires}}` | "10 minutes" |

Example template body:
```
Your East Ride verification code is: {{otp_code}}

This code expires in {{expires}}.

If you didn't request this, ignore this email.
```

### 4. Deploy Edge Functions

```bash
supabase functions deploy send-otp --project-ref nppmmjwqzbpkzxudldwj
supabase functions deploy verify-otp --project-ref nppmmjwqzbpkzxudldwj
```

### 5. Add env vars to .env (frontend)

```env
VITE_SUPABASE_URL=https://nppmmjwqzbpkzxudldwj.supabase.co
VITE_SUPABASE_ANON_KEY=your_anon_key_here
```

Get the anon key from:
https://supabase.com/dashboard/project/nppmmjwqzbpkzxudldwj/settings/api

## How the OTP flow works

```
User enters email
  → Frontend calls send-otp Edge Function
    → Edge Function generates 6-digit code
    → Stores code in otp_codes table (expires in 10 min)
    → Sends email via EmailJS REST API
  ← Returns { success: true }

User enters 6-digit code
  → Frontend calls verify-otp Edge Function
    → Edge Function checks code against otp_codes table
    → Marks code as used
    → Calls supabase.auth.admin.generateLink (magic link)
  ← Returns action_link

Frontend exchanges action_link token for a real Supabase session
  → User is now authenticated
  → Frontend calls upsertProfile to save name/phone/role
```
