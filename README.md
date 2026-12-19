# Systems Engineer — Confidential Portfolio (Demo)

A minimal, high-craft portfolio built with **Next.js (App Router)**, **TypeScript**, **Tailwind CSS**, and **Framer Motion** — optimized for instant deployment on **Vercel**.

## Privacy First
- **No resume PDF** is stored or hosted in this repository.
- **No real name, employer name, client name, email, or phone number** is hardcoded.
- All editable content lives in one file: `src/data/portfolio.ts`.

## Customize in 2 Minutes
Open `src/data/portfolio.ts`:
1. **WhatsApp number:** Replace `whatsappNumber: "910000000000"` with your real country code + number (digits only, e.g. `"919876543210"`) and set `isDemoNumber: false`.
2. **Email:** Replace `email: "contact@example.com"` (or set `showEmailPublicly: false` to keep WhatsApp-only contact).
3. **Photo (optional):** Place your image in `public/profile.jpg` and set `profileImage: "/profile.jpg"`.
4. **Domain:** Update `src/app/sitemap.ts` and `src/app/robots.ts` once your Vercel URL or custom domain is live.

## Run Locally
```bash
npm install
npm run dev
```

## Deploy to Vercel
- **Option A (GitHub):** Push this folder to a GitHub repo, open [vercel.com/new](https://vercel.com/new), import the repo, and click **Deploy**.
- **Option B (CLI):** Run `npx vercel` inside this directory and follow the prompts.
