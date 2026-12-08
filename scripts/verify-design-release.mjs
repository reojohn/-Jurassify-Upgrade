// Ensure the intended edition was actually built, and avoid launching another server on the same port.
import { readFile } from 'node:fs/promises';
import { createConnection } from 'node:net';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
const root = fileURLToPath(new URL('../', import.meta.url));
async function main() {
    if (process.argv.includes('--port')) {
        const state = await new Promise(resolve => {
            const socket = createConnection({ host: '127.0.0.1', port: 8000 });
            const finish = state => { socket.destroy(); resolve(state); };
            socket.once('connect', () => finish('busy'));
            socket.once('error', e => finish(e.code === 'ECONNREFUSED' ? 'free' : 'unknown'));
            socket.setTimeout(1500, () => finish('unknown'));
        });
        if (state !== 'free') throw new Error('Port 8000 is occupied or could not be checked. Stop the existing Jurassify server (Ctrl+C) before updating. No process was terminated.');
        return;
    }
    const manifest = JSON.parse(await readFile(resolve(root, 'public/build/manifest.json'), 'utf8'));
    const entry = manifest['resources/js/app.tsx'];
    if (!entry) throw new Error('The frontend build is missing its main entry.');
    const files = [...new Set(Object.values(manifest).map(x => x.file).filter(x => typeof x === 'string' && x.endsWith('.js')))];
    let found = false;
    for (const file of files) {
        const data = await readFile(resolve(root, 'public/build', file), 'utf8');
        if (data.includes('2.0 / 09.1')) found = true;
    }
    if (!found) throw new Error('Build did not contain Edition 09.1. Verify that the changed files were extracted into the correct project folder.');
    console.log('Verified Jurassify Edition 09.1 in the production build.');
}
main().catch(e => { console.error(e.message); process.exitCode = 1; });
