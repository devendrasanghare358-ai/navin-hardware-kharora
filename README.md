# Navin Hardware Kharora — demo shop

Responsive white-and-maroon premium storefront with a light/dark theme switch, customer catalog/cart/order-request flow, and a demo admin dashboard.

## Run locally

Open `index.html` in a recent browser, or serve this folder using a static server such as `python -m http.server 8000` and visit `http://localhost:8000`.

## Demo admin login

- Username: `admin`
- Default password: `admin123`

After login, a **Change demo password** form appears in the admin panel. Password changes are stored only in that browser's local storage; they do not sync across devices and do not provide real security. If browser site data is cleared, it resets to `admin123`.

## Demo features and limitations

- White + maroon premium appearance with a light/dark theme preference saved in the current browser.
- Responsive product cards, category shortcuts, search, sorting, discounts and availability labels.
- Admin can manage sample products and set price, discount, stock and units.
- Checkout offers cash-on-delivery/shop and UPI-after-shop-confirmation as payment preferences; no payment is collected.
- Catalog, orders and demo admin password are browser-local only; they do not sync across devices. The password is visible/controllable by a user of the browser and must not be used for a live shop.
- Production needs secure server-side admin authentication, a shared database, HTTPS, backups, order notifications and an approved payment provider integration. Never place secret keys in frontend files.
