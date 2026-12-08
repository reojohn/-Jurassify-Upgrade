import '../../css/app.css';
import '../../css/jurassify-design.css';
import { lazy, Suspense, useEffect } from 'react';
import { createRoot } from 'react-dom/client';
import { ThemeProvider } from '@/components/ThemeProvider';
import { ExplorerProvider } from '@/hooks/useExplorer';
import { Link, router, usePage } from './navigation';
import { resolveRoute } from './routes.mjs';

const Home = lazy(() => import('@/pages/Home'));
const Timeline = lazy(() => import('@/pages/GeologicalTimeline'));
const Atlas = lazy(() => import('@/pages/DiscoveryAtlas'));
const Gallery = lazy(() => import('@/pages/DinoGallery'));
const Story = lazy(() => import('@/pages/StoryPage.jsx'));
const Explorer = lazy(() => import('@/pages/dashboard'));
const Lab = lazy(() => import('@/pages/DiscoveryLab'));
const Creature = lazy(() => import('@/pages/CreatureProfile'));

function PublicApp() {
    const { url } = usePage();
    const route = resolveRoute(url);
    useEffect(() => { if (route.redirect) router.visit(route.redirect, true); }, [route.redirect]);
    if (route.redirect) return null;
    switch (route.page) {
        case 'home': return <Home />;
        case 'timeline': return <Timeline />;
        case 'atlas': return <Atlas />;
        case 'gallery': return <Gallery />;
        case 'story': return <Story />;
        case 'explorer': return <Explorer />;
        case 'lab': return <Lab aiEnabled={false} />;
        case 'creature': return <Creature id={route.id!} />;
        default: return <main className="j-site j-container j-page"><h1>Page not found</h1><Link href="/">Return to Jurassify</Link></main>;
    }
}
createRoot(document.getElementById('app')!).render(
    <ThemeProvider><ExplorerProvider>
        <Suspense fallback={<main className="j-site j-container j-page" role="status">Loading the archive…</main>}>
            <PublicApp />
        </Suspense>
    </ExplorerProvider></ThemeProvider>
);
