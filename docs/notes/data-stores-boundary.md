# Data Stores

- **PostgreSQL (Supabase)**: users, auth sessions, pandits, bookings, wallet, transactions, notifications, saved reports.
- **Redis (Redis Cloud)**: cache, OTP state, rate limits, Socket.IO adapter, timer/notification locks.
- **MongoDB (Atlas)**: chat messages only (`MONGODB_DATABASE=pandittalk`).
- **Cloudinary**: uploaded avatars and media.
