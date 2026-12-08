import { portfolioData } from '@/lib/portfolio-data';

export function Footer() {
  return (
    <footer className="border-t border-white/[0.08] bg-[#0c0c0b]">
      <div className="mx-auto flex max-w-6xl flex-col items-start justify-between gap-3 px-5 py-8 text-xs text-[#8f8d87] sm:flex-row sm:items-center md:px-8">
        <span>© {new Date().getFullYear()} {portfolioData.name}</span>
        <span className="font-mono text-[11px]">
          {portfolioData.basecamp.location} · {portfolioData.basecamp.coordinates}
        </span>
      </div>
    </footer>
  );
}
