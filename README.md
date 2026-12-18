# MOBILIS — Official Website & Unity Fellowship Showcase

Live site: **https://the-mobilis.github.io/**

Static, zero-build-step website for **MOBILIS** (Unity 6 URP, 3–8 player co-op physics comedy), hosted on GitHub Pages independently of the private game repository (`the-mobilis/mobilis`).

## Updating the Site (Easy 1-Step Workflow)

1. Edit `site-config.js` (to plug in your Review Build link, trailer URL, Steam page, Discord invite, contact email, or `$50k` grant breakdown) or any HTML/CSS/media files.
2. Preview locally if desired:
   ```powershell
   python -m http.server 8765
   ```
3. Push live in one command:
   ```powershell
   .\publish.ps1 "Update review build link"
   ```
   (Or run `git add -A && git commit -m "..." && git push origin main`.)
   GitHub Pages rebuilds automatically in ~30 seconds at **https://the-mobilis.github.io/**.

## Repository Structure

- `index.html` — Landing showcase + tabbed Unity Fellowship Reviewer Dossier
- `styles.css` — Workshop theme matching `UITheme.asset` (`#17262B` / `#F29A38` / Fredoka + Nunito)
- `app.js` — Interactive Mobi Coat & Form studio, Dossier tabs, Gallery filters & Lightbox
- `site-config.js` — Single config file for links & Fellowship grant breakdown
- `publish.ps1` — One-command commit & push script for GitHub Pages
- `.nojekyll` — Disables Jekyll processing for faster static deploys
- `assets/` — Fonts, 24 coat/form `.webp` sprites, and Unity Editor captures (`.webm`, `.webp`)
