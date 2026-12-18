# PlayDeck Storefront

A responsive React and Vite gaming storefront concept for trending video games, consoles, mice, keyboards, controllers, and headsets. It includes category filters, product search, add-to-bag actions, quantity controls, a cart drawer, and an animated ambient background.

## Run locally

1. Install Node.js (LTS).
2. Open a terminal in this folder.
3. Run `npm install`.
4. Run `npm run dev` and open the local URL Vite prints.

## Project structure

- `src/App.jsx` — store catalog, filtering, cart interactions, and page layout
- `src/styles.css` — responsive layout, product artwork, and animated background
- `src/main.jsx` — React entry point

## Customize

Edit the `products` array in `src/App.jsx` to change the catalog and prices. Product visuals currently use emoji and CSS gradients as placeholders; replace these with licensed product images before a real launch. The checkout button is a demo and needs a payment provider and backend before accepting orders.
