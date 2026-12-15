# Versalo

[Try the live storefront](https://rahulvashodia16.github.io/versalo-storefront/)

Versalo is a fictional Shopify translation service. Select a language above the shoe to see the product name, color and cart label change. The Starter form simulates a signup. It sends no form data, creates no account and takes no payment.

## Run it

Open `index.html` in a browser. The site uses local files, system fonts and plain JavaScript. GitHub Pages serves the root of `main` directly.

- `preview.js` holds the four translations. The product price stays the same.
- `signup.js` validates the two fields and emits one `generate_lead` event for the Starter plan on success.
- `style.css` controls the layout. The custom shoe illustration and brand mark are SVGs. The social preview is a separate 1200 × 630 PNG.

## Check the flow

1. At 390 px, switch languages by keyboard or touch. Check the product text, price and horizontal fit.
2. Submit spaces for a name and a malformed email. Check both inline errors and which field receives focus. Correct each field separately.
3. Enter a name and `shop+demo@example.com`. Submit twice quickly. Check for one success message without a page load.
4. In the console, check `window.dataLayer.filter(item => item.event === "generate_lead")`. Expect zero entries after errors and one after success. That entry contains only the event name and `plan: "starter"`.
5. Check the canonical URL, the social preview and the mobile performance report after deployment.
