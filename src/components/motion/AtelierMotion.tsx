import React, { useRef } from 'react';
import { motion, useScroll, useTransform, useSpring } from 'framer-motion';

export function ScrollMarquee({ items }: { items: string[] }) {
  const containerRef = useRef<HTMLDivElement>(null);
  const { scrollY } = useScroll();
  const smoothVelocity = useSpring(useTransform(scrollY, [0, 1200], [0, -80]), {
    stiffness: 120,
    damping: 24,
  });

  const repeated = [...items, ...items, ...items];

  return (
    <div
      ref={containerRef}
      className="overflow-hidden border-y-2 border-[#111111] bg-[#FFD426] py-3 select-none"
      aria-hidden="true"
    >
      <motion.div
        style={{ x: smoothVelocity }}
        animate={{ x: ['0%', '-33.333%'] }}
        transition={{ repeat: Infinity, ease: 'linear', duration: 24 }}
        className="flex w-max items-center gap-6 font-mono-tag text-xs sm:text-sm font-bold uppercase tracking-wider text-[#111111]"
      >
        {repeated.map((item, idx) => (
          <span key={`${item}-${idx}`} className="inline-flex items-center gap-6">
            <span>{item}</span>
            <span className="inline-block h-2.5 w-2.5 rotate-45 bg-[#FF2E3B]" />
          </span>
        ))}
      </motion.div>
    </div>
  );
}

export function FloatingSticker({
  children,
  className = '',
  amplitude = 8,
  duration = 4.2,
}: {
  children: React.ReactNode;
  className?: string;
  amplitude?: number;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{
        y: [-amplitude, amplitude, -amplitude],
        rotate: [-1.8, 2.2, -1.8],
      }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'easeInOut',
      }}
    >
      {children}
    </motion.div>
  );
}

export function SpinningBadge({
  children,
  className = '',
  duration = 14,
}: {
  children: React.ReactNode;
  className?: string;
  duration?: number;
}) {
  return (
    <motion.div
      className={className}
      animate={{ rotate: 360 }}
      transition={{
        duration,
        repeat: Infinity,
        ease: 'linear',
      }}
    >
      {children}
    </motion.div>
  );
}

export function TiltedCard({
  children,
  restRotate = -2,
  className = '',
}: {
  children: React.ReactNode;
  restRotate?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ rotate: restRotate, y: 12, opacity: 0 }}
      whileInView={{ rotate: restRotate, y: 0, opacity: 1 }}
      viewport={{ once: true, amount: 0.15 }}
      whileHover={{
        rotate: 0,
        y: -8,
        scale: 1.02,
        transition: { type: 'spring', stiffness: 280, damping: 20 },
      }}
      transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}

export function RevealBlock({
  children,
  delay = 0,
  className = '',
}: {
  children: React.ReactNode;
  delay?: number;
  className?: string;
}) {
  return (
    <motion.div
      initial={{ opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.15 }}
      transition={{ duration: 0.45, delay, ease: [0.22, 1, 0.36, 1] }}
      className={className}
    >
      {children}
    </motion.div>
  );
}
