# API Health & Ops

- `GET /`: basic process liveness
- `GET /readiness`: checks Postgres, Redis, and MongoDB
- `GET /_internal/pandit`: Caddy -> `pandit-service:3002`

## Socket.IO Probe
```powershell
Invoke-WebRequest 'http://localhost:3001/socket.io/?EIO=4&transport=polling'
```
