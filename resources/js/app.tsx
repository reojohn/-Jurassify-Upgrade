import '../css/app.css';
import '../css/jurassify-design.css';
import './bootstrap';
import { createInertiaApp } from '@inertiajs/react';
import { resolvePageComponent } from 'laravel-vite-plugin/inertia-helpers';
import { createRoot } from 'react-dom/client';
import { ExplorerProvider } from '@/hooks/useExplorer';
import { ThemeProvider } from '@/components/ThemeProvider';

// Explicit public page allowlist: obsolete authentication pages are not bundled.
const pages = import.meta.glob(['./pages/Home.tsx', './pages/StoryPage.jsx', './pages/DinoGallery.tsx', './pages/dashboard.tsx', './pages/GeologicalTimeline.tsx', './pages/DiscoveryAtlas.tsx', './pages/CreatureProfile.tsx', './pages/DiscoveryLab.tsx']);
createInertiaApp({
    title: (title) => `${title} - Jurassify`,
    resolve: (name) => resolvePageComponent(pages[`./pages/${name}.tsx`] ? `./pages/${name}.tsx` : `./pages/${name}.jsx`, pages),
    setup({ el, App, props }) {
        createRoot(el).render(<ThemeProvider><ExplorerProvider><App {...props} /></ExplorerProvider></ThemeProvider>);
    },
    progress: { color: '#C69B52' },
});
