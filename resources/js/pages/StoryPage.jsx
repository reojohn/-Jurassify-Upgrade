import { Head, Link } from '@inertiajs/react';
import { useEffect, useMemo, useState } from 'react';
import { ArrowLeft, ArrowRight, BookOpenText, Compass, Sparkles } from 'lucide-react';
import StickyHeader, { PageBack } from '@/components/StickyHeader';
import FooterSection from '@/components/FooterSection';
import { SectionHeading } from '@/components/DesignSystem';

const chapters = [
    {
        id: 'chapter-01',
        title: 'A Peaceful World',
        short: 'Peaceful World',
        text: 'Millions of years ago, the Earth was ruled by dinosaurs. Giant Brachiosaurus grazed the forests, while Tyrannosaurus Rex roamed the plains. Rivers sparkled under the golden sun, and the skies were filled with pterosaurs.',
        quote: 'A living world filled with giants, sunlight, and wonder.',
        img: '/optimized/section1.webp',
    },
    {
        id: 'chapter-02',
        title: 'Signs of Change',
        short: 'Signs of Change',
        text: 'The world was about to change. Volcanoes rumbled, spilling ash. The air grew thick, the earth trembled, and storms swept the lands. Even the strongest dinosaurs felt unease.',
        quote: 'The first warnings arrived in fire, thunder, and ash.',
        img: '/optimized/section2.webp',
    },
    {
        id: 'chapter-03',
        title: 'The Cataclysm',
        short: 'The Cataclysm',
        text: 'A blazing meteor struck the Earth, igniting fires, creating dust clouds that blocked the sun. Plants withered, rivers dried, and temperatures dropped. Dinosaurs struggled to survive.',
        quote: 'In a single moment, the familiar world was shattered.',
        img: '/optimized/section3.webp',
    },
    {
        id: 'chapter-04',
        title: 'The Silent World',
        short: 'Silent World',
        text: 'Weeks turned to months. The vibrant world grew quiet. The roars of T-Rex, the flutter of pterosaurs, and the footsteps of Brachiosaurus all faded. A new world awaited, but their story lived on.',
        quote: 'Silence became the final echo of an ancient age.',
        img: '/optimized/section4.webp',
    },
    {
        id: 'chapter-05',
        title: 'Epilogue',
        short: 'Epilogue',
        text: 'Though vanished, dinosaurs shaped the Earth forever. Scientists would uncover their secrets, and their memory would inspire awe for millions of years to come.',
        quote: 'Their world ended, but their story never truly disappeared.',
        img: '/optimized/section5.webp',
    },
];

