import React from 'react';
import Link from 'next/link';
import { ArrowRight, Cpu, Terminal, Layout, Check } from 'lucide-react';
import { DEALS, BRANDS } from '@/lib/content';
import Hero from '@/components/Hero';
import DealCard from '@/components/DealCard';
import { RevealGroup, RevealItem, Reveal, AnimatedHeading } from '@/components/motion-primitives';
import AffiliateDisclosure from '@/components/AffiliateDisclosure';



export default function Home() {
  // Top featured deals for the homepage board.
  const topDeals = DEALS.filter((deal) => deal.isFeatured).slice(0, 5);

  // Count deals per category for the "Browse by category" cards.
  const countByCategory = (category: string) =>
    DEALS.filter((d) => {
      const brand = BRANDS.find((b) => b.slug === d.brandSlug);
      return brand?.category === category;
    }).length;

  const categories = [
    {
      name: 'AI Builders',
      blurb: 'Code editors, agents & app builders',
      count: countByCategory('AI Builders'),
      href: '/deals?category=AI+Builders',
      icon: Terminal,
    },
    {
      name: 'AI Assistants',
      blurb: 'Chat & answer engines',
      count: countByCategory('AI Assistants'),
      href: '/deals?category=AI+Assistants',
      icon: Cpu,
    },
    {
      name: 'AI Media',
      blurb: 'Image & video generators',
      count: countByCategory('AI Media'),
      href: '/deals?category=AI+Media',
      icon: Layout,
    },
  ];

  return (
    <div className="flex flex-col gap-16 sm:gap-20 lg:gap-24 py-4 sm:py-8">
      
      {/* 1. HERO (animated, Framer-style) + brand marquee */}
      <Hero />

      {/* 3. TOP CODES THIS MONTH (clean, minimal row board) */}
      <section className="flex flex-col gap-7">
        {/* Section header */}
        <div className="flex items-end justify-between gap-4">
          <div className="flex flex-col gap-1.5">
            <AnimatedHeading
              as="h2"
              text="Top codes this month"
              className="text-3xl sm:text-[2.2rem] font-black tracking-tight text-[#1c1d21] font-display leading-none"
            />
            <Reveal delay={0.15} className="text-sm sm:text-base text-[#43464d]/60 font-medium">
              Hand-checked offers from the most-used AI tools.
            </Reveal>
          </div>
          <Link
            href="/deals"
            className="hidden sm:inline-flex items-center gap-1.5 text-sm font-bold font-display text-[#1c1d21] hover:gap-2.5 transition-all shrink-0"
          >
            View all deals
            <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
          </Link>
        </div>

        {/* Affiliate disclosure */}
        <Reveal delay={0.2}>
          <AffiliateDisclosure className="mb-2" />
        </Reveal>

        {/* Deal rows — staggered focus-in reveal */}
        <RevealGroup stagger={0.09} className="flex flex-col gap-4">
          {topDeals.map((deal) => (
            <DealCard key={deal.slug} deal={deal} />
          ))}
        </RevealGroup>

        {/* Mobile view-all */}
        <Link
          href="/deals"
          className="sm:hidden inline-flex items-center justify-center gap-1.5 text-sm font-bold font-display text-[#1c1d21]"
        >
          View all {DEALS.length} deals
          <ArrowRight className="w-4 h-4" strokeWidth={2.5} />
        </Link>
      </section>

      {/* 4. BROWSE BY CATEGORY */}
      <section className="flex flex-col gap-8">
        <div>
          <AnimatedHeading
            as="h2"
            text="Browse by Category"
            className="text-2xl font-extrabold tracking-tight text-dark-surface font-display"
          />
          <Reveal delay={0.15} className="text-sm text-[#43464d]/70 mt-1">
            Find deals curated specifically for your workflow.
          </Reveal>
        </div>

        <RevealGroup stagger={0.1} className="grid grid-cols-1 sm:grid-cols-3 gap-6">
          {categories.map((cat) => {
            const Icon = cat.icon;
            return (
              <RevealItem key={cat.name}>
                <Link
                  href={cat.href}
                  className="h-full flex flex-col items-start p-6 sm:p-7 bg-white border border-[#43464d]/10 hover:border-[#1a1a1a]/30 rounded-2xl shadow-premium hover:shadow-[0_8px_30px_rgba(0,0,0,0.04)] transition-all duration-300 group hover:-translate-y-1"
                >
                  <div className="grid place-items-center w-11 h-11 rounded-xl bg-[#43464d]/5 text-dark-surface group-hover:bg-[#1a1a1a] group-hover:text-white transition-colors">
                    <Icon className="w-5 h-5 stroke-[2.25]" />
                  </div>
                  <h3 className="mt-6 text-lg font-black text-dark-surface font-display tracking-tight">
                    {cat.name}
                  </h3>
                  <p className="mt-1 text-sm text-[#43464d]/65 font-medium">
                    {cat.blurb}
                  </p>
                  <span className="mt-4 text-xs text-[#43464d]/55 font-bold font-display uppercase tracking-wider">
                    {cat.count} {cat.count === 1 ? 'deal' : 'deals'}
                  </span>
                </Link>
              </RevealItem>
            );
          })}
        </RevealGroup>
      </section>

      {/* 5. TRUST SECTION (explaining verified coupons) */}
      <section className="grid grid-cols-1 lg:grid-cols-12 gap-8 lg:gap-12 bg-white border border-[#43464d]/10 rounded-3xl px-4 py-8 sm:p-8 lg:p-12 shadow-premium">
        
        {/* Left Column (Main Pitch) */}
        <div className="col-span-12 lg:col-span-5 flex flex-col justify-center items-start gap-4">
          <AnimatedHeading
            as="h2"
            text="Coupons you can actually trust."
            className="text-3xl font-extrabold tracking-tight text-dark-surface font-display leading-tight"
          />
          <Reveal delay={0.2} className="text-sm text-[#43464d]/75 leading-relaxed font-semibold">
            Most coupon websites scrape the internet for expired codes, throw them behind popups, and force you to click broken affiliate links. Promoza is built by developers, for developers.
          </Reveal>
        </div>

        {/* Right Column (Core Pillars Grid) */}
        <RevealGroup stagger={0.09} className="col-span-12 lg:col-span-7 grid grid-cols-1 sm:grid-cols-2 gap-5 lg:pl-6">

          {[
            { title: 'Manual Verification', body: 'Every code is copy-pasted and tested manually inside checkout carts by our editors before it is published.' },
            { title: 'Ad-Free & Clean', body: 'No popups, no tracking cookies, and no clickbait prompts. Just verified codes in a clean Framer-style interface.' },
            { title: 'Direct Brand Deals', body: 'We partner directly with AI and developer companies to secure exclusive discounts you won’t find anywhere else.' },
            { title: 'No Account Required', body: 'Copy codes immediately without signing up, giving away your email address, or filling out questionnaires.' },
          ].map((pillar) => (
            <RevealItem
              key={pillar.title}
              y={18}
              className="flex flex-col gap-2.5 bg-[#f1f1f1]/50 p-5 sm:p-6 rounded-2xl border border-[#43464d]/5"
            >
              <div className="flex items-start gap-2.5">
                <Check className="w-4 h-4 text-emerald-600 shrink-0 mt-0.5" strokeWidth={3} />
                <div className="flex flex-col gap-1">
                  <h3 className="text-sm font-black text-dark-surface font-display tracking-tight">
                    {pillar.title}
                  </h3>
                  <p className="text-xs text-[#43464d]/75 leading-relaxed font-semibold">
                    {pillar.body}
                  </p>
                </div>
              </div>
            </RevealItem>
          ))}

        </RevealGroup>

      </section>

    </div>
  );
}
