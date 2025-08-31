
# TapFlow — iOS-ready PWA (tap‑tap‑hold flow)

**Flow:**
1. Opens on `homepage.png`.
2. Tap anywhere → `2ndpage.png`.
3. Tap anywhere → `3rdpage.png`.
4. On `3rdpage.png`, press & hold shows `4thholddown.png`; release returns to `3rdpage.png`. Repeat forever.

## Replace the images
Drop your own files into `images/` with exactly these names:
- `homepage.png`
- `2ndpage.png`
- `3rdpage.png`
- `4thholddown.png`

## Deploy
Serve over **HTTPS** (GitHub Pages, Netlify, Vercel, etc.). Then on iOS Safari:
- Open your URL → Share → **Add to Home Screen**.
- Launch from Home Screen for fullscreen, offline-capable behavior.

## Notes
- Service worker pre-caches the images for offline use after the first load.
- To force an update after changing images, increment the CACHE name in `service-worker.js` (e.g., `tapflow-v2`) or remove and re-add the Home Screen icon.
- If you want full-bleed cropping, change `object-fit: contain` to `cover` in `index.html`.
