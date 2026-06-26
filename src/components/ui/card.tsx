'use client';

import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { ExternalLink, Check, Copy, Calendar, ShieldCheck } from 'lucide-react';
import { Deal, BRANDS } from '@/lib/content';
import { BrandLogo } from '@/components/BrandLogos';
import { useToast } from '@/components/ui/toast';

interface CardProps {
  deal: Deal;
}

export const Card: React.FC<CardProps> = ({ deal }) => {
  const { showToast } = useToast();
  const [copied, setCopied] = useState(false);
  const [revealed, setRevealed] = useState(false);

  // Find the associated brand
  const brand = BRANDS.find((b) => b.slug === deal.brandSlug);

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

  if (!brand) return null;

  return (
    <motion.div
      whileHover={{ y: -4 }}
      transition={{ type: 'spring', stiffness: 300, damping: 20 }}
      className="relative flex flex-col justify-between bg-white border border-[#43464d]/10 hover:border-[#43464d]/25 rounded-2xl p-6 shadow-premium hover:shadow-[0_8px_30px_rgba(0,0,0,0.05)] transition-all duration-300 overflow-hidden h-full"
    >
      {/* Top indicator bar for verified deals */}
      {deal.isVerified && (
        <div className="absolute top-0 left-0 right-0 h-1 bg-[#d4f717]" />
      )}

      {/* Main Info Module */}
      <div className="flex flex-col gap-4">
        {/* Brand Header: Logo & Discount Pill */}
        <div className="flex items-center justify-between">
          <Link href={`/brand/${brand.slug}`} className="block hover:opacity-80 transition-opacity shrink-0">
            <BrandLogo logo={brand.logo} name={brand.name} size={36} />
          </Link>
          <span className="bg-[#f15b2a]/10 text-[#f15b2a] px-3 py-1 rounded-full text-xs font-extrabold tracking-wide select-none">
            {deal.discountValue}
          </span>
        </div>

        {/* Text Area */}
        <div className="flex flex-col">
          {/* Brand Name & Verified Badge */}
          <div className="flex items-center gap-2">
            <Link href={`/brand/${brand.slug}`} className="text-xs font-extrabold tracking-wider text-[#43464d]/60 hover:text-dark-surface uppercase transition-colors font-display">
              {brand.name}
            </Link>
            {deal.isVerified && (
              <span className="inline-flex items-center gap-0.5 text-emerald-600 text-[10px] font-bold font-display bg-emerald-500/10 px-2 py-0.5 rounded-full select-none">
                <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
                <span>Verified</span>
              </span>
            )}
          </div>

          {/* Deal Title */}
          <h3 className="mt-2.5 text-base sm:text-lg font-black text-dark-surface font-display leading-tight">
            <Link href={`/deal/${deal.slug}`} className="hover:underline">
              {deal.title}
            </Link>
          </h3>

          {/* Deal Description */}
          <p className="mt-2 text-xs text-[#43464d]/75 line-clamp-3 leading-relaxed font-semibold">
            {deal.description}
          </p>
        </div>
      </div>

      {/* Footer Module: Expiry and Actions */}
      <div className="mt-6 flex flex-col gap-4">
        
        {/* Expiry Details */}
        <div className="flex items-center justify-between border-t border-[#43464d]/5 pt-3.5">
          <span className="text-[10px] uppercase tracking-widest text-[#43464d]/50 font-bold">Category: {brand.category}</span>
          {deal.expiryDate && (
            <div className="flex items-center gap-1 text-[10px] text-[#43464d]/65 font-bold uppercase tracking-wide">
              <Calendar className="w-3.5 h-3.5" />
              <span>
                {deal.expiryDate === 'Ends soon'
                  ? 'Ends soon'
                  : `Expires ${new Date(deal.expiryDate).toLocaleDateString('en-US', {
                      month: 'short',
                      day: 'numeric',
                    })}`}
              </span>
            </div>
          )}
        </div>

        {/* Action Button Row */}
        <div className="flex flex-col gap-2">
          {deal.code ? (
            <div className="relative w-full">
              {revealed ? (
                <button
                  onClick={handleCopy}
                  className="w-full flex items-center justify-between bg-[#ecf9ee] border-2 border-dashed border-emerald-600/40 hover:border-emerald-600 text-dark-surface text-xs font-mono font-bold h-11 px-4 rounded-full transition-colors cursor-pointer"
                  title="Click to copy code"
                >
                  <span className="tracking-widest uppercase">{deal.code}</span>
                  <AnimatePresence mode="wait">
                    {copied ? (
                      <motion.span
                        key="copied"
                        initial={{ opacity: 0, scale: 0.8 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 0.8 }}
                        className="text-emerald-700 inline-flex items-center gap-1 text-[10px] font-sans font-bold"
                      >
                        <Check className="w-3.5 h-3.5 text-emerald-600" />
                        <span>Copied!</span>
                      </motion.span>
                    ) : (
                      <motion.span
                        key="copy"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                      >
                        <Copy className="w-3.5 h-3.5 text-[#43464d]/60" />
                      </motion.span>
                    )}
                  </AnimatePresence>
                </button>
              ) : (
                <button
                  onClick={handleReveal}
                  className="w-full bg-[#f15b2a] text-white button-glossy-primary flex items-center justify-center font-display font-extrabold text-xs h-11 rounded-full cursor-pointer hover:scale-[1.01] transition-transform active:scale-[0.99]"
                >
                  <span>Reveal Coupon Code</span>
                </button>
              )}
            </div>
          ) : (
            <a
              href={deal.ctaUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="w-full bg-[#f15b2a] text-white button-glossy-primary flex items-center justify-center font-display font-extrabold text-xs h-11 rounded-full text-center"
            >
              <span>Get Deal Link</span>
            </a>
          )}

          <a
            href={deal.ctaUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="w-full inline-flex items-center justify-center gap-1.5 bg-transparent text-[#1a1a1a] hover:bg-[#1a1a1a]/5 border border-[#1a1a1a]/20 font-display font-bold text-xs h-11 rounded-full transition-colors text-center"
          >
            <span>Go to Store</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>

      </div>
    </motion.div>
  );
};
export default Card;
