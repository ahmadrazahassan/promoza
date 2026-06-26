'use client';

import React, { useState } from 'react';
import Link from 'next/link';
import { ArrowUpRight } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

export const NAVIGATION = [
  { name: 'All Deals', href: '/deals' },
  { name: 'Builders', href: '/deals?category=AI+Builders' },
  { name: 'Assistants', href: '/deals?category=AI+Assistants' },
  { name: 'Media', href: '/deals?category=AI+Media' },
  { name: 'About', href: '/about' },
];

/**
 * Presentational header. The single source of truth for "which item is active"
 * is the `activeHref` prop — passed in by <Header>, which derives it from the
 * real pathname + ?category. Rendering is SSR-safe (no search-param hooks here),
 * so it can also serve as the Suspense fallback without a layout flash.
 */
export const HeaderBar: React.FC<{ activeHref: string | null }> = ({ activeHref }) => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <header className="fixed top-0 inset-x-0 z-50">
      <div className="w-full bg-transparent">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="h-16 flex items-center justify-between gap-4">
            {/* Logo */}
            <Link href="/" className="flex items-center gap-2 shrink-0 focus-visible:outline-none">
              <svg width="26" height="26" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" className="text-[#1c1d21]">
                <ellipse cx="9" cy="12" rx="4.5" ry="7.5" fill="currentColor" fillOpacity="0.9" />
                <ellipse cx="15" cy="12" rx="4.5" ry="7.5" fill="currentColor" fillOpacity="0.35" />
              </svg>
              <span className="text-[17px] font-bold text-[#1c1d21] tracking-tight font-display select-none">
                Promoza
              </span>
            </Link>

            {/* Center nav rail */}
            <nav
              className="hidden md:flex items-center h-10 px-1.5 rounded-full bg-white/70 border border-[#43464d]/10 backdrop-blur-sm"
              aria-label="Global"
            >
              {NAVIGATION.map((item) => {
                const active = activeHref === item.href;
                return (
                  <Link
                    key={item.name}
                    href={item.href}
                    aria-current={active ? 'page' : undefined}
                    className={`relative px-3.5 h-7 inline-flex items-center text-[13px] font-semibold tracking-tight rounded-full transition-colors focus-visible:outline-none ${
                      active ? 'text-white bg-[#1a1a1a]' : 'text-[#43464d]/70 hover:text-[#1c1d21]'
                    }`}
                  >
                    {item.name}
                  </Link>
                );
              })}
            </nav>

            {/* Right actions */}
            <div className="flex items-center gap-2">
              <Link
                href="/deals"
                className="button-glossy-lime button-sheen relative overflow-hidden hidden md:inline-flex items-center gap-1.5 h-10 px-5 rounded-full text-[#1a1a1a] text-[13px] font-bold font-display tracking-tight focus-visible:outline-none"
              >
                <span className="relative z-10 inline-flex items-center gap-1.5">
                  Browse all deals
                  <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                </span>
              </Link>

              <button
                type="button"
                className="md:hidden grid place-items-center w-10 h-10 rounded-full border border-[#43464d]/10 bg-white/70 text-[#43464d] focus-visible:outline-none focus:ring-2 focus:ring-[#1c1d21]/20 relative z-50 cursor-pointer"
                onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
                aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
              >
                <div className="w-5 h-4 flex flex-col justify-between items-end relative">
                  <motion.span
                    animate={mobileMenuOpen ? { rotate: 45, y: 7, width: '20px' } : { rotate: 0, y: 0, width: '20px' }}
                    transition={{ duration: 0.2 }}
                    className="h-0.5 bg-current block rounded"
                  />
                  <motion.span
                    animate={mobileMenuOpen ? { opacity: 0, x: -10 } : { opacity: 1, x: 0 }}
                    transition={{ duration: 0.15 }}
                    className="h-0.5 w-3.5 bg-current block rounded"
                  />
                  <motion.span
                    animate={mobileMenuOpen ? { rotate: -45, y: -7, width: '20px' } : { rotate: 0, y: 0, width: '13px' }}
                    transition={{ duration: 0.2 }}
                    className="h-0.5 bg-current block rounded"
                  />
                </div>
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Mobile dropdown with AnimatePresence */}
      <AnimatePresence>
        {mobileMenuOpen && (
          <>
            {/* Full-screen background blur overlay */}
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              onClick={() => setMobileMenuOpen(false)}
              className="fixed inset-0 bg-[#f1f1f1]/40 backdrop-blur-md z-40 md:hidden"
            />

            {/* Slide-down Panel */}
            <motion.div
              initial={{ opacity: 0, y: -20, scale: 0.98 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: -20, scale: 0.98 }}
              transition={{ duration: 0.25, ease: [0.16, 1, 0.3, 1] }}
              className="fixed top-18 inset-x-4 z-40 md:hidden bg-white border border-[#43464d]/10 p-5 flex flex-col gap-4 shadow-[0_24px_60px_rgba(0,0,0,0.12)] rounded-3xl"
            >
              <div className="flex flex-col gap-1.5">
                {NAVIGATION.map((item, idx) => {
                  const active = activeHref === item.href;
                  return (
                    <motion.div
                      key={item.name}
                      initial={{ opacity: 0, x: -10 }}
                      animate={{ opacity: 1, x: 0 }}
                      transition={{ delay: idx * 0.04 + 0.08 }}
                    >
                      <Link
                        href={item.href}
                        onClick={() => setMobileMenuOpen(false)}
                        aria-current={active ? 'page' : undefined}
                        className={`px-4 py-3 text-sm font-bold tracking-tight rounded-2xl transition-colors block ${
                          active ? 'text-white bg-[#1a1a1a]' : 'text-[#43464d]/80 hover:bg-[#f1f1f1]'
                        }`}
                      >
                        {item.name}
                      </Link>
                    </motion.div>
                  );
                })}
              </div>

              <motion.div
                initial={{ opacity: 0, y: 8 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: NAVIGATION.length * 0.04 + 0.08 }}
              >
                <Link
                  href="/deals"
                  onClick={() => setMobileMenuOpen(false)}
                  className="button-glossy-lime button-sheen relative overflow-hidden inline-flex items-center justify-center gap-1.5 h-12 w-full rounded-2xl text-[#1a1a1a] text-sm font-extrabold font-display cursor-pointer"
                >
                  <span className="relative z-10 inline-flex items-center gap-1.5 font-display font-extrabold text-sm">
                    Browse all deals
                    <ArrowUpRight className="w-4 h-4" strokeWidth={2.5} />
                  </span>
                </Link>
              </motion.div>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
};

export default HeaderBar;
