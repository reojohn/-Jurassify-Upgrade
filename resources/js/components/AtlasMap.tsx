import { memo, useEffect, useMemo, useRef, useState } from 'react';
import { MapContainer, TileLayer, Marker, ZoomControl, useMap, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { clusterPoints, hasRegionalLocation, type Creature } from '@/lib/exploration';
import { markerImage } from '@/lib/creature-covers';
const center: [number, number] = [20, 0];
type Props = { data: Creature[]; focus: Creature | null; reset: number; expanded: boolean; onSelect: (group: Creature[]) => void };
function makeMarker(group: Creature[]) {
    const first = group[0];
    const grouped = group.length > 1;
    const element = document.createElement('span');
    element.className = `${grouped ? 'j-six-thumb-stack' : 'j-six-thumb'}${group.some(d => !hasRegionalLocation(d)) ? ' is-legacy' : ''}`;
    const image = document.createElement('img');
    image.src = markerImage(first.image); image.alt = ''; image.decoding = 'async';
    image.addEventListener('error', () => { image.src = '/optimized/marker-placeholder.webp'; }, { once: true });
    element.append(image);
    if (grouped) { const badge = document.createElement('span'); badge.className = 'j-six-thumb-count'; badge.textContent = String(group.length); element.append(badge); }
    const size: [number, number] = grouped ? [54, 54] : [44, 44];
    return { group, key: group.map(d => d.id).join('-'), position: [group.reduce((s,d) => s+d.lat,0)/group.length, group.reduce((s,d) => s+d.lng,0)/group.length] as [number,number], icon: L.divIcon({className: 'j-six-map-icon', html: element, iconSize: size, iconAnchor: [size[0]/2,size[1]/2]}), title: grouped ? `${group.length} records — select to view` : first.name };
}
function MapContent({data,focus,reset,expanded,onSelect}:Props) {
    const map = useMap(); const [zoom,setZoom] = useState(map.getZoom());
    useMapEvents({zoomend: () => setZoom(map.getZoom())});
    useEffect(() => { map.setView(center,map.getSize().x<600?1:2,{animate:false}); },[map,reset]);
    useEffect(() => { if(focus) map.setView([focus.lat,focus.lng],Math.max(map.getZoom(),5),{animate:false}); },[focus,map]);
    useEffect(() => {
        let frame = requestAnimationFrame(() => map.invalidateSize({animate:false}));
        const resize = typeof ResizeObserver === 'undefined' ? undefined : new ResizeObserver(() => { cancelAnimationFrame(frame); frame = requestAnimationFrame(() => map.invalidateSize({animate:false})); });
        resize?.observe(map.getContainer());
        return () => { resize?.disconnect(); cancelAnimationFrame(frame); };
    },[map,expanded]);
    // Keep marker DOM and image URLs stable while opening cards or saving notes.
    const markers = useMemo(() => clusterPoints(data.map(d => {const p=map.project([d.lat,d.lng],zoom);return {item:d,x:p.x,y:p.y};})).map(makeMarker),[data,map,zoom]);
    return <>{markers.map(m => <TouchMarker key={m.key} marker={m} onSelect={onSelect}/>)}</>;
}
// Leaflet normally synthesizes click on touch. Some mobile browsers suppress it
// after map gestures; a stationary single-finger tap gets a delayed fallback.
function TouchMarker({marker:m,onSelect}:{marker:ReturnType<typeof makeMarker>;onSelect:Props['onSelect']}) {
    const ref=useRef<L.Marker>(null);
    const timer=useRef<ReturnType<typeof setTimeout> | null>(null);
    const lastOpen=useRef(0);
    const clear=()=>{if(timer.current!==null){clearTimeout(timer.current);timer.current=null;}};
    const open=()=>{clear();if(Date.now()-lastOpen.current<400)return;lastOpen.current=Date.now();onSelect(m.group);};
    useEffect(()=>{
        const element=ref.current?.getElement(); if(!element)return;
        let start:{x:number;y:number;time:number}|null=null;
        const down=(e:TouchEvent)=>{clear();start=e.touches.length===1?{x:e.touches[0].clientX,y:e.touches[0].clientY,time:Date.now()}:null;};
        const move=(e:TouchEvent)=>{if(start&&(e.touches.length!==1||Math.hypot(e.touches[0].clientX-start.x,e.touches[0].clientY-start.y)>10))start=null;};
        const end=(e:TouchEvent)=>{const first=start;start=null;if(!first||e.touches.length||!e.changedTouches.length||Date.now()-first.time>500)return;
            const p=e.changedTouches[0];if(Math.hypot(p.clientX-first.x,p.clientY-first.y)>10)return;
            timer.current=setTimeout(open,350);
        };
        const cancel=()=>{start=null;clear();};
        element.addEventListener('touchstart',down,{passive:true});
        element.addEventListener('touchmove',move,{passive:true});
        element.addEventListener('touchend',end,{passive:true});
        element.addEventListener('touchcancel',cancel);
        return()=>{clear();element.removeEventListener('touchstart',down);element.removeEventListener('touchmove',move);element.removeEventListener('touchend',end);element.removeEventListener('touchcancel',cancel);};
    },[m,onSelect]);
    return <Marker ref={ref} position={m.position} icon={m.icon} title={m.title} eventHandlers={{click:open}}/>;
}
function AtlasMap({data,focus,reset,expanded,onSelect,dark}:Props & {dark:boolean}) {
    const [tileError,setTileError] = useState(false);
    return <div className={`j-six-map-inner ${dark?'j-six-map-dark':''}`}><MapContainer center={center} zoom={2} minZoom={0} maxZoom={12} worldCopyJump={false} scrollWheelZoom touchZoom doubleClickZoom boxZoom keyboard zoomAnimation={false} fadeAnimation={false} markerZoomAnimation={false} style={{height:'100%',width:'100%'}} zoomControl={false}><TileLayer url="https://tile.openstreetmap.org/{z}/{x}/{y}.png" attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap contributors</a>' eventHandlers={{tileerror:()=>setTileError(true),load:()=>setTileError(false)}}/><ZoomControl position="bottomright"/><MapContent data={data} focus={focus} reset={reset} expanded={expanded} onSelect={onSelect}/></MapContainer>{tileError&&<p className="j-six-tile-warning" role="status">Map tiles unavailable. You can still browse the location list.</p>}</div>;
}
export default memo(AtlasMap);
