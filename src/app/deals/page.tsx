import React, { Suspense } from 'react';
import DealsClient from './DealsClient';

export const metadata = {
  title: 'All Promo Codes & Deals',
  description: 'Browse manually tested active coupons and promo codes for developer tools, productivity software, and AI systems.',
};

export default function DealsPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center py-20 w-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#43464d]" />
        <span className="text-xs font-bold font-display text-[#43464d]/60 mt-3">Loading Deals Catalog...</span>
      </div>
    }>
      <DealsClient />
    </Suspense>
  );
}
