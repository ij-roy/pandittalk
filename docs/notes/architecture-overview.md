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
