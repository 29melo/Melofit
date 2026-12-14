MELOFIT — PERSONAL WORKOUT TRACKER

Files:
- index.html: app interface
- app.js: workout plan, checklists, reps, history and backup
- manifest.webmanifest: installable app metadata
- sw.js: offline cache
- icon.svg: app icon

IMPORTANT:
A Progressive Web App needs HTTPS hosting for installation and service-worker offline caching.
1. Create a free GitHub account and a new public repository named melofit.
2. Upload all five app files (index.html, app.js, manifest.webmanifest, sw.js, icon.svg) to the repository root.
3. In repository Settings > Pages, choose Deploy from a branch, select main and /(root), then Save.
4. Wait for GitHub Pages to publish. Open the provided https://...github.io/melofit/ link in Chrome on your Android phone.
5. Leave it open online briefly so the app caches its files. Use Chrome menu > Install app or Add to Home screen.
6. Open MeloFit once, then test Airplane mode. Workout entries save in the browser on this device.
7. In the app's Backup tab, export a JSON backup regularly. Clearing browser data can erase saved records.

No account or paid hosting is needed. The app stores data locally on the device; it does not sync between phones.
