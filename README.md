# Navin Hardware Kharora — demo shop

A responsive, browser-only prototype for a local hardware/building-materials shop. It includes a customer catalog/cart/order-request flow and an admin product/stock/discount dashboard.

## Run locally

No account, domain, database, or installation is required for this prototype. Download/clone this repository and open `index.html` in a recent browser. For best results, serve the folder with any static web server (for example `python -m http.server 8000`) and open `http://localhost:8000`.

## Demo admin login

- Username: `admin`
- Password: `admin123`

This is deliberately a **local demo only**. The credential is visible in the frontend source and is not secure. Do not publish this demo as a live shop, collect real customer information, or reuse this password. A real release needs server-side authentication, a database with access controls, secure hosting/HTTPS, backups, and a production admin account with a strong unique password.

## What works in the demo

- Product catalog, category filters, search, sorting, discount price, availability and stock indicators.
- Admin can add/edit/delete products, set price, discount, stock and units, or mark availability as untracked.
- Cart quantity controls and a customer order-request form.
- Checkout offers cash-on-delivery/shop and UPI-after-shop-confirmation as **payment preferences**; it does not collect payment.
- Card/online UPI gateway option is visibly marked “Coming soon” and disabled until a real payment provider is integrated.
- Orders are saved in the current browser and shown in the admin panel; they are not sent to the shop.
- Data is stored in this browser's `localStorage`; clearing browser data resets it. Admin login session is temporary.
- Initial catalog is sample data. Update sample prices, stock and descriptions before showing the prototype to customers.

## Important limitations before going live

This prototype does not have a backend, shared inventory, real online payment, live order notifications, delivery tracking, WhatsApp integration, or automatic calls. Different devices/browsers do not share data. Order submission only creates a local demo request. A real WhatsApp/call integration should use an official provider and contact customers only with their clear consent. The email and phone shown in the footer are testing placeholders; replace them with verified shop contact details. Sample prices are illustrative only and must be confirmed by Navin Hardware.

## Suggested production path

1. Set up a real backend/database and secure admin authentication (for example Supabase with row-level security).
2. Add verified shop address, phone, delivery radius/charges, product photos and accurate catalog.
3. Integrate an approved payment provider only if online payment is needed; otherwise keep order requests for shop confirmation.
4. Configure a domain and static/app hosting, HTTPS, privacy notice, order policies, backups and monitoring.
5. Add WhatsApp Business notifications only after the business account and customer consent flow are set up.
