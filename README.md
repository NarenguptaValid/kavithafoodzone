# Kavithafoodzone

Eight focused public pages: landing, items available, timings, location, contacts, future services, ratings and about us. Scroll-linked sticky photography, masked typography, rotating graphics and red page-wipe transitions use Motion. The restaurant offers morning and evening/night tiffins only, not meals or afternoon lunch. English/Telugu/Hindi and the owner preview remain available.

## Local development

Requires Node.js 22+ and Bun (or npm).

```sh
bun install
bun run dev
```

Vite serves the website at the address printed in the terminal.

```sh
bun run test
bun run build
bun run preview
```

## Project structure

- `src/routes/`: home, menu, timings, location, contact, future-services, reviews, about, admin; the old gallery URL redirects to menu
- `src/components/restaurant/`: shared layout, customer pages, owner preview
- `src/data/`: single source of restaurant facts and clearly labelled samples
- `src/services/content.ts`: replaceable frontend content adapter
- `src/locales/`: i18next English, Telugu and Hindi resources
- `src/assets/`: optimized CDN image pointers
- `src/styles.css`: semantic brand tokens and responsive design

## Workspace requirements

This project retains the platform-required TanStack Start/Router and TypeScript, rather than replacing these with React Router and JavaScript. React, Vite, Tailwind, Motion for React, Lucide and i18next power the frontend. No additional backend, database or fake sign-in is created.

## What remains owner-supplied

Confirmed food items/prices, real food and venue photos, reviews/ratings, phone number, and verified Google Maps/review URLs. Food photography is illustrative and sample menu items are not confirmed restaurant offerings. Directions, embedded maps and QR generation remain unavailable until a verified location is supplied. Unavailable delivery/WhatsApp/call services are labelled coming soon.

## Connecting your backend

Copy `.env.example` to `.env` and configure `VITE_API_URL` when the owner's Express API is ready. Replace the separated content-service functions with real API requests. Connect Cloudinary through that backend. Use HTTP-only cookies and server-side authorization for the single-owner account; do not use the public preview as a secure admin solution. Current edits and uploads only affect the current dashboard visit; they are not persisted or published.

Important public interface strings and restaurant details support three languages. Illustrative English sample food names remain unchanged to avoid mistranslating unconfirmed dishes. Translation publishing, analytics, moderation and authenticated writes await backend integration.
