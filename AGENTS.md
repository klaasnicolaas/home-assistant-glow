# Home Assistant Glow

## Branches and releases

- Start regular work from the latest `develop` and open the pull request against `develop`.
- Only start a release when the maintainer asks. Create `release/vX.Y.Z` from `develop` and open the release PR against `main`.
- On the release branch, set `project_version` to `X.Y.Z` in all four supported firmware configurations and write the release post in `docs/src/content/blog/`. Include migration steps for breaking changes.
- During a readiness review of `develop`, expect the previous release version and no upcoming release post. Neither is a blocker.
- Let Release Drafter manage the draft and its target. A draft pointing to `develop` before the release PR merges is expected. Check it after the merge to `main`.
- Follow the [release and rollback checklist](docs/README.md#release-and-rollback). The default website preview uses production firmware. Set `PUBLIC_FIRMWARE_URL` before building a preview to test candidate manifests.

## Firmware

- Standard (`home-assistant-glow/`) includes the RGB status light. Basic (`glow-basic/`) omits it. Both support ESP32 and ESP32-C3. Keep shared behavior in `components/` and preserve legacy ESP8266 imports and recovery files.
- Preserve Home Assistant entity identity, energy statistics, existing YAML overrides and the two public manifest URLs. Document unavoidable breaking changes and how users can migrate.
- For measurement changes, add or update [pytest regression tests](tests/README.md). From the repository root, install the test dependencies with `python -m pip install --group test` and run `python -m pytest -v tests`.
- Check affected firmware builds against the proposed code. For shared changes, check all four builds. The [build workflow](.github/workflows/build-firmware.yaml) overrides the package source on PRs. A plain local build can pull components from the last release.
- Report host tests, compilation and physical device checks separately. Only claim USB installation, OTA, discovery or meter readings that were actually verified.

## Website

- Follow the [Astro and Starlight conventions](docs/README.md). Reuse existing components and design tokens. Keep actions blue and reserve yellow for the device and its light.
- For site changes, run `npm ci`, `npm run check`, `npm run build` and `python3 scripts/check-links.py` from `docs/`. Check affected pages on mobile and desktop in both themes. For wizard changes, run the [setup recovery checks](docs/README.md#setup-recovery-checks).

## Pull requests

- Follow [CONTRIBUTING.md](CONTRIBUTING.md), check for related work and use the [PR template](.github/pull_request_template.md). Describe what changed and which checks ran.
- Apply a [valid label](.github/workflows/pr-labels.yaml) when opening the PR. Use `breaking-change` for incompatible changes and `documentation` for documentation-only work.
- Check the target branch, final diff and CI results. Flag any pending or unverified checks.
