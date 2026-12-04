'use client';

import { motion, useReducedMotion } from 'framer-motion';
import { APPLE_EASE } from '@/lib/animations';

export default function RevealOnScroll({
  children,
  delay = 0,
  duration = 0.7,
  y = 32,
  className = '',
  amount = 0.15,
  as = 'div',
  id,
}) {
  const shouldReduceMotion = useReducedMotion();

  const variants = {
    hidden: {
      y: shouldReduceMotion ? 0 : Math.min(y, 12),
    },
    visible: {
      y: 0,
      transition: {
        duration: shouldReduceMotion ? 0.01 : duration,
        delay: shouldReduceMotion ? 0 : delay,
        ease: APPLE_EASE,
      },
    },
  };

  const Component = motion[as] || motion.div;

  return (
    <Component
      id={id}
      variants={variants}
      initial="hidden"
      whileInView="visible"
      viewport={{ once: true, amount }}
      className={className}
    >
      {children}
    </Component>
  );
}
