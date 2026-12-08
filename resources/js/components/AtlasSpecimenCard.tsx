import { Link } from '@inertiajs/react';
import { ArrowLeft, ArrowRight, ArrowUpRight, Heart, MapPin, NotebookPen, X } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { useExplorer } from '@/hooks/useExplorer';
import { detailImage } from '@/lib/creature-covers';
import { NOTE_LIMIT } from '@/lib/explorer-collection';
import type { DiscoverySource } from '@/lib/explorer-progress';
import { hasRegionalLocation, type Creature } from '@/lib/exploration';

function Specimen({ creature: d, onLocate, source }: { creature: Creature; onLocate: (d: Creature) => void; source: DiscoverySource }) {
    const { entries, toggleFavorite, saveNote, storageError, discover } = useExplorer();
    useEffect(() => { discover(d._id, source); }, [d._id, source, discover]);
    const ref = { dinoId: d._id, dinoName: d.name, image: d.image };
    const entry = entries.find(e => e.dinoId === d._id);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState('');
    const facts = [ ['Period', d.period], ['Category', d.category], ['Diet', d.diet], ['Estimated length', d.lengthM == null ? 'Not verified yet' : `${d.lengthM} m`] ];
    return <>
        <div className="j-atlas-specimen-grid">
            <figure className="j-atlas-specimen-art">
                <img src={detailImage(d.image)} alt={`Illustration of ${d.name}`} decoding="async" onError={e => { if (!e.currentTarget.src.endsWith('/optimized/marker-placeholder.webp')) e.currentTarget.src = '/optimized/marker-placeholder.webp'; }} />
                <figcaption>Illustrated field record · {String(d.id).padStart(3, '0')}</figcaption>
            </figure>
            <div className="j-atlas-specimen-copy">
                <p className="j-kicker">Specimen / {String(d.id).padStart(3, '0')}</p>
                <h2 id="atlas-specimen-title" className="j-atlas-specimen-title">{d.name}</h2>
                {d.scientificName && <p className="j-muted italic">{d.scientificName}</p>}
                <span className="j-chip self-start">{d.reviewStatus}</span>
                <p className="j-atlas-specimen-description">{d.description}</p>
                <dl className="j-atlas-specimen-facts">{facts.map(([name, value]) => <div key={name}><dt>{name}</dt><dd>{value}</dd></div>)}</dl>
                <div className="j-atlas-specimen-location"><MapPin size={20} aria-hidden="true"/><div><strong>{d.region || 'Unverified original location'}</strong><p>{hasRegionalLocation(d) ? 'Approximate fossil region, not an exact excavation site.' : 'Provisional location; may be inaccurate.'}</p></div></div>
            </div>
        </div>
        <div className="j-atlas-specimen-actions">
            <button type="button" className="j-btn" aria-pressed={Boolean(entry?.favorite)} onClick={() => toggleFavorite(ref)}><Heart size={17} fill={entry?.favorite ? 'currentColor' : 'none'}/>{entry?.favorite ? 'Saved · Remove' : 'Save favorite'}</button>
            <button type="button" className="j-btn" onClick={() => {setDraft(entry?.note || '');setEditing(true);}}><NotebookPen size={17}/>{entry?.note ? 'Edit note' : 'Write note'}</button>
            <button type="button" className="j-btn" disabled={source!=='Atlas'&&!hasRegionalLocation(d)} onClick={() => onLocate(d)}><MapPin size={17}/> Zoom to region</button>
            <Link href={`/creatures/${d.id}?from=${encodeURIComponent(source)}`} className="j-btn j-btn-primary">Full creature profile <ArrowUpRight size={17}/></Link>
        </div>
        {editing ? <div className="j-atlas-note"><label htmlFor="atlas-specimen-note">Research note</label><textarea id="atlas-specimen-note" className="j-input" rows={4} maxLength={NOTE_LIMIT} value={draft} onChange={e => setDraft(e.target.value)}/><div className="flex flex-wrap gap-2"><button type="button" className="j-btn j-btn-primary" onClick={() => {saveNote(ref, draft);setEditing(false);}}>Save note</button><button type="button" className="j-btn" onClick={() => setEditing(false)}>Cancel</button></div></div> : entry?.note && <div className="j-atlas-note"><p className="j-kicker">Your field note</p><p className="whitespace-pre-wrap break-words">{entry.note}</p></div>}
        <p className="j-atlas-specimen-storage" role="status">{storageError || 'Favorites and notes stay in this browser. No account required.'}</p>
    </>;
}

export default function AtlasSpecimenCard({ group, onClose, onLocate, source = 'Atlas' }: { group: Creature[]; onClose: () => void; onLocate: (d: Creature) => void; source?: DiscoverySource }) {
    const closeButton = useRef<HTMLButtonElement>(null);
    const previousFocus = useRef<HTMLElement | null>(null);
    const [index, setIndex] = useState(0);
    const scroll = useRef<HTMLDivElement>(null);
    useEffect(() => { scroll.current?.scrollTo({top:0, behavior:"auto"}); }, [index]);
    const creature = group[index] ?? group[0];
    if (!creature) return null;
    return <Dialog.Root open onOpenChange={open => { if (!open) onClose(); }}>
      <Dialog.Portal>
        <Dialog.Overlay className="j-specimen-overlay"/>
        <Dialog.Content className="j-atlas-specimen-dialog j-specimen-sheet" aria-describedby="atlas-specimen-description"
            onOpenAutoFocus={e => { e.preventDefault(); previousFocus.current = document.activeElement instanceof HTMLElement ? document.activeElement : null; closeButton.current?.focus({preventScroll:true}); }}
            onCloseAutoFocus={e => { e.preventDefault(); if (previousFocus.current?.isConnected) previousFocus.current.focus({preventScroll:true}); }}
            onEscapeKeyDown={e => { e.stopPropagation(); }}>
        <Dialog.Title className="sr-only">{creature.name} — specimen details</Dialog.Title>
        <Dialog.Description id="atlas-specimen-description" className="sr-only">Read the selected creature's field record, save favorites and write notes.</Dialog.Description>
        <div className="j-atlas-specimen-header"><div><p className="j-kicker">{source} · Field record</p><p className="j-muted text-xs">{group.length > 1 ? `${index + 1} of ${group.length} nearby specimens` : 'Selected specimen'}</p></div><Dialog.Close asChild><button ref={closeButton} type="button" className="j-btn" aria-label="Close specimen card"><X size={19}/> Close</button></Dialog.Close></div>
        <div className="j-specimen-scroll" ref={scroll}>
        {group.length > 1 && <div className="j-atlas-specimen-picker"><button type="button" className="j-btn" aria-label="Previous specimen" disabled={index===0} onClick={() => setIndex(i=>i-1)}><ArrowLeft size={18}/></button><div><label htmlFor="atlas-specimen-select" className="sr-only">Choose nearby creature</label><select id="atlas-specimen-select" className="j-input" value={index} onChange={e=>setIndex(Number(e.target.value))}>{group.map((d,i)=><option key={d.id} value={i}>{d.name}</option>)}</select></div><button type="button" className="j-btn" aria-label="Next specimen" disabled={index===group.length-1} onClick={() => setIndex(i=>i+1)}><ArrowRight size={18}/></button></div>}
        <Specimen key={creature.id} creature={creature} onLocate={onLocate} source={source}/>
        </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>;
}
