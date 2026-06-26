'use client';

import React from 'react';
import { motion, HTMLMotionProps } from 'framer-motion';

interface ButtonProps extends HTMLMotionProps<'button'> {
  variant?: 'primary' | 'secondary' | 'outline' | 'ghost';
  size?: 'sm' | 'md' | 'lg';
  icon?: React.ReactNode; // Serializable React element (e.g. <PlusIcon className="w-4 h-4" />)
  children: React.ReactNode;
}

export const Button: React.FC<ButtonProps> = ({
  variant = 'primary',
  size = 'md',
  icon,
  children,
  className = '',
  disabled,
  ...props
}) => {
  // Base classes for the button - pill shape, bold display text, smooth transitions
  const baseClasses = 'relative inline-flex items-center justify-center font-display font-extrabold transition-custom rounded-full cursor-pointer focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#f15b2a]/50 disabled:opacity-50 disabled:cursor-not-allowed select-none';

  // Size styling classes
  const sizeClasses = {
    sm: 'text-xs h-10 px-5',
    md: 'text-sm h-12 px-7',
    lg: 'text-base h-14 px-9',
  };

  // Variant styling classes
  const variantClasses = {
    primary: 'button-glossy-lime button-sheen text-[#1a1a1a]',
    secondary: 'button-glossy-dark text-white',
    outline: 'bg-transparent text-[#43464d] border-2 border-[#43464d] hover:bg-[#43464d]/5',
    ghost: 'bg-transparent text-[#43464d] hover:bg-[#43464d]/5 border border-transparent',
  };

  return (
    <motion.button
      whileHover={disabled ? {} : { scale: 1.02, y: -1 }}
      whileTap={disabled ? {} : { scale: 0.98, y: 0 }}
      transition={{ type: 'spring', stiffness: 400, damping: 15 }}
      className={`${baseClasses} ${sizeClasses[size]} ${variantClasses[variant]} ${className}`}
      disabled={disabled}
      {...props}
    >
      {/* Glossy glare overlay for additional gel depth */}
      {(variant === 'primary' || variant === 'secondary') && (
        <span className="absolute inset-0 rounded-full bg-white/[0.05] pointer-events-none" />
      )}

      {/* Button text and inline icon */}
      <span className="relative flex items-center justify-center tracking-wide gap-2.5 font-display">
        {icon && <span className="inline-flex shrink-0">{icon}</span>}
        <span>{children}</span>
      </span>
    </motion.button>
  );
};
export default Button;
