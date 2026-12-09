import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createRequire } from 'node:module';

const __dirname = path.dirname(fileURLToPath(import.meta.url));
const rootDir = path.resolve(__dirname, '..');

let esbuild;
try {
  const reqLocal = createRequire(path.join(rootDir, 'package.json'));
  esbuild = reqLocal('esbuild');
} catch {
  console.error('esbuild is required only when rebuilding from TypeScript source. Run "npm install" first (pre-built dist/ bundles are already included).');
  process.exit(1);
}

const entry = path.join(rootDir, 'src', 'index.ts');

await esbuild.build({
  entryPoints: [entry],
  outfile: path.join(rootDir, 'dist', 'slot-telex-sdk.mjs'),
  bundle: true,
  format: 'esm',
  platform: 'neutral',
  target: 'es2020',
});

await esbuild.build({
  entryPoints: [entry],
  outfile: path.join(rootDir, 'dist', 'slot-telex-sdk.cjs'),
  bundle: true,
  format: 'cjs',
  platform: 'node',
  target: 'es2020',
});

await esbuild.build({
  entryPoints: [entry],
  outfile: path.join(rootDir, 'demo', 'slot-telex-sdk.browser.js'),
  bundle: true,
  format: 'iife',
  globalName: 'SlotTelexSDK',
  platform: 'browser',
  target: 'es2020',
});

console.log('SDK_BUILD_OK');
