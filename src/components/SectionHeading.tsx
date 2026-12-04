import { motion, useReducedMotion } from 'motion/react';

interface SectionHeadingProps {
  eyebrow: string;
  title: string;
  description?: string;
  tone?: 'light' | 'dark';
  align?: 'left' | 'center';
}

export function SectionHeading({
  eyebrow,
  title,
  description,
  tone = 'light',
  align = 'left',
}: SectionHeadingProps) {
  const prefersReducedMotion = useReducedMotion();
  const isDark = tone === 'dark';
  const isCentered = align === 'center';

  return (
    <motion.div
      initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.35 }}
      transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
      className={isCentered ? 'mx-auto max-w-3xl text-center' : 'max-w-3xl'}
    >
      <div
        className={`flex items-center gap-3 text-[13.5px] font-semibold tracking-[0.02em] ${
          isCentered ? 'justify-center' : ''
        }`}
      >
        <motion.span
          aria-hidden="true"
          initial={prefersReducedMotion ? false : { scaleX: 0 }}
          whileInView={{ scaleX: 1 }}
          viewport={{ once: true, amount: 0.4 }}
          transition={{ duration: 0.45, ease: [0.16, 1, 0.3, 1] }}
          className={`h-[2px] w-7 origin-left rounded-full ${
            isDark ? 'bg-[#6EA0E6]' : 'bg-[#3B69B0]'
          }`}
        />
        <span className={isDark ? 'text-[#8BB8F0]' : 'text-[#3B69B0]'}>
          {eyebrow}
        </span>
      </div>

      <h2
        className={`mt-3 font-display text-3xl font-bold tracking-[-0.02em] sm:text-4xl leading-[1.14] ${
          isDark ? 'text-white' : 'text-[#0A1324]'
        }`}
      >
        {title}
      </h2>

      {description && (
        <p
          className={`mt-4 text-[15.5px] leading-[1.7] ${
            isCentered ? 'mx-auto max-w-2xl' : 'max-w-2xl'
          } ${isDark ? 'text-slate-300' : 'text-[#5D697A]'}`}
        >
          {description}
        </p>
      )}
    </motion.div>
  );
}
