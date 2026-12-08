'use client';

import { useState } from 'react';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight, RotateCw } from 'lucide-react';
import { ProjectDialog } from './project-dialog';
import type { Project } from '@/lib/portfolio-data';

const DOCUMENTARY_PLATES = [
  { src: '/images/himalayas/everest-north.jpg', plate: 'Chomolungma North Face · 8,848 m' },
  { src: '/images/himalayas/khumbu-aerial.jpg', plate: 'Ngozumpa Glacier & Khumbu · 5,400 m' },
  { src: '/images/himalayas/ama-dablam.jpg', plate: 'Ama Dablam Ridge · 6,812 m' },
  { src: '/images/himalayas/annapurna.jpg', plate: 'Annapurna Massif · 8,091 m' },
];

/** Realistic product interface previews for backend/AI projects without static PNGs */
function SystemInterfacePreview({ name }: { name: string }) {
  if (name.includes('CortexOps')) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0e0f12] p-4 font-mono text-[10.5px] text-[#d4d2cc]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <div className="flex items-center gap-2">
            <span className="size-2 rounded-full bg-[#d9822b]" />
            <span className="text-[#f5f4f0] font-medium">CortexOps · SitRep #INC-204</span>
          </div>
          <span className="rounded bg-[#d9822b]/15 px-1.5 py-0.5 text-[9.5px] text-[#e8a864]">
            TTU −68%
          </span>
        </div>

        <div className="my-auto space-y-2 py-2">
          <div className="rounded border border-white/[0.07] bg-[#141519] p-2.5 space-y-1.5">
            <div className="flex justify-between text-[9.5px] text-[#8f8d87]">
              <span>OTEL TRACE · gRPC STREAM</span>
              <span>p99: 412ms → 38ms</span>
            </div>
            <div className="space-y-1">
              <div className="flex items-center gap-2">
                <span className="w-20 truncate text-[#9c9a94]">ingestor-go</span>
                <div className="h-1.5 flex-1 rounded-sm bg-white/[0.06] overflow-hidden">
                  <div className="h-full w-[82%] bg-[#ededea]/60" />
                </div>
              </div>
              <div className="flex items-center gap-2">
                <span className="w-20 truncate text-[#9c9a94]">postgres-wal</span>
                <div className="h-1.5 flex-1 rounded-sm bg-white/[0.06] overflow-hidden">
                  <div className="h-full w-[45%] bg-[#d9822b]" />
                </div>
              </div>
            </div>
          </div>

          <div className="rounded border border-white/[0.07] bg-[#141519] p-2.5">
            <p className="text-[9.5px] uppercase tracking-wider text-[#8f8d87]">AI Situation Summary</p>
            <p className="mt-1 font-sans text-[11px] leading-snug text-[#e5e3dd]">
              Connection pool saturation isolated to replica-02 following deploy <code className="text-[#e8a864]">a91f3c</code>; automated traffic drain verified.
            </p>
          </div>
        </div>

        <div className="flex justify-between border-t border-white/10 pt-2 text-[9.5px] text-[#8f8d87]">
          <span>Go · Python · OpenTelemetry</span>
          <span>Click to inspect details ↗</span>
        </div>
      </div>
    );
  }

  if (name.includes('RAG')) {
    return (
      <div className="flex h-full w-full flex-col justify-between bg-[#0e0f12] p-4 font-mono text-[10.5px] text-[#d4d2cc]">
        <div className="flex items-center justify-between border-b border-white/10 pb-2">
          <span className="text-[#f5f4f0] font-medium">Atlas Vector Search · Inspector</span>
          <span className="rounded bg-emerald-500/15 px-1.5 py-0.5 text-[9.5px] text-emerald-300">
            +60% Recall
          </span>
        </div>

        <div className="my-auto space-y-2 py-2">
          <div className="rounded border border-white/[0.07] bg-[#141519] px-2.5 py-1.5 text-[10px] text-[#b5b3ad]">
            <span className="text-[#d9822b]">query:</span> &quot; anomalous margin drift in Q3 settlement pipeline &quot;
          </div>

          <div className="space-y-1.5">
            {[
              { doc: 'risk_policy_v4.pdf · chunk #18', score: '0.942' },
              { doc: 'vertex_embeddings_spec.md · #04', score: '0.908' },
              { doc: 'ledger_reconciliation.py · L142', score: '0.879' },
            ].map((hit) => (
              <div
                key={hit.doc}
                className="flex items-center justify-between rounded border border-white/[0.06] bg-[#141519] px-2.5 py-1.5"
              >
                <span className="truncate text-[#e5e3dd]">{hit.doc}</span>
                <span className="ml-2 shrink-0 text-[#e8a864]">cos {hit.score}</span>
              </div>
            ))}
          </div>
        </div>

        <div className="flex justify-between border-t border-white/10 pt-2 text-[9.5px] text-[#8f8d87]">
          <span>MongoDB Atlas · Vertex AI · NLP</span>
          <span>Click to inspect details ↗</span>
        </div>
      </div>
    );
  }

  return (
    <div className="flex h-full w-full flex-col justify-between bg-[#0e0f12] p-4 font-mono text-[10.5px] text-[#d4d2cc]">
      <div className="flex items-center justify-between border-b border-white/10 pb-2">
        <span className="text-[#f5f4f0] font-medium">CareerCompass · Path Graph</span>
        <span className="text-[9.5px] text-[#8f8d87]">TypeScript · React</span>
      </div>

      <div className="my-auto py-2">
        <svg viewBox="0 0 280 96" className="w-full h-24">
          <line x1="38" y1="48" x2="132" y2="24" stroke="rgba(237,237,234,0.28)" strokeWidth="1.2" />
          <line x1="38" y1="48" x2="132" y2="72" stroke="rgba(237,237,234,0.28)" strokeWidth="1.2" />
          <line x1="132" y1="24" x2="234" y2="48" stroke="#d9822b" strokeWidth="1.4" />
          <line x1="132" y1="72" x2="234" y2="48" stroke="rgba(237,237,234,0.28)" strokeWidth="1.2" />

          <g>
            <rect x="6" y="36" width="64" height="24" rx="4" fill="#171715" stroke="rgba(255,255,255,0.16)" />
            <text x="38" y="51" textAnchor="middle" className="fill-[#ededea] text-[8px]">Foundations</text>
          </g>
          <g>
            <rect x="96" y="12" width="72" height="24" rx="4" fill="#171715" stroke="#d9822b" />
            <text x="132" y="27" textAnchor="middle" className="fill-[#f5f4f0] text-[8px]">Backend APIs</text>
          </g>
          <g>
            <rect x="96" y="60" width="72" height="24" rx="4" fill="#171715" stroke="rgba(255,255,255,0.16)" />
            <text x="132" y="75" textAnchor="middle" className="fill-[#b5b3ad] text-[8px]">Data Modeling</text>
          </g>
          <g>
            <rect x="196" y="36" width="76" height="24" rx="4" fill="#d9822b" />
            <text x="234" y="51" textAnchor="middle" className="fill-[#0c0c0b] font-semibold text-[8px]">MLOps Architect</text>
          </g>
        </svg>
      </div>

      <div className="flex justify-between border-t border-white/10 pt-2 text-[9.5px] text-[#8f8d87]">
        <span>Interactive Roadmap Milestones</span>
        <span>Click to inspect details ↗</span>
      </div>
    </div>
  );
}

