# Architecture Overview

PanditTalk keeps business rules in a shared NestJS backend so web, dashboard, and mobile use the same API.

## Clients
- `pandittalk-website` (Next.js customer web app)
- `pandittalk-dashboard` (Vite React dashboard for Pandits and Admins)
- `pandittalk-mobile` (Expo React Native app)

## Backend
- `user-service` on port `3001`
- `pandit-service` on port `3002`
- Caddy `proxy` container in front

## Scaling & Proxy
- Caddy proxies `api:3001` with `lb_policy random` and 5s health checks on `/`.
- Socket.IO uses `@socket.io/redis-adapter` so replicas don't need sticky sessions.
- Production fails fast if `REDIS_URL` is missing.

## Internal Route
`/_internal/pandit*` strips the prefix and forwards to `pandit-service:3002`.
