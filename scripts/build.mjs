import { readFileSync, writeFileSync, cpSync, existsSync, mkdirSync } from 'fs';
import { resolve, dirname } from 'path';
import { fileURLToPath } from 'url';

const __dirname = dirname(fileURLToPath(import.meta.url));
const root = resolve(__dirname, '..');
const dist = resolve(root, 'dist');

// Copy manifest with corrected paths
const manifest = JSON.parse(readFileSync(resolve(root, 'manifest.json'), 'utf-8'));
manifest.background.service_worker = 'service-worker.js';
delete manifest.background.type; // Chrome doesn't support "module" type for service workers in MV3
manifest.content_scripts[0].js = ['content.js'];
writeFileSync(resolve(dist, 'manifest.json'), JSON.stringify(manifest, null, 2));

// Copy icons
if (!existsSync(resolve(dist, 'icons'))) mkdirSync(resolve(dist, 'icons'), { recursive: true });
for (const size of [16, 32, 48, 128]) {
  const src = resolve(root, `public/icons/icon-${size}.png`);
  if (existsSync(src)) {
    cpSync(src, resolve(dist, `icons/icon-${size}.png`));
  }
}

console.log('Post-build: manifest and icons copied to dist/');
