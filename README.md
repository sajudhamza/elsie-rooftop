# Elsie Rooftop + Elsie Penthouse website

Static site. No dependencies beyond Node (to build) and any static file server.

- `src/content.mjs`: all copy and data (hours, menus, press, FAQs, contact details)
- `build.mjs`: page templates; run `node build.mjs` to regenerate `public/`
- `public/`: the finished site; upload this folder to the web host
- `public/assets/site.css`, `site.js`: styles and the small scripts (open-now status, gallery, mobile nav)
- `tools/process-images.sh <raw-dir> public/assets/img`: resizes and sharpens source photos to WebP

Preview locally: `python3 -m http.server 4173 --directory public`, then open http://localhost:4173

The Penthouse sub-site lives at `/penthouse/` with its own navigation, events, gallery, press, FAQ and inquiry pages.
The inquiry pages embed the Tripleseat lead form. Its address (form id and key) is `tripleseatForm` in `src/content.mjs`.
