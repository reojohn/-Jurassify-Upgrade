import { emptyLearning, validateLearning, mergeLearning, type Learning } from './discovery-lab.ts';
import { validateCollection, type Collection } from './explorer-collection.ts';
import type { Creature } from './exploration.ts';

export const PROGRESS_KEY = 'jurassify:progress:v1';
export const sources = ['Encyclopedia','Timeline','Atlas','Explorer Hub','Creature profile','Discovery Lab'] as const;
export type DiscoverySource = typeof sources[number];
export type HistoryItem = { id: string; at: number; source: DiscoverySource };
export type EntryDates = { favoriteAt?: number; noteAt?: number };
export type Progress = { learning: Learning; discovered: Record<string,number>; history: HistoryItem[]; dates: Record<string,EntryDates>; preferences: { view: 'grid'|'list'; tracking: boolean } };
export const emptyProgress = (): Progress => ({learning:emptyLearning(),discovered:{},history:[],dates:{},preferences:{view:'grid',tracking:true}});
const validId = (x: unknown): x is string => typeof x==='string' && /^[1-9][0-9]{0,7}$/.test(x);
const validTime = (x: unknown): x is number => typeof x==='number' && Number.isSafeInteger(x) && x>0 && x<=8640000000000000;
const object = (v: unknown): v is Record<string,unknown> => !!v && typeof v==='object' && !Array.isArray(v);
// Phase 6 retains the duplicate legacy ID 33; unique exploration counts use 79.
export const canonicalId = (id: string) => id==='33'?'79':id;
export function validateProgress(raw: unknown): Progress {
    if(!object(raw)||!object(raw.discovered)||!object(raw.dates)||!Array.isArray(raw.history)||!object(raw.preferences)) throw new Error('Invalid exploration progress.');
    if(Object.keys(raw.discovered).length>1000||Object.keys(raw.dates).length>1000||raw.history.length>1000) throw new Error('Exploration backup exceeds record limit.');
    const out=emptyProgress();out.learning=validateLearning(raw.learning);
    for(const [id,at] of Object.entries(raw.discovered)){if(!validId(id)||!validTime(at))throw new Error('Invalid discovery record.');const key=canonicalId(id);out.discovered[key]=Math.min(out.discovered[key]??at,at);}
    for(const [id,dates] of Object.entries(raw.dates)){if(!validId(id)||!object(dates))throw new Error('Invalid journal date.');const next:EntryDates={};for(const k of ['favoriteAt','noteAt'] as const){const t=dates[k];if(t!==undefined){if(!validTime(t))throw new Error('Invalid journal date.');next[k]=t;}}out.dates[id]=next;}
    const recent=new Map<string,HistoryItem>();
    for(const h of raw.history){if(!object(h)||!validId(h.id)||!validTime(h.at)||!sources.includes(h.source as DiscoverySource))throw new Error('Invalid history record.');const id=canonicalId(h.id);if((recent.get(id)?.at??0)<h.at)recent.set(id,{id,at:h.at,source:h.source as DiscoverySource});}
    out.history=[...recent.values()].sort((a,b)=>b.at-a.at).slice(0,200);
    if(!['grid','list'].includes(String(raw.preferences.view))||typeof raw.preferences.tracking!=='boolean')throw new Error('Invalid preferences.');
    out.preferences={view:raw.preferences.view as 'grid'|'list',tracking:raw.preferences.tracking};return out;
}
export function recordDiscovery(p:Progress, id:string, source:DiscoverySource, at:number):Progress {
    if(!p.preferences.tracking||!validId(id)||!validTime(at))return p;
    id=canonicalId(id);const old=p.history.find(h=>h.id===id);
    // Avoid duplicate effect runs and rapid repeat writes for the same view.
    if(p.discovered[id]&&old?.source===source&&at-old.at>=0&&at-old.at<1000)return p;
    return {...p,discovered:{...p.discovered,[id]:p.discovered[id]??at},history:[{id,at,source},...p.history.filter(h=>h.id!==id)].slice(0,200)};
}
export function stampEntry(p:Progress,id:string,kind:keyof EntryDates,at:number|undefined):Progress {
    const dates={...p.dates[id]};if(at===undefined)delete dates[kind];else dates[kind]=at;
    const all={...p.dates};if(Object.keys(dates).length)all[id]=dates;else delete all[id];return {...p,dates:all};
}
export function mergeProgress(current:Progress,incoming:Progress,existing:Collection):Progress {
    const discovered={...current.discovered};for(const [id,t] of Object.entries(incoming.discovered))discovered[id]=Math.min(discovered[id]??t,t);
    const dates={...current.dates};for(const [id,v] of Object.entries(incoming.dates)){const entry=existing.find(e=>e.dinoId===id);dates[id]={...dates[id],...(!entry?.favorite&&v.favoriteAt?{favoriteAt:v.favoriteAt}:{}),...(!entry?.note.trim()&&v.noteAt?{noteAt:v.noteAt}:{})};}
    return validateProgress({learning:mergeLearning(current.learning,incoming.learning),discovered,dates,history:[...current.history,...incoming.history],preferences:incoming.preferences});
}
export function parseHubBackup(text:string): {entries:Collection;progress:Progress|null;theme:'light'|'dark'|null} {
    const b=JSON.parse(text);if(!b||b.format!=='jurassify-explorer'||![1,2].includes(b.version))throw new Error('Not a supported Jurassify backup.');
    const entries=validateCollection(b.entries);if(b.version===1)return {entries,progress:null,theme:null};
    if(!['light','dark'].includes(b.theme))throw new Error('Invalid backup appearance.');return {entries,progress:validateProgress(b.progress),theme:b.theme};
}
export function serializeHubBackup(entries:Collection,progress:Progress,theme:'light'|'dark'):string {return JSON.stringify({format:'jurassify-explorer',version:2,entries,progress,theme},null,2);}
export function explorationStats(data:Creature[],p:Progress) {
    const unique=data.filter(d=>!d.duplicateOf);const seen=unique.filter(d=>Object.hasOwn(p.discovered,canonicalId(d._id)));
    const group=(field:'era'|'category')=>[...new Set(unique.map(d=>d[field]))].map(name=>({name,total:unique.filter(d=>d[field]===name).length,seen:seen.filter(d=>d[field]===name).length}));
    return {unique,seen,total:unique.length,percent:unique.length?Math.round(seen.length/unique.length*100):0,eras:group('era'),categories:group('category')};
}
export function recommend(data:Creature[],p:Progress,entries:Collection,limit=3):Creature[] {
    const s=explorationStats(data,p);const favorites=new Set(entries.filter(e=>e.favorite).map(e=>canonicalId(e.dinoId)));const interests=new Set(s.unique.filter(d=>favorites.has(d._id)).map(d=>d.category));
    const ratio=(era:string)=>{const x=s.eras.find(e=>e.name===era);return x?x.seen/x.total:0;};
    return s.unique.filter(d=>!Object.hasOwn(p.discovered,d._id)).sort((a,b)=>Number(a.era==='Unconfirmed')-Number(b.era==='Unconfirmed')||ratio(a.era)-ratio(b.era)||Number(interests.has(b.category))-Number(interests.has(a.category))||a.id-b.id).slice(0,limit);
}
