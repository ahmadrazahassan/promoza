'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { Deal, BRANDS } from '@/lib/content';
import { BrandLogo } from '@/components/BrandLogos';
import { useToast } from '@/components/ui/toast';

interface DealRowProps {
  deal: Deal;
  index: number;
}

export const DealRow: React.FC<DealRowProps> = ({ deal, index }) => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  const brand = BRANDS.find((b) => b.slug === deal.brandSlug);
  if (!brand) return null;

  const handleCopy = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();

    if (deal.code) {
      navigator.clipboard.writeText(deal.code);
      setCopied(true);
      setRevealed(true);
      showToast(`Copied "${deal.code}" to clipboard!`);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleReveal = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    setRevealed(true);
  };

  const rankStr = String(index + 1).padStart(2, '0');

  return (
    <motion.div
      layout
      initial={{ opacity: 0, y: 15 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -15 }}
      transition={{ type: 'spring', stiffness: 350, damping: 24 }}
      className="w-full flex flex-col md:flex-row md:items-center justify-between p-5 sm:p-6 md:p-8 hover:bg-slate-50/50 transition-colors duration-200 gap-5 sm:gap-6 border-b border-slate-100 last:border-0"
    >
      {/* Left Column: Logo & Details */}
      <div className="flex items-start gap-5 flex-1 min-w-0">
        <div className="hidden md:flex items-center justify-center text-xs font-bold text-slate-300 pr-1 select-none self-center font-display">
          #{rankStr}
        </div>

        <Link href={`/brand/${brand.slug}`} className="block hover:opacity-90 transition-opacity shrink-0 self-center md:self-start">
          <div className="w-14 h-14 rounded-xl border border-slate-100 bg-white flex items-center justify-center shadow-sm p-2.5">
            <BrandLogo logo={brand.logo} name={brand.name} size={32} />
          </div>
        </Link>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            <Link href={`/brand/${brand.slug}`} className="text-[10px] font-extrabold tracking-wider text-slate-400 hover:text-slate-600 uppercase font-display leading-none">
              {brand.name}
            </Link>
            {deal.isVerified && (
              <span className="inline-flex items-center gap-1 text-[9px] font-extrabold tracking-widest text-emerald-600 bg-emerald-500/5 border border-emerald-500/15 rounded-full px-2 py-0.5 select-none font-display uppercase">
                ✓ Verified
              </span>
            )}
            <span className="text-[10px] uppercase tracking-widest text-slate-300 font-bold">
              • {brand.category}
            </span>
          </div>

          <h3 className="text-sm sm:text-base font-extrabold text-slate-800 font-display leading-snug mt-1.5">
            <Link href={`/deal/${deal.slug}`} className="hover:underline">
              {deal.title}
            </Link>
          </h3>

          <p className="text-xs text-slate-500/80 leading-relaxed font-medium mt-1 max-w-xl">
            {deal.description}
          </p>
        </div>
      </div>

      {/* Middle-Right: Discount Value */}
      <div className="flex flex-col md:items-end justify-center shrink-0">
        <span className="text-lg sm:text-xl font-bold text-slate-800 leading-none font-display">
          {deal.discountValue}
        </span>
        {deal.expiryDate && (
          <span className="text-[10px] text-slate-400 font-medium tracking-wide mt-1.5 font-display">
            Expires: {deal.expiryDate === 'Ends soon' ? 'soon' : new Date(deal.expiryDate).toLocaleDateString('en-GB', { day: 'numeric', month: 'short', year: 'numeric' })}
          </span>
        )}
      </div>

      {/* Right: Actions Side-by-Side */}
      <div className="flex items-center gap-5 shrink-0 justify-between md:justify-end border-t border-slate-100 md:border-t-0 pt-4 md:pt-0">
        <a
          href={deal.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-slate-400 hover:text-slate-600 transition-colors shrink-0 font-display"
        >
          <span>Go to Store</span>
          <ExternalLink className="w-3.5 h-3.5" />
        </a>

        <div className="min-w-[150px] shrink-0">
          {deal.code ? (
            <div className="relative w-full">
              {revealed ? (
                <button
                  onClick={handleCopy}
                  className="w-full flex items-center justify-between bg-emerald-50 border border-dashed border-emerald-500/30 hover:border-emerald-500 text-emerald-800 text-xs font-mono font-bold h-10 px-4 rounded-xl transition-colors cursor-pointer"
                  title="Click to copy code"
                >
                  <span className="tracking-widest uppercase">{deal.code}</span>
                  {copied ? (
                    <span className="text-emerald-700 inline-flex items-center gap-1 text-[10px] font-sans font-bold">
                      <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                      <span>Copied</span>
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-slate-400" />
                  )}
                </button>
              ) : (
                <button
                  onClick={handleReveal}
                  className="w-full h-10 rounded-xl font-display font-bold text-xs flex items-center justify-center cursor-pointer transition-colors button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden"
                >
                  Reveal the Code
                </button>
              )}
            </div>
          ) : (
            <a
              href={deal.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-10 rounded-xl font-display font-bold text-xs flex items-center justify-center cursor-pointer transition-colors button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden"
            >
              Get the Deal
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
export default DealRow;
