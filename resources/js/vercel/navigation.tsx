import { forwardRef, useEffect, useSyncExternalStore, type AnchorHTMLAttributes } from 'react';

const navigationEvent = 'jurassify:navigate';
function subscribe(callback: () => void) {
    window.addEventListener('popstate', callback);
    window.addEventListener(navigationEvent, callback);
    return () => {
        window.removeEventListener('popstate', callback);
        window.removeEventListener(navigationEvent, callback);
    };
}
function snapshot() { return window.location.pathname + window.location.search; }
export function usePage() { return { url: useSyncExternalStore(subscribe, snapshot) }; }

function visit(href: string, replace = false) {
    const target = new URL(href, window.location.href);
    if (target.origin !== window.location.origin) { window.location.assign(target.href); return; }
    if (target.href === window.location.href) return;
    window.history[replace ? 'replaceState' : 'pushState'](null, '', target.href);
    window.dispatchEvent(new Event(navigationEvent));
    if (!target.hash) window.scrollTo(0, 0);
    else requestAnimationFrame(() => document.getElementById(decodeURIComponent(target.hash.slice(1)))?.scrollIntoView());
}
export const router = { visit };
type Props = AnchorHTMLAttributes<HTMLAnchorElement> & { href: string };
// Only public GET navigation is required by the eight active pages.
export const Link = forwardRef<HTMLAnchorElement, Props>(function Link({ href, onClick, target, ...props }, ref) {
    return <a {...props} href={href} target={target} ref={ref} onClick={event => {
        onClick?.(event);
        if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || (target && target !== '_self') || props.download != null) return;
        const url = new URL(href, window.location.href);
        if (url.origin !== window.location.origin || href.startsWith('#')) return;
        event.preventDefault(); visit(href);
    }} />;
});
export function Head({ title }: { title: string }) {
    useEffect(() => { document.title = title === 'Jurassify' ? 'Jurassify — The prehistoric archive' : `${title} - Jurassify`; }, [title]);
    return null;
}
