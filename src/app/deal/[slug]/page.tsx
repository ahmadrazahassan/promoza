import React from 'react';
import { notFound } from 'next/navigation';
import Link from 'next/link';
import { Metadata } from 'next';
import { ArrowLeft, ShieldCheck, Calendar, ExternalLink, Info } from 'lucide-react';
import { DEALS, BRANDS } from '@/lib/content';
import { BrandLogo } from '@/components/BrandLogos';
import DealRow from '@/components/DealRow';
import AffiliateDisclosure from '@/components/AffiliateDisclosure';
import ClientCopySection from './ClientCopySection';

interface PageProps {
  params: Promise<{ slug: string }>;
}

export async function generateStaticParams() {
  return DEALS.map((deal) => ({
    slug: deal.slug,
  }));
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const deal = DEALS.find((d) => d.slug === slug);
  if (!deal) return {};

  const brand = BRANDS.find((b) => b.slug === deal.brandSlug);
  const brandName = brand ? brand.name : '';

  return {
    title: `${deal.discountValue} ${brandName} Promo Code | Verified Deal`,
    description: `${deal.title}. ${deal.description} Hand-tested coupon code for ${brandName}, verified working.`,
    alternates: {
      canonical: `/deal/${deal.slug}`,
    },
  };
}

export default async function DealPage({ params }: PageProps) {
  const { slug } = await params;
  const deal = DEALS.find((d) => d.slug === slug);
  if (!deal) {
    notFound();
  }

  const brand = BRANDS.find((b) => b.slug === deal.brandSlug);
  if (!brand) {
    notFound();
  }

  // Get related deals (excluding current deal)
  const relatedDeals = DEALS.filter(
    (d) => (d.brandSlug === brand.slug || d.slug !== deal.slug)
  ).slice(0, 3);

  // Structured Data (JSON-LD)
  const jsonLd = {
    '@context': 'https://schema.org',
    '@type': 'SaleEvent',
    'name': `${deal.discountValue} at ${brand.name}`,
    'description': deal.description,
    'url': `https://promoza.com/deal/${deal.slug}`,
    'startDate': deal.createdAt,
    'endDate': deal.expiryDate !== 'Ends soon' ? deal.expiryDate : undefined,
    'organizer': {
      '@type': 'Organization',
      'name': brand.name,
      'url': brand.websiteUrl,
    },
    'offers': {
      '@type': 'Offer',
      'price': '0',
      'priceCurrency': 'USD',
      'url': deal.ctaUrl,
      'category': brand.category,
    },
  };

  return (
    <div className="flex flex-col gap-8 py-4">
      {/* Inject Structured Data */}
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(jsonLd) }}
      />

      {/* Back navigation */}
      <div>
        <Link
          href={`/brand/${brand.slug}`}
          className="inline-flex items-center gap-1.5 text-xs font-bold font-display uppercase tracking-widest text-slate-400 hover:text-slate-600 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to {brand.name} Coupons</span>
        </Link>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
          {/* Main Deal Details (Left - 8 cols) */}
        <main className="col-span-12 lg:col-span-8 flex flex-col gap-8 bg-white border border-slate-100 rounded-3xl p-6 sm:p-8 lg:p-12 shadow-premium relative overflow-hidden">

          {/* Deal Identity & Brand info */}
          <div className="flex flex-col sm:flex-row gap-6 items-start justify-between border-b border-slate-100 pb-8">
            <div className="flex flex-col sm:flex-row gap-5 items-start">
              <Link href={`/brand/${brand.slug}`} className="shrink-0 flex items-center justify-center">
                <div className="w-16 h-16 rounded-xl border border-slate-100 bg-white flex items-center justify-center shadow-sm p-3">
                  <BrandLogo logo={brand.logo} name={brand.name} size={40} />
                </div>
              </Link>
              <div>
                <Link href={`/brand/${brand.slug}`} className="text-xs font-extrabold tracking-wider text-slate-400 hover:text-slate-600 uppercase font-display">
                  {brand.name}
                </Link>
                <h1 className="text-xl sm:text-2xl font-extrabold text-slate-800 tracking-tight font-display mt-1 leading-snug">
                  {deal.title}
                </h1>
              </div>
            </div>

            <div className="shrink-0 text-left sm:text-right mt-4 sm:mt-0 flex flex-col">
              <span className="text-[10px] uppercase tracking-widest text-slate-300 font-bold font-display">Discount Value</span>
              <span className="text-2xl sm:text-3xl font-black text-slate-800 font-display tracking-tight mt-0.5">{deal.discountValue}</span>
            </div>
          </div>

          {/* Coupon Code Reveal & External Actions */}
          <ClientCopySection code={deal.code} ctaUrl={deal.ctaUrl} />

          {/* Description details */}
          <div className="flex flex-col gap-3">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 font-display">
              About This Discount
            </h3>
            <p className="text-sm text-slate-600/90 leading-relaxed font-medium">
              {deal.description} This deal has been hand-tested by the Promoza verification team. When you click reveal, the coupon code will copy to your clipboard automatically so you can paste it directly in the checkout cart at <a href={brand.websiteUrl} target="_blank" rel="noopener noreferrer" className="underline font-bold text-slate-850 hover:text-slate-900">{brand.name}</a>.
            </p>
          </div>

          {/* Terms and Conditions */}
          {deal.terms && deal.terms.length > 0 && (
            <div className="border-t border-slate-100 pt-8 flex flex-col gap-3">
              <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 font-display flex items-center gap-1.5">
                <Info className="w-4 h-4" />
                <span>Terms & Conditions</span>
              </h3>
              <ul className="list-disc pl-5 text-xs text-slate-500 space-y-2 font-medium">
                {deal.terms.map((term, idx) => (
                  <li key={idx} className="leading-relaxed">{term}</li>
                ))}
              </ul>
            </div>
          )}

        </main>

        {/* Side Panel Info (Right - 4 cols) */}
        <aside className="col-span-12 lg:col-span-4 flex flex-col gap-6">
          
          {/* Trust Check list */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col gap-4 shadow-premium">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-800 font-display">
              Promoza Promise
            </h3>
            <ul className="flex flex-col gap-3 text-xs font-semibold text-slate-500">
              <li className="flex items-center gap-2">
                <ShieldCheck className="w-4 h-4 text-emerald-600" strokeWidth={2.5} />
                <span>100% Tested & Verified Today</span>
              </li>
              <li className="flex items-center gap-2">
                <Calendar className="w-4 h-4 text-emerald-600" strokeWidth={2.5} />
                <span>{deal.expiryDate ? (deal.expiryDate === 'Ends soon' ? 'Ends soon' : `Expires ${deal.expiryDate}`) : 'Ongoing offer'}</span>
              </li>
              <li className="flex items-center gap-2">
                <ExternalLink className="w-4 h-4 text-emerald-600" strokeWidth={2.5} />
                <span>Direct link to official checkout</span>
              </li>
            </ul>
          </div>

          {/* About the Brand */}
          <div className="bg-white border border-slate-100 rounded-2xl p-6 flex flex-col gap-4 shadow-premium">
            <h3 className="text-xs uppercase font-extrabold tracking-widest text-slate-400 font-display">
              About {brand.name}
            </h3>
            <p className="text-xs text-slate-500/80 leading-relaxed font-medium">
              {brand.description}
            </p>
            <Link
              href={`/brand/${brand.slug}`}
              className="text-xs font-bold text-slate-800 hover:underline font-display"
            >
              View all {brand.name} coupons &rarr;
            </Link>
          </div>

          {/* FTC affiliate disclosure */}
          <AffiliateDisclosure brandName={brand.name} />

        </aside>

      </div>

      {/* Related Deals grid */}
      <section className="flex flex-col gap-6 mt-6">
        <div>
          <h2 className="text-lg font-extrabold tracking-tight text-slate-800 font-display">
            Related Coupons & Offers
          </h2>
          <p className="text-xs text-slate-400 mt-1">
            Check out other verified software promo codes.
          </p>
        </div>

        <div className="bg-white border border-slate-100 rounded-3xl shadow-premium overflow-hidden divide-y divide-slate-100 w-full flex flex-col">
          {relatedDeals.map((relatedDeal, index) => (
            <DealRow key={relatedDeal.slug} deal={relatedDeal} index={index} />
          ))}
        </div>
      </section>

    </div>
  );
}
