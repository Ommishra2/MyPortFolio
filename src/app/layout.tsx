import type { Metadata } from 'next';
import './globals.css';
import { Toaster } from '@/components/ui/toaster';
import { SmoothScroll } from '@/components/shared/smooth-scroll';

export const metadata: Metadata = {
  title: 'Om Prakash Mishra | Remote Backend & MLOps Engineer · Himalayan Mountaineer',
  description:
    'Interactive 3D portfolio of Om Prakash Mishra — Remote Backend Engineer, MLOps & Data Science specialist shipping cloud-native AI systems from the Indian Himalayas.',
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark" suppressHydrationWarning>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        <link
          href="https://fonts.googleapis.com/css2?family=Instrument+Serif:ital@0;1&family=Inter:wght@300;400;500;600;700&family=JetBrains+Mono:wght@400;500;600&family=Space+Grotesk:wght@500;600;700&display=swap"
          rel="stylesheet"
        />
      </head>
      <body
        suppressHydrationWarning
        className="font-body antialiased bg-[#0c0c0b] text-[#ededea] selection:bg-[#d9822b]/30 selection:text-[#f5f4f0]"
      >
        {children}
        <SmoothScroll />
        <Toaster />
      </body>
    </html>
  );
}
