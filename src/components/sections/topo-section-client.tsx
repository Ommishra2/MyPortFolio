'use client';

import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import type { AestheticTechIcon, TechCategory } from '@/lib/tech-icons';
import { cn } from '@/lib/utils';

const QUOTES = [
  {
    quote: 'Getting to the top is optional. Getting down is mandatory.',
    author: 'Ed Viesturs',
    context: 'First American to climb all fourteen 8,000m peaks without supplemental oxygen',
    engineeringNote:
      'Shipping fast only counts if your rollbacks, backups, and error boundaries bring the system safely home every time.',
  },
  {
    quote:
      'Mountains are not stadiums where I satisfy my ambition to achieve, they are the cathedrals where I practice my religion.',
    author: 'Anatoli Boukreev',
    context: 'High-altitude Himalayan mountaineer',
    engineeringNote:
      'Software craft over vanity metrics—writing clean, observable code you respect even when nobody is looking at the commit log.',
  },
  {
    quote: 'Great things are done when men and mountains meet; this is not done by jostling in the street.',
    author: 'William Blake',
    context: 'Gnomic Verses',
    engineeringNote:
      'Long, quiet stretches of deep remote work solve harder architectural problems than a calendar full of status noise.',
  },
  {
    quote: 'You do not climb a mountain like Everest by trying to race ahead on your own, or by competing with your comrades.',
    author: 'Tenzing Norgay',
    context: 'First ascent of Chomolungma / Mount Everest, 1953',
    engineeringNote:
      'Clear documentation, thoughtful code reviews, and dependable async handoffs are the fixed ropes of a remote team.',
  },
] as const;

const FILTERS: Array<'All' | TechCategory> = [
  'All',
  'Backend & Data',
  'Frontend',
  'Cloud & DevOps',
  'Tools & Others',
];

