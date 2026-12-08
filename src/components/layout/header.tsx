'use client';

import React, { useEffect, useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight, Menu, X } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { cn } from '@/lib/utils';
import { portfolioData } from '@/lib/portfolio-data';

const navLinks = [
  { href: '#basecamp', label: 'Field Notes' },
  { href: '#expeditions', label: 'Selected Work' },
  { href: '#topo', label: 'Ethos & Stack' },
  { href: '#gear', label: 'Capabilities' },
  { href: '#contact', label: 'Contact' },
];

export function Header() {
  const [isScrolled, setIsScrolled] = useState(false);
  const [open, setOpen] = useState(false);
  const [istTime, setIstTime] = useState<string>('');

  useEffect(() => {
    const onScroll = () => setIsScrolled(window.scrollY > 32);
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const tick = () => {
      const formatted = new Intl.DateTimeFormat('en-GB', {
        timeZone: 'Asia/Kolkata',
        hour: '2-digit',
        minute: '2-digit',
        hour12: false,
      }).format(new Date());
      setIstTime(`${formatted} IST`);
    };
    tick();
    const id = setInterval(tick, 30_000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open]);

  return (
    <header
      className={cn(
        'fixed top-0 inset-x-0 z-50 transition-colors duration-300',
        isScrolled || open
          ? 'bg-[#0c0c0b]/92 backdrop-blur-md border-b border-white/[0.08]'
          : 'bg-gradient-to-b from-black/60 to-transparent',
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-5 md:px-8">
        <div className="flex items-baseline gap-4">
          <Link href="#top" className="text-sm font-medium tracking-tight text-[#ededea] hover:text-white">
            {portfolioData.name}
          </Link>
          {istTime && (
            <span className="hidden sm:inline font-mono text-[11px] tabular-nums text-[#8f8d87]">
              India · {istTime}
            </span>
          )}
        </div>

        <nav className="hidden md:flex items-center gap-7 text-[13px] text-[#b5b3ad]">
          {navLinks.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="transition-colors hover:text-[#ededea]"
            >
              {link.label}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center">
          <Link
            href="#contact"
            className="inline-flex items-center gap-1 text-[13px] font-medium text-[#ededea] border-b border-white/25 pb-0.5 transition hover:border-[#d9822b] hover:text-white"
          >
            Get in touch <ArrowUpRight className="size-3.5 text-[#d9822b]" />
          </Link>
        </div>

        {/* Deterministic static aria-controls ID avoids SSR/client Radix useId hydration mismatches */}
        <div className="md:hidden">
          <Button
            type="button"
            variant="ghost"
            size="icon"
            aria-expanded={open}
            aria-controls="site-mobile-nav"
            onClick={() => setOpen((v) => !v)}
            className="text-[#ededea]"
          >
            {open ? <X className="size-5" /> : <Menu className="size-5" />}
            <span className="sr-only">Toggle navigation menu</span>
          </Button>
        </div>
      </div>

      {open && (
        <div
          id="site-mobile-nav"
          className="md:hidden border-t border-white/[0.08] bg-[#0c0c0b] px-5 pb-6 pt-2"
        >
          <nav className="flex flex-col divide-y divide-white/[0.08]">
            {navLinks.map((link) => (
              <Link
                key={link.href}
                href={link.href}
                onClick={() => setOpen(false)}
                className="py-3.5 text-sm text-[#d4d2cc] hover:text-white"
              >
                {link.label}
              </Link>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
