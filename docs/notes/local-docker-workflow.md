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
