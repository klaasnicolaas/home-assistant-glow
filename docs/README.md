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

## Setup recovery checks

After building the site, run these optional browser tests from `docs/`. They use a separate Python environment from the firmware suite.

```sh
uv run --no-project --with playwright python -m playwright install chromium
uv run --no-project --with pytest --with playwright python -m pytest scripts/test_setup.py
```

The tests serve the local build in Chromium and intercept network and serial requests. Set `CHROMIUM_EXECUTABLE` to use an existing Chromium binary instead of installing one. A simulated port error covers retry before flashing. Verify interrupted flashing, Wi-Fi provisioning and discovery on real hardware as part of the release checks below.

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
| `astro.config.mjs` | Build settings, sitemap and top-level redirects |

Legacy page redirects and section links are mapped in `src/data/legacy.json` and `src/data/headings.json`. Keep their targets in sync when renaming a heading.

## Rules worth keeping

- Yellow belongs to the device and its light. Anything you can press is blue.
- One flash is one watt-hour at 1000 imp/kWh. The demo runs in real time, so the numbers always agree.
- Every product image has a light, a dark and a flash version.

## Firmware

`src/components/Installer.astro` uses [ESP Web Tools](https://esphome.github.io/esp-web-tools/). It reads the manifests that the release workflow already publishes on glow-energy.io, for the standard and the basic firmware. Set `PUBLIC_FIRMWARE_URL` to test other builds.

## Release and rollback

Mention the end of ESP8266 support in the 6.0.0 release notes and link to [the recovery guide](https://glow-energy.io/faq/esp8266/). Keep the original USB images in `public/legacy/5.0.0/` separate from the release manifests.

1. Publish the redesigned site with the 6.0.0 firmware. The default preview uses the current production manifests. To test the candidate, set `PUBLIC_FIRMWARE_URL` to an HTTPS origin serving the candidate files under the same paths and rebuild.
2. Run `npm ci`, `npm run check`, `npm run build` and `python3 scripts/check-links.py` from this directory. Open the production build on a phone and desktop. Check the installer, search, setup handoff, light and dark themes, and old links from `src/data/legacy.json` and `src/data/headings.json`.
3. Inspect the Pages artifact before publishing. Both `home-assistant-glow/manifest.json` and `glow-basic/manifest.json` must reference the intended release and contain exactly one ESP32 and one ESP32-C3 build each. Keep both URLs stable for devices running 5.0.0. Adding an ESP8266 entry would offer the shared release version to unsupported devices. Verify that every factory part and OTA file exists at its listed path. Run `node scripts/verify-firmware.mjs X.Y.Z` from `docs/` against the assembled site. Save both firmware artifacts and the last known good site before switching production.
4. Flash a spare board over USB with the candidate. Verify Wi-Fi provisioning, discovery, pulse rate and measurement status against the meter. After publication check both live manifests and the installer again.

### Recover the website

Publishing a stable release builds firmware. A manual **Deploy firmware** run rebuilds only the website from `main` and reuses the original firmware. It does not send a release announcement.

1. Find the successful **Deploy firmware** run triggered by the latest stable release. Copy the number after `/actions/runs/` in its URL. The two artifacts are `home-assistant-glow` and `glow-basic`. Download and retain both with the release records. The workflow requests 90 days of storage, subject to repository limits.
2. Fix or revert the affected site changes through a reviewed PR to `main`. Keep the Astro build layout, the deployment workflow and the archived USB images intact. Check the site locally before publishing.
3. In **Actions → Deploy firmware → Run workflow**, select `main` and enter the release run ID. The workflow checks the source run, both manifests, all four project versions and the factory and OTA checksums before uploading the site.
4. Verify the corrected pages and both live manifest URLs. Check the version and download hashes against the saved release artifacts. Bring the site fix back to `develop`.

If the artifacts have expired, the automatic recovery stops. Use the saved originals to prepare a reviewed recovery PR or workflow. Do not substitute development builds or an older release. For a firmware regression, publish a corrected patch release. Restoring the website cannot change firmware already installed on devices.
