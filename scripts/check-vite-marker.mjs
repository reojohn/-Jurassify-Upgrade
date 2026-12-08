// Never terminate a running server or remove an ambiguous marker.
import { readFile, unlink } from 'node:fs/promises';
import { createConnection } from 'node:net';
const marker = new URL('../public/hot', import.meta.url);
async function portState(host, port) {
    return new Promise(resolve => {
        const socket = createConnection({ host, port });
        let settled = false;
        const finish = result => { if (settled) return; settled = true; socket.destroy(); resolve(result); };
        socket.once('connect', () => finish('active'));
        socket.once('error', error => finish(error.code === 'ECONNREFUSED' ? 'closed' : 'unknown'));
        socket.setTimeout(1500, () => finish('unknown'));
    });
}
async function main() {
    let original;
    try { original = await readFile(marker, 'utf8'); } catch (error) { if (error.code === 'ENOENT') return; throw error; }
    let url;
    try { url = new URL(original.trim()); } catch { throw new Error('Unrecognized public/hot marker. Stop Developer Mode and review the marker manually.'); }
    const host = url.hostname;
    if (!['http:', 'https:'].includes(url.protocol) || !['localhost','127.0.0.1','[::1]'].includes(host) || url.username || url.password) throw new Error('Non-local or unrecognized Vite address. Stop Developer Mode and review public/hot manually.');
    const port = Number(url.port || (url.protocol === 'https:' ? 443 : 80));
    // localhost may resolve to either address; check both before deleting.
    const hosts = host === 'localhost' ? ['127.0.0.1','::1'] : [host === '[::1]' ? '::1' : host];
    const states = await Promise.all(hosts.map(h => portState(h, port)));
    if (states.includes('active')) throw new Error('A server is listening at the Vite marker address. Stop Developer Mode before continuing.');
    if (states.some(state => state !== 'closed')) throw new Error('Could not verify that the Vite server is stopped. Review public/hot manually.');
    if (await readFile(marker,'utf8') !== original) throw new Error('The Vite marker changed while checking. Stop Developer Mode and try again.');
    await unlink(marker);
    console.log('Removed stale Vite development marker.');
}
main().catch(error => { console.error(error.message); process.exitCode = 1; });
