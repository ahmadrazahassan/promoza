import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, ExternalLink, ShieldCheck, Tag } from 'lucide-react';
import { BRANDS, DEALS } from '@/lib/content';
import { BrandLogo } from '@/components/BrandLogos';
import DealCard from '@/components/DealCard';
import { RevealGroup, AnimatedHeading } from '@/components/motion-primitives';
import AffiliateDisclosure from '@/components/AffiliateDisclosure';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return BRANDS.map((brand) => ({ slug: brand.slug }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const brand = BRANDS.find((b) => b.slug === slug);
  if (!brand) return {};

  return {
    title: `${brand.name} Promo Codes & Coupons | Verified Discounts`,
    description: `Get manual-tested, verified promo codes, coupons, and discount links for ${brand.name}. ${brand.description}`,
    alternates: { canonical: `/brand/${brand.slug}` },
  };
}

export default async function BrandPage({ params }: PageProps) {
  const { slug } = await params;
  const brand = BRANDS.find((b) => b.slug === slug);
  if (!brand) notFound();

  const brandDeals = DEALS.filter((deal) => deal.brandSlug === brand.slug);
  const verifiedCount = brandDeals.filter((d) => d.isVerified).length;

  return (
    <div className="flex flex-col gap-10 py-2 sm:py-4">
      {/* Back */}
      <Link
        href="/deals"
        className="inline-flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-widest text-[#43464d]/55 hover:text-[#1c1d21] transition-colors w-fit"
      >
        <ArrowLeft className="w-4 h-4" />
        All deals
      </Link>

      {/* Brand hero */}
      <section className="flex flex-col gap-7">
        <div className="flex flex-col sm:flex-row sm:items-start gap-6 sm:justify-between">
          <div className="flex items-start gap-5 min-w-0">
            <div className="w-20 h-20 rounded-2xl border border-slate-100 bg-white flex items-center justify-center shadow-sm p-3.5 shrink-0 select-none">
              <BrandLogo logo={brand.logo} name={brand.name} size={48} />
            </div>
            <div className="min-w-0">
              <div className="flex flex-wrap items-center gap-3">
                <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight font-display">
                  {brand.name}
                </h1>
                <span className="text-[10px] uppercase tracking-widest text-slate-400 bg-slate-100 font-extrabold px-2.5 py-1 rounded-full font-display">
                  {brand.category}
                </span>
              </div>
              <p className="mt-3 text-sm text-slate-500 max-w-2xl leading-relaxed font-medium">
                {brand.description}
              </p>
            </div>
          </div>

          <a
            href={brand.websiteUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="shrink-0 inline-flex items-center justify-center gap-2 h-11 px-5 rounded-xl button-glossy-lime button-sheen text-[#1a1a1a] relative overflow-hidden font-display font-bold text-sm transition-colors cursor-pointer"
          >
            <span>Visit website</span>
            <ExternalLink className="w-4 h-4 text-[#1a1a1a]" strokeWidth={2.5} />
          </a>
        </div>

        {/* Stat chips */}
        <div className="flex flex-wrap items-center gap-2.5">
          <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white border border-slate-100 text-xs font-bold font-display text-slate-600">
            <Tag className="w-3.5 h-3.5 text-slate-400" strokeWidth={2.5} />
            {brandDeals.length} active {brandDeals.length === 1 ? 'offer' : 'offers'}
          </span>
          {verifiedCount > 0 && (
            <span className="inline-flex items-center gap-1.5 h-8 px-3 rounded-full bg-white border border-slate-100 text-xs font-bold font-display text-slate-600">
              <ShieldCheck className="w-3.5 h-3.5 text-emerald-600" strokeWidth={2.5} />
              {verifiedCount} verified
            </span>
          )}
        </div>
      </section>

      {/* Active offers */}
      <section className="flex flex-col gap-6">
        <div className="flex flex-col gap-1">
          <AnimatedHeading
            as="h2"
            text={`Active ${brand.name} offers`}
            className="text-2xl font-black tracking-tight text-[#1c1d21] font-display"
          />
          <p className="text-sm text-[#43464d]/60 font-medium">
            Manually verified promo codes and deals, updated regularly.
          </p>
        </div>

        {brandDeals.length > 0 ? (
          <RevealGroup stagger={0.07} className="flex flex-col gap-4">
            {brandDeals.map((deal) => (
              <DealCard key={deal.slug} deal={deal} />
            ))}
          </RevealGroup>
        ) : (
          <div className="bg-white border border-[#43464d]/10 rounded-2xl p-10 sm:p-14 text-center shadow-premium">
            <p className="text-base font-black text-[#1c1d21] font-display">No active offers right now</p>
            <p className="text-sm text-[#43464d]/60 mt-1.5">
              We&apos;re negotiating deals with {brand.name}. Check back soon.
            </p>
          </div>
        )}

        {/* FTC affiliate disclosure — shown on every brand page */}
        <AffiliateDisclosure brandName={brand.name} />
      </section>
    </div>
  );
}
