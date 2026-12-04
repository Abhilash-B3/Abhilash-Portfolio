import { memo, useRef } from 'react';
import type { MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import { ArrowRight, MapPin } from 'lucide-react';
import { PROFILE } from '../data/profile';
import { SocialLinks } from './SocialLinks';

export const Hero = memo(function Hero() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const mouseX = useMotionValue(50);
  const mouseY = useMotionValue(30);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlightBackground = useMotionTemplate`radial-gradient(640px circle at ${smoothX}% ${smoothY}%, rgba(59, 105, 176, 0.22), transparent 65%)`;

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !sectionRef.current) return;
    rectRef.current = sectionRef.current.getBoundingClientRect();
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
  };

  const handleSectionMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = rectRef.current ?? sectionRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    rectRef.current = rect;
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="home"
      ref={sectionRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleSectionMouseMove}
      aria-label="Introduction"
      className="relative overflow-hidden border-b border-white/10 bg-[#0A1324] text-white"
    >
      {/* Architectural Grid Texture */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.15]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '68px 68px',
          maskImage:
            'radial-gradient(ellipse 75% 70% at 50% 35%, black 20%, transparent 82%)',
        }}
      />

      {/* Interactive Cursor Spotlight */}
      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlightBackground }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div className="relative mx-auto flex max-w-[1160px] flex-col items-center px-4 py-12 text-center sm:px-8 sm:py-18 lg:py-20">
        {/* Portrait Above — Responsive WebP with Original PNG Fallback */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, scale: 0.94 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.5, ease: [0.16, 1, 0.3, 1] }}
          whileHover={prefersReducedMotion ? undefined : { scale: 1.02 }}
          className="relative"
        >
          <div className="rounded-full bg-gradient-to-b from-[#6EA0E6]/60 via-white/20 to-[#3B69B0]/40 p-[3px] shadow-[0_22px_50px_rgba(0,0,0,0.45)]">
            <div className="h-40 w-40 overflow-hidden rounded-full bg-white sm:h-52 sm:w-52">
              <picture>
                <source
                  type="image/webp"
                  srcSet={`${PROFILE.portraitWebp416} 416w, ${PROFILE.portraitWebp640} 640w`}
                  sizes="(min-width: 640px) 208px, 160px"
                />
                <img
                  src={PROFILE.portraitPath}
                  alt="Abhilash B — AI Enthusiast, AI/ML Engineer, Full-Stack Developer, and Founder of CoreBrains"
                  width={416}
                  height={416}
                  loading="eager"
                  fetchPriority="high"
                  decoding="async"
                  referrerPolicy="no-referrer"
                  className="h-full w-full object-cover object-top"
                />
              </picture>
            </div>
          </div>
        </motion.div>

        {/* Information Below the Image */}
        <motion.div
          initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.1, ease: [0.16, 1, 0.3, 1] }}
          className="mt-7 flex w-full max-w-2xl flex-col items-center"
        >
          <h1 className="font-display text-[clamp(1.85rem,4.6vw,3.5rem)] font-bold leading-[1.1] tracking-[-0.025em] text-white">
            {PROFILE.greeting}
          </h1>

          <p className="mt-3 text-[15px] font-semibold tracking-[0.01em] text-[#8BB8F0] sm:text-[17px]">
            {PROFILE.portraitCaptionRole}
          </p>

          <p className="mt-1.5 text-[14px] font-medium text-slate-300 sm:text-[15.5px]">
            AI/ML Engineer · Full-Stack Developer
          </p>

          <p className="mt-4 max-w-[58ch] text-[14.5px] leading-[1.7] text-slate-300 sm:text-[15.5px]">
            {PROFILE.heroDescription}
          </p>

          <div className="mt-4 inline-flex items-center gap-1.5 text-[13.5px] font-medium text-slate-200">
            <MapPin className="h-4 w-4 shrink-0 text-[#6EA0E6]" strokeWidth={1.9} />
            <span>{PROFILE.location}</span>
          </div>

          {/* Interactive Actions */}
          <div className="mt-7 flex w-full flex-col items-center justify-center gap-3 sm:w-auto sm:flex-row sm:gap-3.5">
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              href="#projects"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg bg-white px-6 py-3 text-[14.5px] font-semibold text-[#0A1324] whitespace-nowrap shadow-[0_10px_28px_rgba(0,0,0,0.22)] transition-colors duration-200 hover:bg-[#E8EFF9] sm:w-auto"
            >
              <span>Explore My Work</span>
              <ArrowRight className="h-4 w-4" strokeWidth={2.2} />
            </motion.a>

            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              href="#contact"
              className="inline-flex w-full items-center justify-center gap-2 rounded-lg border border-white/25 bg-white/5 px-6 py-3 text-[14.5px] font-semibold text-white whitespace-nowrap transition-colors duration-200 hover:border-white/50 hover:bg-white/10 sm:w-auto"
            >
              <span>Start a Conversation</span>
            </motion.a>
          </div>

          {/* Direct Social Icons */}
          <div className="mt-7 flex w-full justify-center border-t border-white/12 pt-5">
            <SocialLinks variant="dark" includeEmail includeWhatsApp />
          </div>
        </motion.div>
      </div>
    </section>
  );
});
