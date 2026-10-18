# Backend Services

`pandittalk-backend` runs two NestJS apps:

| Service | Port | Notes |
| --- | --- | --- |
| `user-service` | 3001 | Main public API, auth, bookings, Socket.IO `/chat` |
| `pandit-service` | 3002 | Internal pandit endpoints |

Common checks:
```bash
npm run prisma:generate
npm run lint:check
npm test -- --runInBand
npm run typecheck
npm run build
```
