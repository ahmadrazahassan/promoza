import React from 'react';
import Link from 'next/link';
import { ArrowRight, ShieldCheck, Sparkles, HelpCircle } from 'lucide-react';
import { RevealGroup, RevealItem, Reveal, AnimatedHeading } from '@/components/motion-primitives';

export const metadata = {
  title: 'About Promoza',
  description: 'Learn about Promoza’s promise: 100% manually tested, verified discount codes for developer software and AI platforms.',
};

export default function AboutPage() {
  return (
    <div className="flex flex-col gap-16 sm:gap-24 py-8 max-w-4xl mx-auto w-full">
      
      {/* 1. HERO SECTION */}
      <section className="flex flex-col items-start gap-4">
        <Reveal y={12} className="flex items-center gap-2">
          <span className="w-2 h-2 rounded-full bg-[#d4f717]" />
          <span className="text-[11px] uppercase tracking-widest text-[#43464d]/60 font-extrabold font-display">
            About Promoza
          </span>
        </Reveal>
        
        <AnimatedHeading
          as="h1"
          text="No spam. No fake codes. Just verified discounts."
          className="text-4xl sm:text-5xl font-black text-dark-surface tracking-tight font-display leading-[1.05]"
        />

        <Reveal delay={0.25} y={15}>
          <p className="text-base sm:text-lg text-[#43464d]/75 leading-relaxed mt-2 font-medium">
            Promoza was founded out of a simple frustration: trying to find promo codes for developer tools and being met with fake, expired listings on spammy websites. We decided to build a clean directory that we would actually use.
          </p>
        </Reveal>
      </section>

      <hr className="border-slate-200/60 w-full" />

      {/* 2. THE PROBLEM VS THE SOLUTION */}
      <section>
        <RevealGroup stagger={0.12} className="grid grid-cols-1 md:grid-cols-2 gap-12 sm:gap-16 w-full">
          
          {/* Left Column: Problem */}
          <RevealItem className="flex flex-col gap-4">
            <span className="text-[10px] font-black uppercase tracking-wider text-red-500 font-display">
              The Problem
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-dark-surface tracking-tight font-display">
              Traditional coupon sites are broken.
            </h2>
            <p className="text-sm text-[#43464d]/70 leading-relaxed font-semibold">
              Most directories rely on automated scrapers that pull expired codes from the web, hide them behind clickbait popups, drop tracking cookies in your browser, and force you to click broken affiliate links. They prioritize traffic over trust.
            </p>
          </RevealItem>

          {/* Right Column: Solution */}
          <RevealItem className="flex flex-col gap-4">
            <span className="text-[10px] font-black uppercase tracking-wider text-emerald-600 font-display">
              Our Promise
            </span>
            <h2 className="text-xl sm:text-2xl font-black text-dark-surface tracking-tight font-display">
              A clean directory that honors your time.
            </h2>
            <p className="text-sm text-[#43464d]/70 leading-relaxed font-semibold">
              We manually test every coupon code in a real checkout cart before publishing. No popups, no ad banners, no tracking, and no account signup required. Copy what you need and get back to building.
            </p>
          </RevealItem>

        </RevealGroup>
      </section>

      <hr className="border-slate-200/60 w-full" />

      {/* 3. HOW IT WORKS */}
      <section className="flex flex-col gap-10">
        <Reveal y={12} className="flex flex-col gap-2">
          <span className="text-[10px] font-black uppercase tracking-wider text-[#43464d]/50 font-display">
            How It Works
          </span>
          <h2 className="text-2xl sm:text-3xl font-black text-dark-surface tracking-tight font-display">
            Built for developer tools &amp; AI software.
          </h2>
        </Reveal>

        <RevealGroup stagger={0.1} className="grid grid-cols-1 md:grid-cols-3 gap-8 w-full">
          
          {/* Pillar 1 */}
          <RevealItem className="flex flex-col gap-3 pt-6 border-t border-slate-200/80">
            <span className="text-xs font-black text-[#43464d]/40 font-display">01</span>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-dark-surface font-display">
              Manual Testing
            </h3>
            <p className="text-xs text-[#43464d]/70 leading-relaxed font-semibold">
              We don&apos;t automate. One of our editors physically enters the code at checkout to confirm it works and records the exact discount amount and rules.
            </p>
          </RevealItem>

          {/* Pillar 2 */}
          <RevealItem className="flex flex-col gap-3 pt-6 border-t border-slate-200/80">
            <span className="text-xs font-black text-[#43464d]/40 font-display">02</span>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-dark-surface font-display">
              Focused Scope
            </h3>
            <p className="text-xs text-[#43464d]/70 leading-relaxed font-semibold">
              We focus exclusively on software we use: developer tools, APIs, hosting, and AI platforms. No fast fashion, no consumer goods, no noise.
            </p>
          </RevealItem>

          {/* Pillar 3 */}
          <RevealItem className="flex flex-col gap-3 pt-6 border-t border-slate-200/80">
            <span className="text-xs font-black text-[#43464d]/40 font-display">03</span>
            <h3 className="text-sm font-extrabold uppercase tracking-wide text-dark-surface font-display">
              Direct Partnerships
            </h3>
            <p className="text-xs text-[#43464d]/70 leading-relaxed font-semibold">
              We work directly with marketing teams and founders to secure exclusive, active discount links and promo codes for our community.
            </p>
          </RevealItem>

        </RevealGroup>
      </section>

      {/* 4. CALL TO ACTION (CTA) */}
      <Reveal y={20} className="w-full">
        <div className="bg-[#1a1a1a] text-white rounded-3xl p-8 sm:p-12 text-center flex flex-col items-center gap-6 shadow-premium border border-white/5">
          <h2 className="text-2xl sm:text-3xl font-extrabold text-white font-display tracking-tight">
            Ready to save on your next tool?
          </h2>
          <p className="text-xs sm:text-sm text-white/70 max-w-md leading-relaxed font-semibold">
            Browse our active directory of tested promo codes for your favorite developer utilities and design software.
          </p>
          <Link
            href="/deals"
            className="h-12 px-6 rounded-full bg-[#d4f717] hover:bg-[#def03a] active:bg-[#c2e30c] text-[#1a1a1a] font-bold text-sm tracking-tight transition-colors inline-flex items-center justify-center gap-1.5 focus-visible:outline-none cursor-pointer font-display"
          >
            <span>Explore Active Coupons</span>
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </div>
      </Reveal>

    </div>
  );
}
