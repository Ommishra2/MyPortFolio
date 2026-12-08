'use client';

import React, { useState } from 'react';
import Image from 'next/image';
import { BentoCard, BentoGrid } from '@/components/ui/bento-grid';
import { portfolioData } from '@/lib/portfolio-data';
import { cn } from '@/lib/utils';

const PARALLELS = [
  {
    id: 'acclimatize',
    tab: '01 · Acclimatization',
    mountainTitle: 'Stage camps before the summit push',
    mountainBody:
      'Climbing straight into thin air invites failure. You climb high, sleep low, and let physiology adapt before committing to an exposed ridge.',
    codeTitle: 'Canary rollouts & shadow traffic',
    codeBody:
      'Production ML and backend releases follow the same rule: validate on shadow traffic, watch p99 latency and drift metrics, and keep an instant rollback line rigged.',
    ridgePath: 'M0,66 Q45,62 85,44 T175,26 T260,12 L300,28',
    signalPath: 'M0,52 L55,52 L75,38 L105,54 L155,48 L195,24 L235,44 L300,42',
  },
  {
    id: 'weight',
    tab: '02 · Pack Weight',
    mountainTitle: 'Every extra gram compounds over twelve hours',
    mountainBody:
      'On steep snow, anything in your rucksack that does not keep you warm, hydrated, or belayed becomes dead weight before noon.',
    codeTitle: 'Small dependencies, readable services',
    codeBody:
      'I favor standard libraries, typed schemas, and lean Go/FastAPI services over sprawling abstractions—code that stays easy to debug at 3 a.m.',
    ridgePath: 'M0,70 L65,48 L115,56 L185,18 L240,40 L300,24',
    signalPath: 'M0,48 L90,48 L110,42 L140,48 L210,48 L230,36 L300,48',
  },
  {
    id: 'weather',
    tab: '03 · Whiteout Calm',
    mountainTitle: 'When visibility drops, trust bearings over instinct',
    mountainBody:
      'A sudden squall erases the horizon in minutes. Safe teams slow down, read altimeter and compass bearings, and communicate clearly.',
    codeTitle: 'Observability & structured SitReps',
    codeBody:
      'During production incidents, guesswork burns time. OpenTelemetry traces, structured logs, and AI-assisted Situation Reports restore clarity fast.',
    ridgePath: 'M0,58 Q75,18 145,48 T300,20',
    signalPath: 'M0,60 L45,58 L80,22 L110,64 L145,44 L215,46 L300,45',
  },
  {
    id: 'rhythm',
    tab: '04 · Alpine Start',
    mountainTitle: 'Move early while the snowpack is firm',
    mountainBody:
      'Starting before dawn gives you stable snow bridges, calm winds, and quiet focus hours before afternoon clouds build in the valley.',
    codeTitle: 'Deep async mornings, crisp global handoffs',
    codeBody:
      'Mornings in IST go to uninterrupted architecture and model work; afternoons align cleanly with European and US remote teams via written specs.',
    ridgePath: 'M0,74 Q95,68 160,34 T300,14',
    signalPath: 'M0,62 Q90,56 155,38 T300,26',
  },
] as const;

