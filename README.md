# AutoParts Storefront (demo)

A bilingual (Arabic/English, RTL/LTR) Toyota genuine-parts storefront demo,
built with Next.js. Layout/animation style is inspired by l1limited.com;
branding ("AutoParts") is a placeholder, not a copy of that site's identity.
Catalog data is seeded from the sibling `CAR's` scraper project's
`Car Parts.xlsx` — same 99 real parts, real Saudi Riyal prices.

**Scope of this demo:** frontend only, no real backend/database/payment
gateway. Checkout is cart → WhatsApp handoff (order details are composed
into a `wa.me` link), not real payment processing.

## Stack

Next.js 16 (App Router) + TypeScript + Tailwind CSS v4 + next-intl
(i18n/RTL) + Framer Motion (animation) + Embla Carousel.

## Running it

```bash
npm install
npm run dev
```

Open `http://localhost:3000` — it redirects to `/ar` (default locale) or
`/en`. Use the language switcher in the header to toggle.

```bash
npm run build   # production build — verified clean, 241 static pages
```

## Regenerating the catalog data

`src/data/categories.json` and `src/data/products.json` are generated from
the source spreadsheet, not hand-written. To regenerate after the source
xlsx changes:

```bash
"/home/amman/Desktop/CAR's/.venv/bin/python3" scripts/generate_data.py
```

This reuses the scraper project's `carparts.ingest.load_parts()` (dedupe +
price-conflict handling already solved there) and normalizes the messy
"Car Name" column into a clean category list — see the script's docstring
for what gets bucketed into "Other Parts" and why.

**Known source-data caveats** (see script output when you regenerate):
about a third of parts have no `Price` value in the source file (shown as
"Price on request" / WhatsApp CTA instead of Add to Cart), and ~15 parts
are generically tagged "Multiple Toyota Models" with no specific fitment.

## Architecture — adding real data later

Every component reads the catalog through `src/lib/data.ts`
(`getCategories`, `getProducts`, `getProductsByCategory`, etc.) rather than
importing the JSON directly. Swapping in a real database or CMS later only
means rewriting the bodies of those functions — no component changes
needed. `Product.imageUrl` is already a field on every product; it's `null`
in the demo data (no real product photos exist in the source file), and
components already handle both cases (placeholder icon vs. real image is
the only piece not yet wired up — trivial to add once real photos exist).

## Structure

```
src/
  app/[locale]/          routes (home, /category/[slug], /product/[slug],
                          /categories, /search, /cart)
  components/
    layout/               Header, Footer, Logo, cart button, language switcher
    home/                 Hero, category grid, FAQ, trust badges, how-it-works
    product/               product card, carousel, detail actions, search
    decor/                 decorative glow-chevron background
  lib/
    data.ts                data-access layer (see above)
    cart-context.tsx        cart state, localStorage-persisted
    whatsapp.ts             wa.me link + order-message builder
    types.ts, format.ts
  i18n/                    next-intl routing/navigation/request config
  data/                    generated categories.json / products.json
scripts/generate_data.py    xlsx -> JSON (Python, reuses scraper project)
messages/{en,ar}.json       all UI copy
```

## Known gaps (by design, given this is a frontend-only demo)

- No real product photography — placeholder icon tiles throughout.
- No payment gateway (mada/tabby/tamara/Apple Pay icons from the
  reference were deliberately **not** reproduced — showing them without
  real integration would misrepresent what the site can do).
- WhatsApp number in `src/lib/whatsapp.ts` is a placeholder
  (`966500000000`) — replace before sharing the demo live.
- No auth/account system — the account icon in the header is a visual
  placeholder only.
