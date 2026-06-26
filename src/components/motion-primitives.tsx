'use client';

import React from 'react';
import { motion, useReducedMotion, Variants, HTMLMotionProps } from 'framer-motion';

/** Shared easing token used across the app (matches the Hero). */
export const EASE = [0.16, 1, 0.3, 1] as const;

const VIEWPORT = { once: true, margin: '-80px' } as const;

/**
 * Container that staggers its children into view on scroll. Children must be
 * <RevealItem> (or any motion element using the "hidden"/"show" variant names).
 */
export function RevealGroup({
  children,
  className,
  stagger = 0.08,
  delay = 0,
  ...rest
}: HTMLMotionProps<'div'> & { stagger?: number; delay?: number }) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: {},
    show: {
      transition: {
        staggerChildren: reduce ? 0 : stagger,
        delayChildren: reduce ? 0 : delay,
      },
    },
  };
  return (
    <motion.div
      className={className}
      variants={variants}
      initial="hidden"
      whileInView="show"
      viewport={VIEWPORT}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

/** A single staggered child. Inherits its trigger from the parent RevealGroup. */
export function RevealItem({
  children,
  className,
  y = 24,
  ...rest
}: HTMLMotionProps<'div'> & { y?: number }) {
  const reduce = useReducedMotion();
  const variants: Variants = {
    hidden: { opacity: 0, y: reduce ? 0 : y },
    show: { opacity: 1, y: 0, transition: { duration: 0.55, ease: EASE } },
  };
  return (
    <motion.div className={className} variants={variants} {...rest}>
      {children}
    </motion.div>
  );
}

/** Standalone scroll reveal (self-triggering, no parent needed). */
export function Reveal({
  children,
  className,
  y = 24,
  delay = 0,
  ...rest
}: HTMLMotionProps<'div'> & { y?: number; delay?: number }) {
  const reduce = useReducedMotion();
  return (
    <motion.div
      className={className}
      initial={{ opacity: 0, y: reduce ? 0 : y }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={VIEWPORT}
      transition={{ duration: 0.55, ease: EASE, delay: reduce ? 0 : delay }}
      {...rest}
    >
      {children}
    </motion.div>
  );
}

const HEADING_TAGS = {
  h1: motion.h1,
  h2: motion.h2,
  h3: motion.h3,
} as const;

/**
 * Per-word mask reveal — each word slides up from behind a clip on scroll.
 * Collapses to plain static text under prefers-reduced-motion.
 */
export function AnimatedHeading({
  text,
  className,
  as = 'h2',
  stagger = 0.055,
}: {
  text: string;
  className?: string;
  as?: keyof typeof HEADING_TAGS;
  stagger?: number;
}) {
  const reduce = useReducedMotion();

  if (reduce) {
    const Tag = as;
    return <Tag className={className}>{text}</Tag>;
  }

  const MotionTag = HEADING_TAGS[as];
  const words = text.split(' ');

  const container: Variants = { hidden: {}, show: { transition: { staggerChildren: stagger } } };
  const word: Variants = {
    hidden: { y: '115%' },
    show: { y: 0, transition: { duration: 0.55, ease: EASE } },
  };

  return (
    <MotionTag className={className} variants={container} initial="hidden" whileInView="show" viewport={VIEWPORT}>
      {words.map((w, i) => (
        <React.Fragment key={i}>
          <span
            className="inline-block overflow-hidden align-bottom"
            style={{ paddingBottom: '0.15em', marginBottom: '-0.15em' }}
          >
            <motion.span variants={word} className="inline-block">
              {w}
            </motion.span>
          </span>
          {i < words.length - 1 ? ' ' : ''}
        </React.Fragment>
      ))}
    </MotionTag>
  );
}
