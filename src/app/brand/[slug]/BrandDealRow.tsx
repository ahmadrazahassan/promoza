'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion } from 'framer-motion';
import { Check, Copy, ExternalLink } from 'lucide-react';
import { Deal } from '@/lib/content';
import { useToast } from '@/components/ui/toast';

interface BrandDealRowProps {
  deal: Deal;
  index: number;
}

export const BrandDealRow: React.FC<BrandDealRowProps> = ({ deal, index }) => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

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
      className="w-full flex flex-col md:flex-row md:items-center justify-between p-6 md:p-8 hover:bg-[#43464d]/02 transition-colors duration-200 gap-6"
    >
      {/* Left Column: Rank & Details */}
      <div className="flex items-start gap-5 flex-1 min-w-0">
        <div className="hidden md:flex items-center justify-center text-xs font-bold text-[#43464d]/30 pr-1 select-none self-center">
          #{rankStr}
        </div>

        <div className="flex flex-col min-w-0">
          <div className="flex items-center gap-2 flex-wrap">
            {deal.isVerified && (
              <span className="inline-flex items-center gap-0.5 text-emerald-600 text-[10px] font-bold font-display bg-emerald-500/10 px-2 py-0.5 rounded-full select-none">
                <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                <span>Verified Deal</span>
              </span>
            )}
            <span className="text-[10px] uppercase tracking-widest text-[#43464d]/40 font-bold">
              Promo Offer
            </span>
          </div>

          <h3 className="text-base sm:text-lg font-black text-dark-surface font-display leading-snug mt-2">
            <Link href={`/deal/${deal.slug}`} className="hover:underline">
              {deal.title}
            </Link>
          </h3>

          <p className="text-xs text-[#43464d]/70 leading-relaxed font-semibold mt-1.5 max-w-2xl">
            {deal.description}
          </p>
        </div>
      </div>

      {/* Middle-Right: Discount Value */}
      <div className="flex flex-col md:items-end justify-center shrink-0">
        <span className="text-lg sm:text-xl font-black text-[#f15b2a] leading-none font-display">
          {deal.discountValue}
        </span>
        {deal.expiryDate && (
          <span className="text-[10px] text-[#43464d]/50 font-bold uppercase tracking-wide mt-1">
            Expires {deal.expiryDate === 'Ends soon' ? 'soon' : new Date(deal.expiryDate).toLocaleDateString('en-US', { month: 'short', day: 'numeric' })}
          </span>
        )}
      </div>

      {/* Right: Actions Side-by-Side */}
      <div className="flex items-center gap-5 shrink-0 justify-between md:justify-end border-t border-[#43464d]/5 md:border-t-0 pt-4 md:pt-0">
        <a
          href={deal.ctaUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex items-center gap-1.5 text-xs font-bold text-[#1c1d21]/60 hover:text-[#1c1d21] transition-colors shrink-0"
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
                  className="w-full flex items-center justify-between bg-[#ecf9ee] border border-dashed border-emerald-600/30 hover:border-emerald-600 text-[#1a1a1a] text-xs font-mono font-bold h-10 px-4 rounded-full transition-colors cursor-pointer"
                  title="Click to copy code"
                >
                  <span className="tracking-widest uppercase">{deal.code}</span>
                  {copied ? (
                    <span className="text-emerald-700 inline-flex items-center gap-1 text-[10px] font-sans font-bold">
                      <Check className="w-3 h-3 text-emerald-600" strokeWidth={3} />
                      <span>Copied</span>
                    </span>
                  ) : (
                    <Copy className="w-3.5 h-3.5 text-[#43464d]/60" />
                  )}
                </button>
              ) : (
                <button
                  onClick={handleReveal}
                  className="w-full bg-[#f15b2a] hover:bg-[#d84a1e] text-white flex items-center justify-center font-display font-extrabold text-xs h-10 px-6 rounded-full cursor-pointer transition-colors"
                >
                  <span>Reveal Code</span>
                </button>
              )}
            </div>
          ) : (
            <a
              href={deal.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#f15b2a] hover:bg-[#d84a1e] text-white flex items-center justify-center font-display font-extrabold text-xs h-10 px-6 rounded-full text-center transition-colors"
            >
              <span>Get Deal</span>
            </a>
          )}
        </div>
      </div>
    </motion.div>
  );
};
export default BrandDealRow;
