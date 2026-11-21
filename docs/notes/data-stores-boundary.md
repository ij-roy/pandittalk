# Data Stores

- **PostgreSQL (Supabase)**: users, auth sessions, pandits, bookings, wallet, transactions, notifications, saved reports.
- **Redis (Redis Cloud)**: cache, OTP state, rate limits, Socket.IO adapter, timer/notification locks.
- **MongoDB (Atlas)**: chat transcripts only (`MONGODB_DATABASE=pandittalk`) — no billing, wallet, or auth state.
- **Cloudinary**: uploaded avatars and media.

## Local override (`docker-compose.local.yml`)
- Runs `postgres:16-alpine`, `redis:7-alpine`, and `mongo:7-jammy` locally.
- Switches `AVATAR_STORAGE` to `local` (`/static/avatars`) and `OTP_SMS_PROVIDER` to `none`.

## Key Prisma Relations on `User`
`AuthSession`, `Pandit`, `Booking`, `Review`, `Transaction`, `Notification`, `SavedReport`, `SavedContext`, `FamilyMember`, `SupportRequest`, `NotificationPreference`, `PushDevice`, `PhoneChangeChallenge`, `UserPanditBlock`, `PanditFollow`.

## Redis Details
Handles OTP TTLs, Socket.IO pub/sub (`@socket.io/redis-adapter`), distributed timer/notification locks, and rate limits.

## `Pandit` Model
Optional 1:1 with `User` (`userId`); stores `name`, `headline`, `bio`, `specialty`, `languages[]`, `experience`, `pricePerSession`, `rating`, `totalReviews`, `isVerified`.

## Currency Precision
`User.walletBalance` is `Decimal(14, 2)` and `Pandit.pricePerSession` is `Decimal(10, 2)`.

## Connection Hardening
- Separate pooled `DATABASE_URL` from direct `DIRECT_URL` for Prisma migrations.
- Keep pool sizes bounded on Render/multi-replica hosts and verify `/readiness` + `ALLOW_TEST_OTP=false` before demos.
