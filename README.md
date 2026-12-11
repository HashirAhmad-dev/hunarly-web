# Hunarly website

Responsive front end for **Hunarly**, a pre-launch marketplace for handmade Pakistani crafts, built from the Hunarly design mockup.
There's no backend: the cart and theme are saved in `localStorage`, and the forms validate input but don't send anything.

**Stack:** Vite + React 18 (plain JavaScript), GSAP ScrollTrigger for the pinned window sequence, Lenis for smooth scrolling.

## Run locally

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

## Deploy on Vercel

1. Import the GitHub repo in Vercel.
2. Set **Root Directory** to `hunarly-web`.
3. Leave the framework preset as **Vite** (the build command `npm run build` and the output folder `dist` come from `vercel.json`).

Routing uses the URL hash (`/#/shop`, `/#/product/<id>`), so the site is fully static and needs no rewrite rules.

## Structure

```
src/
  App.jsx              routing, cart, theme, smooth scroll, page curtain
  data.js              products, makers, categories, copy
  styles.css           tokens (light/dark), layout, components
  lib/                 router, motion helpers, form validation
  hooks/useViewport.js breakpoints that change markup (768 / 980 / 1024)
  components/          HButton, ProductCard, Header, CartDrawer, Footer,
                       Loader + Curtain, WindowSequence, Sk (image skeleton), Icons
  pages/               Home, Shop, Product, Maker, Checking, Bulk, Sell, Checkout, NotFound
public/
  img/                 product, maker and section images
  window/              84-frame scroll sequences (desktop + mobile) and video fallbacks
```
