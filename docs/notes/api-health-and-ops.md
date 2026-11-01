# API Health & Ops

- `GET /`: basic process liveness
- `GET /readiness`: checks Postgres, Redis, and MongoDB
- `GET /_internal/pandit`: Caddy -> `pandit-service:3002`
