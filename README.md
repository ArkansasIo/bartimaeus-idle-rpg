# Bartimaeus Idle RPG

A browser-based idle RPG with automatic hero combat, stage progression, hero upgrades, resource generation, and AFK rewards. Built with Vite, TypeScript entry-point wiring, vanilla JavaScript, and HTML5 Canvas.

## Run locally

Requirements: Node.js 20.19+ or 22.12+.

```bash
npm ci
npm run dev
```

Open the local URL printed by Vite (normally http://localhost:3000). Do not open `index.html` directly when developing: the game entry point is a Vite module and needs the development server.

## Build and preview

```bash
npm run build
npm run preview
```

The production site is generated in `dist/`.

## GitHub Pages deployment

This repository is configured for the project-site URL:

https://arkansasio.github.io/bartimaeus-idle-rpg/

The Vite `base` setting in `vite.config.ts` is `/bartimaeus-idle-rpg/`, so generated script, stylesheet, and asset URLs resolve beneath the repository path rather than the domain root.

The GitHub Actions workflow at `.github/workflows/static.yml` automatically:

1. Runs on pushes to `main` and manual workflow dispatches.
2. Installs the locked dependencies with `npm ci`.
3. Builds the app with `npm run build`.
4. Publishes the `dist/` directory to GitHub Pages.

### One-time GitHub setting

In the repository, open **Settings → Pages** and set **Build and deployment → Source** to **GitHub Actions**. The workflow then handles subsequent deployments; do not select the `gh-pages` branch or publish the repository root.

After the first successful Actions run, the game will be available at the URL above. If it does not appear immediately, check the **Actions** tab for the build/deployment result and allow a short time for Pages to update.

## Gameplay

- Three starting hero roles: tank, damage dealer, and support.
- Automatic hero-versus-enemy battles.
- Stage and wave progression.
- Gold and gem resource generation.
- Hero stat upgrades and active skills.
- Local browser save data.
- AFK rewards when returning to the game.

## Project layout

```
index.html
src/
  main.ts
  scripts/
  styles/
assets/
docs/
.github/workflows/static.yml
vite.config.ts
package.json
package-lock.json
```

## Troubleshooting

- **Blank page:** confirm the Pages source is set to **GitHub Actions**, then inspect the latest workflow run.
- **Missing scripts or styles:** keep the Vite base path set to `/bartimaeus-idle-rpg/` for this project URL.
- **Build fails:** run `npm ci` followed by `npm run build` and inspect the first reported error.
- **Save data:** the current save system uses browser LocalStorage; saves are local to that browser and device.

## Credits and licensing

See `CREDITS.md` and the repository license for asset attribution and usage terms.
