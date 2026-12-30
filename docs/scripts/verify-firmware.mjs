// Run from docs/ after Astro has copied the release artifacts into build/.
import assert from 'node:assert/strict';
import { createHash } from 'node:crypto';
import { readFileSync } from 'node:fs';

const version = process.argv[2];
assert.match(version, /^\d+\.\d+\.\d+$/);

function verifyFile(entry, path) {
  assert.equal(entry.path, path);
  const bytes = readFileSync(`build${path}`);
  assert.ok(bytes.length, `Empty firmware file: ${path}`);
  for (const algorithm of ['md5', 'sha256']) {
    const digest = createHash(algorithm).update(bytes).digest('hex');
    assert.equal(entry[algorithm], digest, `${algorithm} mismatch for ${path}`);
  }
}

for (const folder of ['home-assistant-glow', 'glow-basic']) {
  const root = `build/${folder}`;
  const manifest = JSON.parse(readFileSync(`${root}/manifest.json`, 'utf8'));
  assert.equal(manifest.version, version, `Wrong release in ${folder}/manifest.json`);
  assert.deepEqual(manifest.builds.map(b => b.chipFamily).sort(), ['ESP32', 'ESP32-C3']);

  for (const { chipFamily, parts, ota } of manifest.builds) {
    const board = chipFamily === 'ESP32' ? 'esp32' : 'esp32c3';
    const project = readFileSync(`${root}/${board}/project_version`, 'utf8').trim();
    assert.equal(project, version, `Wrong firmware version for ${folder}/${board}`);
    const base = `/${folder}/${board}/${folder}-${board}`;
    assert.equal(parts.length, 1);
    assert.equal(parts[0].offset, 0);
    verifyFile(parts[0], `${base}.factory.bin`);
    verifyFile(ota, `${base}.ota.bin`);
    console.log(`Verified ${folder}/${board} ${version}`);
  }
}
