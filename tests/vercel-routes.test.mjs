import test from 'node:test';
import assert from 'node:assert/strict';
import { resolveRoute } from '../resources/js/vercel/routes.mjs';
import { readFileSync } from 'node:fs';
const cfg = JSON.parse(readFileSync(new URL('../vercel.json', import.meta.url)));
test('all public pages and query strings resolve', () => {
    for (const [path, page] of Object.entries({'/':'home','/timeline':'timeline','/atlas':'atlas','/dinogallery':'gallery','/story':'story','/explorer':'explorer','/lab':'lab'})) {
        assert.equal(resolveRoute(path+'?era=Jurassic').page, page);
    }
    assert.deepEqual(resolveRoute('/creatures/12?from=Discovery%20Atlas'), {page:'creature', id:'12'});
});
test('legacy routes redirect and private endpoints are not routed', () => {
    assert.equal(resolveRoute('/dashboard').redirect, '/explorer');
    assert.equal(resolveRoute('/settings/appearance').redirect, '/explorer');
    assert.equal(resolveRoute('/login').redirect, '/');
    for (const path of ['/lab/ask','/.env','/api/users','/creatures/no']) assert.equal(resolveRoute(path).page, 'missing');
});
test('Vercel fallback routes cover public deep links only', () => {
    const routes = cfg.routes.filter(r => r.src).map(r => new RegExp(`^${r.src}$`));
    for (const path of ['/', '/atlas','/lab','/explorer','/creatures/42','/settings/appearance']) assert.ok(routes.some(r => r.test(path)));
    for (const path of ['/lab/ask','/.env','/data/creatures-v6.json','/api/users']) assert.ok(!routes.some(r => r.test(path)));
});
