# Learnova PWA Demo

A polished, responsive learning app demo built with React + Vite + TypeScript.

## Demo flow

1. Visit Home / Explore and select a course.
2. Click **Enroll now**.
3. Sign in with the prefilled mock account:
   - Email: `roam@demo.com`
   - Password: `demo1234`
4. Complete the mock card checkout (prefilled test data).
5. Watch embedded YouTube lessons in the learning player.
6. Mark lessons complete and see progress reflected on Dashboard.

All auth, payment, enrollment and progress data is mock/local-only and stored in `localStorage`.

## Run

```bash
npm install
npm run dev
```

## Production build

```bash
npm run build
npm run preview
```

The Vite PWA plugin generates the service worker and web app manifest for installable PWA behavior.

## Notes

- YouTube embeds use the privacy-enhanced `youtube-nocookie.com` domain.
- An internet connection is still required to stream YouTube videos.
- The app shell and cached assets can be available offline after the first production load.
- This is intentionally a front-end demo; replace the local mock context with Supabase/Firebase/API services for production.
