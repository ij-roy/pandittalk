# Docker Compose Modes

## Managed runtime
Uses `docker-compose.yml` (`api`, `pandit-service`, `proxy`, optional `turn`). Postgres, Redis, MongoDB, and Cloudinary stay external.
```bash
docker compose up -d --build
```

## Local disposable demo
Combine with `docker-compose.local.yml` to spin up local Postgres, Redis, and Mongo:
```bash
docker compose -f docker-compose.yml -f docker-compose.local.yml up -d --build
```

## Startup & Logging
- JSON logs capped at `10m` x `3` files per service.
- `api` runs `prisma migrate deploy` on boot; `pandit-service` waits for `api` healthy.

## Volume Cleanup
- Base `down -v` deletes `media_data`, `caddy_data`, `caddy_config`.
- Including `docker-compose.local.yml` also deletes local `postgres_data`, `redis_data`, `mongo_data`.

## Seeding Local Demo Data
```powershell
docker compose -f docker-compose.yml -f docker-compose.local.yml exec -T api node scripts/ensure-local-demo-data.cjs
```
Creates customer, pandit, admin (`+919999999996`), and confirmed chat/audio/video bookings.

## Dev Ports
| Service | Port |
| --- | --- |
| Website | 3000 |
| API / Caddy | 3001 |
| Pandit service | 3002 |
| Dashboard | 5173 |
| Expo Metro | 8081 |
| Worker local | 8787 |
| Coturn | 3478 |

## Caddy Config
Uses `lb_policy random`, `health_uri /`, `health_interval 5s`, `health_timeout 2s`, and `encode gzip`.

## Container Entrypoint
Builds from `./pandittalk-backend/Dockerfile` and runs `prisma migrate deploy` before `node dist/apps/user-service/main.js`.

## PaaS Port Binding
Services prefer platform `PORT` env var on Render before falling back to `3001` / `3002`.
