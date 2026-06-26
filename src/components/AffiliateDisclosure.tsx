import React from 'react';
import { Info } from 'lucide-react';

interface AffiliateDisclosureProps {
  /** "card" = bordered callout (brand/deal pages); "inline" = one muted line (footer). */
  variant?: 'card' | 'inline';
  /** Optional brand name to make the line specific (e.g. "…through to Cursor…"). */
  brandName?: string;
  className?: string;
}

/**
 * Honest, FTC-style affiliate disclosure. Worded carefully: links *may* be
 * affiliate links, commissions cost the reader nothing, and they never affect
 * which offers are listed or the manual verification.
 */
export const AffiliateDisclosure: React.FC<AffiliateDisclosureProps> = ({
  variant = 'card',
  brandName,
  className = '',
}) => {
  const target = brandName ? brandName : 'the brands we list';

  if (variant === 'inline') {
    return (
      <p className={`text-xs text-white/45 leading-relaxed ${className}`}>
        Disclosure: some links on Promoza are affiliate links. We may earn a commission when you
        sign up through them, at no extra cost to you — it never affects our verification or which
        offers we list.
      </p>
    );
  }

  return (
    <div
      className={`flex items-start gap-3 bg-[#f1f1f1]/60 border border-[#43464d]/10 rounded-2xl p-4 sm:p-5 ${className}`}
    >
      <div className="grid place-items-center w-8 h-8 rounded-lg bg-white border border-[#43464d]/10 text-[#43464d]/60 shrink-0">
        <Info className="w-4 h-4" strokeWidth={2.25} />
      </div>
      <div className="flex flex-col gap-1">
        <h3 className="text-xs font-extrabold uppercase tracking-widest text-[#43464d]/55 font-display">
          Affiliate disclosure
        </h3>
        <p className="text-xs text-[#43464d]/70 leading-relaxed font-medium">
          Some links on this page may be affiliate links. If you sign up or subscribe through them to{' '}
          {target}, Promoza may earn a small commission — at no extra cost to you. This never
          influences which offers we publish, and every deal is still tested by hand.
        </p>
      </div>
    </div>
  );
};

export default AffiliateDisclosure;
