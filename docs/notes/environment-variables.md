# Environment Variables

Reference from `.env.example`:

- `COMPOSE_PROJECT_NAME=pandittalk`
- `NODE_ENV=production`
- `API_PUBLIC_URL` (Worker or public HTTPS backend URL)
- `API_EXTERNAL_PORT=3001`, `USER_SERVICE_PORT=3001`, `PANDIT_SERVICE_PORT=3002`

## Databases & Cache
- `DATABASE_URL` (Supabase session pooler)
- `DIRECT_URL` (direct connection for migrations)
- `REDIS_URL` (`rediss://` URL)
- `MONGODB_URI`, `MONGODB_DATABASE=pandittalk`

## Auth & OTP
- `ALLOWED_ORIGINS` (browser origins only, not the Worker API host)
- `JWT_SECRET`, `JWT_EXPIRES_IN=15m`, `REFRESH_TOKEN_TTL_DAYS=30`
- `COOKIE_SECURE=true`, `CHAT_WAITING_TIMEOUT_MS=600000`
- `OTP_SMS_PROVIDER=msg91`, `MSG91_AUTH_KEY`, `MSG91_TEMPLATE_ID`, `MSG91_SENDER_ID`
- `ALLOW_TEST_OTP=false`, `TEST_OTP_PHONE_ALLOWLIST`, `ADMIN_TEST_OTP_PHONE_ALLOWLIST`
