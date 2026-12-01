# ShopEase screenshots

The PNGs in this folder are real captures of the production build at a 1440px desktop viewport. They are embedded in the project README.

- `homepage.png` — hero and category cards.
- `shop.png` — jewelry category filter and product listings.
- `product-details.png` — product image, rating, price, and purchase controls.
- `cart.png` — two units of a demo product and the calculated order summary.
- `checkout.png` — checkout form with fake sample details and the demo-payment notice.

## Refreshing the screenshots

1. Run `npm ci`, `npm run build`, then `npm run preview`.
2. Capture these routes at a consistent desktop width: `/`, `/shop?category=jewelery`, and `/product/2`.
3. Add a product to the bag before capturing `/cart` and `/checkout`; use only fictional details in checkout.
4. Save captures over the matching PNG filenames. Keep browser chrome, developer tools, open menus, and transient toasts out of the images.

The checkout image uses fictional sample information only. No real customer information should be included.
