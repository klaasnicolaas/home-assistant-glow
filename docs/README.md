# Home Assistant Glow website

The source of [glow-energy.io](https://glow-energy.io). A published release builds the firmware into `public/` and deploys both to GitHub Pages.

Astro, Starlight, TypeScript, Tailwind CSS and Lucide. Static output, no backend.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm run build    # build/
python3 scripts/check-links.py     # every internal link and anchor
```

## Where things are

| Path | What |
|---|---|
| `src/styles/global.css` | Design tokens for both themes, shared by the site and the docs |
| `src/styles/docs.css` | Starlight, wearing those tokens |
| `src/scripts/pulse.ts` | The one clock behind every flash on the page |
| `src/components/home/` | Homepage sections |
| `src/pages/setup/` | Guided setup |
| `src/content/docs/` | Documentation and FAQ |
| `src/content/blog/` | Blog posts; the file name is the address |
| `public/cases/` | Case files for 3D printing |
| `astro.config.mjs` | Also holds the redirects from the earlier site |

## Rules worth keeping

- Yellow belongs to the device and its light. Anything you can press is blue.
- One flash is one watt-hour at 1000 imp/kWh. The demo runs in real time, so the numbers always agree.
- Every product image has a light, a dark and a flash version.

## Firmware

`src/components/Installer.astro` uses [ESP Web Tools](https://esphome.github.io/esp-web-tools/). It reads the manifests that the release workflow already publishes on glow-energy.io, for the standard and the basic firmware. Set `PUBLIC_FIRMWARE_URL` to test other builds.
