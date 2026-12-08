'use client';

import { useRef, useState } from 'react';
import dynamic from 'next/dynamic';
import { motion, useMotionValueEvent, useScroll, useTransform } from 'framer-motion';
import {
  HimalayanVideoCanvas,
  REEL_SOURCES,
  type CinemaReel,
  type PlaybackMode,
} from '../shared/himalayan-video-canvas';
import { portfolioData } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

const MountainScene = dynamic(
  () => import('../shared/mountain-scene').then((m) => m.MountainScene),
  { ssr: false },
);

const WAYPOINTS = [
  { label: 'Base Camp', alt: 5364, ratio: 0 },
  { label: 'Western Cwm', alt: 6400, ratio: 0.36 },
  { label: 'South Col', alt: 7906, ratio: 0.7 },
  { label: 'Summit', alt: 8848, ratio: 0.96 },
];

type VisualEngine = CinemaReel | '3d-terrain';

export function ScrollyHero() {
  const ref = useRef<HTMLElement>(null);
  const altTextRef = useRef<HTMLSpanElement>(null);
  const wpLabelRef = useRef<HTMLSpanElement>(null);
  const wpButtonRefs = useRef<Array<HTMLButtonElement | null>>([]);

  const { scrollYProgress } = useScroll({ target: ref, offset: ['start start', 'end end'] });

  const [engine, setEngine] = useState<VisualEngine>('kala-patthar');
  const [mode, setMode] = useState<PlaybackMode>('cinema');

  // Update altitude & waypoint DOM nodes directly without triggering React state re-renders on scroll
  useMotionValueEvent(scrollYProgress, 'change', (p) => {
    const currentAlt = Math.round(5364 + p * (8848 - 5364));
    if (altTextRef.current) {
      altTextRef.current.textContent = `${currentAlt.toLocaleString('en-US')} m`;
    }

    let activeIdx = 0;
    for (let i = WAYPOINTS.length - 1; i >= 0; i--) {
      if (currentAlt >= WAYPOINTS[i].alt - 1) {
        activeIdx = i;
        break;
      }
    }

    if (wpLabelRef.current) {
      wpLabelRef.current.textContent = WAYPOINTS[activeIdx].label;
    }

    wpButtonRefs.current.forEach((btn, idx) => {
      if (!btn) return;
      if (idx === activeIdx) {
        btn.dataset.active = 'true';
      } else {
        delete btn.dataset.active;
      }
    });
  });

  const o1 = useTransform(scrollYProgress, [0, 0.2, 0.3], [1, 1, 0]);
  const y1 = useTransform(scrollYProgress, [0, 0.3], [0, -32]);
  const o2 = useTransform(scrollYProgress, [0.32, 0.42, 0.58, 0.68], [0, 1, 1, 0]);
  const y2 = useTransform(scrollYProgress, [0.32, 0.42], [20, 0]);
  const o3 = useTransform(scrollYProgress, [0.7, 0.8, 1], [0, 1, 1]);
  const y3 = useTransform(scrollYProgress, [0.7, 0.8], [20, 0]);

  const jumpTo = (ratio: number) => {
    const el = ref.current;
    if (!el) return;
    const distance = el.offsetHeight - window.innerHeight;
    window.scrollTo({ top: el.offsetTop + distance * ratio, behavior: 'smooth' });
  };

  return (
    <section ref={ref} id="top" className="relative h-[260vh] w-full bg-[#0c0c0b]">
      <div className="sticky top-0 h-screen w-full overflow-hidden">
        <div className="absolute inset-0">
          {engine === '3d-terrain' ? (
            <MountainScene progress={scrollYProgress} />
          ) : (
            <HimalayanVideoCanvas progress={scrollYProgress} reel={engine} mode={mode} />
          )}
        </div>

        <div className="relative z-10 mx-auto flex h-full max-w-6xl flex-col justify-between px-5 pb-8 pt-24 md:px-8 md:pb-12">
          {/* Top-right understated film selector */}
          <div className="flex flex-wrap items-center justify-between gap-3">
            <span className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#b5b3ad]">
              {engine === '3d-terrain'
                ? 'Three.js Procedural DEM'
                : REEL_SOURCES[engine].location}
            </span>

            <div className="flex flex-wrap items-center gap-1 rounded-md border border-white/15 bg-[#0c0c0b]/80 p-1 text-xs">
              {(['kala-patthar', 'ebc-trek', 'everest-orbital'] as CinemaReel[]).map((r) => (
                <button
                  key={r}
                  type="button"
                  onClick={() => setEngine(r)}
                  className={cn(
                    'rounded px-2.5 py-1 transition-colors',
                    engine === r
                      ? 'bg-[#ededea] text-[#0c0c0b] font-medium'
                      : 'text-[#b5b3ad] hover:text-white',
                  )}
                >
                  {REEL_SOURCES[r].label}
                </button>
              ))}
              <button
                type="button"
                onClick={() => setEngine('3d-terrain')}
                className={cn(
                  'rounded px-2.5 py-1 transition-colors',
                  engine === '3d-terrain'
                    ? 'bg-[#ededea] text-[#0c0c0b] font-medium'
                    : 'text-[#b5b3ad] hover:text-white',
                )}
              >
                3D Terrain
              </button>
              {engine !== '3d-terrain' && (
                <button
                  type="button"
                  onClick={() => setMode((m) => (m === 'cinema' ? 'scrub' : 'cinema'))}
                  className="ml-1 border-l border-white/15 pl-2.5 pr-1.5 font-mono text-[11px] text-[#d9822b] hover:text-amber-300"
                >
                  {mode === 'cinema' ? 'Scroll-scrub' : 'Auto-play'}
                </button>
              )}
            </div>
          </div>

          {/* Asymmetric left-anchored editorial narrative (GPU-composited transform + opacity only) */}
          <div className="relative my-auto min-h-[220px] max-w-3xl">
            <motion.div
              style={{ opacity: o1, y: y1, willChange: 'transform, opacity' }}
              className="space-y-5"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#d9822b]">
                Backend Engineering · MLOps · High-Altitude Mountaineering
              </p>
              <h1 className="text-4xl font-medium leading-[1.04] tracking-[-0.03em] text-[#f5f4f0] sm:text-6xl md:text-7xl">
                Quietly reliable software,{' '}
                <span className="font-editorial italic font-normal text-[#e6dfd3]">
                  shaped by thin air.
                </span>
              </h1>
              <p className="max-w-xl text-base leading-relaxed text-[#c8c6c0] md:text-lg">
                I’m {portfolioData.name}—a remote backend and MLOps engineer in India building production Python, Go, and Vertex AI systems between treks in the Himalayas.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: o2, y: y2, willChange: 'transform, opacity' }}
              className="pointer-events-none absolute inset-x-0 top-0 max-w-xl space-y-3"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#b5b3ad]">
                6,400 m · Architecture
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-[#f5f4f0] sm:text-5xl">
                No unnecessary weight in the pack or the stack.
              </h2>
              <p className="text-base leading-relaxed text-[#c8c6c0] md:text-lg">
                On a long ridge, complexity is a liability. I design observable services with Go, FastAPI, PostgreSQL, and OpenTelemetry that fail gracefully and stay understandable at 3 a.m.
              </p>
            </motion.div>

            <motion.div
              style={{ opacity: o3, y: y3, willChange: 'transform, opacity' }}
              className="pointer-events-none absolute inset-x-0 top-0 max-w-xl space-y-3"
            >
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#b5b3ad]">
                8,848 m · Applied AI
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-[#f5f4f0] sm:text-5xl">
                Turning raw telemetry into{' '}
                <span className="font-editorial italic font-normal text-[#e6dfd3]">
                  clear field decisions.
                </span>
              </h2>
              <p className="text-base leading-relaxed text-[#c8c6c0] md:text-lg">
                End-to-end Retrieval-Augmented Generation, anomaly detection, and AI incident reports deployed on Google Cloud and Vertex AI.
              </p>
            </motion.div>
          </div>

          {/* Minimal Swiss hairline elevation rule at the bottom */}
          <div className="border-t border-white/15 pt-4">
            <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
              <div className="flex items-baseline gap-4 font-mono text-xs">
                <span ref={altTextRef} className="text-lg font-medium tabular-nums text-[#f5f4f0]">
                  5,364 m
                </span>
                <span ref={wpLabelRef} className="text-[#b5b3ad]">
                  Base Camp
                </span>
              </div>

              <div className="flex items-center gap-5">
                {WAYPOINTS.map((w, idx) => (
                  <button
                    key={w.label}
                    ref={(el) => {
                      wpButtonRefs.current[idx] = el;
                    }}
                    data-active={idx === 0 ? 'true' : undefined}
                    type="button"
                    onClick={() => jumpTo(w.ratio)}
                    className="font-mono text-[11px] text-[#8f8d87] transition-colors hover:text-[#d4d2cc] data-[active=true]:text-[#f5f4f0] data-[active=true]:underline data-[active=true]:decoration-[#d9822b] data-[active=true]:underline-offset-8"
                  >
                    {w.label}
                  </button>
                ))}
              </div>
            </div>
            <div className="relative mt-3 h-px w-full bg-white/10">
              <motion.div
                style={{ scaleX: scrollYProgress, willChange: 'transform' }}
                className="absolute inset-0 origin-left bg-[#d9822b]"
              />
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
