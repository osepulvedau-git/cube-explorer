# Cube Explorer (MVP)

A 3D cube explorer: a sidebar of faces, a rotatable cube, and an info panel. Clicking a face on the cube,
in the list, or in an info-panel link selects it everywhere, and the URL changes too (`#top`).

It is a stand-in for a real 3D model (for example a brain split into regions): every face has an `id` that
is its mesh name, sidebar row, info lookup and URL hash.

## Run it

```bash
npm install
npm run dev
```

Then open http://localhost:5173.

## Change the content

All text lives in `src/data/faces.json`: names, colors, description, location, tags and connections.
Edit it and the page updates; no code changes needed.

## Keyboard

- `/` jumps to search, `Esc` clears it
- In the face list: `↑` `↓` `Home` `End` move, `Enter` selects

## Put it on any web host (cPanel, FTP)

The build uses relative paths, so it works at a domain root, in a subfolder or on a subdomain.

1. `npm run build`
2. Upload everything inside `dist/` to the site's folder (for example the subdomain's folder in cPanel File Manager).
   `index.html` must sit directly in that folder.

## Publish as a Claude artifact

`npm run build:artifact` writes `artifact/index.html`: one self-contained page (all code inlined),
which is what a Claude artifact needs. Claude publishes that file.

## Put it online on Vercel (free)

1. Create a repository on GitHub and push this folder to it.
2. Sign in to [vercel.com](https://vercel.com) with GitHub, choose **Add New → Project**, and import the repository.
   Vercel detects Vite automatically (build command `npm run build`, output folder `dist`). Click **Deploy**.
3. Every later `git push` redeploys the site automatically.

## Progress

- [x] Phase 1 — Setup: Vite + React + TypeScript, three / R3F / drei / zustand installed, dark theme, 3-column layout
- [x] Phase 2 — The cube on screen: six colored faces from `src/data/faces.json`, rotate and zoom
- [x] Phase 3 — Shared state and selection: click to select, hover, highlight + dim others, click empty space to clear
- [x] Phase 4 — Sidebar and info panel: face list with eye toggles, search (press /), breadcrumb, tags, connections
- [x] Phase 5 — Camera focus, toolbar (Reset view, Show all), shareable URLs like /#top with Back/Forward
- [x] Phase 6 — Polish: hover labels, arrow-key list navigation, loading screen, camera light, favicon, phone layout
- [ ] Deploy to GitHub + Vercel
