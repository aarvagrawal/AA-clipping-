# AA CLIPPING

A premium clipping-agency platform built with **Next.js 14** and **Supabase**.

Clippers register, submit clips (title + URL + platform), and admins verify
or reject them. Every submission is protected by Supabase Row Level Security —
clippers can only see their own data, and only admins can verify or reject.

---

## What's in the project

- **Real authentication** via Supabase Auth (email + password)
- **Two roles**: `clipper` and `admin`
- **Row Level Security** on every table — enforced in the database, not
  just the frontend
- **Realtime status updates** (optional — enable Replication in Supabase)
- **Dark-navy / light-blue / yellow** premium UI, fully responsive
- **Framer Motion** scroll animations, counters, modals, toasts
- **Suspend / reactivate** clippers
- **Verify / reject** clips with optional rejection reason

---

## Stack

| Layer      | Tech                                |
| ---------- | ----------------------------------- |
| Framework  | Next.js 14 (App Router)             |
| Language   | TypeScript                          |
| Styling    | Tailwind CSS                        |
| Auth + DB  | Supabase                            |
| Animation  | Framer Motion                       |
| Icons      | Lucide React                        |
| Hosting    | Vercel (recommended)                |

---

## Prerequisites

- **Node.js 20 LTS** — https://nodejs.org
- A free **Supabase** account — https://supabase.com
- A free **Vercel** account — https://vercel.com
- A free **GitHub** account — https://github.com

---

## 1. Create your Supabase project

1. Go to https://supabase.com → **New project**.
2. Name it `aa-clipping`. Save the database password somewhere safe.
3. Wait ~1 minute for it to finish provisioning.

### Copy your API keys

1. In Supabase: **Project Settings → API**.
2. Copy two values — you'll need them in step 3:
   - **Project URL** → goes in `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → goes in `NEXT_PUBLIC_SUPABASE_ANON_KEY`

> ⚠️ **Never** copy the `service_role` key into the website. That key
> bypasses security and must stay secret.

### Create the database tables

1. Supabase → **SQL Editor** → **New query**.
2. Open `supabase/schema.sql` from this project and paste the whole file.
3. Click **Run**. You should see **“Success. No rows returned.”**

### Configure Auth URLs

1. Supabase → **Authentication → URL Configuration**.
2. **Site URL**: `http://localhost:3000` (change this after deploying).
3. **Redirect URLs** — add both:
   - `http://localhost:3000/**`
   - `https://your-vercel-url.vercel.app/**`

### (Optional) Enable Realtime

If you want the clipper dashboard to update **instantly** when an admin
verifies a clip:

1. Supabase → **Database → Replication**.
2. Ensure the `supabase_realtime` publication exists.
3. Toggle **clips** and **profiles** ON.

If you skip this, everything still works — users just need to refresh.

---

## 2. Environment variables

Copy the example file:


## Channel Verification

This project includes the Channel Verification feature for Instagram, YouTube, and TikTok.

Before deploying the feature, run `supabase/channel_verifications.sql` in the Supabase SQL Editor against the same project used by this application. The migration adds the verification table, indexes, RLS policies, and admin guard trigger without replacing the existing `profiles` or `clips` schema.
