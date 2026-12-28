'use client';
// Plays a clip like a GIF: silent, looping, and only while it is on screen (nothing downloads
// before that). Visitors can pause it, and it waits for a click if they asked for less motion.
import { useEffect, useRef, useState } from 'react';

export default function LoopVideo({ src, poster, label }) {
  const ref = useRef(null);
  const wants = useRef(true); // false once the visitor pauses it
  const [playing, setPlaying] = useState(false);

  useEffect(() => {
    const video = ref.current;
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) wants.current = false;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting && wants.current) video.play().catch(() => {});
        else video.pause();
      },
      { threshold: 0.35 },
    );
    observer.observe(video);
    return () => observer.disconnect();
  }, []);

  const toggle = () => {
    const video = ref.current;
    wants.current = video.paused;
    if (video.paused) video.play().catch(() => {});
    else video.pause();
  };

  return (
    <div className="kn-video__loop">
      <video
        ref={ref}
        muted
        loop
        playsInline
        preload="none"
        poster={poster}
        width="1920"
        height="1080"
        aria-label={label}
        onPlay={() => setPlaying(true)}
        onPause={() => setPlaying(false)}
      >
        <source src={src} type="video/mp4" />
      </video>
      <button type="button" onClick={toggle} aria-label={playing ? 'Pausar video' : 'Reproducir video'}>
        <svg width="16" height="16" viewBox="0 0 16 16" fill="currentColor" aria-hidden="true">
          {playing ? <path d="M4 2.5h3v11H4zM9 2.5h3v11H9z" /> : <path d="M4.5 2.2v11.6L13.5 8z" />}
        </svg>
      </button>
    </div>
  );
}
