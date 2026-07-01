# Jam Roulette Premium — Stripe MVP

Next.js subscription pricing page with Stripe Checkout.

## Setup

1. Copy env template and fill in your Stripe keys:

```bash
cp .env.example .env.local
```

2. Install and run:

```bash
npm install
npm run dev
```

3. Forward webhooks locally (optional):

```bash
stripe listen --forward-to localhost:3000/api/webhooks
```

Copy the `whsec_...` value into `STRIPE_JAM_ROULETTE_WEBHOOK_SECRET`.

## Environment variables

| Variable | Description |
|----------|-------------|
| `STRIPE_SECRET_KEY` | Server-side Stripe secret key |
| `STRIPE_PUBLISHABLE_KEY` | Client-side key for embedded Stripe checkout |
| `STRIPE_JAM_ROULETTE_WEBHOOK_SECRET` | Webhook signing secret |
| `NEXT_PUBLIC_APP_URL` | App URL for checkout redirects |

Pricing ($10/year annual plan) is defined in code — no Stripe Price IDs required in env.

## Test card

Use `4242 4242 4242 4242` with any future expiry and any CVC in test mode.
