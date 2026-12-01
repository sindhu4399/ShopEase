# ShopEase screenshot guide

Replace each `*-placeholder.svg` image with a real screenshot captured from the running app. Save the screenshots as PNG files with these names:

- `homepage.png` — homepage at desktop width (about 1440 × 900), showing the hero and category cards.
- `shop.png` — shop page with products visible and a category or sort control in view.
- `product-details.png` — a product detail page with its image, title, price, quantity, and add-to-bag action.
- `cart.png` — cart with at least one product, quantity control, and order summary visible.
- `checkout.png` — demo checkout form and order summary. Use only fake test details; do not capture personal information.

For a consistent portfolio set, use the same desktop viewport and browser zoom for all five images. Capture a clean page without open menus, dialogs, browser developer tools, personal data, or transient toast notifications. The app can be started with `npm ci` followed by `npm run dev`. The checkout screenshot should show the demo-payment notice.

After adding the PNG files, update the image paths in the README from `*-placeholder.svg` to the corresponding `.png` filename, then remove the SVG placeholders.
