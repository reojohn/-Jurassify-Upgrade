import type { Creature } from './exploration';

// Share one request across page transitions and simultaneous consumers. A caller
// can cancel its own wait without cancelling the request needed by other pages.
export function createCreatureLoader(request: typeof fetch = fetch) {
    let cached: Creature[] | undefined;
    let pending: Promise<Creature[]> | undefined;
    return function load(signal?: AbortSignal): Promise<Creature[]> {
        if (signal?.aborted) return Promise.reject(new DOMException('Aborted', 'AbortError'));
        if (cached) return Promise.resolve(cached);
        if (!pending) {
            pending = Promise.resolve().then(async () => {
                const response = await request('/data/creatures-v6.json?v=09.0');
                if (!response.ok) throw new Error('Could not load the creature collection.');
                const data = await response.json();
                if (!Array.isArray(data)) throw new Error('Invalid creature collection.');
                cached = data.map((d: Omit<Creature, '_id'>) => ({ ...d, _id: String(d.id), image: d.id === 1 ? '/images/dinos/trex.jpg' : d.image.startsWith('/') ? d.image : `/images/dinos/${d.image}` }));
                return cached!;
            }).finally(() => { pending = undefined; });
        }
        const task = pending;
        if (!signal) return task;
        return new Promise((resolve, reject) => {
            const abort = () => { cleanup(); reject(new DOMException('Aborted', 'AbortError')); };
            const cleanup = () => signal.removeEventListener('abort', abort);
            signal.addEventListener('abort', abort, { once: true });
            task.then(value => { cleanup(); resolve(value); }, error => { cleanup(); reject(error); });
        });
    };
}
export const loadCreatures = createCreatureLoader();
