'use client';

import React from 'react';
import Link from 'next/link';
import { motion, useReducedMotion, Variants } from 'framer-motion';
import { ArrowRight } from 'lucide-react';
import SearchInput from '@/components/SearchInput';
import Button from '@/components/ui/button';
import { BrandLogo } from '@/components/BrandLogos';
import { BRANDS, DEALS } from '@/lib/content';

const EASE = [0.16, 1, 0.3, 1] as const;

const popular = ['cursor', 'gemini', 'midjourney', 'runway', 'github-copilot'];
const marqueeBrands = BRANDS.slice(0, 20);

export const Hero: React.FC = () => {
  const reduce = useReducedMotion();

  const container: Variants = {
    hidden: {},
    show: {
      transition: { staggerChildren: reduce ? 0 : 0.085, delayChildren: 0.04 },
    },
  };

  const item: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : 20 },
    show: { opacity: 1, y: 0, transition: { duration: 0.6, ease: EASE } },
  };

  return (
    <div className="flex flex-col items-center">
      {/* Centered content */}
      <motion.section
        variants={container}
        initial="hidden"
        animate="show"
        className="flex flex-col items-center text-center max-w-4xl mx-auto gap-7 pt-2 z-10"
      >
        {/* Eyebrow */}
        <motion.div
          variants={item}
          className="inline-flex items-center gap-2 sm:gap-2.5 bg-white px-3 sm:px-3.5 py-1.5 rounded-full border border-[#43464d]/10 shadow-sm max-w-[calc(100%-1rem)]"
        >
          <span className="relative flex h-1.5 w-1.5 shrink-0">
            <span className="absolute inline-flex h-full w-full rounded-full bg-emerald-500 opacity-70 motion-safe:animate-ping" />
            <span className="relative inline-flex h-1.5 w-1.5 rounded-full bg-emerald-500" />
          </span>
          <span className="text-[10px] sm:text-[11px] font-extrabold uppercase tracking-[0.1em] sm:tracking-[0.16em] text-[#43464d]/70 font-display whitespace-nowrap overflow-hidden text-ellipsis">
            {BRANDS.length} brands · {DEALS.length} offers · verified manually
          </span>
        </motion.div>

        {/* Headline with animated marker highlight */}
        <motion.h1
          variants={item}
          className="text-[2.15rem] sm:text-5xl md:text-6xl lg:text-[4.4rem] font-black text-[#1c1d21] tracking-[-0.03em] sm:tracking-[-0.035em] font-display leading-[1.02] sm:leading-[0.97] text-balance"
        >
          The home for AI deals, codes &amp;{' '}
          <span className="relative whitespace-nowrap">
            <motion.span
              aria-hidden="true"
              className="absolute inset-x-[-0.12em] top-[0.5em] bottom-[0.08em] bg-[#d4f717] rounded-md origin-left"
              initial={{ scaleX: reduce ? 1 : 0 }}
              animate={{ scaleX: 1 }}
              transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : 0.7 }}
            />
            <span className="relative">free credits.</span>
          </span>
        </motion.h1>

        {/* Subtext */}
        <motion.p
          variants={item}
          className="text-base sm:text-lg text-[#43464d]/70 max-w-2xl leading-relaxed font-medium"
        >
          One clean, ad-free directory of real offers from the best AI builders,
          assistants, and image &amp; video tools — from Cursor and Gemini to
          Midjourney and Runway. No clickbait, no dead links.
        </motion.p>

        {/* Actions */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-3.5">
          <Link href="/deals">
            <Button
              variant="primary"
              size="md"
              icon={<ArrowRight className="w-4.5 h-4.5 text-[#1a1a1a]" strokeWidth={2.5} />}
            >
              Browse all deals
            </Button>
          </Link>
          <Link href="/about">
            <Button variant="ghost" size="md">
              How it works
            </Button>
          </Link>
        </motion.div>

        {/* Search */}
        <motion.div variants={item} className="w-full mt-3">
          <SearchInput />
        </motion.div>

        {/* Popular quick-search chips */}
        <motion.div variants={item} className="flex flex-wrap items-center justify-center gap-2 mt-1">
          <span className="text-[11px] font-bold uppercase tracking-widest text-[#43464d]/40 mr-1">
            Popular
          </span>
          {popular.map((slug) => {
            const b = BRANDS.find((x) => x.slug === slug);
            if (!b) return null;
            return (
              <Link
                key={slug}
                href={`/brand/${b.slug}`}
                className="inline-flex items-center gap-1.5 h-8 pl-2 pr-3 rounded-full bg-white border border-[#43464d]/10 hover:border-[#43464d]/25 transition-colors text-xs font-semibold text-[#1c1d21]"
              >
                <BrandLogo logo={b.logo} name={b.name} size={16} />
                {b.name}
              </Link>
            );
          })}
        </motion.div>
      </motion.section>

      {/* Brand marquee — gentle, continuous, pauses on hover */}
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 0.8, ease: EASE, delay: reduce ? 0 : 0.6 }}
        className="w-full mt-12 sm:mt-16"
      >
        <p className="text-center text-[10px] uppercase tracking-[0.2em] text-[#43464d]/40 font-extrabold mb-7">
          Tracking offers from the brands you use
        </p>
        <div className="marquee-mask overflow-hidden">
          <div className="flex w-max animate-marquee">
            {[...marqueeBrands, ...marqueeBrands].map((brand, i) => (
              <Link
                key={`${brand.slug}-${i}`}
                href={`/brand/${brand.slug}`}
                aria-hidden={i >= marqueeBrands.length}
                tabIndex={i >= marqueeBrands.length ? -1 : 0}
                className="flex items-center gap-2.5 px-6 shrink-0 opacity-55 hover:opacity-100 transition-opacity duration-300 focus-visible:outline-none"
                title={`View ${brand.name} deals`}
              >
                <BrandLogo logo={brand.logo} name={brand.name} size={22} />
                <span className="text-sm font-bold font-display text-dark-surface whitespace-nowrap">
                  {brand.name}
                </span>
              </Link>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  );
};

export default Hero;
