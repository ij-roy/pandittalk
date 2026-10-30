# Real-Time Chat & WebRTC

## Socket.IO
- Path: `/socket.io/` (supports polling + WebSocket upgrade)
- Namespace: `/chat`
- Pub/sub across replicas via `@socket.io/redis-adapter`; history persisted in MongoDB.

## WebRTC
- Join endpoints return `provider: "webrtc"` + ICE server list (default Google STUN).

## TURN Relay
- Prod: Cloudflare Realtime TURN (`CLOUDFLARE_TURN_KEY_ID` / `CLOUDFLARE_TURN_API_TOKEN`).
- Local: `docker compose --profile webrtc up -d turn` (`coturn/coturn:4.6` on port `3478`).
