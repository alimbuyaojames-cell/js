JSLICIOUS PIZZA - E-COMMERCE WEBSITE (Student Project)

PURPOSE
A single-page online pizza shop for customers in the Philippines who want to browse a
menu, build a cart and place a delivery order from phone or desktop. What makes it
different: a fast filter/search menu, favorites, a live free-delivery tracker and
GCash/Maya/Card/COD checkout screens in one flow.

PROJECT FILES
- index.html : page structure (header, hero, menu, story, cart/checkout, login dialog)
- style.css  : design, animations and responsive breakpoints (1050px, 780px, 560px)
- script.js  : 17 pizza products, search, filters, sorting, favorites, cart, totals,
               payment selection, form validation and demo login
- images/    : backup illustrations (Hawaiian, Cheesy Spinach, Meat Lovers), shown only if a photo fails to load

HOW TO RUN
1. Extract the ZIP file and keep all files and the images folder together.
2. Open the folder in Visual Studio Code.
3. Open index.html in a browser, or right-click and choose "Open with Live Server".
4. Internet is needed for the Unsplash photos and Google Fonts.

SCOPE
- Pages/sections: Home, Our Menu, Our Story, Cart & Checkout (single page, smooth scroll)
- Users: guest shoppers, or a demo-logged-in customer
- Features: catalog of 17 pizzas, search, category filter, sorting, favorites, cart with
  quantity controls, subtotal / delivery fee / total, free delivery at PHP 999 or more,
  four payment choices, form validation, demo order confirmation, demo login
  (prefills name and mobile number), loading screen, scroll animations, toasts

LIMITATIONS
- Front-end only: there is no server or database, so orders are not saved or sent anywhere.
- The cart, favorites and orders reset when the page is refreshed.
- Login is a demo: name and mobile number only, no password, stored in this browser only.
- Payments are a simulation. No bank, GCash, Maya or gateway is connected. Never enter real
  card or wallet details. Real payments need a secure backend and an authorized gateway.
- Photos load from Unsplash, so most pizza images need an internet connection.
- No delivery tracking, inventory, or admin page.

TOOLS AND TECHNOLOGIES
- HTML5 (semantic: header, nav, main, section, aside, footer, dialog), CSS3 (Grid, Flexbox,
  custom properties, media queries, keyframe animations), vanilla JavaScript (no framework)
- Visual Studio Code with Live Server; Prettier for formatting
- Git and GitHub for version control
- Hosting: GitHub Pages or Netlify (free static hosting)
- Google Fonts (DM Sans, Playfair Display); Unsplash images

JAVASCRIPT OVERVIEW (for the presentation)
- displayPizzas()  : filters by category/search, sorts, then renders the product cards
- addToCart / changeQuantity / removeItem / clearCart : change the cart array, then call updateCart()
- updateCart()     : recomputes quantity, subtotal, delivery fee (free at PHP 999 or more) and total
- renderPaymentFields() : swaps the card / e-wallet / COD inputs
- handleCheckout() : validates form and payment fields, then shows a demo confirmation
- handleLogin / logout : demo login saved in localStorage; prefills checkout
- setupAnimations(): scroll reveal (IntersectionObserver), back-to-top, active nav link

IMAGES
Most photos are Unsplash URLs in script.js and index.html. Replace any link with your own URL or
a path such as images/my-pizza.jpg. If a photo fails to load, the card shows a fallback image.

CODE QUALITY CHECKS
- HTML checked with html-validate: no errors (semantic elements, labelled controls, ARIA roles).
- JavaScript checked with ESLint and node --check: no errors.
- CSS formatted with Prettier and checked with Stylelint (font fallbacks added).
- All files formatted with Prettier; CSS has labelled sections.
