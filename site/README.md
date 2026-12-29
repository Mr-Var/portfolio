# VAR Portfolio — web version

A React + Vite single-page site. (The original Flutter version is in `../lib`.)

## Run

    npm install
    npm run dev

## Build

    npm run build      # output in dist/

## Personalise

Edit the constants at the top of `src/App.jsx` (contact details, links, projects, experience, skills). FAQ text is in `src/faq.js`.

## Figma frames

Drop exported PNG/JPG/WEBP frames into `src/assets/figma/<project>/` and rebuild. They appear
under the project automatically, as a draggable rail you can click to zoom.

## Deploy (Vercel)

The repo-root `vercel.json` installs and builds inside `site/` and serves `site/dist/`, so no dashboard changes are needed.

## Files

- `src/App.jsx` — page sections (intro, work, experience, questions, contact)
- `src/mednu.jsx` — the interactive MedNU app screens shown in the phone
- `src/frames.jsx` — phone mockup
- `src/figma.jsx` — image rail for exported Figma frames
- `src/theme.jsx` — icon, canvas and animation helpers for the phone screens
