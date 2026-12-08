// Read-only audit of the actual Vite production build. No network, no deletion.
import { readFile } from 'node:fs/promises';
import { resolve } from 'node:path';
import { fileURLToPath } from 'node:url';
import { gzipSync } from 'node:zlib';
const dir=fileURLToPath(new URL('../public/build/',import.meta.url));
const kb=n=>`${(n/1024).toFixed(1)} KiB`;
async function main(){
 const manifest=JSON.parse(await readFile(resolve(dir,'manifest.json'),'utf8'));
 const entry='resources/js/app.tsx';if(!manifest[entry])throw new Error('Missing application entry');
 const walk=(key,seen=new Set())=>{if(seen.has(key)||!manifest[key])return seen;seen.add(key);for(const next of manifest[key].imports??[])walk(next,seen);return seen;};
 const files=keys=>[...new Set([...keys].flatMap(k=>[manifest[k].file,...(manifest[k].css??[])]).filter(f=>/\.(js|css)$/.test(f)))];
 const total=async list=>{let raw=0,gzip=0;for(const file of list){const bytes=await readFile(resolve(dir,file));raw+=bytes.length;gzip+=gzipSync(bytes).length;}return `${kb(raw)} raw / ${kb(gzip)} gzip estimate`;};
 const base=walk(entry);const home=Object.keys(manifest).find(k=>/\/pages\/Home\.tsx$/.test(k));
 const startup=new Set([...base,...(home?walk(home):[])]);
 console.log('--- Jurassify production size audit ---');
 console.log(`Shared application: ${await total(files(base))}`);
 if(home)console.log(`Homepage + shared code: ${await total(files(startup))}`);
 else console.log('Homepage entry not found separately; inspect manifest.');
 for(const name of ['DiscoveryAtlas','DiscoveryLab','dashboard']){const key=Object.keys(manifest).find(k=>k.endsWith(`/pages/${name}.tsx`));if(key)console.log(`${name} additional static imports: ${await total(files(walk(key)).filter(f=>!files(base).includes(f)))}`);}
 console.log(`All JS/CSS: ${await total(files(Object.keys(manifest)))}`);
 console.log('Sizes describe files, not measured network speed, memory or frame rate.');
}
main().catch(e=>{console.error(`Build size audit: ${e.message}`);process.exitCode=1;});
