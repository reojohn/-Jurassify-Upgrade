import type { Creature } from './exploration.ts';
export type QuizTopic = 'Mixed'|'Periods'|'Diet'|'Size'|'Geography';
export const topics:QuizTopic[]=['Mixed','Periods','Diet','Size','Geography'];
export type Question={prompt:string;options:string[];answer:string;explanation:string;id:number;topic:Exclude<QuizTopic,'Mixed'>};
export type Learning={attempts:number;best:number;perfect:number;lastAt:number|null;completed:QuizTopic[]};
export const emptyLearning=():Learning=>({attempts:0,best:0,perfect:0,lastAt:null,completed:[]});
export function validateLearning(raw:unknown):Learning {
 if(raw===undefined)return emptyLearning();
 if(!raw||typeof raw!=='object')throw new Error('Invalid learning progress.');
 const r=raw as Learning;
 if(![r.attempts,r.best,r.perfect].every(n=>Number.isSafeInteger(n)&&n>=0)||r.attempts>1000000||r.best>100||r.perfect>r.attempts||(r.lastAt!==null&&(!Number.isSafeInteger(r.lastAt)||r.lastAt<=0||r.lastAt>8640000000000000))||!Array.isArray(r.completed)||r.completed.length>topics.length||r.completed.some(t=>!topics.includes(t)))throw new Error('Invalid learning progress.');
 return {attempts:r.attempts,best:r.best,perfect:r.perfect,lastAt:r.lastAt,completed:[...new Set(r.completed)]};
}
export function mergeLearning(a:Learning,b:Learning):Learning {return {attempts:Math.max(a.attempts,b.attempts),best:Math.max(a.best,b.best),perfect:Math.max(a.perfect,b.perfect),lastAt:Math.max(a.lastAt??0,b.lastAt??0)||null,completed:[...new Set([...a.completed,...b.completed])]};}
export function recordQuiz(p:Learning,topic:QuizTopic,correct:number,total:number,at:number):Learning {
 if(!topics.includes(topic)||!Number.isInteger(correct)||!Number.isInteger(total)||total<1||correct<0||correct>total||!Number.isSafeInteger(at)||at<=0)return p;
 const score=Math.round(correct/total*100);return {attempts:Math.min(1000000,p.attempts+1),best:Math.max(p.best,score),perfect:Math.min(1000000,p.perfect+Number(correct===total)),lastAt:at,completed:[...new Set([...p.completed,topic])]};
}
export const reviewed=(data:Creature[])=>data.filter(d=>!d.duplicateOf&&d.reviewStatus==='Selected facts source-checked'&&d.references.length>0);
export const measurable=(data:Creature[])=>reviewed(data).filter(d=>typeof d.lengthM==='number'&&Number.isFinite(d.lengthM)&&d.lengthM>0);
export function shuffle<T>(items:T[],random=Math.random):T[]{const a=[...items];for(let i=a.length-1;i>0;i--){const j=Math.floor(random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;}
export function makeQuiz(data:Creature[],topic:QuizTopic,count=5,random=Math.random):Question[]{
 const pool=reviewed(data), q:Question[]=[];
 const add=(d:Creature,t:Question['topic'],prompt:string,answer:string,choices:string[],explanation:string)=>{const wrong=shuffle([...new Set(choices.filter(x=>x!==answer))],random).slice(0,3);if(wrong.length>=2)q.push({prompt,answer,options:shuffle([answer,...wrong],random),explanation,id:d.id,topic:t});};
 for(const d of pool){
  if(['Triassic','Jurassic','Cretaceous','Later life'].includes(d.era))add(d,'Periods',`Which time interval includes ${d.name}?`,d.era,['Triassic','Jurassic','Cretaceous','Later life'],`The archive lists ${d.name} in the ${d.period} interval.`);
  if(['Carnivore','Herbivore','Omnivore'].includes(d.diet))add(d,'Diet',`What diet is listed for ${d.name}?`,d.diet,['Carnivore','Herbivore','Omnivore'],`The reviewed archive lists its diet as ${d.diet}.`);
  if(d.lengthM&&Number.isFinite(d.lengthM)&&d.lengthM>0)add(d,'Size',`What estimated length does the archive list for ${d.name}?`,`${d.lengthM} m`,measurable(pool).map(x=>`${x.lengthM} m`),`The cited estimate is ${d.lengthM} m; measurements can differ among studies.`);
  if(d.region&&d.locationStatus.startsWith('Approximate regional'))add(d,'Geography',`Which approximate fossil region is listed for ${d.name}?`,d.region,pool.filter(x=>x.region&&x.locationStatus.startsWith('Approximate regional')).map(x=>x.region!),`The archive records ${d.region}, not an exact excavation site.`);
 }
 const selected:Question[]=[];const used=new Set<number>();for(const item of shuffle(q.filter(x=>topic==='Mixed'||x.topic===topic),random)){if(used.has(item.id))continue;selected.push(item);used.add(item.id);if(selected.length>=count)break;}return selected;
}
export function achievements(discovered:number,total:number,favorites:number,notes:number,periods:number,learning:Learning){return [
 {name:'First Footprint',description:'Inspect your first creature.',value:discovered,target:1},
 {name:'Field Explorer',description:'Discover ten unique creatures.',value:discovered,target:10},
 {name:'Time Traveler',description:'Discover a creature in each Mesozoic period.',value:periods,target:3},
 {name:'Museum Curator',description:'Save five favorites.',value:favorites,target:5},
 {name:'Field Researcher',description:'Write three research notes.',value:notes,target:3},
 {name:'Quiz Apprentice',description:'Finish your first quiz.',value:learning.attempts,target:1},
 {name:'Fossil Scholar',description:'Earn a perfect quiz score.',value:learning.perfect,target:1},
 {name:'Deep Time Master',description:'Inspect every unique archive entry.',value:discovered,target:Math.max(total,1)},
 ];}
