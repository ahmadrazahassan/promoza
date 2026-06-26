'use client';

import React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import HeaderBar from '@/components/HeaderBar';

/**
 * Resolves exactly one active nav item from the real route. Category links live
 * under the same /deals pathname, so the ?category value is what disambiguates
 * them — without it, every /deals link matched and several lit up at once.
 */
export const Header: React.FC = () => {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  let activeHref: string | null = null;
  if (pathname === '/deals') {
    const category = searchParams.get('category');
    activeHref = category ? `/deals?category=${category.replace(/ /g, '+')}` : '/deals';
  } else if (pathname.startsWith('/about')) {
    activeHref = '/about';
  }

  return <HeaderBar activeHref={activeHref} />;
};

export default Header;
