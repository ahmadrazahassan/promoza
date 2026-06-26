import React from 'react';

/**
 * Renders a brand's real logo (downloaded to /public/logos/<slug>.png).
 * We use a plain <img> rather than next/image so the component stays a simple,
 * dependency-free building block usable in both server and client components.
 */
export const BrandLogo: React.FC<{
  logo: string;
  name: string;
  size?: number;
  className?: string;
}> = ({ logo, name, size = 32, className = '' }) => {
  return (
    // eslint-disable-next-line @next/next/no-img-element
    <img
      src={logo}
      alt={`${name} logo`}
      width={size}
      height={size}
      loading="lazy"
      decoding="async"
      className={`object-contain ${className}`}
      style={{ width: size, height: size }}
    />
  );
};

export default BrandLogo;
