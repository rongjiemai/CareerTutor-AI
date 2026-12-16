# CareerTutor AI

CareerTutor AI helps students compare their real experience with a target job, understand why they are not yet qualified, and turn the gap into a focused learning plan.

Phase 1 includes:

- Modern responsive landing page
- Supabase email/password authentication, session refresh, password recovery, and protected dashboard routes
- Career dashboard and complete navigation
- Private PDF/DOCX resume uploads backed by Supabase Storage
- Persistent target-job capture and profile settings
- Settings page and reusable loading, error, and empty states
- Authenticated profile, resume, and target-job API boundaries with validated input
- Typed boundaries for future AI services
- PostgreSQL/Supabase schema with Row Level Security

AI analysis is intentionally deferred to Phase 2. Phase 1 uses clearly labeled demo states and never pretends to save or analyze data when Supabase is not configured.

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
```

Only the public anon key belongs in the browser. Never add a service-role key to a `NEXT_PUBLIC_` variable.

4. In Supabase Authentication, enable Email authentication. For local development, set the Site URL to `http://localhost:3000` and add `http://localhost:3000/**` to Redirect URLs. Add the deployed origin later as an allowed redirect URL.
5. Restart the development server after changing `.env.local`.

The target-job form posts validated data to `POST /api/target-jobs`; the resume flow uploads PDF/DOCX files to the private `resumes` bucket and records their metadata through `POST /api/resumes`. All handlers verify the current Supabase user. Files are limited to 10 MB and owner-folder Storage policies prevent cross-user access. AI parsing remains intentionally deferred.

## Quality checks

```bash
npm run lint
npm run typecheck
npm run build
```

## Planned Phase 2

The interfaces in `lib/ai/types.ts` define the next workflow without coupling the UI to a specific model provider:

`Resume → Job requirements → Skill gaps → Match score → Personalized roadmap → Tutor`

No LLM calls or secrets are present in Phase 1.

## Architecture notes

- `app/api/profile/route.ts`: authenticated profile query and update boundary
- `app/api/resumes/route.ts`: authenticated resume metadata boundary
- `app/api/target-jobs/route.ts`: authenticated target-job query and mutation boundary
- `proxy.ts`: session refresh and dashboard route protection
- `lib/data/contracts.ts`: storage-independent repository contracts
- `lib/supabase/client.ts`: browser-side Supabase client factory
- `lib/supabase/server.ts`: cookie-aware server client factory
- `lib/ai/types.ts`: provider-neutral Phase 2 interfaces only; no model implementation
- `types/database.ts`: application database row types
