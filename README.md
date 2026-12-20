# BudgetBlocks

AI-native budgeting and FP&A platform. Next.js 15 (App Router) · React 19 · TypeScript · Tailwind CSS · Supabase (Auth, Postgres, Storage, RLS) · Gemini API · Stripe Payment Links.

## What is in the box
- **Public site (80 routes):** home (12 sections), platform, how it works, unified data, business logic, security, AI agents (+4 agent pages), integrations, 7 surfaces, 19 solution pages + 4 hubs, 9 industries + index, pricing, about, contact, blog, glossary, templates (real CSV downloads), legal and company pages.
- **Auth:** sign up, sign in, sign out, forgot/reset password, session middleware, protected `/app/*` routes.
- **Workspace (`/app`):** dashboard (charts), budgets and budget lines (+CSV import), actuals (+CSV import, original file stored in private Storage), variance analysis (deterministic), forecast and saved scenarios, AI variance commentary (Gemini, structured + validated output, per-plan monthly limits), billing (plan, usage, upgrade), settings.
- **Payments:** Stripe Payment Links. Plans are activated ONLY by the signed Stripe webhook (`/api/stripe/webhook`), never by a redirect.

## Setup
1. `npm install`
2. Copy `.env.example` to `.env.local` and fill it in.
3. **Run `supabase/schema.sql` once** in Supabase Dashboard > SQL Editor (tables, RLS policies, signup trigger, `imports` storage bucket).
4. In Supabase > Authentication > URL Configuration, set Site URL to your domain and add `https://YOUR-DOMAIN/auth/callback` to Redirect URLs.
5. `npm run dev`

## Environment variables
| Name | Where | Purpose |
|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | Supabase anon key (protected by RLS) |
| `NEXT_PUBLIC_SITE_URL` | public | Canonical site URL |
| `SUPABASE_SERVICE_ROLE_KEY` | **server only** | Lets the Stripe webhook write subscriptions |
| `STRIPE_WEBHOOK_SECRET` | **server only** | Verifies Stripe webhook signatures |
| `GEMINI_API_KEY` | **server only** | AI insights (returns a clear 503 if missing) |
| `GEMINI_MODEL` | server | Defaults to `gemini-2.5-flash` |

## Stripe
Plans: Starter $47, Growth $57, Scale $97 (monthly; links are the *test-mode* links supplied). Add a webhook endpoint `https://YOUR-DOMAIN/api/stripe/webhook` for `checkout.session.completed` and `customer.subscription.deleted`, and put its signing secret in `STRIPE_WEBHOOK_SECRET`. The webhook maps the paid amount (4700/5700/9700 cents) to a plan and uses `client_reference_id` (appended automatically to the link from the pricing/billing pages) to find the user. Replace the test links in `lib/plans.ts` for live mode.

## Deploy on Hostinger (Node.js Web App)
See `DEPLOYMENT.md`.

## Known limitations (honest list)
- Direct integrations (NetSuite, Salesforce, ...), Excel/Sheets add-in, Slack/Teams, slides, BI and MCP surfaces are **not built**; they are labelled "Roadmap" on the site. CSV import/export is the live ingestion path.
- No multi-user teams/organizations and no in-app notifications yet.
- Legal pages are plain-language drafts and need legal review.
