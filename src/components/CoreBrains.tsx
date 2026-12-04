import { memo, useRef } from 'react';
import type { MouseEvent } from 'react';
import {
  motion,
  useMotionTemplate,
  useMotionValue,
  useReducedMotion,
  useSpring,
} from 'motion/react';
import {
  ArrowUpRight,
  Blocks,
  Bot,
  Handshake,
  Network,
  Workflow,
} from 'lucide-react';
import { COREBRAINS_DATA } from '../data/profile';
import type { CoreBrainsIconKey } from '../data/types';
import { SectionHeading } from './SectionHeading';

const FOCUS_ICONS: Record<CoreBrainsIconKey, typeof Bot> = {
  bot: Bot,
  workflow: Workflow,
  blocks: Blocks,
  network: Network,
  handshake: Handshake,
};

export const CoreBrains = memo(function CoreBrains() {
  const prefersReducedMotion = useReducedMotion();
  const sectionRef = useRef<HTMLElement>(null);
  const rectRef = useRef<DOMRect | null>(null);

  const mouseX = useMotionValue(70);
  const mouseY = useMotionValue(30);
  const smoothX = useSpring(mouseX, { stiffness: 120, damping: 24 });
  const smoothY = useSpring(mouseY, { stiffness: 120, damping: 24 });
  const spotlight = useMotionTemplate`radial-gradient(600px circle at ${smoothX}% ${smoothY}%, rgba(110, 160, 230, 0.16), transparent 65%)`;

  const handleMouseEnter = () => {
    if (prefersReducedMotion || !sectionRef.current) return;
    rectRef.current = sectionRef.current.getBoundingClientRect();
  };

  const handleMouseLeave = () => {
    rectRef.current = null;
  };

  const handleMouseMove = (event: MouseEvent<HTMLElement>) => {
    if (prefersReducedMotion) return;
    const rect = rectRef.current ?? sectionRef.current?.getBoundingClientRect();
    if (!rect || rect.width === 0 || rect.height === 0) return;
    rectRef.current = rect;
    mouseX.set(((event.clientX - rect.left) / rect.width) * 100);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 100);
  };

  return (
    <section
      id="corebrains"
      ref={sectionRef}
      onMouseEnter={handleMouseEnter}
      onMouseLeave={handleMouseLeave}
      onMouseMove={handleMouseMove}
      className="relative overflow-hidden border-b border-white/10 bg-[#0A1324] py-14 text-white sm:py-16"
    >
      {/* Subtle Architectural Coordinate Grid */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-[0.14]"
        style={{
          backgroundImage:
            'linear-gradient(to right, rgba(255,255,255,0.22) 1px, transparent 1px), linear-gradient(to bottom, rgba(255,255,255,0.22) 1px, transparent 1px)',
          backgroundSize: '84px 84px',
          maskImage:
            'radial-gradient(ellipse 75% 75% at 75% 30%, black 15%, transparent 82%)',
        }}
      />

      {!prefersReducedMotion && (
        <motion.div
          aria-hidden="true"
          style={{ background: spotlight }}
          className="pointer-events-none absolute inset-0"
        />
      )}

      <div className="relative mx-auto max-w-[1160px] px-4 sm:px-8">
        {/* Top Row: Narrative + Primary Action */}
        <div className="grid grid-cols-1 items-end gap-6 lg:grid-cols-12">
          <div className="lg:col-span-8">
            <SectionHeading
              eyebrow={COREBRAINS_DATA.subtitle}
              title={COREBRAINS_DATA.heading}
              tone="dark"
            />
            <div className="mt-4 max-w-2xl space-y-2.5 text-[15px] leading-[1.7] text-slate-300 tracking-[0.005em]">
              {COREBRAINS_DATA.paragraphs.map((paragraph, idx) => (
                <p
                  key={idx}
                  className={idx === 0 ? 'font-medium text-slate-100' : ''}
                >
                  {paragraph}
                </p>
              ))}
            </div>
          </div>

          <div className="flex lg:col-span-4 lg:justify-end">
            <motion.a
              whileHover={prefersReducedMotion ? undefined : { y: -2 }}
              whileTap={prefersReducedMotion ? undefined : { scale: 0.98 }}
              href={COREBRAINS_DATA.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-lg bg-white px-6 py-3 text-[14px] font-semibold text-[#0A1324] whitespace-nowrap shadow-[0_12px_30px_rgba(0,0,0,0.25)] transition-colors duration-200 hover:bg-[#E8EFF9]"
            >
              <span>{COREBRAINS_DATA.ctaLabel}</span>
              <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
            </motion.a>
          </div>
        </div>

        {/* Symmetric Bento: 1-col mobile, 2-col tablet, 2+3 desktop */}
        <div className="mt-9 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-6">
          {COREBRAINS_DATA.focusAreas.map((area, idx) => {
            const Icon = FOCUS_ICONS[area.icon];
            const spanClass =
              idx < 2
                ? 'lg:col-span-3'
                : idx === 4
                ? 'sm:col-span-2 lg:col-span-2'
                : 'lg:col-span-2';

            return (
              <motion.article
                key={area.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className={`group flex flex-col justify-between rounded-xl border border-white/12 bg-white/[0.04] p-6 transition-[border-color,background-color] duration-200 hover:border-[#6EA0E6]/55 hover:bg-white/[0.08] sm:p-7 ${spanClass}`}
              >
                <div>
                  <div className="flex h-11 w-11 items-center justify-center rounded-lg border border-white/15 bg-white/[0.06] text-[#8BB8F0] transition-colors duration-200 group-hover:border-[#8BB8F0]/50 group-hover:bg-[#3B69B0] group-hover:text-white">
                    <Icon className="h-5 w-5" strokeWidth={1.9} />
                  </div>

                  <h3 className="mt-5 font-display text-[18.5px] font-bold leading-snug text-white">
                    {area.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-slate-300">
                    {area.detail}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
});
