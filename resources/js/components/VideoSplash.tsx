import { useEffect, useRef, useState } from 'react';

export default function VideoSplash({ onVideoEnd }: { onVideoEnd: () => void }) {
    const videoRef = useRef<HTMLVideoElement>(null);
    const [muted, setMuted] = useState(true);
    useEffect(() => {
        const video = videoRef.current;
        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        const stopWhenHidden = () => { if (document.hidden) onVideoEnd(); };
        const escape = (event: KeyboardEvent) => { if (event.key === 'Escape') onVideoEnd(); };
        const timeout = window.setTimeout(onVideoEnd, 20000);
        document.addEventListener('visibilitychange', stopWhenHidden);
        window.addEventListener('keydown', escape);
        return () => {
            window.clearTimeout(timeout);
            document.removeEventListener('visibilitychange', stopWhenHidden);
            window.removeEventListener('keydown', escape);
            document.body.style.overflow = previousOverflow;
            video?.pause();
        };
    }, [onVideoEnd]);
    return (
        <div role="dialog" aria-modal="true" aria-label="Cinematic introduction" className="fixed inset-0 z-[100] flex items-center justify-center bg-black">
            <video ref={videoRef} src="/optimized/intro-720p.mp4" poster="/optimized/hero-poster.webp" className="h-full w-full object-contain" playsInline autoPlay muted={muted} preload="metadata" onEnded={onVideoEnd} onError={onVideoEnd} controls />
            <div className="absolute right-4 top-4 z-10 flex gap-2">
                <button type="button" onClick={() => setMuted(value => !value)} className="rounded-full bg-gray-900 p-3 text-white">{muted ? 'Unmute' : 'Mute'}</button>
                <button type="button" autoFocus onClick={onVideoEnd} className="rounded-full bg-yellow-500 p-3 font-bold text-gray-900">Close intro</button>
            </div>
        </div>
    );
}
