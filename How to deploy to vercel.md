# Production Deployment

Deploy **next2026** to Vercel with a separate production Supabase project.

For local development, see [Setup](setup.md). For architecture overview, see [Architecture](plan/architecture.md).

## Overview

```text
Production Supabase  ←── env vars ──→  Vercel (Next.js app)
       ↑                                      ↑
  libs/dump.sql                         GitHub repo push
  GitHub OAuth config                   triggers deploy
```

Keep **dev** and **prod** fully separate:

| Environment | Supabase project | Configuration |
|-------------|------------------|---------------|
| Local dev | Dev project | `.env.local` |
| Vercel Production | Prod project | Vercel environment variables |
| Vercel Preview (optional) | Dev project | Vercel Preview env vars |

---

## Prerequisites

- A [Vercel](https://vercel.com/) account
- A **production** Supabase project (separate from local dev)
- The project pushed to a GitHub repository
- A GitHub OAuth App (for sign-in and watch history)

---

## Part 1 — Production Supabase

### 1. Create or open the production project

1. Go to [supabase.com/dashboard](https://supabase.com/dashboard)
2. Select your **production** project
3. Open **Project Settings → API** and note:
   - **Project URL** → `NEXT_PUBLIC_SUPABASE_URL`
   - **anon public** key → `NEXT_PUBLIC_SUPABASE_KEY`

Use the **anon** key only. Never commit or expose the `service_role` key in Vercel or client code.

### 2. Seed the production database

1. Open **SQL Editor → New query**
2. Paste the full contents of [`libs/dump.sql`](../libs/dump.sql)
3. Click **Run**
4. Confirm in **Table Editor** that `artists`, `albums`, `songs`, and `watch_history` exist and catalog tables contain seed data

**Note:** Re-running the dump drops and recreates all tables. Catalog seed data is restored, but user watch history is lost.

### 3. Configure auth URLs

In **Authentication → URL Configuration**:

| Setting | Value |
|---------|--------|
| **Site URL** | `https://your-app.vercel.app` (update after first deploy if needed) |
| **Redirect URLs** | `https://your-app.vercel.app/**` |

If you add a custom domain later, update both values to match the new domain.

---

## Part 2 — GitHub OAuth (production)

Sign-in uses Supabase GitHub OAuth via [`libs/authentication.js`](../libs/authentication.js). Watch history requires authentication.

### 4. GitHub OAuth App

**Option A — One app for dev and prod**

1. GitHub → **Settings → Developer settings → OAuth Apps**
2. Open your existing app (or create one)
3. Add the **production** Supabase callback under **Authorization callback URL**:

```text
https://<PROD-PROJECT-REF>.supabase.co/auth/v1/callback
```

GitHub allows multiple callback URLs, so you can keep the dev Supabase callback as well.

**Option B — Separate production OAuth app**

Create a dedicated OAuth App with only the production Supabase callback URL.

### 5. Enable GitHub in production Supabase

1. **Authentication → Providers → GitHub**
2. Enable GitHub
3. Enter the **Client ID** and **Client Secret** from your GitHub OAuth App
4. Save

---

## Part 3 — Deploy to Vercel
... (113 บรรทัด)