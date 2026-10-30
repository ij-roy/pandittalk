# Real-Time Chat & WebRTC

## Socket.IO
- Path: `/socket.io/` (supports polling + WebSocket upgrade)
- Namespace: `/chat`
- Pub/sub across replicas via `@socket.io/redis-adapter`; history persisted in MongoDB.

## WebRTC
- Join endpoints return `provider: "webrtc"` + ICE server list (default Google STUN).
