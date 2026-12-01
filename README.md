# ShopEase — Responsive E-Commerce Storefront

ShopEase is a polished, mobile-first storefront built with React and Vite. It demonstrates product discovery and shopping flows using live catalog data from the Fake Store API. Cart, wishlist, and recently viewed items are saved in the browser. Checkout is a local demo only: it does not collect payment or create a real order.

## Screenshots

The images below are clearly marked placeholders. See [`screenshots/README.md`](screenshots/README.md) for capture guidance and the filenames to use when replacing them with real screenshots.

<p align="center">
  <img src="screenshots/homepage-placeholder.svg" width="48%" alt="Homepage screenshot placeholder" />
  <img src="screenshots/shop-placeholder.svg" width="48%" alt="Shop screenshot placeholder" />
  <img src="screenshots/product-details-placeholder.svg" width="48%" alt="Product details screenshot placeholder" />
  <img src="screenshots/cart-placeholder.svg" width="48%" alt="Cart screenshot placeholder" />
  <img src="screenshots/checkout-placeholder.svg" width="48%" alt="Checkout screenshot placeholder" />
</p>

## Features

- Responsive homepage, product catalog, category filtering, search, sorting, and product detail pages.
- Quick View, recently viewed products, wishlist, and cart quantity controls with demo stock limits.
- Live cart totals, simulated shipping threshold, and browser storage persistence.
- API loading/error states, retry controls, product image fallback, and validated product data.
- Validated demo checkout with a local order confirmation; no payment or email is sent.
- Keyboard-accessible dialogs, visible focus states, skip navigation, reduced-motion support, and route-specific page metadata.
- Lazy-loaded routes, Vercel SPA fallback configuration, and configurable public catalog API endpoint.

## Tech stack

- React 18, JavaScript, React Hooks, and Context API
- Vite 6 and React Router
- Lucide React icons
- CSS3 with responsive layouts
- Fake Store API for product data

## Getting started

### Requirements

- Node.js 18 or newer
- npm

### Install and run locally

```bash
npm ci
npm run dev
```

The catalog API is public and does not require credentials. To use a different compatible catalog API, copy `.env.example` to `.env.local` and set `VITE_PRODUCTS_API_URL` to its products endpoint. The endpoint must return product records in the Fake Store API shape. `VITE_` variables are included in browser code; never put secrets in them.

### Build and preview

```bash
npm run build
npm run preview
```

`npm run build` writes the production site to `dist/`. `npm run preview` serves that build locally. Run `npm audit` to check installed dependencies.

## Deployment on Vercel

1. Push this project to a GitHub repository and import it into Vercel.
2. Keep the Vite framework preset, install command `npm ci`, build command `npm run build`, and output directory `dist`.
3. Optionally set `VITE_PRODUCTS_API_URL` in the Vercel project’s Environment Variables for the environments where it is needed. It defaults to the Fake Store API when unset. This is a public URL, not a secret.
4. Deploy. [`vercel.json`](vercel.json) rewrites application routes to `index.html`, so refreshing nested React Router pages loads the app.

No deployment has been performed from this project workspace.

## Project architecture

```text
src/
  api/          Catalog requests and response validation
  components/   Shared navigation, product UI, modal, feedback, and layout
  context/      Catalog loading and global cart/wishlist state
  pages/        Home, shop, product, wishlist, cart, checkout, and fallback routes
  utils/        Product validation, stock limits, and formatting
  App.jsx       Lazy-loaded routes and shared application layout
  main.jsx      React entry point and provider setup
  styles.css    Design system, components, and responsive layouts
public/         Favicon and product-image fallback asset
screenshots/    Screenshot placeholders and capture instructions
vercel.json     Build output and SPA route fallback
```

## GitHub repository details

Suggested repository title: **ShopEase — Responsive E-Commerce Storefront**

Suggested description: **A responsive React and Vite e-commerce demo with product discovery, wishlist, cart, and checkout flows.**

Suggested topics: `react`, `vite`, `javascript`, `ecommerce`, `responsive-design`, `react-router`, `context-api`, `portfolio-project`.

## Demo limitations

- The catalog API does not provide authoritative inventory. A demo limit of 10 items per product is used when stock is unavailable.
- Shipping totals are simulated. No shipping, returns, fulfillment, or real order processing is provided.
- Checkout validates demo form fields and stores limited confirmation details in this browser session; no payment is collected and no email is sent.
- The newsletter form only demonstrates client-side validation and feedback. No email is stored or sent.
- This project has no backend or server-side validation. The app expects the public product API to be reachable.
- Product-specific metadata is applied client-side. Static social crawlers may only read the generic metadata from `index.html` unless prerendering or server-side rendering is added.
