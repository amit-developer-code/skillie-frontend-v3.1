# Skillie frontend

The Skillie website and resume builder: landing page, sign-up and login,
dashboard, profile, the resume editor with live preview, templates and PDF
download. Next.js, React, Tailwind. All data comes from the backend in
`../backend`.

## Run it

Start the backend first (see `../backend/README.md`), then:

```bash
cp .env.example .env.local   # only if the backend isn't on http://localhost:4000
npm install
npm run dev                  # http://localhost:3000
```

## How it talks to the backend

- **In the browser**, code calls this site's own `/api/*` (`lib/api/client.ts`).
  `next.config.ts` forwards those requests to `BACKEND_URL`, so the session
  cookie is first-party and the Google redirect URI is
  `http://localhost:3000/api/auth/google/callback`.
- **On the server**, pages read data in `lib/api/server.ts`, which calls
  `BACKEND_URL` directly with the visitor's cookies. A 401 sends the visitor to
  `/login`; a 404 shows the not-found page.
- **Forms and buttons** use the functions in `lib/api/auth.ts` and
  `lib/api/resumes.ts`. Auth forms use `useApiAction`
  (`hooks/use-api-action.ts`), which navigates when an action returns
  `redirectTo`. After a change, `router.refresh()` re-renders the page with
  fresh data.
- `proxy.ts` makes the quick redirects: no session cookie on `/dashboard` →
  `/login`; signed in on `/login` or `/signup` → `/dashboard`.

`lib/resume/` (document shape, `normalize`, formatting) is shared with the
backend's `src/resume-domain/`. The two apps are separate repositories, so it is
copied; change both together.
"# skillie-frontend-v3.1" 