export function ProjectCard({ project, index }: { project: Project; index: number }) {
  const [flipped, setFlipped] = useState(false);
  const [dialogOpen, setDialogOpen] = useState(false);
  const plate = DOCUMENTARY_PLATES[index % DOCUMENTARY_PLATES.length];

  return (
    <article
      onMouseEnter={() => setFlipped(true)}
      onMouseLeave={() => setFlipped(false)}
      className="group flex flex-col justify-between rounded-lg border border-white/[0.08] bg-[#131311] p-5 transition-colors hover:border-white/[0.2]"
    >
      <div>
        <div className="mb-4 flex items-center justify-between font-mono text-[11px] text-[#8f8d87]">
          <span>0{index + 1}</span>
          <button
            type="button"
            onClick={() => setFlipped((f) => !f)}
            className="inline-flex items-center gap-1.5 text-[#9c9a94] hover:text-[#ededea] transition"
            aria-label={`Flip ${project.name} preview`}
          >
            <span>{flipped ? 'Project interface' : 'Mountain plate'}</span>
            <RotateCw
              className={`size-3 text-[#d9822b] transition-transform duration-500 ${
                flipped ? 'rotate-180' : ''
              }`}
            />
          </button>
        </div>

        {/* 3D Flip Viewport: Front = Himalayan Documentary Photo, Back = Project Screenshot / Live UI */}
        <div
          role="button"
          tabIndex={0}
          aria-label={`Inspect ${project.name}`}
          onClick={() => setDialogOpen(true)}
          onKeyDown={(e) => {
            if (e.key === 'Enter' || e.key === ' ') {
              e.preventDefault();
              setDialogOpen(true);
            }
          }}
          style={{ perspective: '1400px' }}
          className="relative aspect-[16/10] w-full cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-[#d9822b] rounded-md"
        >
            <div
              style={{
                transformStyle: 'preserve-3d',
                transform: flipped ? 'rotateY(180deg)' : 'rotateY(0deg)',
                transitionTimingFunction: 'cubic-bezier(0.22, 1, 0.36, 1)',
              }}
              className="relative h-full w-full transition-transform duration-700"
            >
              {/* FRONT FACE — Himalayan Mountain Plate */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                }}
                className="absolute inset-0 overflow-hidden rounded-md border border-white/[0.06] bg-[#0c0c0b]"
              >
                <Image
                  src={plate.src}
                  alt={plate.plate}
                  fill
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover brightness-[0.86] contrast-[1.05]"
                />
                <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/80 via-black/35 to-transparent px-3.5 py-2.5 font-mono text-[10.5px]">
                  <span className="text-[#d4d2cc]">{plate.plate}</span>
                  <span className="text-[#d9822b]">Hover to reveal UI ↻</span>
                </div>
              </div>

              {/* BACK FACE — Project Screenshot or Live System UI */}
              <div
                style={{
                  backfaceVisibility: 'hidden',
                  WebkitBackfaceVisibility: 'hidden',
                  transform: 'rotateY(180deg)',
                }}
                className="absolute inset-0 overflow-hidden rounded-md border border-[#d9822b]/35 bg-[#0e0f12] shadow-2xl"
              >
                {project.images.length > 0 ? (
                  <div className="relative h-full w-full">
                    <Image
                      src={project.images[0]}
                      alt={`${project.name} application screenshot`}
                      fill
                      sizes="(max-width: 768px) 100vw, 50vw"
                      className="object-cover object-top"
                    />
                    <div className="absolute inset-x-0 bottom-0 flex items-center justify-between bg-gradient-to-t from-black/85 via-black/45 to-transparent px-3.5 py-2.5 font-mono text-[10.5px]">
                      <span className="text-[#f5f4f0]">{project.name} · Live Screenshot</span>
                      <span className="text-[#e8a864]">Click for {project.images.length} screens ↗</span>
                    </div>
                  </div>
                ) : (
                  <SystemInterfacePreview name={project.name} />
                )}
              </div>
            </div>
        </div>
        {dialogOpen && (
          <ProjectDialog project={project} open={dialogOpen} onOpenChange={setDialogOpen} />
        )}

        <h3 className="mt-5 text-xl font-medium tracking-tight text-[#f5f4f0]">{project.name}</h3>
        <p className="mt-2 text-sm leading-relaxed text-[#9c9a94]">{project.description}</p>
      </div>

      <div className="mt-6 flex flex-wrap items-center justify-between gap-4 border-t border-white/[0.08] pt-4">
        <div className="flex flex-wrap gap-x-3 gap-y-1 font-mono text-[11px] text-[#8f8d87]">
          {project.skills.slice(0, 5).map((s) => (
            <span key={s}>{s}</span>
          ))}
        </div>

        <div className="flex items-center gap-4 text-xs font-medium">
          {project.demoUrl && (
            <Link
              href={project.demoUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#ededea] hover:text-[#d9822b]"
            >
              Live site <ArrowUpRight className="size-3.5" />
            </Link>
          )}
          {project.sourceUrl && (
            <Link
              href={project.sourceUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-[#b5b3ad] hover:text-[#ededea]"
            >
              Source <ArrowUpRight className="size-3.5" />
            </Link>
          )}
        </div>
      </div>
    </article>
  );
}
