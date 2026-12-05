# Navin Hardware Kharora — demo shop

Responsive white-and-maroon premium storefront with a light/dark theme switch, customer catalog/cart/order-request flow, and a demo admin dashboard.

## Run locally

Open `index.html` in a recent browser, or serve this folder using a static server such as `python -m http.server 8000` and visit `http://localhost:8000`.

## Demo admin login

- Username: `admin`
- Password: `admin123`

This frontend-only credential is visible in the source and is not secure. Do not use it for a live shop or collect real customer information with this demo.

## Demo features

- White + maroon premium appearance with a light/dark theme preference saved in the current browser.
- Larger responsive product cards, category shortcuts, search, sorting, discounts and availability labels.
- Admin can add/edit/delete sample products and set price, discount, stock and units.
- Checkout offers cash-on-delivery/shop and UPI-after-shop-confirmation as payment preferences.
- The online card/UPI gateway is marked “Coming soon”: no payment is currently collected.
- Customer order requests and catalog data are stored only in this browser's local storage; they are not sent to the shop and do not sync across devices.

## Before launch

Sample prices/stock and the demo phone number must be replaced with verified shop details. Production needs secure server-side admin auth, database/shared inventory, HTTPS, backups, order notifications and an approved payment provider integration. Do not put secret keys in frontend files. Contact customers only with clear consent.
