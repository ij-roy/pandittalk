# Troubleshooting

## Readiness fails
```powershell
docker compose ps
docker compose logs --tail=100 api
Invoke-WebRequest http://localhost:3001/readiness
```
Check `REDIS_URL`, `DATABASE_URL`, and `MONGODB_URI` in `.env`.
