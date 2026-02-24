# Architecture

- AppShell: top-level layout + routes
- Auth: src/features/auth/authSlice.ts (demo credentials)
- ProtectedRoute: redirects to /login when signed out
- Tests:
  - authSlice.test.ts
  - LoginPage.test.tsx
