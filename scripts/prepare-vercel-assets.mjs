import { cpSync, existsSync, mkdirSync, statSync } from 'node:fs';
import { resolve, dirname } from 'node:path';

const output = resolve('dist-vercel');
if (!existsSync(resolve(output, 'index.html'))) throw new Error('Run the Vercel Vite build first.');
// Explicit public asset allowlist. Never copy PHP, SQL mocks, .env, or server files.
const assets = [
    'data/creatures-v6.json', 'images/dinos', 'optimized/gallery', 'optimized/markers',
    'optimized/editorial', 'optimized/marker-placeholder.webp', 'optimized/hero-poster.webp',
    'optimized/intro-720p.mp4', ...[1,2,3,4,5].map(n => `optimized/section${n}.webp`),
    'fonts', 'favicon.ico', 'favicon.svg', 'apple-touch-icon.png', 'robots.txt',
];
for (const name of assets) {
    const source = resolve('public', name);
    const destination = resolve(output, name);
    if (!existsSync(source)) throw new Error(`Missing public asset: ${name}`);
    mkdirSync(dirname(destination), { recursive: true });
    cpSync(source, destination, { recursive: statSync(source).isDirectory() });
}
console.log('Prepared public Jurassify assets (no Laravel/PHP files).');
