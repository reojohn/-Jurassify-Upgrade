import { Link } from '@inertiajs/react';
import { ArrowRight, Bookmark, BookOpen, Compass, Heart, MapPin, NotebookPen } from 'lucide-react';
import { SectionHeading } from './DesignSystem';

const eras = [
    { name: 'Triassic', number: '01', age: '252–201 million years ago', subtitle: 'The beginnings', text: 'Discover the earliest dinosaurs and the strange life that emerged with them.', image: '/optimized/editorial/era-triassic.webp', specimen: 'Herrerasaurus' },
    { name: 'Jurassic', number: '02', age: '201–143 million years ago', subtitle: 'The age of giants', text: 'Meet towering herbivores, formidable hunters, and lush primeval ecosystems.', image: '/optimized/editorial/era-jurassic.webp', specimen: 'Allosaurus' },
    { name: 'Cretaceous', number: '03', age: '143–66 million years ago', subtitle: 'The final chapter', text: 'Explore the bold diversity of the final age of dinosaurs before extinction.', image: '/optimized/editorial/era-cretaceous.webp', specimen: 'Triceratops' },
];

export function EraExhibits() {
    return <section id="eras" className="j-container j-section j-era-exhibits">
        <div className="j-exhibit-heading">
            <SectionHeading eyebrow="Journey through deep time" title="Three ages. One extraordinary world.">Choose a geological period to explore its environments and evolutionary milestones.</SectionHeading>
            <Link href="/dinogallery" className="j-btn j-btn-soft">View all creatures <ArrowRight size={16} aria-hidden="true"/></Link>
        </div>
        <div className="j-era-grid">
            {eras.map(era => <Link key={era.name} href={`/timeline?era=${era.name}`} className="j-panel j-era-card">
                <div className="j-era-image"><img src={era.image} srcSet={`${era.image.replace('.webp','-600.webp')} 600w, ${era.image} 1000w`} sizes="(max-width: 760px) 100vw, 34vw" width={1000} height={750} alt={era.specimen} loading="lazy" decoding="async"/><span className="j-era-number">ERA / {era.number}</span><span className="j-era-specimen">Featured specimen · {era.specimen}</span></div>
                <div className="j-era-body"><p className="j-kicker">{era.subtitle}</p><h3>{era.name}</h3><p className="j-era-age">{era.age}</p><p className="j-muted">{era.text}</p><span className="j-exhibit-action">Explore the era <ArrowRight size={17} aria-hidden="true"/></span></div>
            </Link>)}
        </div>
    </section>;
}

export function DiscoveryInvitation() {
    return <section className="j-container j-section" id="field-journal">
        <div className="j-panel j-discovery-panel">
            <div className="j-discovery-copy">
                <span className="j-icon-tile"><Compass size={23} aria-hidden="true"/></span>
                <SectionHeading eyebrow="Your next discovery" title="Make the past your own.">Follow your curiosity, preserve the creatures that fascinate you, and turn every discovery into your personal field journal.</SectionHeading>
                <div className="j-discovery-benefits">
                    <span><Heart size={17} aria-hidden="true"/> Save favorite creatures</span>
                    <span><NotebookPen size={17} aria-hidden="true"/> Write your own notes</span>
                    <span><Bookmark size={17} aria-hidden="true"/> Keep a collection backup</span>
                </div>
                <div className="j-discovery-actions"><Link href="/explorer" className="j-btn j-btn-primary">Open my collection <ArrowRight size={17} aria-hidden="true"/></Link><Link href="/dinogallery" className="j-btn j-btn-soft">Browse the archive</Link></div>
                <p className="j-muted text-xs mt-4">No account required. Your discoveries are saved in this browser.</p>
            </div>
            <div className="j-discovery-art" aria-hidden="true">
                <img src="/optimized/editorial/field-record.webp" srcSet="/optimized/editorial/field-record-600.webp 600w, /optimized/editorial/field-record.webp 1000w" sizes="(max-width: 760px) 100vw, 45vw" width={1000} height={750} alt="" loading="lazy" decoding="async"/>
                <div className="j-discovery-art-caption"><BookOpen size={23}/><span><small>FIELD RECORD</small><strong>Tyrannosaurus Rex</strong><span><MapPin size={13}/> Cretaceous archive</span></span></div>
            </div>
        </div>
    </section>;
}
