// Original dataset paths stay canonical for saved collections. Artwork is presentation only.
export function galleryImage(image: string): string {
    return `/optimized/gallery/${encodeURIComponent(image.split('/').pop()?.replace(/\.[^.]+$/, '') || '')}.webp`;
}
const editorial: Record<string, string> = { herrerasaurus: 'era-triassic', allosaurus: 'era-jurassic', triceratops: 'era-cretaceous', trex: 'field-record', tyrannosaurusrex: 'field-record' };
export function detailImage(image: string): string {
    const key = image.split('/').pop()?.replace(/\.[^.]+$/, '') || '';
    return editorial[key] ? `/optimized/editorial/${editorial[key]}.webp` : galleryImage(image);
}
export function fullImage(image: string): string {
    const key = image.split('/').pop()?.replace(/\.[^.]+$/, '') || '';
    return editorial[key] ? `/optimized/editorial/${editorial[key]}.webp` : image;
}

// Dedicated 72px thumbnails for map pins; full gallery art remains unchanged.
export function markerImage(image: string): string {
    const key = image.split('/').pop()?.replace(/\.[^.]+$/, '') || '';
    return `/optimized/markers/${encodeURIComponent(key)}.webp`;
}
