# CI & Release Checklist

`.github/workflows/ci.yml` jobs:
1. `backend` (Prisma generate, lint:check, Jest, typecheck, build)
2. `website` (contract tests, Playwright on Ubuntu 24.04, lint, build)
3. `dashboard` (lint, Vite build)
4. `mobile` (Expo lint, typecheck, allowlist test, web export)
5. `compose` (config check, image build, `/readiness`, Socket.IO, catalog)

## ECS Deploy (`deploy-backend.yml`)
Runs on pushes to `main` touching `pandittalk-backend/**` or the workflow file:
- OIDC auth to AWS `ap-south-1`
- Push image to ECR (`pandittalk-user-service`)
- Run one-off `prisma migrate deploy` Fargate task, then update ECS service

## Secret Hygiene
CI greps for `BEGIN [A-Z ]* PRIVATE KEY` and expects `.env` / `google-services.json` / `credentials.json` to stay untracked.

## Website Commands
```powershell
Push-Location pandittalk-website
npm test; npm run test:ui; npm run lint; npm run build
Pop-Location
```

## Replica Smoke
```powershell
docker compose up -d --scale api=2 --no-recreate api proxy
Push-Location pandittalk-website; npm run test:local-replica; npm run test:local-api; Pop-Location
```

## Mobile Commands
```powershell
Push-Location pandittalk-mobile
npm run lint; npm run typecheck; npm run test:webview-allowlist; npx expo export --platform web
Pop-Location
```

## Dashboard Commands
```powershell
Push-Location pandittalk-dashboard; npm run lint; npm run build; Pop-Location
```

## Ubuntu 24.04 Pin
`website` CI job stays on `ubuntu-24.04` because Playwright 1.63's font deps break on `ubuntu-latest` (26.04).
