# Client Apps

All three clients share the same backend API and Socket.IO `/chat` namespace.

## Website (`pandittalk-website`)
- Next.js 15.5, React 19, Tailwind v4, Framer Motion, Zod
- Contract tests: `tsx --test tests/contracts/*.test.ts`
- Browser + a11y suite: Playwright + `@axe-core/playwright`

## Dashboard (`pandittalk-dashboard`)
- Vite + React 19, React Router, Zustand, Axios, TipTap editor
- Hosts both `/dashboard/*` (Pandit) and `/admin/*` (Admin)

## Mobile (`pandittalk-mobile`)
- Expo SDK 54 (`expo-router`) + Zustand
- Uses `react-native-webrtc` and `react-native-razorpay`, so it needs a custom Expo dev client (Expo Go won't work).

- `npm run test:webview-allowlist` runs `lib/webviewAllowlist.test.ts` using Node's `--experimental-strip-types`.

- `npx expo export --platform web` verifies all 54 Expo Router routes compile cleanly.

- Android release bundling uses `--max-workers 1` to avoid Metro OOM fork errors.

## Navigation Parity
Primary signed-in destinations (web mobile width & app): `Consult`, `Experts`, `Guidance`, `Tools`, `Profile`.
Secondary items (`Wallet`, `Sessions`, `Reports`, `Notifications`, `Articles`, `Settings`) live under Profile/menu.

## Latest Feed Styling
Square flush images with author header above and read-time/category crossfade below `Self-service tools`.
