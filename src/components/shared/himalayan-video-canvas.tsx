'use client';

import { useEffect, useRef, useState } from 'react';
import type { MotionValue } from 'framer-motion';

export type CinemaReel = 'kala-patthar' | 'ebc-trek' | 'everest-orbital';
export type PlaybackMode = 'scrub' | 'cinema';

export const REEL_SOURCES: Record<
  CinemaReel,
  { src: string; poster: string; label: string; location: string }
> = {
  'kala-patthar': {
    src: '/videos/kala-patthar-1080p.webm',
    poster: '/images/himalayas/khumbu-aerial.jpg',
    label: 'Kala Patthar 5,644m',
    location: 'South Massif Viewpoint · Khumbu',
  },
  'ebc-trek': {
    src: '/videos/ebc-trek.webm',
    poster: '/images/himalayas/ama-dablam.jpg',
    label: 'Khumbu Timelapse',
    location: 'Everest Base Camp Trail · Nepal',
  },
  'everest-orbital': {
    src: '/videos/everest-orbital.webm',
    poster: '/images/himalayas/everest-north.jpg',
    label: 'Sentinel-2 DEM',
    location: 'High Mountain Asia Elevation Pass',
  },
};

interface HimalayanVideoCanvasProps {
  progress: MotionValue<number>;
  reel: CinemaReel;
  mode: PlaybackMode;
}

export function HimalayanVideoCanvas({ progress, reel, mode }: HimalayanVideoCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const videoRef = useRef<HTMLVideoElement>(null);
  const inViewRef = useRef(true);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    setReady(false);
    const video = videoRef.current;
    if (!video) return;
    video.load();
  }, [reel]);

  // Pause video decoding completely when hero is scrolled out of view
  useEffect(() => {
    const el = containerRef.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        inViewRef.current = entry.isIntersecting;
        const video = videoRef.current;
        if (!video) return;
        if (!entry.isIntersecting) {
          video.pause();
        } else if (mode === 'cinema') {
          video.play().catch(() => {});
        }
      },
      { threshold: 0.02 },
    );
    io.observe(el);
    return () => io.disconnect();
  }, [mode, reel]);

  useEffect(() => {
    const video = videoRef.current;
    if (!video) return;

    if (mode === 'cinema') {
      video.loop = true;
      if (inViewRef.current) {
        video.play().catch(() => {});
      }
      return;
    }

    video.pause();
    let raf = 0;
    let smoothed = progress.get();
    let lastSeekAt = 0;

    const scrubLoop = (now: number) => {
      raf = requestAnimationFrame(scrubLoop);
      if (!inViewRef.current) return;

      const target = progress.get();
      smoothed += (target - smoothed) * 0.16;

      // Throttle hardware video seeks to ~15Hz so VP9 keyframe decode never blocks main thread
      if (now - lastSeekAt < 65) return;

      if (video.readyState >= 2 && Number.isFinite(video.duration) && video.duration > 0) {
        const startOffset = reel === 'ebc-trek' ? video.duration * 0.08 : 0.1;
        const span = reel === 'ebc-trek' ? video.duration * 0.78 : video.duration * 0.9;
        const desired = Math.min(video.duration - 0.1, startOffset + smoothed * span);

        if (!video.seeking && Math.abs(video.currentTime - desired) > 0.08) {
          lastSeekAt = now;
          try {
            video.currentTime = desired;
          } catch {
            // Ignore transient seek before metadata settles
          }
        }
      }
    };

    raf = requestAnimationFrame(scrubLoop);
    return () => cancelAnimationFrame(raf);
  }, [progress, mode, reel]);

  const meta = REEL_SOURCES[reel];

  return (
    <div ref={containerRef} className="absolute inset-0 overflow-hidden bg-[#0c0c0b]">
      {/* Unfiltered poster & video allow zero-copy GPU hardware video overlay scanout */}
      {/* eslint-disable-next-line @next/next/no-img-element */}
      <img
        src={meta.poster}
        alt={meta.location}
        decoding="async"
        className="absolute inset-0 h-full w-full object-cover object-center"
      />

      <video
        ref={videoRef}
        key={meta.src}
        src={meta.src}
        poster={meta.poster}
        muted
        playsInline
        preload="metadata"
        onLoadedData={() => setReady(true)}
        onCanPlay={() => setReady(true)}
        className={`absolute inset-0 h-full w-full object-cover object-center transition-opacity duration-500 ${
          ready ? 'opacity-100' : 'opacity-0'
        }`}
      />

      {/* Single composited gradient layer replaces expensive CSS video filters & SVG feTurbulence */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 bg-gradient-to-b from-black/60 via-black/35 to-[#0c0c0b]"
      />
    </div>
  );
}
