// Public routes only. No authentication or server-side API calls.
const pages = new Map([
    ['/', 'home'], ['/timeline', 'timeline'], ['/atlas', 'atlas'],
    ['/dinogallery', 'gallery'], ['/story', 'story'], ['/explorer', 'explorer'],
    ['/lab', 'lab'],
]);
export function resolveRoute(url) {
    const path = new URL(url, 'https://jurassify.local').pathname.replace(/\/+$/, '') || '/';
    const creature = /^\/creatures\/(\d+)$/.exec(path);
    if (creature) return { page: 'creature', id: creature[1] };
    if (path === '/dashboard' || path === '/profile' || /^\/settings(?:\/[^/]+)?$/.test(path)) return { redirect: '/explorer' };
    if (/^\/(?:login|register|forgot-password|confirm-password|verify-email)$/.test(path) || /^\/reset-password\/[^/]+$/.test(path)) return { redirect: '/' };
    return { page: pages.get(path) || 'missing' };
}
