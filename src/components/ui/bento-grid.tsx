"use client";
// Adapted from 21st.dev "Bento Grid" (my/bento-grid) with restrained neutral-stone editorial styling.

import { ArrowRight } from "lucide-react";
import { motion, useMotionValue, useReducedMotion, type Variants } from "framer-motion";
import { type MouseEvent, type ReactNode, useEffect, useState } from "react";
import { cn } from "@/lib/utils";

export type BentoSpan = 1 | 2 | 3;

const EASE_OUT = [0.22, 1, 0.36, 1] as const;
const COL_SPAN: Record<BentoSpan, string> = { 1: "", 2: "md:col-span-2", 3: "md:col-span-3" };
const ROW_SPAN: Record<BentoSpan, string> = { 1: "", 2: "md:row-span-2", 3: "md:row-span-3" };
const SPOT_SIZE = 340;

function useHoverCapable() {
  const [can, setCan] = useState(false);
  useEffect(() => {
    const mq = window.matchMedia("(hover: hover) and (pointer: fine)");
    setCan(mq.matches);
    const on = (e: MediaQueryListEvent) => setCan(e.matches);
    mq.addEventListener("change", on);
    return () => mq.removeEventListener("change", on);
  }, []);
  return can;
}

export function BentoGrid({ children, className }: { children: ReactNode; className?: string }) {
  return (
    <motion.div
      initial="hidden"
      whileInView="show"
      viewport={{ once: true, amount: 0.15 }}
      variants={{ show: { transition: { staggerChildren: 0.06 } } }}
      className={cn("grid grid-cols-1 md:grid-cols-3 auto-rows-[minmax(11rem,auto)] gap-4", className)}
    >
      {children}
    </motion.div>
  );
}

export interface BentoCardProps {
  label?: string;
  title: ReactNode;
  description?: ReactNode;
  visual?: ReactNode;
  href?: string;
  cta?: ReactNode;
  colSpan?: BentoSpan;
  rowSpan?: BentoSpan;
  spotlightColor?: string;
  className?: string;
}

export function BentoCard({
  label,
  title,
  description,
  visual,
  href,
  cta = "Read more",
  colSpan = 1,
  rowSpan = 1,
  spotlightColor = "rgba(217, 130, 43, 0.35)",
  className,
}: BentoCardProps) {
  const reduce = useReducedMotion();
  const canHover = useHoverCapable();
  const [hovered, setHovered] = useState(false);
  const x = useMotionValue(-SPOT_SIZE);
  const y = useMotionValue(-SPOT_SIZE);

  const onMove = (e: MouseEvent<HTMLElement>) => {
    if (!canHover) return;
    const r = e.currentTarget.getBoundingClientRect();
    x.set(e.clientX - r.left - SPOT_SIZE / 2);
    y.set(e.clientY - r.top - SPOT_SIZE / 2);
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 14 },
    show: { opacity: 1, y: 0, transition: { duration: 0.45, ease: EASE_OUT } },
  };

  const spot = (cls: string) => (
    <motion.span
      aria-hidden
      style={{
        x,
        y,
        width: SPOT_SIZE,
        height: SPOT_SIZE,
        background: `radial-gradient(circle closest-side, ${spotlightColor}, transparent)`,
      }}
      className={cn("pointer-events-none absolute left-0 top-0 rounded-full", cls)}
    />
  );

  return (
    <motion.article
      variants={item}
      onMouseMove={onMove}
      onMouseEnter={() => setHovered(true)}
      onMouseLeave={() => setHovered(false)}
      className={cn(
        "group/bento relative isolate flex flex-col justify-between overflow-hidden rounded-lg border border-white/[0.08] bg-[#131311] p-6 text-[#ededea]",
        COL_SPAN[colSpan],
        ROW_SPAN[rowSpan],
        className,
      )}
    >
      {canHover && (
        <span
          aria-hidden
          className={cn(
            "pointer-events-none absolute inset-0 z-20 overflow-hidden rounded-[inherit] p-px transition-opacity duration-300 [mask-composite:exclude] [mask:linear-gradient(#000_0_0)_content-box,linear-gradient(#000_0_0)]",
            hovered ? "opacity-100" : "opacity-0",
          )}
        >
          {spot("opacity-90")}
        </span>
      )}

      <div>
        {label && (
          <p className="mb-2 font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f8d87]">
            {label}
          </p>
        )}
        <h3 className="text-lg font-medium tracking-tight text-[#ededea]">{title}</h3>
        {description && (
          <p className="mt-1.5 text-sm leading-relaxed text-[#9c9a94]">{description}</p>
        )}
      </div>

      {visual && <div className="mt-6 w-full">{visual}</div>}

      {href && (
        <a
          href={href}
          target={href.startsWith("http") ? "_blank" : undefined}
          rel="noopener noreferrer"
          className="mt-4 inline-flex w-fit items-center gap-1 text-xs font-medium text-[#ededea] outline-none after:absolute after:inset-0 after:z-30 after:content-['']"
        >
          {cta}
          <ArrowRight aria-hidden className="size-3.5 transition-transform duration-200 group-hover/bento:translate-x-0.5" />
        </a>
      )}
    </motion.article>
  );
}
