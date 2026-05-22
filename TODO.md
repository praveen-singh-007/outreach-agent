# TODO - Auth routing / layout isolation

- [ ] Confirm current app routing structure for auth vs dashboard.
- [ ] Implement a route-specific layout for auth pages so they do not use dashboard chrome (Topbar/Sidebar/Bottombar).
- [ ] Move or conditionally render dashboard shell in `src/app/layout.tsx` so `(auth)` routes render only auth layout.
- [ ] Ensure auth routes render: `/sign-in`, `/sign-up`, `/onboarding`.
- [ ] Rebuild the app to confirm route compilation.

