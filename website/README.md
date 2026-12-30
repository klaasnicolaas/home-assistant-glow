# Home Assistant Glow website

The new website, next to the current one in `docs/`. Nothing deploys it yet.

Astro, Starlight, TypeScript, Tailwind CSS and Lucide. Static output, no backend.

```sh
npm install
npm run dev      # http://localhost:4321
npm run check    # types
npm run build    # dist/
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

## Rules worth keeping

- Yellow belongs to the device and its light. Anything you can press is blue.
- One flash is one watt-hour at 1000 imp/kWh. The demo runs in real time, so the numbers always agree.
- Every product image has a light, a dark and a flash version.

## Firmware

`src/components/Installer.astro` uses [ESP Web Tools](https://esphome.github.io/esp-web-tools/). It reads the manifests that the release workflow already publishes on glow-energy.io, for the standard and the basic firmware. Set `PUBLIC_FIRMWARE_URL` to test other builds.

## Before this replaces `docs/`

- Point the deploy workflow at this folder and put the firmware in `public/`.
- Copy the STL files and `Home_Assistant_Glow.step` to `public/cases/`.
- Add redirects for old addresses, such as `/docs/faq/` and `/docs/resources/`.
- Move the shop links to the parts list. It now links to the current site.
- Port documentation changes made in `docs/` since this folder was added.
