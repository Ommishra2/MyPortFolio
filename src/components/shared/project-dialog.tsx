import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from '@/components/ui/dialog';
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from '@/components/ui/carousel';
import Image from 'next/image';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import type { Project } from '@/lib/portfolio-data';

interface ProjectDialogProps {
  project: Project;
  open: boolean;
  onOpenChange: (open: boolean) => void;
}

export function ProjectDialog({ project, open, onOpenChange }: ProjectDialogProps) {
  const hasGallery = project.images.length > 0;

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent
        className={`border-white/[0.1] bg-[#131311] text-[#ededea] ${
          hasGallery ? 'sm:max-w-3xl' : 'sm:max-w-xl'
        }`}
      >
        <DialogHeader>
          <DialogTitle className="text-2xl font-medium tracking-tight text-[#f5f4f0]">
            {project.name}
          </DialogTitle>
        </DialogHeader>

        <div className={`grid gap-8 py-2 ${hasGallery ? 'md:grid-cols-2' : 'grid-cols-1'}`}>
          {hasGallery && (
            <Carousel className="w-full">
              <CarouselContent>
                {project.images.map((src, index) => (
                  <CarouselItem key={src}>
                    <div className="relative aspect-video overflow-hidden rounded-md border border-white/[0.08]">
                      <Image
                        src={src}
                        alt={`${project.name} screenshot ${index + 1}`}
                        fill
                        sizes="(max-width: 768px) 90vw, 420px"
                        className="object-cover"
                      />
                    </div>
                  </CarouselItem>
                ))}
              </CarouselContent>
              {project.images.length > 1 && (
                <>
                  <CarouselPrevious className="left-3 border-white/15 bg-black/60 text-white" />
                  <CarouselNext className="right-3 border-white/15 bg-black/60 text-white" />
                </>
              )}
            </Carousel>
          )}

          <div className="space-y-5">
            <DialogDescription className="text-sm leading-relaxed text-[#b5b3ad]">
              {project.description}
            </DialogDescription>

            <div className="border-t border-white/[0.08] pt-4">
              <h4 className="mb-2.5 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f8d87]">
                Stack &amp; Infrastructure
              </h4>
              <div className="flex flex-wrap gap-1.5">
                {project.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded border border-white/[0.08] bg-[#0c0c0b] px-2.5 py-1 font-mono text-[11px] text-[#d4d2cc]"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </div>

            {(project.demoUrl || project.sourceUrl) && (
              <div className="flex items-center gap-5 border-t border-white/[0.08] pt-4 text-xs font-medium">
                {project.demoUrl && (
                  <Link
                    href={project.demoUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#f5f4f0] hover:text-[#d9822b]"
                  >
                    Open live deployment <ArrowUpRight className="size-3.5" />
                  </Link>
                )}
                {project.sourceUrl && (
                  <Link
                    href={project.sourceUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#b5b3ad] hover:text-[#f5f4f0]"
                  >
                    View source repository <ArrowUpRight className="size-3.5" />
                  </Link>
                )}
              </div>
            )}
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
}
