# Booking & Session Lifecycle

Supports instant **Chat Now** and scheduled `chat`, `audio`, and `video` sessions.

- Quotes & rules come from `/booking-catalog`.
- Wallet checks and payment verification are idempotent.
- Scheduled sessions refund if a pandit doesn't join within the window.

## Consultation Topics
1. Career & Business
2. Love & Relationships
3. Finance & Wealth
4. Marriage & Family
5. Health & Wellbeing
6. Spiritual Protection (`spiritual_protection`)

## Featured Pandit Fallback
Derived from live `/experts` data (preferring online & verified). Shows `Available now` only if `isOnline` is true, else `Available to book`.

## Queue Timeout
`CHAT_WAITING_TIMEOUT_MS` defaults to `600000` (10 minutes).

## Chat Now Queue
Queue wait time and lifecycle status come from backend responses rather than client-side countdown guesses.

## No-Show Refunds
Scheduled sessions where the pandit doesn't join reconcile back to the customer's wallet idempotently.

## Payment Availability
Clients check backend payment availability before enabling wallet or gateway checkout.
