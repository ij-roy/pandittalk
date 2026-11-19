# Troubleshooting

## Readiness fails
```powershell
docker compose ps
docker compose logs --tail=100 api
Invoke-WebRequest http://localhost:3001/readiness
```
Check `REDIS_URL`, `DATABASE_URL`, and `MONGODB_URI` in `.env`.

## Socket.IO issues
Test polling via `http://localhost:3001/socket.io/?EIO=4&transport=polling`.
For multi-replica fan-out, verify both `api` containers share the same Redis and `JWT_SECRET`.

## Mobile WebRTC native module error
If Metro complains about missing `react-native-webrtc` or `react-native-razorpay`, use the custom dev APK (`npm run android`) instead of Expo Go.

## WebRTC ICE stuck
Check `/sessions/audio/join` or `/video/join` returns `iceServers`, and enable Cloudflare TURN or `--profile webrtc` coturn on symmetric NATs.

## CORS / Cookie errors
Verify caller origin is in `ALLOWED_ORIGINS` and `COOKIE_SECURE` matches HTTPS vs local HTTP.

## Schema drift
```powershell
docker compose exec -T api npx prisma migrate deploy --schema apps/user-service/prisma/schema.prisma
```

## Quick Endpoints
| Path | Check |
| --- | --- |
| `GET /` | Liveness |
| `GET /readiness` | Postgres + Redis + Mongo |
| `GET /booking-catalog` | Active `legacy_timed` catalog |
