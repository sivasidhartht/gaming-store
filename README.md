# Gaming Store

A React and Vite gaming storefront with product search, category filters, saved products, and a demo shopping bag.

## Run locally

Install Node.js LTS, open a terminal in this folder, and run

    npm install
    npm run dev

## Project structure

    src/
      App.jsx                  Page composition and shared state
      Components/
        Header.jsx             Navigation and bag button
        Hero.jsx               Featured console
        FeaturedBanner.jsx      Game banner
        Shop.jsx               Search and category filters
        ProductCard.jsx        Product display
        CartDrawer.jsx         Shopping bag
        Footer.jsx             Page footer
        Toast.jsx              Notifications
      data/products.js         Products, categories, and prices
      images/                  Product photos and banner
      styles.css               Styling

## Update the store

Edit src/data/products.js to add products or change prices. Put new images in src/images and import them in the product file. Edit the matching component to change a section of the page.

Checkout is a demo and does not collect payments.

## Deploy

Import the repository into Vercel as a Vite project. Use npm run build as the build command and dist as the output directory.
