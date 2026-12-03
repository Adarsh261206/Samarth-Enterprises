# Samarth Enterprises

Premium fire protection equipment and fire fighting systems website for Samarth Enterprises, Mumbai.

Built with Next.js 16, React 19, TypeScript, Tailwind CSS 4, Motion and Lenis.

## Local development

```bash
npm install
npm run dev
```

Open [http://localhost:3000](http://localhost:3000).

## Environment

Copy `.env.example` to `.env.local` and set the production URL:

```bash
cp .env.example .env.local
```

```env
NEXT_PUBLIC_SITE_URL=https://your-domain.com
```

On Vercel the URL automatically falls back to the project's production deployment URL when this variable is not set. Set `NEXT_PUBLIC_SITE_URL` explicitly for the final custom domain so canonical URLs, Open Graph metadata, sitemap and structured data are correct.

## Verification

```bash
npm run typecheck
npm run build
```

## Vercel deployment

1. Import `Adarsh261206/Samarth-Enterprises` at [vercel.com/new](https://vercel.com/new).
2. Framework preset: **Next.js**.
3. Add `NEXT_PUBLIC_SITE_URL` for the production domain.
4. Deploy.

The repository root is the Next.js app, so no Vercel root directory override is required.

## Content

Editable business, product, project and service content lives in `lib/content.ts`.
