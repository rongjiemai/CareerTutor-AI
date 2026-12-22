# CareerTutor AI

CareerTutor AI helps students compare their real experience with a target job, understand why they are not yet qualified, and turn the gap into a focused learning plan.

The production workflow includes:

- Modern responsive landing page
- Supabase email/password authentication, session refresh, password recovery, and protected dashboard routes
- Career dashboard and complete navigation
- Private PDF/DOCX resume uploads backed by Supabase Storage
- Persistent target-job capture and profile settings
- Settings page and reusable loading, error, and empty states
- Authenticated profile, resume, and target-job API boundaries with validated input
- Resume text extraction for PDF and DOCX
- Structured AI resume and job analysis
- Evidence-based match scoring and skill-gap analysis
- Persistent personalized roadmaps and progress updates
- Narrated, animated AI video tutor plus honest resume coaching and interview preparation
- Per-user AI request limits and persisted interaction history
- PostgreSQL/Supabase schema with Row Level Security
- Stripe-hosted checkout, subscription status, billing portal, and verified webhooks
- Privacy-friendly Vercel Web Analytics with pricing conversion events

## Local setup

Requirements: Node.js 22 or newer and npm.

```bash
npm install
cp .env.example .env.local
npm run dev
```

Open `http://localhost:3000`.

## Supabase setup

1. Create a Supabase project.
2. Run the SQL files in `supabase/migrations` in filename order using the SQL editor or Supabase CLI. The first creates the application tables and policies; the second creates the private `resumes` Storage bucket and owner-only policies.
3. Copy `.env.example` to `.env.local` and set:

```text
NEXT_PUBLIC_SUPABASE_URL=...
NEXT_PUBLIC_SUPABASE_ANON_KEY=...
OPENAI_API_KEY=...
OPENAI_MODEL=gpt-4o-mini
AI_DEMO_FALLBACK=true
NEXT_PUBLIC_APP_URL=http://localhost:3000
SUPABASE_SERVICE_ROLE_KEY=...
STRIPE_SECRET_KEY=sk_test_...
STRIPE_WEBHOOK_SECRET=whsec_...
STRIPE_CAREER_REPORT_PRICE_ID=price_...
STRIPE_FOUNDING_PRO_PRICE_ID=price_...
```

`AI_DEMO_FALLBACK` defaults to enabled. When the OpenAI key is missing or its prepaid credits are exhausted, career analysis and coaching tools automatically switch to clearly labeled, local rule-based Demo responses. Set it to `false` if you prefer API errors instead of fallback results.

Only the Supabase publishable/anon key belongs in the browser. `OPENAI_API_KEY` is server-only and must never use a `NEXT_PUBLIC_` prefix. `OPENAI_MODEL` is optional.

`SUPABASE_SERVICE_ROLE_KEY`, `STRIPE_SECRET_KEY`, and `STRIPE_WEBHOOK_SECRET` are also server-only. Never give them a `NEXT_PUBLIC_` prefix or commit them to Git.

4. In Supabase Authentication, enable Email authentication. For local development, set the Site URL to `http://localhost:3000` and add `http://localhost:3000/**` to Redirect URLs. Add the deployed origin later as an allowed redirect URL.
5. Restart the development server after changing `.env.local`.

## Stripe billing setup

The public `/pricing` page offers a $5 one-time Career Report and a $9/month Founding Pro plan. Checkout remains safely disabled with a clear message until Stripe is configured.

1. In Stripe **test mode**, create two products and prices:
   - `Career Report`: one-time, USD $5
   - `Founding Pro`: recurring monthly, USD $9
2. Copy their `price_...` IDs into `STRIPE_CAREER_REPORT_PRICE_ID` and `STRIPE_FOUNDING_PRO_PRICE_ID`.
3. Copy the test secret key into `STRIPE_SECRET_KEY`.
4. Run `supabase/migrations/20261222000000_billing.sql` in Supabase. Copy the project service-role key into `SUPABASE_SERVICE_ROLE_KEY`.
5. Create a Stripe webhook endpoint at `https://YOUR_DOMAIN/api/stripe/webhook` and subscribe to:
   - `checkout.session.completed`
   - `customer.subscription.created`
   - `customer.subscription.updated`
   - `customer.subscription.deleted`
6. Copy the webhook signing secret into `STRIPE_WEBHOOK_SECRET`.
7. Set `NEXT_PUBLIC_APP_URL` to the exact deployed origin, for example `https://career-tutor-ai.vercel.app`.
8. Add the same variables to the Vercel Production environment and redeploy. Enable Web Analytics in the Vercel project dashboard.

For local webhook testing, use the Stripe CLI:

```bash
stripe listen --forward-to localhost:3000/api/stripe/webhook
```

Use Stripe test cards until checkout, webhook updates, cancellation, and the customer portal have all been verified. Switch to live keys, live price IDs, and a live webhook only after testing. The service-role key is used only by the signature-verified webhook; browser users receive read-only RLS access to their own billing rows.

The target-job form posts validated data to `POST /api/target-jobs`; the resume flow uploads PDF/DOCX files to the private `resumes` bucket and records their metadata through `POST /api/resumes`. All handlers verify the current Supabase user. Files are limited to 10 MB and owner-folder Storage policies prevent cross-user access.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## AI workflow

The service modules in `lib/ai/modules.ts` implement:

`Resume extraction → Resume profile → Job requirements → Skill gaps → Match score → Personalized roadmap → Tutor / Resume Coach / Interview Prep`

Structured outputs are validated with Zod before they are persisted. AI endpoints require authentication, enforce per-user request limits, and never expose the OpenAI key to the browser.

## Architecture notes

- `app/api/profile/route.ts`: authenticated profile query and update boundary
- `app/api/resumes/route.ts`: authenticated resume metadata boundary
- `app/api/target-jobs/route.ts`: authenticated target-job query and mutation boundary
- `app/api/analysis/route.ts`: end-to-end analysis and roadmap orchestration
- `app/api/tutor`, `resume-coach`, `interview`: authenticated coaching endpoints
- `proxy.ts`: session refresh and dashboard route protection
- `lib/data/contracts.ts`: storage-independent repository contracts
- `lib/supabase/client.ts`: browser-side Supabase client factory
- `lib/supabase/server.ts`: cookie-aware server client factory
- `lib/ai/types.ts`: provider-neutral AI service interfaces
- `lib/ai/modules.ts`: OpenAI-backed implementations
- `lib/ai/schemas.ts`: runtime-validated structured output schemas
- `types/database.ts`: application database row types