export function TopoSectionClient({ icons }: { icons: AestheticTechIcon[] }) {
  const [quoteIdx, setQuoteIdx] = useState(0);
  const [paused, setPaused] = useState(false);
  const [filter, setFilter] = useState<'All' | TechCategory>('All');

  useEffect(() => {
    if (paused) return;
    const id = setInterval(() => {
      setQuoteIdx((prev) => (prev + 1) % QUOTES.length);
    }, 7500);
    return () => clearInterval(id);
  }, [paused]);

  const currentQuote = QUOTES[quoteIdx];
  const visibleIcons = filter === 'All' ? icons : icons.filter((i) => i.category === filter);

  return (
    <section id="topo" className="relative overflow-hidden bg-[#0c0c0b] px-5 py-24 md:px-8 md:py-32">
      {/* Zero-CPU static SVG topographic contour lines (replaces continuous background WebGL iframe) */}
      <svg
        aria-hidden
        viewBox="0 0 1200 600"
        fill="none"
        className="pointer-events-none absolute inset-0 h-full w-full opacity-[0.06]"
        preserveAspectRatio="xMidYMid slice"
      >
        <path d="M-100,480 C180,380 420,520 680,340 C940,160 1080,280 1300,180" stroke="#ededea" strokeWidth="1" />
        <path d="M-100,420 C200,320 440,460 700,280 C960,100 1100,220 1300,120" stroke="#ededea" strokeWidth="1" />
        <path d="M-100,360 C220,260 460,400 720,220 C980,40 1120,160 1300,60" stroke="#d9822b" strokeWidth="1" />
        <path d="M-100,540 C160,440 400,580 660,400 C920,220 1060,340 1300,240" stroke="#ededea" strokeWidth="1" />
      </svg>

      <div className="relative mx-auto max-w-6xl space-y-20 border-t border-white/[0.08] pt-12">
        {/* Part 1: Motivational Mountaineering × Engineering Quote Stage */}
        <div
          onMouseEnter={() => setPaused(true)}
          onMouseLeave={() => setPaused(false)}
          className="rounded-lg border border-white/[0.08] bg-[#131311] p-7 sm:p-10 md:p-12"
        >
          <div className="flex flex-wrap items-center justify-between gap-4 border-b border-white/[0.08] pb-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8d87]">
              03 / Ridge Dispatches · Ethos
            </p>
            <div className="flex items-center gap-2" role="tablist" aria-label="Select quote">
              {QUOTES.map((q, idx) => (
                <button
                  key={q.author}
                  type="button"
                  role="tab"
                  aria-selected={idx === quoteIdx}
                  aria-label={`Quote by ${q.author}`}
                  onClick={() => setQuoteIdx(idx)}
                  className={cn(
                    'h-1.5 rounded-full transition-all duration-300',
                    idx === quoteIdx ? 'w-8 bg-[#d9822b]' : 'w-2 bg-white/15 hover:bg-white/35',
                  )}
                />
              ))}
            </div>
          </div>

          <div className="mt-8 flex min-h-[200px] flex-col justify-between">
            <AnimatePresence mode="wait">
              <motion.div
                key={currentQuote.author}
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                exit={{ opacity: 0, y: -8 }}
                transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
                className="grid gap-8 lg:grid-cols-12 lg:items-end"
              >
                <blockquote className="space-y-5 lg:col-span-8">
                  <p className="font-editorial italic text-3xl leading-[1.18] text-[#f5f4f0] sm:text-4xl md:text-[42px]">
                    &ldquo;{currentQuote.quote}&rdquo;
                  </p>
                  <footer className="flex flex-wrap items-baseline gap-x-3 gap-y-1 text-xs">
                    <span className="font-medium text-[#ededea]">— {currentQuote.author}</span>
                    <span className="font-mono text-[11px] text-[#8f8d87]">{currentQuote.context}</span>
                  </footer>
                </blockquote>

                <div className="rounded-md border border-[#d9822b]/25 bg-[#0c0c0b] p-5 lg:col-span-4">
                  <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-[#d9822b]">
                    Engineering Translation
                  </p>
                  <p className="mt-2 text-xs leading-relaxed text-[#c8c6c0]">
                    {currentQuote.engineeringNote}
                  </p>
                </div>
              </motion.div>
            </AnimatePresence>
          </div>
        </div>

        {/* Part 2: Redesigned Monochrome & Alpine-Amber Tech Stack Icon Matrix */}
        <div className="space-y-8">
          <div className="flex flex-col justify-between gap-5 md:flex-row md:items-end">
            <div className="space-y-2">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8d87]">
                Instrument Matrix · {icons.length} Tools
              </p>
              <h2 className="text-2xl font-medium tracking-tight text-[#f5f4f0] sm:text-4xl">
                Tools in regular{' '}
                <span className="font-editorial italic font-normal text-[#e6dfd3]">
                  field rotation.
                </span>
              </h2>
            </div>

            <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Filter tech stack">
              {FILTERS.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  role="tab"
                  aria-selected={filter === cat}
                  onClick={() => setFilter(cat)}
                  className={cn(
                    'rounded-md border px-3 py-1.5 font-mono text-[11px] transition-colors',
                    filter === cat
                      ? 'border-[#ededea] bg-[#ededea] text-[#0c0c0b] font-medium'
                      : 'border-white/[0.08] bg-[#131311] text-[#9c9a94] hover:text-[#ededea]',
                  )}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-5 md:grid-cols-7 lg:grid-cols-9">
            {visibleIcons.map((icon) => (
              <div
                key={icon.name}
                className="group relative flex flex-col items-center justify-center gap-2.5 rounded-md border border-white/[0.07] bg-[#131311] px-2 py-4 transition-transform duration-200 hover:-translate-y-0.5 hover:border-[#d9822b]/50 hover:bg-[#171714]"
              >
                <span
                  aria-hidden
                  className="absolute right-1.5 top-1.5 size-1 rounded-full bg-white/10 transition-colors group-hover:bg-[#d9822b]"
                />
                <svg
                  role="img"
                  aria-label={icon.name}
                  viewBox="0 0 24 24"
                  className="size-6 fill-current text-[#9c9a94] transition-colors duration-200 group-hover:text-[#f5f4f0]"
                >
                  <path d={icon.path} />
                </svg>
                <span className="max-w-full truncate px-1 font-mono text-[10px] text-[#8f8d87] transition-colors group-hover:text-[#ededea]">
                  {icon.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
