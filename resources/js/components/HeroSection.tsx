import { Link } from '@inertiajs/react';
import { ArrowDown, ArrowUpRight, Compass, Play } from 'lucide-react';
interface HeroSectionProps { onMainAction: () => void; onPlayIntro?: () => void; }
export default function HeroSection({ onMainAction, onPlayIntro }: HeroSectionProps) {
    return <section className="j-expedition-hero j-artwork" aria-labelledby="expedition-title">
        <img src="/optimized/editorial/hero.webp" srcSet="/optimized/editorial/hero-960.webp 960w, /optimized/editorial/hero.webp 1600w" sizes="100vw" width={1600} height={900} alt="" fetchPriority="high" decoding="async" className="j-expedition-media"/>
        <div className="j-expedition-shade"/>
        <div className="j-container j-expedition-inner">
            <div className="j-expedition-index"><span>J / 01</span><span className="j-expedition-line"/> THE DEEP TIME ARCHIVE</div>
            <div className="j-expedition-copy">
                <p className="j-expedition-eyebrow"><span/> AN EXPEDITION INTO THE MESOZOIC</p>
                <h1 id="expedition-title">Before<br/>our <em>time.</em></h1>
                <p className="j-expedition-lead">Enter Jurassify. Journey into ancient ecosystems, meet extraordinary creatures, and uncover a world that existed millions of years before us.</p>
                <div className="j-expedition-actions"><Link href="/dinogallery" className="j-btn j-btn-primary">Enter the archive <ArrowUpRight size={19} aria-hidden="true"/></Link><button type="button" className="j-btn j-btn-on-art" onClick={onMainAction}><Compass size={19} aria-hidden="true"/> Explore atlas</button></div>
                {onPlayIntro && <button className="j-expedition-film" type="button" onClick={onPlayIntro}><Play size={15} aria-hidden="true"/> Watch the cinematic intro</button>}
            </div>
            <div className="j-expedition-bottom"><div><span>01 / FIELD OBSERVATION</span><strong>Tyrannosaurus rex</strong><small>Artist's reconstruction · Late Cretaceous</small></div><a href="#eras" aria-label="Continue to geological eras"><ArrowDown size={22} aria-hidden="true"/> Discover the eras</a></div>
        </div>
    </section>;
}
