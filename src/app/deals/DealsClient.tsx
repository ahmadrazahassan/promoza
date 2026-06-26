'use client';

import React, { useState, useMemo, useEffect } from 'react';
import { useSearchParams, useRouter } from 'next/navigation';
import { Search, SlidersHorizontal, Check, RefreshCw, ChevronDown } from 'lucide-react';
import { DEALS, BRANDS } from '@/lib/content';
import DealCard from '@/components/DealCard';
import { RevealGroup } from '@/components/motion-primitives';
import AffiliateDisclosure from '@/components/AffiliateDisclosure';

const CATEGORIES = ['All', 'AI Builders', 'AI Assistants', 'AI Media'];

export const DealsClient: React.FC = () => {
  const searchParams = useSearchParams();
  const router = useRouter();

  const initialCategory = searchParams.get('category') || 'All';
  const initialQuery = searchParams.get('q') || '';

  const [query, setQuery] = useState(initialQuery);
  const [selectedCategory, setSelectedCategory] = useState(initialCategory);
  const [verifiedOnly, setVerifiedOnly] = useState(false);
  const [sortBy, setSortBy] = useState<'newest' | 'discount'>('newest');

  // Keep state in sync when arriving via header/category links.
  useEffect(() => {
    const category = searchParams.get('category') || 'All';
    const q = searchParams.get('q') || '';
    setSelectedCategory((prev) => (prev !== category ? category : prev));
    setQuery((prev) => (prev !== q ? q : prev));
  }, [searchParams]);

  const filteredDeals = useMemo(() => {
    let result = [...DEALS];

    if (query.trim()) {
      const q = query.toLowerCase().trim();
      result = result.filter((deal) => {
        const brand = BRANDS.find((b) => b.slug === deal.brandSlug);
        return (
          deal.title.toLowerCase().includes(q) ||
          deal.description.toLowerCase().includes(q) ||
          brand?.name.toLowerCase().includes(q)
        );
      });
    }

    if (selectedCategory !== 'All') {
      result = result.filter((deal) => {
        const brand = BRANDS.find((b) => b.slug === deal.brandSlug);
        return brand?.category === selectedCategory;
      });
    }

    if (verifiedOnly) {
      result = result.filter((deal) => deal.isVerified);
    }

    if (sortBy === 'newest') {
      result.sort((a, b) => new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime());
    } else if (sortBy === 'discount') {
      result.sort((a, b) => b.discountValue.localeCompare(a.discountValue));
    }

    return result;
  }, [query, selectedCategory, verifiedOnly, sortBy]);

  const isFiltering = query.trim() !== '' || selectedCategory !== 'All' || verifiedOnly;

  const handleReset = () => {
    setQuery('');
    setSelectedCategory('All');
    setVerifiedOnly(false);
    setSortBy('newest');
    router.replace('/deals');
  };

  return (
    <div className="flex flex-col gap-8">
      {/* Heading */}
      <div className="flex flex-col gap-1.5">
        <h1 className="text-3xl sm:text-4xl font-black tracking-tight text-[#1c1d21] font-display">
          All promo codes &amp; deals
        </h1>
        <p className="text-sm sm:text-base text-[#43464d]/60 font-medium">
          {filteredDeals.length} hand-checked {filteredDeals.length === 1 ? 'offer' : 'offers'} from {BRANDS.length} AI tools.
        </p>
      </div>

      {/* Affiliate disclosure */}
      <AffiliateDisclosure />

      {/* Filter toolbar */}
      <div className="bg-white border border-[#43464d]/10 rounded-2xl shadow-premium p-3 sm:p-4 flex flex-col gap-4">
        {/* Search + sort + verified */}
        <div className="flex flex-col lg:flex-row lg:items-center gap-3">
          <div className="relative flex items-center flex-1 bg-[#f1f1f1]/60 rounded-xl border border-[#43464d]/10 focus-within:border-[#43464d]/30 transition-colors h-11 px-3.5">
            <Search className="w-4 h-4 text-[#43464d]/40 shrink-0" strokeWidth={2.5} />
            <input
              suppressHydrationWarning
              type="text"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
              placeholder="Search Cursor, Midjourney, Gemini…"
              className="w-full bg-transparent pl-3 text-sm font-semibold text-[#1c1d21] focus:outline-none placeholder-[#43464d]/35"
            />
          </div>

          <div className="flex items-center gap-3">
            {/* Sort */}
            <div className="relative">
              <select
                suppressHydrationWarning
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value as 'newest' | 'discount')}
                className="appearance-none h-11 pl-4 pr-9 rounded-xl bg-[#f1f1f1]/60 border border-[#43464d]/10 text-sm font-bold font-display text-[#1c1d21] focus:outline-none focus:border-[#43464d]/30 cursor-pointer"
              >
                <option value="newest">Newest first</option>
                <option value="discount">Discount value</option>
              </select>
              <ChevronDown className="w-4 h-4 text-[#43464d]/45 absolute right-3 top-1/2 -translate-y-1/2 pointer-events-none" />
            </div>

            {/* Verified toggle */}
            <button
              onClick={() => setVerifiedOnly((v) => !v)}
              role="switch"
              aria-checked={verifiedOnly}
              className={`inline-flex items-center gap-1.5 h-11 px-4 rounded-xl text-sm font-bold font-display border transition-colors cursor-pointer whitespace-nowrap ${
                verifiedOnly
                  ? 'bg-[#1a1a1a] text-white border-transparent'
                  : 'bg-transparent text-[#43464d] border-[#43464d]/15 hover:bg-[#43464d]/5'
              }`}
            >
              <Check className={`w-4 h-4 ${verifiedOnly ? 'text-[#d4f717]' : 'text-emerald-600'}`} strokeWidth={3} />
              Verified
            </button>
          </div>
        </div>

        {/* Category pills + reset */}
        <div className="flex items-center justify-between gap-3 flex-wrap border-t border-[#43464d]/8 pt-3.5">
          <div className="flex items-center gap-2 flex-wrap">
            {CATEGORIES.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`h-9 px-4 rounded-full text-xs font-bold font-display transition-colors cursor-pointer border ${
                  selectedCategory === cat
                    ? 'bg-[#1a1a1a] text-white border-transparent'
                    : 'bg-transparent text-[#43464d]/70 border-[#43464d]/12 hover:text-[#1c1d21] hover:border-[#43464d]/25'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {isFiltering && (
            <button
              onClick={handleReset}
              className="inline-flex items-center gap-1.5 text-xs font-bold font-display text-[#43464d]/55 hover:text-[#1c1d21] transition-colors cursor-pointer"
            >
              <RefreshCw className="w-3.5 h-3.5" />
              Reset
            </button>
          )}
        </div>
      </div>

      {/* Results — full-width horizontal cards */}
      {filteredDeals.length > 0 ? (
        <RevealGroup
          key={`${selectedCategory}-${query}-${verifiedOnly}-${sortBy}`}
          stagger={0.06}
          className="flex flex-col gap-4"
        >
          {filteredDeals.map((deal) => (
            <DealCard key={deal.slug} deal={deal} />
          ))}
        </RevealGroup>
      ) : (
        <div className="flex flex-col items-center justify-center text-center p-10 sm:p-16 bg-white border border-[#43464d]/10 rounded-2xl shadow-premium">
          <div className="grid place-items-center w-12 h-12 rounded-xl bg-[#43464d]/5 text-[#43464d]/40 mb-4">
            <SlidersHorizontal className="w-6 h-6" />
          </div>
          <h3 className="text-lg font-black text-[#1c1d21] font-display">No deals match your filters</h3>
          <p className="text-sm text-[#43464d]/60 mt-1.5 max-w-sm leading-relaxed">
            Try a different category or clear your search to see every active offer.
          </p>
          <button
            onClick={handleReset}
            className="button-glossy-lime button-sheen relative overflow-hidden mt-6 inline-flex items-center justify-center h-11 px-6 rounded-xl text-[#1a1a1a] font-display font-bold text-sm cursor-pointer"
          >
            <span className="relative z-10">Clear filters</span>
          </button>
        </div>
      )}
    </div>
  );
};

export default DealsClient;
