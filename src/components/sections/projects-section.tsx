import { portfolioData } from '@/lib/portfolio-data';
import { ProjectCard } from '../shared/project-card';

export function ProjectsSection() {
  return (
    <section id="expeditions" className="bg-[#0c0c0b] px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl border-t border-white/[0.08] pt-12">
        <div className="mb-14 flex flex-col justify-between gap-6 md:flex-row md:items-end">
          <div className="max-w-xl space-y-3">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8d87]">
              02 / Selected Work
            </p>
            <h2 className="text-3xl font-medium tracking-tight text-[#f5f4f0] sm:text-5xl">
              Systems shipped end to end,{' '}
              <span className="font-editorial italic font-normal text-[#e6dfd3]">
                built to stay up.
              </span>
            </h2>
          </div>
          <p className="max-w-sm text-sm leading-relaxed text-[#8f8d87]">
            Production incident tooling, vector retrieval pipelines, and full-stack applications across Go, Python, and TypeScript.
          </p>
        </div>

        <div className="grid gap-8 md:grid-cols-2">
          {portfolioData.projects.map((project, index) => (
            <ProjectCard key={project.name} project={project} index={index} />
          ))}
        </div>
      </div>
    </section>
  );
}
