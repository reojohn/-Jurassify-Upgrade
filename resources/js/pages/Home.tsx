import { Head, Link, router } from '@inertiajs/react';
import { lazy, Suspense, useCallback, useState } from 'react';
import FeaturesSection from '@/components/FeaturesSection';
import HeroSection from '@/components/HeroSection';
import PitchIntroSection from '@/components/PitchIntroSection';
import { EraExhibits, DiscoveryInvitation } from '@/components/ExploreSections';
import FooterSection from '@/components/FooterSection';
import StickyHeader from '@/components/StickyHeader';
const VideoSplash = lazy(() => import('@/components/VideoSplash'));

export default function Home() {
    const [showSplash, setShowSplash] = useState(false);
    const handleMainAction = () => router.visit('/atlas');
    const handleVideoEnd = useCallback(() => setShowSplash(false), []);
    return <div className="jurassify-performance j-site antialiased">
        <Head title="Jurassify" />
        {showSplash && <Suspense fallback={<div className="fixed inset-0 z-[100] grid place-items-center bg-black text-white"><button onClick={handleVideoEnd}>Cancel loading intro</button></div>}><VideoSplash onVideoEnd={handleVideoEnd} /></Suspense>}
        <StickyHeader />
        <main id="main-content">
        <HeroSection onMainAction={handleMainAction} onPlayIntro={() => setShowSplash(true)} />
        <div className="j-container j-expedition-facts" aria-label="Archive overview"><div><strong>80</strong><span>Creature records</span></div><div><strong>03</strong><span>Mesozoic periods</span></div><div><strong>01</strong><span>Interactive atlas</span></div><div><strong>Free</strong><span>No account required</span></div></div>
        <EraExhibits />
        <FeaturesSection />
        <section className="j-container j-section"><div className="j-panel j-six-home-atlas"><div><p className="j-kicker">Discovery Lab / Interactive learning</p><h2 className="j-section-title">Think like a paleontologist.</h2><p className="j-muted mt-3">Compare ancient giants, test your knowledge, and earn milestones as you explore the archive.</p><Link href="/lab" className="j-btn j-btn-primary mt-4">Enter Discovery Lab →</Link></div><img src="/optimized/editorial/era-jurassic.webp" srcSet="/optimized/editorial/era-jurassic-600.webp 600w, /optimized/editorial/era-jurassic.webp 1000w" sizes="(max-width: 900px) 100vw, 42vw" width={1000} height={750} alt="Illustrated Jurassic landscape" loading="lazy" decoding="async"/></div></section>
        <PitchIntroSection />
        <section id="timeline" className="j-container j-section"><div className="j-panel j-six-home-atlas"><div><p className="j-kicker">Discovery atlas / Geographic archive</p><h2 className="j-section-title">Explore the world of fossils.</h2><p className="j-muted mt-3">Discover modern fossil regions, filter by creature type, and explore nearby records without loading a map on the homepage.</p><div className="flex flex-wrap gap-2 mt-4"><Link href="/atlas" className="j-btn j-btn-primary">Open discovery atlas →</Link><Link href="/timeline" className="j-btn">Travel through time</Link></div></div><img src="/optimized/editorial/era-cretaceous.webp" srcSet="/optimized/editorial/era-cretaceous-600.webp 600w, /optimized/editorial/era-cretaceous.webp 1000w" sizes="(max-width: 900px) 100vw, 42vw" width={1000} height={750} alt="Illustrated prehistoric landscape" loading="lazy"/></div></section>
        <DiscoveryInvitation />
        </main>
        <FooterSection />
    </div>;
}
