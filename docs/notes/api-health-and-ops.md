# API Health & Ops

- `GET /`: basic process liveness
- `GET /readiness`: checks Postgres, Redis, and MongoDB
- `GET /_internal/pandit`: Caddy -> `pandit-service:3002`

## Socket.IO Probe
```powershell
Invoke-WebRequest 'http://localhost:3001/socket.io/?EIO=4&transport=polling'
```

## Catalog Sanity Check
`GET /booking-catalog` should report `sessionModel: "legacy_timed"`, non-empty `scheduled.depths`, and both `audio` and `video` in `scheduled.formats`.
