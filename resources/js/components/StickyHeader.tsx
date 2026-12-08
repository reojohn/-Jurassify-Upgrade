import { Link, usePage } from '@inertiajs/react';
import { ArrowLeft, BookOpen, Compass, Heart, Home, Images, Clock, Moon, Sun, FlaskConical } from 'lucide-react';
import { GiDinosaurBones } from 'react-icons/gi';
import { useEffect, useRef } from 'react';
import { useExplorer } from '@/hooks/useExplorer';
import { useTheme } from '@/components/ThemeProvider';

let lastPage: string | undefined;
let previousPage: string | undefined;
const isPublicPage = (url: URL) => url.origin === window.location.origin && (['/', '/story', '/dinogallery', '/explorer', '/timeline', '/atlas', '/lab'].includes(url.pathname) || /^\/creatures\/\d+$/.test(url.pathname));

// Back stays inside Jurassify. Direct visits and browsers without the Navigation API
// return to the home page rather than potentially leaving the website.
export function goBack() {
    const nav = (window as Window & { navigation?: { currentEntry?: { index: number }; entries: () => { index: number; url: string | null }[]; canGoBack: boolean } }).navigation;
    const previous = nav?.entries().find(entry => entry.index === (nav.currentEntry?.index ?? 0) - 1);
    if (nav?.canGoBack && previous?.url && isPublicPage(new URL(previous.url))) {
        window.history.back();
    } else if (!nav && previousPage && previousPage !== lastPage && isPublicPage(new URL(previousPage, window.location.origin))) {
        window.location.assign(previousPage);
    } else if (!nav && document.referrer && document.referrer !== window.location.href && isPublicPage(new URL(document.referrer))) {
        window.location.assign(document.referrer);
    } else if (window.location.pathname !== '/') {
        window.location.assign('/');
    } else if (window.location.hash) {
        window.location.assign('/');
    } else {
        window.scrollTo({ top: 0, behavior: 'auto' });
    }
}

export function PageBack() {
    return <div className="j-page-back"><button className="j-btn j-back" type="button" onClick={goBack}><ArrowLeft size={18} aria-hidden="true"/> Back</button><Link href="/" className="j-page-home">Home</Link></div>;
}

export default function StickyHeader() {
    const header = useRef<HTMLElement>(null);
    const { entries } = useExplorer();
    const { theme, toggleTheme } = useTheme();
    const url = usePage().url;
    const path = url.split(/[?#]/)[0];
    useEffect(() => { if (lastPage !== url) { previousPage = lastPage; lastPage = url; } }, [url]);
    useEffect(() => {
        const node = header.current;
        if (!node) return;
        const sync = () => document.documentElement.style.setProperty('--j-live-nav-height', `${Math.ceil(node.getBoundingClientRect().height)}px`);
        sync();
        const observer = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(sync);
        observer?.observe(node);
        if (!observer) window.addEventListener('resize', sync);
        return () => { observer?.disconnect(); window.removeEventListener('resize', sync); document.documentElement.style.removeProperty('--j-live-nav-height'); };
    }, []);
    const count = entries.filter(entry => entry.favorite).length;
    const current = (href: string) => path === href ? 'page' as const : undefined;
    return <header ref={header} className="j-nav j-nav-open">
        <a href="#main-content" className="j-btn j-skip">Skip to content</a>
        <div className="j-container j-nav-inner j-open-inner">
            <Link href="/" className="j-brand" aria-label="Jurassify home"><span className="j-brand-mark"><GiDinosaurBones size={25} aria-hidden="true"/></span><span><strong>JURASSIFY</strong><small>The prehistoric archive</small></span></Link>
            <nav className="j-open-links" aria-label="Main navigation">
                <Link href="/" className="j-open-link" aria-current={current('/')}><Home size={17} aria-hidden="true"/><span>Home</span></Link>
                <Link href="/timeline" className="j-open-link" aria-current={current('/timeline')}><Clock size={17} aria-hidden="true"/><span>Timeline</span></Link><Link href="/atlas" className="j-open-link" aria-current={current('/atlas')}><Compass size={17} aria-hidden="true"/><span>Atlas</span></Link>
                <Link href="/dinogallery" className="j-open-link" aria-current={path.startsWith('/creatures/')?'page':current('/dinogallery')}><Images size={17} aria-hidden="true"/><span>Encyclopedia</span></Link>
                <Link href="/story" className="j-open-link" aria-current={current('/story')}><BookOpen size={17} aria-hidden="true"/><span>Story</span></Link>
                <Link href="/lab" className="j-open-link" aria-current={current('/lab')}><FlaskConical size={17} aria-hidden="true"/><span>Discovery Lab</span></Link>
            </nav>
            <div className="j-open-actions">
                <button type="button" className="j-btn j-back" onClick={goBack} title="Return to the previous page" aria-label="Back"><ArrowLeft size={17} aria-hidden="true"/><span className="j-nav-back-label">Back</span></button>
                <button type="button" className="j-btn j-theme-toggle" aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`} onClick={toggleTheme}>{theme === 'dark' ? <Sun size={19}/> : <Moon size={19}/>}</button>
                <Link href="/explorer" className="j-btn j-btn-primary j-open-collection" aria-label={`Explorer Hub, ${count} favorites`} aria-current={current('/explorer')}><Heart size={17} aria-hidden="true"/><span>Explorer Hub</span><span className="j-count">{count}</span></Link>
            </div>
        </div>
    </header>;
}
