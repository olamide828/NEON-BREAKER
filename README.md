# Neon Breaker: Arena Zero

A lightweight, static HTML5 canvas arcade game. No React, build step, package install, or server-side code is needed.

## Play on your computer

Open `index.html` in a modern browser. For local testing of the installable/offline app features, serve this folder from `localhost` (service workers and install prompts do not work from a `file://` URL).

## Play on a phone

The game has a responsive portrait/landscape layout and touch controls:

- Left D-pad: move.
- Hold **FIRE**: auto-aim at the nearest enemy and shoot.
- **DASH**: dodge through danger.
- **Ⅱ**: pause; resume or restart from the pause card.
- Level-up selections pause gameplay. The game-over card offers **Run it back** and **Menu**.

For the best phone experience, host the files over HTTPS, open the site in Safari/Chrome, then use **Add to Home Screen** / **Install Game**. It is also configured as a basic PWA with an offline app-shell cache. The install prompt is browser-dependent; iOS may require using Safari's Share → Add to Home Screen.

## Hosting

This is a static site: publish the project files together (`index.html`, `manifest.webmanifest`, `sw.js`, and `icon.svg`). It works on GitHub Pages, Netlify, Vercel, or any static web host.

### GitHub Pages

1. Create a GitHub repository and upload/push these files to its default branch.
2. In the repository, open **Settings → Pages**.
3. Set **Build and deployment** to **Deploy from a branch**, select the default branch and `/ (root)`, then save.
4. Wait for GitHub Pages to show the HTTPS site URL and open it on your phone.

No React conversion is needed. Netlify can deploy by dragging the folder into its deploy UI; Vercel can import the repository as a static project with no build command and `.` as the output directory.

## GitHub status

The working folder is not currently a Git repository and is not connected to GitHub. It has not been published. Create a repository and push the files to make it available online.

## Saved data

The best score is stored in browser `localStorage` under `neon-breaker-best-v1`. It stays on that browser/device for this site's origin; it is not synced to GitHub or between devices. Clearing site data or using a different URL/browser creates a separate save. No account or backend is involved.

## Files

- `index.html` — game, interface, and controls.
- `manifest.webmanifest` — installable app metadata.
- `sw.js` — small offline cache for the static app shell.
- `icon.svg` — app/favicon art.
