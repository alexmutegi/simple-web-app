# Deployment Instructions

This app is a static single-page application. Build output goes to `dist/`. You can deploy to Vercel or Netlify (or any static host).

## Prerequisites

- Node.js 18+
- Git (if deploying from a repo)

## Build locally

```bash
npm install
npm run build
```

The `dist/` folder contains the production build. Ensure `npm run build` completes with no errors before deploying.

---

## Vercel

1. Push your code to a Git repository (GitHub, GitLab, or Bitbucket).
2. Go to [vercel.com](https://vercel.com) and sign in.
3. Click **Add New** → **Project** and import your repository.
4. Vercel will detect Vite. Use:
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
   - **Install Command**: `npm install`
5. Click **Deploy**. Vercel will build and host the site. For a single-page app with hash-based routing, no extra config is needed. If you later add client-side routing (e.g. React Router with `BrowserRouter`), add a rewrite so all routes serve `index.html` (Vercel usually does this for SPAs automatically).

---

## Netlify

1. Push your code to a Git repository.
2. Go to [netlify.com](https://netlify.com) and sign in.
3. Click **Add new site** → **Import an existing project** and connect your repo.
4. Set:
   - **Build command**: `npm run build`
   - **Publish directory**: `dist`
5. Click **Deploy**. For a single-page app, Netlify will serve `index.html` for the root. If you add client-side routing later, add a `_redirects` file in `public/` (so it’s copied to `dist/`) with:
   ```
   /*    /index.html   200
   ```
   This sends all paths to `index.html` so the client router can handle them.

---

## Summary

| Platform | Build command   | Publish directory |
|----------|-----------------|--------------------|
| Vercel   | `npm run build` | `dist`             |
| Netlify  | `npm run build` | `dist`             |

After deployment, your site will be available at the URL provided by the platform.