export default function StoryPage() {
    const [activeChapter, setActiveChapter] = useState(chapters[0].id);
    const currentIndex = useMemo(() => chapters.findIndex(chapter => chapter.id === activeChapter), [activeChapter]);
    const currentChapter = chapters[Math.max(currentIndex, 0)] ?? chapters[0];

    useEffect(() => {
        const nodes = Array.from(document.querySelectorAll('[data-story-chapter]'));
        if (typeof IntersectionObserver === 'undefined') return;
        const observer = new IntersectionObserver(entries => {
            const visible = entries
                .filter(entry => entry.isIntersecting)
                .sort((a, b) => b.intersectionRatio - a.intersectionRatio)[0];
            if (visible?.target?.id) {
                setActiveChapter(visible.target.id);
            }
        }, {
            rootMargin: '-18% 0px -35% 0px',
            threshold: [0.2, 0.4, 0.65],
        });
        nodes.forEach(node => observer.observe(node));
        return () => observer.disconnect();
    }, []);

    const jumpTo = (chapterId) => {
        setActiveChapter(chapterId);
        document.getElementById(chapterId)?.scrollIntoView({ behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start' });
    };

    return (
        <div className="jurassify-performance j-site">
            <Head title="Echoes of a Lost Age" />
            <StickyHeader />
            <main id="main-content" className="j-container j-page">
                <PageBack />

                <section className="j-story-hero j-panel">
                    <div className="j-story-hero-copy">
                        <SectionHeading eyebrow="The illustrated archive / Story" title="Echoes of a Lost Age" page>
                            An immersive illustrated journey through wonder, collapse, silence, and memory — presented as a premium museum narrative that still preserves the original story.
                        </SectionHeading>
                        <div className="j-story-hero-meta">
                            <span className="j-chip"><BookOpenText size={14} aria-hidden="true" /> 5 story chapters</span>
                            <span className="j-chip"><Sparkles size={14} aria-hidden="true" /> Immersive reading mode</span>
                            <span className="j-chip"><Compass size={14} aria-hidden="true" /> Scroll or jump between chapters</span>
                        </div>
                        <div className="j-story-hero-actions">
                            <button type="button" className="j-btn j-btn-primary" onClick={() => jumpTo(chapters[0].id)}>Begin the journey <ArrowRight size={17} aria-hidden="true" /></button>
                            <Link href="/dinogallery" className="j-btn j-btn-soft">Open the creature gallery</Link>
                        </div>
                    </div>
                    <div className="j-story-hero-art" aria-hidden="true">
                        <img src="/optimized/editorial/hero.webp" alt="" loading="eager" decoding="async" />
                        <div className="j-story-hero-overlay" />
                        <div className="j-story-hero-caption">
                            <small>Now reading</small>
                            <strong>{currentChapter.title}</strong>
                            <span>Chapter {String(currentIndex + 1).padStart(2, '0')} of {chapters.length}</span>
                        </div>
                    </div>
                </section>

                <section className="j-story-layout">
                    <aside className="j-story-sidebar">
                        <div className="j-panel j-story-sidebar-card">
                            <p className="j-kicker">Story navigator</p>
                            <h2 className="j-section-title">Follow the illustrated timeline.</h2>
                            <p className="j-muted">Select a chapter to jump instantly. The active chapter updates automatically while you read.</p>
                            <div className="j-story-progress" aria-label="Story progress">
                                <div className="j-story-progress-bar"><span style={{ width: `${((currentIndex + 1) / chapters.length) * 100}%` }} /></div>
                                <strong>{String(currentIndex + 1).padStart(2, '0')} / {String(chapters.length).padStart(2, '0')}</strong>
                            </div>
                            <nav className="j-story-nav" aria-label="Story chapters">
                                {chapters.map((chapter, index) => (
                                    <button
                                        key={chapter.id}
                                        type="button"
                                        className={`j-story-nav-item${activeChapter === chapter.id ? ' is-active' : ''}`}
                                        onClick={() => jumpTo(chapter.id)}
                                        aria-current={activeChapter === chapter.id ? 'step' : undefined}
                                    >
                                        <span>{String(index + 1).padStart(2, '0')}</span>
                                        <strong>{chapter.short}</strong>
                                    </button>
                                ))}
                            </nav>
                        </div>
                    </aside>

                    <div className="j-story-chapters">
                        {chapters.map((chapter, index) => (
                            <article
                                key={chapter.id}
                                id={chapter.id}
                                data-story-chapter
                                className={`j-panel j-story-chapter${activeChapter === chapter.id ? ' is-active' : ''}${index % 2 === 1 ? ' j-story-chapter-alt' : ''}`}
                            >
                                <div className="j-story-chapter-copy">
                                    <p className="j-kicker">Chapter {String(index + 1).padStart(2, '0')}</p>
                                    <h2 className="j-story-chapter-title">{chapter.title}</h2>
                                    <p className="j-story-chapter-text">{chapter.text}</p>
                                    <blockquote className="j-story-quote">“{chapter.quote}”</blockquote>
                                    <div className="j-story-chapter-actions">
                                        {index > 0 ? <button type="button" className="j-btn j-btn-soft" onClick={() => jumpTo(chapters[index - 1].id)}><ArrowLeft size={16} aria-hidden="true" /> Previous</button> : <span />}
                                        {index < chapters.length - 1 ? <button type="button" className="j-btn j-btn-primary" onClick={() => jumpTo(chapters[index + 1].id)}>Next chapter <ArrowRight size={16} aria-hidden="true" /></button> : <Link href="/dinogallery" className="j-btn j-btn-primary">Continue to creature gallery <ArrowRight size={16} aria-hidden="true" /></Link>}
                                    </div>
                                </div>
                                <div className="j-story-chapter-art">
                                    <img src={chapter.img} alt={chapter.title} loading="lazy" decoding="async" />
                                    <div className="j-story-art-label">
                                        <small>Scene study</small>
                                        <strong>{chapter.title}</strong>
                                    </div>
                                </div>
                            </article>
                        ))}
                    </div>
                </section>
            </main>
            <FooterSection />
        </div>
    );
}
