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

## Token Lifetimes
- Access JWT: `15m` (`JWT_EXPIRES_IN`)
- Refresh session: `30` days (`REFRESH_TOKEN_TTL_DAYS`)
- Rotation marks the old row with `revokedAt` and `replacedById`.

## OAuth Subjects
- `googleSub` (`google_sub`) and `appleSub` (`apple_sub`) are unique on `User`.
- Users without a phone go through phone linking after OAuth login.

## Changing Phone Numbers
Phone updates create a `PhoneChangeChallenge` tied to `userId` instead of overwriting `phoneNumber` before OTP confirmation.

## CORS & Cookies
- `ALLOWED_ORIGINS`: comma-separated web/dashboard origins.
- `COOKIE_SECURE`: `true` over HTTPS, `false` only for local HTTP Compose.

## Social Consent UX
Google/Apple buttons stay clickable without consent checked — clicking focuses the checkbox with feedback; unconfigured providers show a clear message.

## Role Guards
- `ADMIN`: `/admin` routes and management APIs
- `PANDIT`: `/dashboard` practitioner workspace
- `CUSTOMER`: receives `403` on admin APIs

## Legal Links
Terms and Privacy open in `(legal)` on web and `legal-webview.tsx` on mobile without clearing form state.
