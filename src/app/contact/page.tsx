import React, { Suspense } from 'react';
import ContactClient from './ContactClient';

export const metadata = {
  title: 'Contact & Support | Submit Promo Codes',
  description: 'Reach out to support, request a tool partnership, or submit manually working coupon codes to share with developer communities.',
};

export default function ContactPage() {
  return (
    <Suspense fallback={
      <div className="flex flex-col items-center justify-center py-20 w-full">
        <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-[#43464d]" />
      </div>
    }>
      <ContactClient />
    </Suspense>
  );
}
