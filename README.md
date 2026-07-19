# RivonFashionShopifyFRONT

A static front-end fashion e-commerce site ("Rivon"), built with plain HTML, CSS, and JavaScript. It includes a homepage, a shop/product listing page, and a checkout page, with a fully working shopping cart powered by `localStorage` (add, remove, update quantity, running total) — no backend or real payment processing.

## Features

- Homepage (`index.html`) showcasing the fashion brand
- Shop page (`shop.html`) with browsable products
- Checkout page (`checkout.html`) displaying cart contents and total
- Shopping cart system (`ShoppingCart` class in `script.js`):
  - Add items to cart
  - Remove items from cart
  - Update item quantity
  - Automatic total price calculation
  - Cart persisted in the browser via `localStorage`
  - Live cart item count badge
  - "Added to cart" notification feedback

## Technologies

- HTML5
- CSS3
- Vanilla JavaScript (ES6 classes)
- Browser `localStorage` for cart persistence

## Requirements

- Any modern web browser
- No build tools, server, or dependencies required

## Installation and Run

git clone https://github.com/RenaMehdiyeva88/RivonFashionShopifyFRONT.git
cd RivonFashionShopifyFRONT

Simply open `index.html` directly in your browser, or serve the folder with any static file server, for example:

npx serve .

Then navigate between the Home, Shop, and Checkout pages using the site's links.

## Project Structure

RivonFashionShopifyFRONT/
├── index.html        # Homepage
├── shop.html         # Product listing page
├── checkout.html      # Cart / checkout page
├── script.js          # Shopping cart logic (add/remove/update, localStorage)
├── styles.css         # Site-wide styling
└── README.md

## Author

RenaMehdiyeva88 (https://github.com/RenaMehdiyeva88)
