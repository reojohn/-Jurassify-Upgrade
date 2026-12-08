import {recordQuiz,emptyLearning,type QuizTopic} from '@/lib/discovery-lab';
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from 'react';
import { COLLECTION_KEY, changeEntry, mergeCollections, validateCollection, type Collection, type CreatureRef } from '@/lib/explorer-collection';
import { PROGRESS_KEY, emptyProgress, validateProgress, recordDiscovery, stampEntry, mergeProgress, type Progress, type DiscoverySource } from '@/lib/explorer-progress';
const warning = 'Browser storage is unavailable or unreadable. Changes may be lost on refresh. Export a backup before leaving.';
function useLocalState<T>(key:string,initialValue:()=>T,validate:(raw:unknown)=>T) {
    const read=()=>{try{const raw=localStorage.getItem(key);return {value:raw===null?initialValue():validate(JSON.parse(raw)),error:''};}catch{return {value:initialValue(),error:warning};}};
    const [initial]=useState(read);const [value,setValue]=useState(initial.value);const [error,setError]=useState(initial.error);
    const current=useRef(value);const unsaved=useRef(Boolean(initial.error));const corrupt=useRef(Boolean(initial.error));
    const readRef=useRef(read);readRef.current=read;
    const commit=useCallback((change:(v:T)=>T)=>{
        const latest=unsaved.current?{value:current.current,error:''}:readRef.current();
        if(latest.error)corrupt.current=true;
        const base=latest.error?current.current:latest.value;const next=change(base);
        // Re-reading storage creates a new object even for no-op updates. Avoid
        // propagating it when its contents already match our current snapshot.
        const previous=current.current;
        if(next===base&&!unsaved.current&&!latest.error){
            if(JSON.stringify(next)!==JSON.stringify(previous)){current.current=next;setValue(next);}
            return next;
        }
        current.current=next;setValue(next);
        try{if(corrupt.current)throw new Error('Preserve unreadable storage');localStorage.setItem(key,JSON.stringify(next));unsaved.current=false;setError('');}
        catch{unsaved.current=true;setError(warning);}
        return next;
    },[key]);
    useEffect(()=>{const sync=(e:StorageEvent)=>{if((e.key!==key&&e.key!==null)||unsaved.current)return;const next=readRef.current();if(!next.error){current.current=next.value;setValue(next.value);corrupt.current=false;}setError(next.error);};window.addEventListener('storage',sync);return()=>window.removeEventListener('storage',sync);},[key]);
    return {value,error,commit,current};
}
const blankCollection=():Collection=>[];
function useCollectionState() {
    const collection=useLocalState(COLLECTION_KEY,blankCollection,validateCollection);
    const progressState=useLocalState(PROGRESS_KEY,emptyProgress,validateProgress);
    const {commit:commitProgress}=progressState;
    const toggleFavorite=(ref:CreatureRef)=>{let favorite=false;collection.commit(items=>{favorite=!items.find(x=>x.dinoId===ref.dinoId)?.favorite;return changeEntry(items,ref,{favorite});});commitProgress(p=>stampEntry(p,ref.dinoId,'favoriteAt',favorite?Date.now():undefined));};
    const saveNote=(ref:CreatureRef,note:string)=>{const next=collection.commit(items=>changeEntry(items,ref,{note}));commitProgress(p=>stampEntry(p,ref.dinoId,'noteAt',next.find(e=>e.dinoId===ref.dinoId)?.note.trim()?Date.now():undefined));};
    const importEntries=(incoming:Collection)=>collection.commit(items=>mergeCollections(items,incoming));
    const importHub=(incoming:Collection,progress:Progress|null)=>{let merged:Progress|null=null;collection.commit(items=>{const result=mergeCollections(items,incoming);if(progress)merged=mergeProgress(progressState.current.current,progress,items);return result;});if(merged)commitProgress(()=>merged!);};
    const discover=useCallback((id:string,source:DiscoverySource)=>{commitProgress(p=>recordDiscovery(p,id,source,Date.now()));},[commitProgress]);
    return {entries:collection.value,storageError:collection.error||progressState.error,toggleFavorite,saveNote,importEntries,importHub,progress:progressState.value,discover,
        setPreferences:(change:Partial<Progress['preferences']>)=>commitProgress(p=>({...p,preferences:{...p.preferences,...change}})),
        finishQuiz:(topic:QuizTopic,correct:number,total:number)=>commitProgress(p=>({...p,learning:recordQuiz(p.learning,topic,correct,total,Date.now())})),resetLearning:()=>commitProgress(p=>({...p,learning:emptyLearning()})),
        clearHistory:()=>commitProgress(p=>({...p,history:[]})),resetDiscoveries:()=>commitProgress(p=>({...p,discovered:{}}))};
}
const ExplorerContext=createContext<ReturnType<typeof useCollectionState>|null>(null);
export function ExplorerProvider({children}:{children:ReactNode}){const value=useCollectionState();return <ExplorerContext.Provider value={value}>{children}</ExplorerContext.Provider>;}
export function useExplorer(){const value=useContext(ExplorerContext);if(!value)throw new Error('ExplorerProvider is missing.');return value;}
