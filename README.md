# Portfolio Pro (Next.js + MongoDB Atlas)

## Local setup
1. `npm install`
2. `.env.example` -> `.env.local` copy karo, values bharo
3. Atlas > Network Access me apna IP (ya Vercel ke liye 0.0.0.0/0) allow karo
4. `npm run seed`  (admin user + indexes + demo data; demo data sirf khali collections me jaata hai)
5. `npm run dev` -> http://localhost:3000 , admin: http://localhost:3000/admin/login

## Admin features
Overview + Analytics (Recharts, date filters), Messages inbox, CRUD for skills/services/projects/experience/education/certificates/testimonials/achievements/blog/categories/social, Media library (images MongoDB me store hoti hain, max 3MB), Settings (hero, colors, fonts, section toggles, nav links, SEO, **Meta Pixel ID**), password change.

## Meta Pixel
Admin > Settings > Meta Pixel (Ads): ID daalo, enable karo, Save. Pixel visitor ke cookie consent (Accept) ke baad hi load hota hai.
Mapped events: WhatsApp/Email click -> Contact, Resume download & Contact form -> Lead, Project view -> ViewContent.

## Deploy (Vercel)
GitHub par push -> Vercel me import -> sab env variables daalo (NEXT_PUBLIC_SITE_URL = apka domain) -> Deploy. Pehle local se `npm run seed` chala lo (same Atlas DB).

## Notes
- Blog editor plain textarea hai (blank line = paragraph). Schedule publish: date set karo, article us time ke baad dikhega.
- Contact form: honeypot + validation + basic rate limit (serverless me memory-based, strong limit ke liye Upstash add karo).
