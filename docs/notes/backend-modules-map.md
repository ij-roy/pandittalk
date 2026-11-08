# Backend Modules

Notes on `pandittalk-backend/apps/user-service/src`:

- `prisma` - Postgres client and pool config
- `redis` - cache, OTPs, locks, Socket.IO adapter
- `config` - env parsing
- `common`, `lib`, `dto` - shared guards and DTOs

## Core domain
- `auth` - phone OTP, Google/Apple login, JWT + refresh tokens
- `customer` - profile, family members, saved contexts
- `experts` - pandit directory & filters
- `bookings` - Chat Now queue and scheduled sessions

## Other modules
- `chat` (Socket.IO `/chat` + MongoDB history)
- `webrtc` (STUN/TURN session config)
- `wallet` (balance & payment verification)
- `articles`, `notifications`, `reports`, `tools`, `avatar`, `admin`

## `pandit-service`
Runs on internal port `3002` behind Caddy `/_internal/pandit` with its own unit spec and e2e Jest config.
