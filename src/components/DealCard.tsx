'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, Variants } from 'framer-motion';
import { Check, Copy, ArrowUpRight, CalendarClock, Tag } from 'lucide-react';
import { Deal, BRANDS } from '@/lib/content';
import { BrandLogo } from '@/components/BrandLogos';
import { useToast } from '@/components/ui/toast';

interface DealCardProps {
  deal: Deal;
}

/**
 * Full-width deal row: logo (no background tile) with a PROMO/CODE tag, a
 * prominent discount value + verified pill, title, description, an explicit
 * expiry chip, and one glossy lime CTA. Flat surfaces, one gel accent.
 */
export const DealCard: React.FC<DealCardProps> = ({ deal }) => {
  const { showToast } = useToast();
  const reduce = useReducedMotion();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Distinctive "focus-in" entrance — slides up while de-blurring. Triggered by
  // the parent RevealGroup so the whole board reveals as one staggered sequence.
  const cardVariants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 18, filter: reduce ? 'blur(0px)' : 'blur(8px)' },
    show: { opacity: 1, y: 0, filter: 'blur(0px)', transition: { duration: 0.5, ease: [0.16, 1, 0.3, 1] } },
  };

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

  // Explicit, honest expiry label — ongoing offers say so rather than faking a date.
  const expiryLabel =
    deal.expiryDate && deal.expiryDate !== 'Ends soon'
      ? `Expires ${new Date(deal.expiryDate).toLocaleDateString('en-GB', {
          day: 'numeric',
          month: 'short',
          year: 'numeric',
        })}`
      : deal.expiryDate === 'Ends soon'
        ? 'Ends soon'
        : 'Ongoing offer';

  const glossyCta =
    'button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden';

  return (
    <motion.div
      variants={cardVariants}
      whileHover={reduce ? undefined : { y: -2, transition: { type: 'spring', stiffness: 300, damping: 22 } }}
      className="group relative bg-white rounded-2xl border border-slate-100 shadow-premium p-6 flex flex-col sm:flex-row sm:items-center gap-6 sm:gap-8 transition-[border-color,box-shadow] duration-300 hover:border-slate-200/80 hover:shadow-premium"
    >
      {/* Left: logo tile + type tag */}
      <div className="flex flex-row sm:flex-col items-center gap-3.5 shrink-0 sm:w-20 select-none">
        <Link href={`/brand/${brand.slug}`} className="shrink-0 focus-visible:outline-none hover:opacity-85 transition-opacity">
          <div className="w-16 h-16 rounded-xl border border-slate-100 bg-white flex items-center justify-center shadow-sm p-3">
            <BrandLogo logo={brand.logo} name={brand.name} size={40} />
          </div>
        </Link>
        <span className="text-[10px] font-black uppercase tracking-wider px-2 py-0.5 rounded bg-slate-100 text-slate-500 font-display">
          {deal.code ? 'Code' : 'Promo'}
        </span>
      </div>

      {/* Middle: discount + verified, title, description */}
      <div className="flex-1 min-w-0 flex flex-col gap-1.5">
        <div className="flex items-center gap-2 flex-wrap">
          <span className="text-lg font-bold text-slate-800 tracking-tight font-display">
            {deal.discountValue}
          </span>
          {deal.isVerified && (
            <span className="inline-flex items-center gap-1 text-[10px] font-extrabold tracking-widest text-emerald-600 bg-emerald-500/5 border border-emerald-500/15 rounded-full px-2 py-0.5 select-none font-display uppercase">
              ✓ Verified
            </span>
          )}
        </div>

        <h3 className="text-[15px] sm:text-base font-extrabold text-slate-800 font-display leading-snug">
          <Link href={`/deal/${deal.slug}`} className="hover:underline">
            {deal.title}
          </Link>
        </h3>

        <p className="text-sm text-slate-500/80 leading-relaxed font-medium line-clamp-2 max-w-2xl">
          {deal.description}
        </p>
      </div>

      {/* Right: CTA button & Expiry */}
      <div className="shrink-0 w-full sm:w-44 border-t border-slate-100 sm:border-0 pt-4 sm:pt-0 flex flex-col items-center">
        <div className="w-full">
          {deal.code ? (
            revealed ? (
              <button
                onClick={handleCopy}
                className="w-full flex items-center justify-between bg-emerald-50 border border-dashed border-emerald-500/40 hover:border-emerald-500 text-emerald-800 text-xs font-mono font-bold h-11 px-4 rounded-xl transition-colors cursor-pointer"
                title="Click to copy code"
              >
                <span className="tracking-widest uppercase truncate">{deal.code}</span>
                {copied ? (
                  <span className="text-emerald-700 inline-flex items-center gap-1 text-[10px] font-sans font-bold shrink-0">
                    <Check className="w-3.5 h-3.5" strokeWidth={3} /> Copied
                  </span>
                ) : (
                  <Copy className="w-3.5 h-3.5 text-emerald-600 shrink-0" />
                )}
              </button>
            ) : (
              <button
                onClick={handleReveal}
                className="w-full h-11 rounded-xl font-display font-bold text-sm flex items-center justify-center cursor-pointer transition-colors button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden"
              >
                Reveal the Code
              </button>
            )
          ) : (
            <a
              href={deal.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full h-11 rounded-xl font-display font-bold text-sm flex items-center justify-center cursor-pointer transition-colors button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden"
            >
              Get the Deal
            </a>
          )}
        </div>
        <span className="text-[11px] font-medium text-slate-400 mt-2 block text-center font-display">
          Expires: {expiryLabel}
        </span>
      </div>
    </motion.div>
  );
};

export default DealCard;
