'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { Send, Shield } from 'lucide-react';
import { useToast } from '@/components/ui/toast';
import { BRANDS } from '@/lib/content';
import AffiliateDisclosure from '@/components/AffiliateDisclosure';

export const Footer: React.FC = () => {
  const { showToast } = useToast();
  const [email, setEmail] = useState('');

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (email) {
      showToast(`Thank you for subscribing with ${email}!`);
      setEmail('');
    }
  };

  // Get popular brands (first 4)
  const popularBrands = BRANDS.slice(0, 4);

  return (
    <footer className="bg-[#1a1a1a] text-white w-full border-t border-white/5 py-12 sm:py-16 px-4 sm:px-6 lg:px-8 mt-auto">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-12 gap-12 lg:gap-16">
        
        {/* Brand Info & Newsletter (Left Column) */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-between gap-8">
          <div>
            <div className="flex items-center gap-2">
              <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-white">
                <ellipse cx="9" cy="12" rx="4.5" ry="7.5" fill="currentColor" fillOpacity="0.9" />
                <ellipse cx="15" cy="12" rx="4.5" ry="7.5" fill="currentColor" fillOpacity="0.35" />
              </svg>
              <span className="text-xl font-extrabold text-white tracking-tight font-display select-none">
                Promoza
              </span>
            </div>
            <p className="mt-3 text-sm text-white/60 max-w-sm leading-relaxed font-semibold">
              Curated, 100% verified coupons, promo codes, and discount links for best-in-class developer software and AI platforms. No fluff, no expired codes.
            </p>
          </div>

          {/* Newsletter Input styled with solid borders and a solid flat lime button (no gradients) */}
          <div className="max-w-sm w-full">
            <span className="text-xs uppercase font-extrabold tracking-widest text-[#d4f717] block mb-2.5 font-display">
              Subscribe to Deal Alerts
            </span>
            <form onSubmit={handleSubscribe} className="relative flex items-center bg-white/5 rounded-full border border-white/10 p-1 transition-all focus-within:border-white/20">
              <input
                suppressHydrationWarning
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="developer@work.com"
                className="w-full bg-transparent pl-4 pr-32 py-2 text-xs font-semibold text-white placeholder-white/30 focus:outline-none"
                required
              />
              <button
                type="submit"
                className="absolute right-1 h-8 px-4 rounded-full bg-[#d4f717] hover:bg-[#def03a] active:bg-[#c2e30c] text-[#1a1a1a] font-bold text-xs tracking-tight transition-colors flex items-center justify-center gap-1.5 focus-visible:outline-none cursor-pointer"
              >
                <span>Join</span>
                <Send className="w-3.5 h-3.5" strokeWidth={2.5} />
              </button>
            </form>
          </div>
        </div>

        {/* Links Navigation (Right Columns) */}
        <div className="col-span-12 md:col-span-4 lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs uppercase font-extrabold tracking-widest text-white/40 font-display">
            Categories
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/70 font-semibold">
            <li>
              <Link href="/deals?category=AI+Builders" className="hover:text-[#d4f717] transition-colors">
                AI Builders
              </Link>
            </li>
            <li>
              <Link href="/deals?category=AI+Assistants" className="hover:text-[#d4f717] transition-colors">
                AI Assistants
              </Link>
            </li>
            <li>
              <Link href="/deals?category=AI+Media" className="hover:text-[#d4f717] transition-colors">
                AI Media
              </Link>
            </li>
            <li>
              <Link href="/deals" className="hover:text-[#d4f717] transition-colors">
                All Deals
              </Link>
            </li>
          </ul>
        </div>

        <div className="col-span-12 md:col-span-4 lg:col-span-2 flex flex-col gap-4">
          <h4 className="text-xs uppercase font-extrabold tracking-widest text-white/40 font-display">
            Popular Brands
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/70 font-semibold">
            {popularBrands.map((brand) => (
              <li key={brand.slug}>
                <Link href={`/brand/${brand.slug}`} className="hover:text-[#d4f717] transition-colors">
                  {brand.name}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="col-span-12 md:col-span-4 lg:col-span-3 flex flex-col gap-4">
          <h4 className="text-xs uppercase font-extrabold tracking-widest text-white/40 font-display">
            Trust & Legal
          </h4>
          <ul className="flex flex-col gap-2.5 text-sm text-white/70 font-semibold">
            <li>
              <Link href="/about" className="hover:text-[#d4f717] transition-colors">
                About Promoza
              </Link>
            </li>
            <li>
              <Link href="/contact" className="hover:text-[#d4f717] transition-colors">
                Contact & Support
              </Link>
            </li>
            <li className="flex items-center gap-1.5">
              <Shield className="w-4 h-4 text-[#d4f717]" />
              <span className="text-white/50 text-xs font-semibold">100% Manual Verification</span>
            </li>
          </ul>
        </div>

      </div>

      <hr className="border-white/5 my-12 max-w-7xl mx-auto" />

      {/* Affiliate disclosure */}
      <div className="max-w-7xl mx-auto mb-6">
        <AffiliateDisclosure variant="inline" className="!text-white/40" />
      </div>

      {/* Bottom Footer Section */}
      <div className="max-w-7xl mx-auto flex flex-col sm:flex-row justify-between items-center gap-6">
        <p className="text-xs text-white/40 font-semibold">
          &copy; {new Date().getFullYear()} Promoza. All rights reserved. Made for professional engineers and creators.
        </p>

        {/* Social Links */}
        <div className="flex items-center gap-4 text-white/40 font-semibold">
          <a
            href="https://twitter.com/promoza"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d4f717] transition-colors"
            aria-label="Follow us on Twitter/X"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M18.244 2.25h3.308l-7.227 8.26 8.502 11.24H16.17l-5.214-6.817L4.99 21.75H1.68l7.73-8.835L1.254 2.25H8.08l4.713 6.231zm-1.161 17.52h1.833L7.084 4.126H5.117z"/>
            </svg>
          </a>
          <a
            href="https://github.com/promoza"
            target="_blank"
            rel="noopener noreferrer"
            className="hover:text-[#d4f717] transition-colors"
            aria-label="View Github organization"
          >
            <svg className="w-5 h-5" viewBox="0 0 24 24" fill="currentColor">
              <path d="M12 .297c-6.63 0-12 5.373-12 12 0 5.303 3.438 9.8 8.205 11.385.6.113.82-.258.82-.577 0-.285-.01-1.04-.015-2.04-3.338.724-4.042-1.61-4.042-1.61C4.422 18.07 3.633 17.7 3.633 17.7c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.07 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.76-1.605-2.665-.3-5.466-1.332-5.466-5.93 0-1.31.465-2.38 1.235-3.22-.135-.303-.54-1.523.105-3.176 0 0 1.005-.322 3.3 1.23.96-.267 1.98-.399 3-.405 1.02.006 2.04.138 3 .405 2.28-1.552 3.285-1.23 3.285-1.23.645 1.653.24 2.873.12 3.176.765.84 1.23 1.91 1.23 3.22 0 4.61-2.805 5.625-5.475 5.92.42.36.81 1.096.81 2.22 0 1.606-.015 2.896-.015 3.286 0 .315.21.69.825.57C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>
            </svg>
          </a>
        </div>
      </div>
    </footer>
  );
};

export default Footer;

