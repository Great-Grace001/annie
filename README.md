# Shop with Annie (Frontend + Backend)

This project now includes a backend server using Node.js + Express.

## Setup

1. Install dependencies:

```bash
npm install
```

2. (Optional) create `.env` from `.env.example`:

```bash
cp .env.example .env
```

3. Start server:

```bash
npm start
```

4. Open:

- http://localhost:3000

## Backend Endpoints

- `GET /api/health` - health check
- `POST /api/newsletter` - validates and stores newsletter subscriptions
- `POST /api/checkout` - creates order record and returns WhatsApp checkout URL + order ID
- `GET /api/admin/orders?limit=20` - protected: recent orders
- `GET /api/admin/newsletter?limit=20` - protected: recent newsletter entries

Admin endpoints require `ADMIN_API_TOKEN` in `.env`, sent as either:

- `Authorization: Bearer <token>`
- `x-admin-token: <token>`

## Data Storage

- Newsletter entries are appended to `data/newsletter.jsonl`
- Checkout/order entries are appended to `data/orders.jsonl`
- Files are created automatically on first successful request

## Security

- `helmet` security headers enabled
- CSP configured
- Input sanitization and validation on backend
- Frontend still has client-side validation, but backend is now the source of truth
