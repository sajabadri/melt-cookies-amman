[![Melt Cookies Amman — responsive bakery storefront](banner.jpg)](https://melt-cookies-amman.netlify.app/)

# Melt Cookies Amman

[**Explore the live storefront**](https://melt-cookies-amman.netlify.app/)

A responsive cookie shop demo built with HTML, CSS and vanilla JavaScript. Customers can choose from six flavors, adjust quantities directly on the menu and prepare a pickup order for WhatsApp.

## Try it

1. Add two Choco Chunk cookies and one Triple Chocolate.
2. Open the cart to see a subtotal of **7.75 JD**. Refresh the page to see the cart restored from local storage.
3. Add a pickup note and open WhatsApp to preview the itemized order. The demo leaves the recipient blank so you can choose a contact. No message is sent automatically.

## Design

![Desktop and mobile design mockup](docs/responsive.jpg)

The storefront uses locally hosted fonts, WebP images and scroll animations that respect reduced-motion preferences.

<details>
<summary>View the live homepage screenshot</summary>

![Melt homepage screenshot](docs/homepage.jpg)

</details>

## Run locally

From the project folder, run `python -m http.server 8000` and open [localhost:8000](http://localhost:8000). No build step is required.

Edit the menu and prices in `app.js`. To route orders to a bakery, set `phone` to its public WhatsApp number with the country code, using digits only. The storefront does not process payments.

## Credits

Created by Saja Anas Badri with AI assistance for development and visual design. This is an independent portfolio demo. Font licenses are included for [DM Sans](dmsans-license.txt) and [Fraunces](fraunces-license.txt).
