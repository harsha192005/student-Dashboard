# NexusLearn — Student Dashboard

**Live demo:** [student-dashboard-theta-gules.vercel.app](https://student-dashboard-theta-gules.vercel.app)  
**Repository:** [github.com/harsha192005/student-dashboard](https://github.com/harsha192005/student-dashboard)

A high-fidelity **Student Dashboard** prototype for the Frontend Intern Challenge: dark bento layout, Supabase-backed courses, and Framer Motion interactions with zero layout-shift animations.

## Tech stack

- **Next.js** (App Router) with React Server Components
- **Supabase** (PostgreSQL + `@supabase/ssr`)
- **Tailwind CSS v4**
- **Framer Motion**
- **Lucide React**

## Getting started

### 1. Supabase setup

1. Create a free project at [supabase.com](https://supabase.com).
2. Open the **SQL Editor** and run the script in [`supabase/seed.sql`](./supabase/seed.sql).
3. Copy your project URL and anon key from **Settings → API**.

### 2. Environment variables

```bash
cp .env.example .env.local
```

Fill in (from **Settings → API**, not your browser address bar):

```env
NEXT_PUBLIC_SUPABASE_URL=https://YOUR_PROJECT_REF.supabase.co
NEXT_PUBLIC_SUPABASE_ANON_KEY=eyJhbGciOi...
```

**Do not** paste a `supabase.com/dashboard/project/...` link — that is the Studio UI, not the API.

Use the **Project URL** from Settings → API, which looks like:

```env
NEXT_PUBLIC_SUPABASE_URL=https://abcdefghijklmnop.supabase.co
```

If you only have the dashboard link, your project ref is the ID in `/project/<ref>/` — the API URL is `https://<ref>.supabase.co`.

### 3. Run locally

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

### Troubleshooting `TypeError: fetch failed`

1. **Copy from the dashboard** — In Supabase → **Settings → API**, copy **Project URL** and **anon public** key into `.env.local`. Do not type the URL by hand; a single missing character breaks DNS.
2. **URL must match the anon key** — The subdomain in the URL (e.g. `https://abcdef.supabase.co`) must match the `ref` inside your JWT. If unsure, paste the anon key at [jwt.io](https://jwt.io) and check the `ref` field.
3. **Restart the dev server** — Next.js only reads `.env.local` on startup: stop `npm run dev`, then start it again.
4. **Project active** — In the Supabase dashboard, confirm the project is not paused or deleted. Paused/deleted projects do not resolve in DNS.
5. **Run the seed script** — Execute [`supabase/seed.sql`](./supabase/seed.sql) in the SQL Editor so the `courses` table exists.

## Architecture

### Server / client split

| Layer | Responsibility |
|--------|----------------|
| **Server Components** | `CourseTiles` calls `getCourses()` via `@supabase/ssr` in `lib/supabase/server.ts`. No course data is hardcoded in the UI. |
| **Client Components** | Framer Motion (`BentoTile`, `ProgressBar`, `Sidebar`), sidebar state, and hover/layout animations. |
| **Suspense** | `BentoGrid` wraps `CourseTiles` in `<Suspense>` with `CourseTilesSkeleton` so hero/activity render immediately while courses stream in. |
| **Errors** | `app/error.tsx` handles failed Supabase connections with a retry action. |

### Why this structure?

- **RSC for data** keeps secrets off the client and aligns with Next.js best practices.
- **Suspense boundaries** avoid blocking the entire page on the courses query.
- **Client-only motion** ensures transforms/opacity animations do not fight SSR hydration.
- **Progress bars** animate with `scaleX` (transform) from `0 → progress%` so width changes never cause layout shift.

### Animations

- **Staggered entrance**: each bento tile uses spring physics (`stiffness: 300`, `damping: 20`) with index-based delay.
- **Hover**: `scale` + opacity-based border glow (no border-width or margin changes).
- **Sidebar**: `layoutId` shared highlight pill slides between nav items.

### Responsive behavior

- **Desktop (>1024px)**: full sidebar + 4-column bento grid.
- **Tablet (768–1024px)**: sidebar collapses to icon-only by default.
- **Mobile (<768px)**: top bar + bottom nav; single-column bento stack.

## Deploy on Vercel

**Live app:** [https://student-dashboard-theta-gules.vercel.app](https://student-dashboard-theta-gules.vercel.app)

1. Push to a public GitHub repository.
2. Import the repo in Vercel (or connect the existing `student-dashboard` project).
3. Add `NEXT_PUBLIC_SUPABASE_URL` and `NEXT_PUBLIC_SUPABASE_ANON_KEY` in project settings.
4. Deploy.

## Challenges faced

- **Animating without layout shift**: progress and hover effects use `transform` and `opacity` only; hover glow is an absolutely positioned overlay.
- **RSC + Framer Motion**: motion wrappers stay client-side while data-fetching stays in async server components.
- **Tablet sidebar**: `matchMedia` defaults to collapsed between `md` and `lg` breakpoints.

## Project structure

```
src/
  app/              # Routes, loading.tsx, error.tsx
  components/
    bento/          # Hero, course, activity tiles
    layout/         # Sidebar, dashboard shell
    icons/          # Dynamic Lucide mapping
    ui/             # Progress bar, skeletons
  lib/              # Supabase client, getCourses()
  types/            # Course interface
supabase/seed.sql   # Schema + seed data
```
