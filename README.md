# Welcome to your Enter project

[![Built with enter.pro](https://img.shields.io/badge/Build%20with-Enter.pro-FC5776?style=for-the-badge&labelColor=1F1F1F)](https://enter.pro)

*Automatically synced with your [enter.pro](https://enter.pro) workspace* 

---

## Overview

This repository is automatically linked to your app on [enter.pro](https://enter.pro).  
Every change you make in Enter will be reflected here — and any updates you push to this repo will sync back seamlessly.  

Enter.pro helps you **build, edit, and deploy full-stack web apps by prompting**.  
Just describe what you want — Enter turns ideas into production-ready code.

---

## Project URLs

**Live app:** https://<project-id>-latest.preview.enter.pro  
**Edit & build in Enter:** https://enter.pro/project/<project-id>


---

## Continue building

Keep developing your app directly in [Enter.pro](https://enter.pro/project/<project-id>).  
Prompt new features, refine the UI, or connect integrations — all changes are versioned and synced automatically to GitHub.

---

## Local development

Prefer to work locally? You can clone this repo and start developing right away:

```bash
# Step 1: Clone your project repository
git clone <YOUR_GIT_URL>

# Step 2: Navigate into the project folder
cd <YOUR_PROJECT_NAME>

# Step 3: Install all dependencies
pnpm install

# Step 4: Start the local development server
pnpm dev
```

Push your commits — Enter.pro will automatically detect and sync your latest changes.

---

## Multi-language (i18n)

This template ships without i18n. When the app needs more than one language, ask Enter for it: the agent turns on the Enter i18n extension, and the built-in `enter_i18n` skill injects the runtime (`i18n.config.json`, `public/locales/`, `src/i18n/`, the language switcher, and the i18next dependencies) into this repository.

---

## Tech stack

This project uses:

- Vite
- TypeScript
- React
- shadcn-ui
- Tailwind CSS

---

## Deployment

To deploy, open your Enter.pro project and click "Publish"

Your app will automatically build and go live at your production URL.

---

## Install it as an app

The site is a Progressive Web App, so it can live on your Mac and your phone
with its own icon and no browser bar.

- **Android / Chrome:** open the site and use **Install app** in the header
  menu (or your browser's menu → *Install app* / *Add to Home screen*).
- **Mac:** in Safari use **File → Add to Dock**; in Chrome or Edge use the
  install icon in the address bar.
- **iPhone / iPad:** open in Safari, **Share → Add to Home Screen**.

What makes this work is in the repo:

- `public/manifest.webmanifest` — app name, colours, standalone display and the
  192/512/maskable icons, with relative URLs so it also works from a sub-path.
- `public/icons/` — the app icon (also used as the header logo) and the Apple
  touch icon.
- `public/sw.js` — a service worker that caches the app shell; navigation stays
  network-first so a new deploy always appears, and the app still opens offline.
- `src/lib/pwa.ts` — registers the worker and captures the browser's install
  prompt for the **Install app** buttons in the header menu and Settings.

---

## Host it on GitHub Pages

The repository also ships with `.github/workflows/deploy.yml`, which builds the
static app and publishes it to GitHub Pages on every push to `main` (or `master`).

**One-time setup**

1. Push this repository to GitHub.
2. Repo → **Settings → Pages → Build and deployment → Source: GitHub Actions**.
   (The workflow also tries to enable Pages by itself on the first run.)
3. Push to `main` or run the workflow manually from the **Actions** tab.

The site is then served at `https://<user>.github.io/<repo>/`. The workflow
detects the repository name and builds with that sub-path, so deep links such as
`/planner` keep working, and `404.html` is generated so a refresh on any page
loads the app instead of a GitHub error page.

**What stays the same**

- The backend is the same Enter Cloud project: database, accounts, private
  photos and saved data are untouched, so the same universe and invite code keep
  working. The publishable key in `src/integrations/supabase/client.ts` is a
  browser-safe key, so no secrets are needed in GitHub.
- The weather and YouTube lookup backend functions, and the Google Calendar
  connector, run on the backend and keep working.
- Analytics from the Enter dashboard is tied to the Enter-hosted URL, so page
  views on the GitHub Pages address are not counted there.

**Worth knowing**

- The GitHub Pages address is public, but it only shows the sign-in screen;
  row-level security keeps each universe's data private.
- If email confirmation is enabled, the confirmation link points at the Enter
  domain. Sign in with your existing password, or update the allowed redirect
  URL before inviting someone new.
- To move to a backend of your own instead, follow `portable/README.md`.

---

✨ Keep prompting, keep building — Enter.pro handles the rest.
