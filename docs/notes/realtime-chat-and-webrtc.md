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

## Browser Tests
Playwright uses fake Chromium media streams to test offer/answer, ICE, remote tracks, mute/camera, and hangup. Real devices need HTTPS/WSS outside localhost.

## Media UI States
Waiting room, mic/camera permission denial, reconnecting, mute/video toggle, and call-end states.

## Mobile Audio Routing
Mobile pairs `react-native-webrtc` with `react-native-incall-manager` and `expo-keep-awake`.

## Before Media Testing
1. Confirm TCP/UDP `3478` is reachable if using Coturn.
2. Confirm Cloudflare TURN credentials are present if using managed TURN.
