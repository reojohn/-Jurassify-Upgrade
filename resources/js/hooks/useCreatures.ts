import {useEffect,useState} from 'react';
import {loadCreatures} from '@/lib/creatures';
import type {Creature} from '@/lib/exploration';
export function useCreatures(){const [data,setData]=useState<Creature[]>([]);const [loading,setLoading]=useState(true);const [error,setError]=useState('');useEffect(()=>{const c=new AbortController();loadCreatures(c.signal).then(d=>{if(!c.signal.aborted){setData(d);setLoading(false);}}).catch(()=>{if(!c.signal.aborted){setError('Could not load the archive. Refresh to retry.');setLoading(false);}});return()=>c.abort();},[]);return {data,loading,error};}
