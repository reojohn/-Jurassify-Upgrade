import { Link } from '@inertiajs/react';
import { ArrowUpRight, BookOpen, Compass, Heart, Images } from 'lucide-react';

const exhibits = [
    { title: 'Creature archive', text: 'Meet the creatures of the ancient world through cleaner museum-style records.', href: '/dinogallery', icon: Images, num: '01' },
    { title: 'Discovery atlas', text: 'Explore approximate fossil regions on a modern interactive map.', href: '/atlas', icon: Compass, num: '02' },
    { title: 'Echoes of a Lost Age', text: 'Read the illustrated prehistoric story in an immersive chapter-based experience.', href: '/story', icon: BookOpen, num: '03' },
    { title: 'Your field journal', text: 'Save favorites and write notes locally — no account required.', href: '/explorer', icon: Heart, num: '04' },
];

export default function FeaturesSection() {
    const lead = exhibits[0];
    const secondary = exhibits.slice(1);
    const LeadIcon = lead.icon;

    return (
        <section id="features-section" className="j-container j-section j-experience-section">
            <div className="j-editorial-heading">
                <div>
                    <p className="j-kicker">Choose your expedition</p>
                    <h2 className="j-section-title">A world worth exploring.</h2>
                </div>
                <p className="j-muted">A more editorial way into Jurassify — begin with the archive, dive into the atlas, follow the story, or build your own field journal.</p>
            </div>

            <div className="j-premium-experience-grid">
                <Link href={lead.href} className="j-premium-feature-main j-panel">
                    <div className="j-premium-feature-head">
                        <span className="j-icon-tile"><LeadIcon size={22} aria-hidden="true" /></span>
                        <span className="j-premium-feature-num">{lead.num}</span>
                    </div>
                    <div className="j-premium-feature-copy">
                        <p className="j-kicker">Signature path</p>
                        <h3>{lead.title}</h3>
                        <p className="j-muted">{lead.text}</p>
                    </div>
                    <div className="j-premium-feature-foot">
                        <span>Enter the archive</span>
                        <ArrowUpRight size={20} aria-hidden="true" />
                    </div>
                </Link>

                <div className="j-premium-feature-stack">
                    {secondary.map(item => {
                        const Icon = item.icon;
                        const content = (
                            <>
                                <div className="j-premium-feature-head">
                                    <span className="j-icon-tile"><Icon size={20} aria-hidden="true" /></span>
                                    <span className="j-premium-feature-num">{item.num}</span>
                                </div>
                                <div className="j-premium-feature-copy">
                                    <h3>{item.title}</h3>
                                    <p className="j-muted">{item.text}</p>
                                </div>
                                <div className="j-premium-feature-foot">
                                    <span>Open</span>
                                    <ArrowUpRight size={18} aria-hidden="true" />
                                </div>
                            </>
                        );

                        return item.href.includes('#') ? (
                            <a key={item.num} className="j-premium-feature-card j-panel" href={item.href}>{content}</a>
                        ) : (
                            <Link key={item.num} className="j-premium-feature-card j-panel" href={item.href}>{content}</Link>
                        );
                    })}
                </div>
            </div>
        </section>
    );
}
