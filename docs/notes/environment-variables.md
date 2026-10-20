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
