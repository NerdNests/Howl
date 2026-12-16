# Howl store

Next.js (App Router), TypeScript, Tailwind CSS, Framer Motion and Lenis. Needs Node 20.9 or newer.

```bash
npm install
npm run dev      # http://localhost:3000
npm run build && npm start
```

## Folders

| Folder | What lives there |
| --- | --- |
| `src/app` | Routes. Pages only import components. |
| `src/component` | Page sections and their design (header, footer, banner, listings, checkout, auth). |
| `src/UI` | Reusable design pieces (buttons, particles, icons, photo, fields). |
| `src/lib` | Products, content, cart/wishlist/account state, settings. |

## Pages

`/`, `/about`, `/contact`, `/blog`, `/collections`, `/collections/[slug]`, `/products`, `/products/[slug]`,
`/new-arrivals`, `/best-sellers`, `/cart`, `/wishlist`, `/checkout` (4 steps), `/profile`, `/orders`,
`/policies`, `/login`, `/register`

## Change these first

- Brand name, email, currency, delivery fee: `src/lib/site.ts`
- Products and collections: `src/lib/products.ts`
- Blog and policy text (sample wording): `src/lib/content.ts`
- Colours (mocha 60, champagne gold 30, burnt amber 10): `src/app/globals.css`
- Scroll speed: `lerp` and `wheelMultiplier` in `src/UI/SmoothScroll.tsx` (higher is faster)
- Hover image: set `hoverImage` on a product in `src/lib/products.ts`; without it a close-up is shown

## Photos

Product photos load from Unsplash (https://unsplash.com/license), so they need an internet connection.
They were picked from their descriptions: check each one matches its product, and replace them with
photos of your own stock before selling. The Unsplash licence does not cover brands or logos visible in a photo.

## Demo limits

Login, orders, payment, newsletter and contact form run only in the browser. There is no server,
database or payment gateway. Do not use it for real customers until those are connected.
