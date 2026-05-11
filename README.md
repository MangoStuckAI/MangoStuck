# Mango Stack AI — V1 Website

Premium, international-facing company website. Built to build trust with foreign
clients, generate leads, and showcase services.

## Tech

- **Next.js 15** (App Router) + **TypeScript**
- **Tailwind CSS** + **shadcn-style** primitives
- **Framer Motion** for premium motion
- **Lucide** icons
- **Supabase** for contact leads, career applications, and file storage
- **Resend** for transactional email (optional)
- **Vercel** for hosting

## Quick start

```bash
cp .env.example .env.local
# Fill in Supabase + Resend + Calendly values

npm install
npm run dev
```

Open <http://localhost:3000>.

The contact and careers forms work without Supabase configured — submissions are
logged to the server console so the UI is fully testable locally.

## Architecture

This codebase follows an **Android-style centralized resources** pattern.

```
app/                Next.js App Router routes
  api/              Form endpoints (careers, contact)
  layout.tsx        Global chrome + metadata
  page.tsx          Homepage

components/
  ui/               Primitives (Button, Card, Input, Logo, …)
  layout/           Navbar, Footer
  sections/         Composed page sections (Hero, ServicesOverview, …)
  animations/       Backdrops, orbs

lib/
  design-system/    colors, typography, spacing, motion, gradients
  data/             services, solutions, case studies, process, why-us
  supabase/         client + server-side Supabase clients
  utils.ts          cn() helper, etc.

config/
  site.ts           site metadata, emails, social, URLs
  navigation.ts     main nav + footer columns

public/
  assets/{logos,icons,images,illustrations}

supabase/
  schema.sql        Tables for contact_leads + career_applications
```

### Editing the design system

| Want to change… | Edit…                                  |
| --------------- | -------------------------------------- |
| Brand colors    | `lib/design-system/colors.ts`          |
| Type scale      | `lib/design-system/typography.ts`      |
| Spacing         | `lib/design-system/spacing.ts`         |
| Motion          | `lib/design-system/motion.ts`          |
| Gradients       | `lib/design-system/gradients.ts`       |
| Tailwind tokens | `tailwind.config.ts` (consumes above)  |

### Editing site content

| Want to change…       | Edit…                                |
| --------------------- | ------------------------------------ |
| Company info / emails | `config/site.ts`                     |
| Navigation            | `config/navigation.ts`               |
| Services              | `lib/data/services.ts`               |
| Solutions             | `lib/data/solutions.ts`              |
| Case studies          | `lib/data/case-studies.ts`           |
| Process steps         | `lib/data/process.ts`                |
| "Why us" reasons      | `lib/data/why-us.ts`                 |

### Swapping the logo

Drop the new file in `public/assets/logos/` and update `LogoMark` in
`components/ui/logo.tsx` (or replace the SVG with an `<Image>` import).

## Supabase setup

1. Create a Supabase project.
2. Run `supabase/schema.sql` in the SQL editor.
3. Create two storage buckets in the dashboard:
   - `resumes` (private)
   - `contact-attachments` (private)
4. Copy the project URL, anon key, and service-role key into `.env.local`.

## Deployment

Designed for Vercel:

1. Connect this repo to Vercel.
2. Add the env vars from `.env.example` in the Vercel project settings.
3. Deploy.

## SEO

- Per-page metadata via Next.js `metadata` exports
- Open Graph + Twitter card tags
- Auto-generated `sitemap.xml` and `robots.txt`
- Semantic headings, balanced text, fast static pages
