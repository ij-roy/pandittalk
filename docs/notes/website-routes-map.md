# Website Routes (`pandittalk-website/src/app`)

- `(public)`: landing, pandit directory, public info
- `(auth)`: phone OTP & social login
- `(customer)`: home, bookings, chat/audio/video sessions, wallet, profile
- `(journal)`: guidance articles
- `(legal)`: terms & privacy
- `api`: Next.js BFF proxy routes

## Middleware & Proxy
`src/middleware.ts` handles auth redirects; browser calls go through `/api/backend/*` or `NEXT_PUBLIC_API_BASE`.
