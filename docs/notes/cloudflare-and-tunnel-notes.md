# Cloudflare Worker & Tunnels

Clients hit one stable Worker hostname rather than raw backend origin URLs.

- `infra/cloudflare-worker/src/index.mjs` reads `backends_config` from `PANDITTALK_BACKEND_CONFIG` KV.
- Cron probes `/readiness` and writes `backends_status`.
- Preserves `/socket.io/` query strings and `Upgrade`/`Connection` headers.

## Origin Parity
All backend origins behind the Worker need the same commit, `JWT_SECRET`, `ALLOWED_ORIGINS`, and managed DB/Redis/Mongo/Cloudinary config.

## Webhooks
Point Razorpay webhooks at the Worker URL, never a single laptop tunnel.

## Physical Devices
Set `EXPO_PUBLIC_API_BASE` to the HTTPS tunnel/Worker URL and pass `--tunnel` to Metro when testing on a real phone.
