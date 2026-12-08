import { useEffect, useState } from 'react';
import { Heart, NotebookPen, ScrollText, X } from 'lucide-react';
import { useExplorer } from '@/hooks/useExplorer';
import { NOTE_LIMIT } from '@/lib/explorer-collection';
import { detailImage, fullImage } from '@/lib/creature-covers';
export interface Dino { _id: string; name: string; image: string; period: string; diet: string; description: string; type: string }
export default function DinoCards({ dino, onClose }: { dino: Dino; onClose: () => void }) {
    const { entries, toggleFavorite, saveNote, storageError } = useExplorer();
    const ref = { dinoId: dino._id, dinoName: dino.name, image: dino.image };
    const entry = entries.find(x => x.dinoId === dino._id);
    const [full, setFull] = useState(false);
    const [editing, setEditing] = useState(false);
    const [draft, setDraft] = useState(entry?.note || '');
    useEffect(() => {
        const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') { if (full) setFull(false); else onClose(); } };
        window.addEventListener('keydown', escape); return () => window.removeEventListener('keydown', escape);
    }, [onClose, full]);
    const action = 'j-btn j-btn-soft';
    return <article aria-label={`${dino.name} details`} className="relative max-h-[85vh] overflow-y-auto j-panel j-specimen-modal" onClick={e => e.stopPropagation()}>
        <button type="button" aria-label="Close creature details" onClick={onClose} className="absolute right-4 top-4 z-10 j-btn j-btn-on-art"><X size={17} aria-hidden="true" /></button>
        <div className="j-specimen-hero">
            <img src={detailImage(dino.image)} alt={dino.name} className="j-specimen-hero-image" decoding="async" />
            <div className="j-specimen-hero-overlay" />
            <div className="j-specimen-hero-copy">
                <span className="j-chip j-chip-on-art">{dino.period}</span>
                <h3 className="j-title mt-4">{dino.name}</h3>
                <p className="mt-3 text-sm text-[#e5e6d9]">{dino.period} · {dino.type} · {dino.diet}</p>
            </div>
        </div>
        <div className="p-5 sm:p-7">
            <button type="button" className="j-btn j-btn-soft mb-4" onClick={()=>setFull(true)}>View larger illustration</button>
            <div className="j-specimen-summary">
                <div className="j-panel p-4">
                    <p className="j-kicker mb-2">Archive summary</p>
                    <p className="text-sm leading-relaxed j-muted">{dino.description}</p>
                </div>
                <div className="j-panel p-4">
                    <p className="j-kicker mb-2">Classification</p>
                    <dl className="j-specimen-facts text-sm">
                        <div><dt>Period</dt><dd>{dino.period}</dd></div>
                        <div><dt>Type</dt><dd>{dino.type}</dd></div>
                        <div><dt>Diet</dt><dd>{dino.diet}</dd></div>
                    </dl>
                </div>
            </div>
            <div className="mt-5 flex flex-wrap gap-2">
                <button type="button" aria-pressed={Boolean(entry?.favorite)} className={`${action} ${entry?.favorite ? 'j-active' : ''}`} onClick={() => toggleFavorite(ref)}><Heart size={16} aria-hidden="true" />{entry?.favorite ? 'Remove favorite' : 'Add to favorites'}</button>
                <button type="button" className={action} onClick={() => { setDraft(entry?.note || ''); setEditing(true); }}><NotebookPen size={16} aria-hidden="true" />{entry?.note ? 'Edit note' : 'Add note'}</button>
            </div>
            {editing ? <div className="mt-4 space-y-2">
                <label htmlFor="creature-note" className="text-sm font-semibold">Research note</label>
                <textarea id="creature-note" autoFocus rows={5} maxLength={NOTE_LIMIT} value={draft} onChange={e => setDraft(e.target.value)} className="w-full j-input" />
                <div className="flex flex-wrap gap-2"><button type="button" className="j-btn j-btn-primary" onClick={() => { saveNote(ref, draft); setEditing(false); }}>Save note</button><button type="button" className={action} onClick={() => setEditing(false)}>Cancel</button></div>
            </div> : entry?.note && <div className="mt-4 j-panel p-4"><p className="j-kicker mb-2">Field note</p><p className="whitespace-pre-wrap break-words text-sm leading-relaxed text-[var(--j-ink)]"><ScrollText size={14} className="mr-2 inline-block align-[-2px]" aria-hidden="true" />{entry.note}</p></div>}
            <p className="mt-4 text-xs j-muted" role="status">{storageError || 'Favorites and notes are saved on this browser only.'}</p>
        </div>
        {full && <div className="fixed inset-0 z-[100] grid place-items-center bg-black/95 p-4" role="dialog" aria-modal="true" aria-label="Creature illustration" onClick={()=>setFull(false)}><img src={fullImage(dino.image)} alt={dino.name} className="max-h-[88vh] max-w-full object-contain rounded-lg" style={{background:"#253b2e"}}/><button type="button" autoFocus className="absolute right-4 top-4 j-btn j-btn-on-art" onClick={()=>setFull(false)}>Back to record</button></div>}
    </article>;
}
