export const eras = ['Triassic','Jurassic','Cretaceous','Later life','Unconfirmed'] as const;
export const categories = ['Dinosaurs','Pterosaurs','Crocodile relatives','Turtles and relatives','Marine reptiles','Unconfirmed'] as const;
export const diets = ['Carnivore','Herbivore','Omnivore','Unknown'] as const;
export interface Creature {
  _id:string; id:number; name:string; image:string; period:string; type:string; diet:string; description:string;
  scientificName:string|null; classification:string; era:string; category:string; ageMa:string|null; lengthM:number|null; heightM:number|null; weightKg:number|null;
  habitat:string; region:string|null; lat:number; lng:number; locationStatus:string; reviewStatus:string; fact:string|null;
  references:{label:string;url:string}[]; reviewNotes:string[]; researchUrl:string|null; duplicateOf:number|null;
}
export type Filters = {query:string;era:string;category:string;diet:string;sort:string};
export const defaultFilters:Filters={query:'',era:'All',category:'All',diet:'All',sort:'archive'};
export function filtersFromUrl(url:string):Filters {
 const p=new URL(url,'https://jurassify.local').searchParams; const q=p.get('q')||''; const e=p.get('era')||q;
 return {...defaultFilters,query:eras.some(x=>x.toLowerCase()===q.toLowerCase())?'':q,era:eras.find(x=>x.toLowerCase()===e.toLowerCase())||'All',category:categories.find(x=>x===p.get('category'))||'All',diet:diets.find(x=>x===p.get('diet'))||'All'};
}
export function filterCreatures(data:Creature[], f:Filters, saved?:Set<string>):Creature[] {
 const words=f.query.trim().toLowerCase().split(/\s+/).filter(Boolean);
 const out=data.filter(d=>!d.duplicateOf&&(f.era==='All'||d.era===f.era)&&(f.category==='All'||d.category===f.category)&&(f.diet==='All'||d.diet===f.diet)&&(!saved||saved.has(d._id))&&words.every(w=>[d.name,d.scientificName,d.period,d.era,d.category,d.diet,d.classification,d.region].join(' ').toLowerCase().includes(w)));
 if(f.sort==='az'||f.sort==='za') out.sort((a,b)=>a.name.localeCompare(b.name)*(f.sort==='az'?1:-1));
 if(f.sort==='length') out.sort((a,b)=>(b.lengthM??-1)-(a.lengthM??-1));
 if(f.sort==='era') out.sort((a,b)=>eras.indexOf(a.era as typeof eras[number])-eras.indexOf(b.era as typeof eras[number]));
 return out;
}
export function hasRegionalLocation(d:Creature){return d.locationStatus.startsWith('Approximate regional');}
// Connected groups of points in projected screen pixels; never move original coordinates.
export function clusterPoints<T>(points:{item:T;x:number;y:number}[],radius=52):T[][] {
 const groups:T[][]=[]; const visited=new Set<number>();
 for(let i=0;i<points.length;i++){if(visited.has(i))continue; const queue=[i]; visited.add(i); const group:T[]=[];
 for(let k=0;k<queue.length;k++){const a=points[queue[k]]; group.push(a.item); for(let j=0;j<points.length;j++){if(!visited.has(j)&&Math.hypot(a.x-points[j].x,a.y-points[j].y)<=radius){visited.add(j);queue.push(j);}}} groups.push(group);}
 return groups;
}
