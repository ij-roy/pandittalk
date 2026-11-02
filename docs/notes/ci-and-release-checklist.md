# CI & Release Checklist

`.github/workflows/ci.yml` jobs:
1. `backend` (Prisma generate, lint:check, Jest, typecheck, build)
2. `website` (contract tests, Playwright on Ubuntu 24.04, lint, build)
3. `dashboard` (lint, Vite build)
4. `mobile` (Expo lint, typecheck, allowlist test, web export)
5. `compose` (config check, image build, `/readiness`, Socket.IO, catalog)