function RidgeAndRuntimeVisual() {
  const [activeIdx, setActiveIdx] = useState(0);
  const current = PARALLELS[activeIdx];

  return (
    <div className="space-y-5 border-t border-white/[0.08] pt-4">
      <div className="flex flex-wrap gap-1.5" role="tablist" aria-label="Mountain and engineering parallels">
        {PARALLELS.map((item, idx) => (
          <button
            key={item.id}
            type="button"
            role="tab"
            aria-selected={idx === activeIdx}
            onClick={() => setActiveIdx(idx)}
            className={cn(
              'rounded border px-2.5 py-1 font-mono text-[11px] transition',
              idx === activeIdx
                ? 'border-[#d9822b]/60 bg-[#d9822b]/15 text-[#f5f4f0]'
                : 'border-white/[0.08] bg-[#0c0c0b] text-[#8f8d87] hover:text-[#d4d2cc]',
            )}
          >
            {item.tab}
          </button>
        ))}
      </div>

      {/* Dual-trace visual: solid stone contour = Himalayan ridgeline, amber trace = production telemetry */}
      <div className="rounded-md border border-white/[0.06] bg-[#0c0c0b] px-4 py-3">
        <div className="mb-2 flex items-center justify-between font-mono text-[10px] text-[#8f8d87]">
          <span className="inline-flex items-center gap-1.5">
            <span className="h-px w-3 bg-[#ededea]/60" /> Ridge profile
          </span>
          <span className="inline-flex items-center gap-1.5 text-[#e8a864]">
            <span className="h-px w-3 bg-[#d9822b]" /> System telemetry
          </span>
        </div>
        <svg viewBox="0 0 300 80" className="h-20 w-full overflow-visible" aria-hidden>
          <path
            d={current.ridgePath}
            fill="none"
            stroke="rgba(237,237,234,0.42)"
            strokeWidth="1.5"
          />
          <path
            d={current.signalPath}
            fill="none"
            stroke="#d9822b"
            strokeWidth="1.6"
            strokeDasharray="3 2"
          />
        </svg>
      </div>

      <div className="grid gap-4 sm:grid-cols-2">
        <div className="rounded-md border border-white/[0.06] bg-[#0c0c0b] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#8f8d87]">
            On the Mountain
          </p>
          <h4 className="mt-1.5 text-sm font-medium text-[#f5f4f0]">{current.mountainTitle}</h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[#9c9a94]">{current.mountainBody}</p>
        </div>

        <div className="rounded-md border border-[#d9822b]/25 bg-[#0c0c0b] p-4">
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-[#d9822b]">
            In Production
          </p>
          <h4 className="mt-1.5 text-sm font-medium text-[#f5f4f0]">{current.codeTitle}</h4>
          <p className="mt-1.5 text-xs leading-relaxed text-[#9c9a94]">{current.codeBody}</p>
        </div>
      </div>
    </div>
  );
}

export function AboutMeCode() {
  return (
    <section id="basecamp" className="bg-[#0c0c0b] px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl space-y-16 border-t border-white/[0.08] pt-12">
        {/* Asymmetric Editorial Lead */}
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-end">
          <div className="space-y-5 lg:col-span-5">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8d87]">
              01 / Field Notes
            </p>
            <h2 className="text-3xl font-medium leading-[1.1] tracking-tight text-[#f5f4f0] sm:text-5xl">
              Remote by craft.{' '}
              <span className="font-editorial italic font-normal text-[#e6dfd3]">
                Drawn to high ground.
              </span>
            </h2>
            <p className="text-[15px] leading-relaxed text-[#a8a6a0]">
              {portfolioData.about}
            </p>
            <p className="text-[15px] leading-relaxed text-[#8f8d87]">
              Working asynchronously lets me pair deep, uninterrupted engineering stretches at my desk with multi-day treks in the Himalayas—bringing the same discipline around margin, preparation, and calm incident response back to production systems.
            </p>
          </div>

          <figure className="lg:col-span-7">
            <div className="relative aspect-[16/10] w-full overflow-hidden rounded-lg border border-white/[0.08] bg-[#131311]">
              <Image
                src="/images/himalayas/ama-dablam.jpg"
                alt="Ama Dablam southwest ridge in the Khumbu Himalayas"
                fill
                sizes="(max-width: 1024px) 100vw, 58vw"
                className="object-cover object-center brightness-[0.88] contrast-[1.04]"
              />
            </div>
            <figcaption className="mt-3 flex items-center justify-between font-mono text-[11px] text-[#8f8d87]">
              <span>Ama Dablam (6,812 m) · Khumbu Himal</span>
              <span>27°51′40″N 86°51′40″E</span>
            </figcaption>
          </figure>
        </div>

        {/* Restrained 21st.dev Spotlight Bento */}
        <BentoGrid>
          <BentoCard
            colSpan={2}
            rowSpan={2}
            label="Ridge & Runtime"
            title="Why mountaineering makes me a calmer systems engineer"
            description="Four shared principles between high-altitude routes and resilient backend & MLOps work."
            visual={<RidgeAndRuntimeVisual />}
          />

          <BentoCard
            label="Remote Rhythm"
            title="Async collaboration"
            description="Based in India (UTC+5:30) with written handoffs and overlap across European and US mornings."
            visual={
              <dl className="divide-y divide-white/[0.06] border-t border-white/[0.08] font-mono text-[11px]">
                <div className="flex justify-between py-2">
                  <dt className="text-[#8f8d87]">Base</dt>
                  <dd className="text-[#ededea]">Lucknow · IST</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#8f8d87]">EU / UK overlap</dt>
                  <dd className="text-[#ededea]">13:30 – 21:30 IST</dd>
                </div>
                <div className="flex justify-between py-2">
                  <dt className="text-[#8f8d87]">US sync window</dt>
                  <dd className="text-[#ededea]">19:30 – 23:00 IST</dd>
                </div>
              </dl>
            }
          />

          <BentoCard
            label="Academic Background"
            title="Education"
            visual={
              <div className="divide-y divide-white/[0.06] border-t border-white/[0.08] text-xs">
                {portfolioData.education.map((edu) => (
                  <div key={edu.degree} className="py-2.5 first:pt-2.5 last:pb-0">
                    <div className="flex items-baseline justify-between gap-2">
                      <span className="font-medium text-[#ededea]">{edu.degree}</span>
                      <span className="font-mono text-[10.5px] text-[#8f8d87]">{edu.period}</span>
                    </div>
                    <p className="mt-0.5 text-[11.5px] text-[#8f8d87]">{edu.institution}</p>
                  </div>
                ))}
              </div>
            }
          />

          <BentoCard
            colSpan={2}
            label="Current Focus"
            title="Active research & engineering problems"
            visual={
              <ol className="grid gap-3 border-t border-white/[0.08] pt-4 text-xs text-[#c8c6c0] sm:grid-cols-2">
                {portfolioData.exploring.map((item, idx) => (
                  <li key={item} className="flex items-baseline gap-2.5">
                    <span className="font-mono text-[10.5px] text-[#d9822b]">0{idx + 1}</span>
                    <span className="leading-relaxed">{item}</span>
                  </li>
                ))}
              </ol>
            }
          />

          <BentoCard
            label="Credentials"
            title="Verified coursework"
            visual={
              <ul className="divide-y divide-white/[0.06] border-t border-white/[0.08] text-xs">
                {portfolioData.certifications.map((c) => (
                  <li key={c.name} className="flex items-baseline justify-between gap-2 py-2">
                    <span className="text-[#ededea]">{c.name}</span>
                    <span className="font-mono text-[10.5px] text-[#8f8d87]">{c.status}</span>
                  </li>
                ))}
              </ul>
            }
          />
        </BentoGrid>
      </div>
    </section>
  );
}
