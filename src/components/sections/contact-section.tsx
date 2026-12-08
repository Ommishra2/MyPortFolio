'use client';

import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import Link from 'next/link';
import { ArrowUpRight, Check, Copy } from 'lucide-react';
import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormLabel,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { useToast } from '@/hooks/use-toast';
import { portfolioData } from '@/lib/portfolio-data';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

export function ContactSection() {
  const { toast } = useToast();
  const [copied, setCopied] = useState(false);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: { name: '', email: '', message: '' },
  });

  function onSubmit(values: z.infer<typeof formSchema>) {
    void values;
    toast({
      title: 'Note recorded',
      description: "Thanks for reaching out—I'll reply within 24 hours.",
    });
    form.reset();
  }

  const copyEmail = () => {
    navigator.clipboard?.writeText(portfolioData.contact.email);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <section id="contact" className="bg-[#0c0c0b] px-5 py-24 md:px-8 md:py-32">
      <div className="mx-auto max-w-6xl border-t border-white/[0.08] pt-12">
        <div className="grid gap-12 lg:grid-cols-12">
          <div className="space-y-8 lg:col-span-5">
            <div className="space-y-3">
              <p className="font-mono text-xs uppercase tracking-[0.18em] text-[#8f8d87]">
                05 / Contact
              </p>
              <h2 className="text-3xl font-medium tracking-tight text-[#f5f4f0] sm:text-5xl">
                Start a{' '}
                <span className="font-editorial italic font-normal text-[#e6dfd3]">
                  conversation.
                </span>
              </h2>
              <p className="text-sm leading-relaxed text-[#9c9a94]">
                Hiring for a remote backend, data, or MLOps role—or comparing notes on Himalayan routes? Write directly or send a note alongside.
              </p>
            </div>

            <div className="space-y-2 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f8d87]">
                Direct Email
              </p>
              <div className="flex items-center gap-3">
                <a
                  href={`mailto:${portfolioData.contact.email}`}
                  className="text-base font-medium text-[#f5f4f0] underline decoration-white/25 underline-offset-4 hover:decoration-[#d9822b]"
                >
                  {portfolioData.contact.email}
                </a>
                <button
                  type="button"
                  onClick={copyEmail}
                  aria-label="Copy email address"
                  className="inline-flex items-center gap-1 rounded border border-white/[0.1] bg-[#131311] px-2 py-1 font-mono text-[11px] text-[#9c9a94] hover:text-[#ededea]"
                >
                  {copied ? <Check className="size-3 text-[#d9822b]" /> : <Copy className="size-3" />}
                  {copied ? 'Copied' : 'Copy'}
                </button>
              </div>
            </div>

            <div className="space-y-2 border-t border-white/[0.08] pt-6">
              <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-[#8f8d87]">
                Elsewhere
              </p>
              <div className="flex flex-wrap gap-x-6 gap-y-2 text-sm">
                {portfolioData.socials.map((s) => (
                  <Link
                    key={s.name}
                    href={s.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 text-[#c8c6c0] hover:text-[#f5f4f0]"
                  >
                    {s.name} <ArrowUpRight className="size-3.5 text-[#8f8d87]" />
                  </Link>
                ))}
              </div>
            </div>
          </div>

          <div className="lg:col-span-7 rounded-lg border border-white/[0.08] bg-[#131311] p-6 md:p-8">
            <Form {...form}>
              <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-5">
                <div className="grid gap-5 sm:grid-cols-2">
                  <FormField
                    control={form.control}
                    name="name"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs text-[#b5b3ad]">Name</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="Your name"
                            className="bg-[#0c0c0b] border-white/[0.1]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                  <FormField
                    control={form.control}
                    name="email"
                    render={({ field }) => (
                      <FormItem>
                        <FormLabel className="text-xs text-[#b5b3ad]">Email</FormLabel>
                        <FormControl>
                          <Input
                            placeholder="you@domain.com"
                            className="bg-[#0c0c0b] border-white/[0.1]"
                            {...field}
                          />
                        </FormControl>
                        <FormMessage />
                      </FormItem>
                    )}
                  />
                </div>
                <FormField
                  control={form.control}
                  name="message"
                  render={({ field }) => (
                    <FormItem>
                      <FormLabel className="text-xs text-[#b5b3ad]">Message</FormLabel>
                      <FormControl>
                        <Textarea
                          rows={5}
                          placeholder="Tell me about the team, system, or project..."
                          className="bg-[#0c0c0b] border-white/[0.1]"
                          {...field}
                        />
                      </FormControl>
                      <FormMessage />
                    </FormItem>
                  )}
                />
                <Button
                  type="submit"
                  className="bg-[#ededea] text-[#0c0c0b] hover:bg-white font-medium px-6"
                >
                  Send message
                </Button>
              </form>
            </Form>
          </div>
        </div>
      </div>
    </section>
  );
}
