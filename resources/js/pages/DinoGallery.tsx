import {Head,Link,usePage} from '@inertiajs/react';
import {useDeferredValue,useEffect,useMemo,useState} from 'react';
import {ArrowUpRight,Heart} from 'lucide-react';
import StickyHeader,{PageBack} from '@/components/StickyHeader';
import FooterSection from '@/components/FooterSection';
import CreatureFilters from '@/components/CreatureFilters';
import {useCreatures} from '@/hooks/useCreatures';
import {useExplorer} from '@/hooks/useExplorer';
import {filterCreatures,filtersFromUrl,defaultFilters} from '@/lib/exploration';
import {galleryImage,detailImage} from '@/lib/creature-covers';
export default function DinoGallery(){
 const url=usePage().url;const [filters,setFilters]=useState(()=>filtersFromUrl(url));useEffect(()=>{setFilters(filtersFromUrl(url));},[url]);
 const {data,loading,error}=useCreatures();const {entries,toggleFavorite,storageError}=useExplorer();const [onlySaved,setOnlySaved]=useState(false);const [limit,setLimit]=useState(24);
 const saved=useMemo(()=>new Set(entries.filter(e=>e.favorite).map(e=>String(e.dinoId)==='33'?'79':String(e.dinoId))),[entries]);
 const deferredQuery=useDeferredValue(filters.query);
 const results=useMemo(()=>filterCreatures(data,{...filters,query:deferredQuery},onlySaved?saved:undefined),[data,filters.era,filters.category,filters.diet,filters.sort,deferredQuery,onlySaved,saved]);const featured=results[0];
 useEffect(()=>setLimit(24),[deferredQuery,filters.era,filters.category,filters.diet,filters.sort,onlySaved]);
 return <div className="j-site jurassify-performance j-gallery-page"><Head title="Creature Encyclopedia"/><StickyHeader/><main id="main-content" className="j-container j-page"><PageBack/>
 <section className="j-panel j-page-hero"><div className="j-page-hero-copy"><p className="j-kicker">The prehistoric archive / 01</p><h1 className="j-title">Creature Encyclopedia</h1><p className="j-muted mt-3">Explore prehistoric life, compare classifications and discover the evidence behind each record.</p><div className="j-page-hero-meta"><span className="j-chip">80 original records</span><span className="j-chip">Account-free exploration</span></div></div><div className="j-page-hero-art j-gallery-banner-art"><img src="/optimized/editorial/era-jurassic.webp" alt="Illustrated Jurassic landscape" decoding="async"/></div></section>
 <div className="mt-6"><CreatureFilters value={filters} onChange={setFilters}/></div><div className="j-six-resultbar"><p role="status" className="j-muted">{loading?'Loading archive…':error||`${results.length} matching entries`}</p><button className="j-btn" aria-pressed={onlySaved} onClick={()=>setOnlySaved(v=>!v)}><Heart size={16}/> {onlySaved?'Showing favorites':'Favorites only'}</button></div>
 {storageError&&<p role="alert" className="j-muted">{storageError}</p>}
 {featured&&<section className="j-panel j-gallery-spotlight"><div className="j-gallery-spotlight-copy"><p className="j-kicker">Archive spotlight</p><h2 className="j-section-title">{featured.name}</h2><p className="j-muted">{featured.period} · {featured.category} · {featured.diet}</p><Link href={`/creatures/${featured.id}?from=Encyclopedia`} className="j-btn j-btn-primary self-start">Open specimen profile <ArrowUpRight size={17}/></Link></div><div className="j-gallery-spotlight-art j-gallery-banner-art"><img src={detailImage(featured.image)} alt={featured.name} decoding="async"/></div></section>}
 <div className="j-gallery-grid j-gallery-grid-premium mt-6">{results.slice(0,limit).map(d=>{const existing=entries.find(e=>e.favorite&&e.dinoId===d._id);const legacySaved=d.id===79&&entries.some(e=>e.favorite&&e.dinoId==='33');return <article key={d._id} className="j-panel j-creature-card j-creature-card-premium"><Link href={`/creatures/${d.id}?from=Encyclopedia`} className="j-creature-open"><div className="j-creature-image-wrap"><img className="j-creature-image" src={galleryImage(d.image)} alt={d.name} loading="lazy" decoding="async"/><span className="j-creature-badge">{d.category}</span></div><div className="j-creature-info"><p className="j-kicker">{d.period}</p><h2>{d.name}</h2><p className="j-muted text-xs mt-2">{d.diet} · {d.classification}</p><span className="j-six-review">{d.reviewStatus}</span></div></Link><div className="j-card-action"><button className="j-btn w-full" aria-pressed={!!existing} onClick={()=>toggleFavorite(existing||{dinoId:d._id,dinoName:d.name,image:d.image})}><Heart size={16} fill={existing?'currentColor':'none'}/>{existing?'Saved':'Save to collection'}</button>{legacySaved&&<Link href="/creatures/33" className="j-page-home text-xs">Also saved in legacy record</Link>}</div></article>;})}</div>
 {!loading&&!error&&!results.length&&<div className="j-panel p-6 mt-4"><h2>No matching creatures</h2><p className="j-muted">Try a different name or reset the filters.</p><button className="j-btn mt-3" onClick={()=>{setFilters({...defaultFilters});setOnlySaved(false);}}>Reset all</button></div>}
 {results.length>limit&&<div className="j-six-more"><button className="j-btn j-btn-primary" onClick={()=>setLimit(n=>n+24)}>Load more · {results.length-limit} remaining</button></div>}
 <p className="j-muted text-xs mt-6">The archive preserves 80 original IDs. One duplicate Suchomimus record is consolidated in browsing; the unidentified Sinaspider entry is labeled unconfirmed. Provisional records are not fully fact-checked.</p></main><FooterSection/></div>;
}
