# Fluxworks company site

Marketing site for Fluxworks SaaS products. The app lives in this directory and uses Next.js App Router.

## Requirements

- Node.js 20 or later
- npm

## Setup

```bash
npm install
cp .env.example .env.local
```

Set `EMAIL_USER` and `EMAIL_PASS` in `.env.local` before testing the contact form. `CONTACT_TO` defaults to `fluxworks.it@gmail.com` when unset.

## Scripts

```bash
npm run dev
npm run lint
npm run typecheck
npm test
npm run build
```

## Contact form

`POST /api/contact` validates the payload, escapes HTML in the notification email, and rate-limits repeated submissions. The form UI is unchanged if the API returns an error.

## Deploy

Set the same environment variables in the host. Set `NEXT_PUBLIC_SITE_URL` to the public site URL so `robots.txt` and `sitemap.xml` use the production domain.
