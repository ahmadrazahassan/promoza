import React from 'react';
import Link from 'next/link';
import { Home, Compass } from 'lucide-react';
import Button from '@/components/ui/button';

export const metadata = {
  title: 'Page Not Found | Promoza',
  description: 'The page you are looking for does not exist on Promoza.',
};

export default function NotFound() {
  return (
    <div className="flex flex-col items-center justify-center text-center py-20 lg:py-32 max-w-md mx-auto gap-6">
      
      {/* 404 Tag */}
      <span className="text-[10px] uppercase tracking-widest text-[#d4f717] bg-[#43464d] font-extrabold px-4 py-1.5 rounded-full border border-white/10 shadow-md font-display">
        Error 404
      </span>

      {/* Confident Heading */}
      <h1 className="text-3xl sm:text-4xl font-black text-dark-surface tracking-tight font-display leading-none mt-2">
        Page not found.
      </h1>

      {/* Subtext */}
      <p className="text-xs sm:text-sm text-[#43464d]/70 leading-relaxed max-w-xs font-semibold">
        The page you are looking for has been moved, renamed, or doesn&apos;t exist. Let&apos;s get you back on track.
      </p>

      {/* Action CTA Buttons */}
      <div className="flex flex-col sm:flex-row gap-4 w-full mt-4 justify-center">
        <Link href="/">
          <Button variant="primary" size="sm" icon={<Home className="w-4 h-4 text-[#1a1a1a]" strokeWidth={2.5} />} className="w-full sm:w-auto">
            Go Home
          </Button>
        </Link>
        
        <Link href="/deals">
          <Button variant="outline" size="sm" icon={<Compass className="w-4 h-4 text-[#43464d]" strokeWidth={2.5} />} className="w-full sm:w-auto">
            Browse Deals
          </Button>
        </Link>
      </div>

    </div>
  );
}
