import { portfolioData } from '@/lib/portfolio-data';

const DOMAINS = [
  {
    index: '01',
    title: 'Backend & Distributed Systems',
    summary: 'Typed APIs, service-to-service RPC, and incident observability.',
    stack: ['Python', 'FastAPI', 'Go', 'gRPC', 'Node.js', 'TypeScript', 'OpenTelemetry'],
  },
  {
    index: '02',
    title: 'Machine Learning & MLOps',
    summary: 'Training, evaluation, vector retrieval, and managed model serving.',
    stack: ['PyTorch', 'Scikit-learn', 'TensorFlow', 'NLP / RAG', 'GCP Vertex AI'],
  },
  {
    index: '03',
    title: 'Data & Cloud Infrastructure',
    summary: 'Relational schemas, vector search indexes, and reproducible deployments.',
    stack: ['PostgreSQL', 'MongoDB Atlas', 'Docker', 'Kubernetes', 'CI/CD', 'Linux'],
  },
  {
    index: '04',
    title: 'Interfaces & Product',
    summary: 'Fast, accessible React frontends and interactive WebGL surfaces.',
    stack: ['React', 'Next.js', 'Tailwind CSS', 'Three.js'],
  },
];

export function SkillsSection() {
  const totalKg = portfolioData.alpineKit
    .reduce((acc, item) => acc + parseFloat(item.weight), 0)
    .toFixed(1);

  return (
    <section id="gear" className="bg-[#0c0c0b] px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl border-t border-white/[0.08] pt-12">
        <div className="mb-14 max-w-xl space-y-3">
          <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8d87]">
            04 / Capabilities &amp; Field Kit
          </p>
          <h2 className="text-3xl font-medium tracking-tight text-[#f5f4f0] sm:text-5xl">
            Two packs,{' '}
            <span className="font-editorial italic font-normal text-[#e6dfd3]">
              one standard: carry what earns its weight.
            </span>
          </h2>
        </div>

        <div className="grid gap-12 lg:grid-cols-12">
          {/* Engineering Specifications */}
          <div className="lg:col-span-7 divide-y divide-white/[0.08] border-y border-white/[0.08]">
            {DOMAINS.map((d) => (
              <div key={d.index} className="py-6 grid gap-3 sm:grid-cols-12">
                <div className="sm:col-span-5">
                  <div className="flex items-baseline gap-2.5">
                    <span className="font-mono text-xs text-[#d9822b]">{d.index}</span>
                    <h3 className="text-base font-medium text-[#f5f4f0]">{d.title}</h3>
                  </div>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#8f8d87]">{d.summary}</p>
                </div>
                <div className="sm:col-span-7 flex flex-wrap content-start gap-1.5">
                  {d.stack.map((item) => (
                    <span
                      key={item}
                      className="rounded border border-white/[0.08] bg-[#131311] px-2.5 py-1 font-mono text-[11px] text-[#d4d2cc]"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* Alpine Kit Ledger */}
          <div className="lg:col-span-5 rounded-lg border border-white/[0.08] bg-[#131311] p-6 flex flex-col justify-between">
            <div>
              <div className="flex items-baseline justify-between border-b border-white/[0.08] pb-4">
                <h3 className="text-base font-medium text-[#f5f4f0]">High-Altitude Pack Ledger</h3>
                <span className="font-mono text-xs text-[#8f8d87]">Trail + Teahouse</span>
              </div>
              <ul className="divide-y divide-white/[0.06]">
                {portfolioData.alpineKit.map((k) => (
                  <li key={k.item} className="flex items-baseline justify-between gap-4 py-3.5">
                    <div>
                      <p className="text-sm text-[#ededea]">{k.item}</p>
                      <p className="mt-0.5 text-xs text-[#8f8d87]">{k.spec}</p>
                    </div>
                    <span className="shrink-0 font-mono text-xs tabular-nums text-[#b5b3ad]">
                      {k.weight}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            <div className="mt-6 flex items-baseline justify-between border-t border-white/[0.08] pt-4 font-mono text-xs">
              <span className="text-[#8f8d87]">Base pack weight</span>
              <span className="tabular-nums text-[#f5f4f0]">{totalKg} kg</span>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
