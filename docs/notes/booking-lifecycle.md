# Booking & Session Lifecycle

Supports instant **Chat Now** and scheduled `chat`, `audio`, and `video` sessions.

- Quotes & rules come from `/booking-catalog`.
- Wallet checks and payment verification are idempotent.
- Scheduled sessions refund if a pandit doesn't join within the window.
