# Auth & Sessions

Supports phone OTP plus Google and Apple login across `CUSTOMER`, `PANDIT`, and `ADMIN` roles.

## Legal Consent
Captured during OTP verification on `User`:
- `acceptedAge18`
- `termsAcceptedAt` / `termsVersion`
- `privacyAcceptedAt` / `privacyVersion`

## Sessions
Stored in `auth_sessions` with `tokenHash`, `expiresAt`, `revokedAt`, and `replacedById`.

## Test OTP Allowlists
- Keep `ALLOW_TEST_OTP=false` in production.
- Local demos only enable it alongside `TEST_OTP_PHONE_ALLOWLIST` and `ADMIN_TEST_OTP_PHONE_ALLOWLIST`.
