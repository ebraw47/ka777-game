# KA777 Game — ka777app.com.pk

Production Next.js (App Router) guide site for **KA777 Game** APK download, register, JazzCash / EasyPaisa / USDT deposit, withdraw, and bonuses. Pakistan-focused, adults 18+.

## Quick start

```bash
npm install
npm run dev
```

Production build:

```bash
npm run build
npm start
```

Deploy on Vercel and attach domain **ka777app.com.pk**.

## Important config

- `images.unoptimized: true` — never use paid `/_next/image` (402 on Hobby)
- Primary download CTA: `https://ka777.cool/?dl=3aq5mf`
- WebP assets under `public/images/` (long-cache headers via `next.config.ts`)

## Replaceable assets

Drop WebP files into `public/images/` using the existing filenames (`logo-v2.webp`, `home-lobby.webp`, `og-cover.webp`, etc.).
