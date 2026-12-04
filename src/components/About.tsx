import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Compass, Cpu, GraduationCap, Layers } from 'lucide-react';
import { ABOUT_PARAGRAPHS, ABOUT_PILLARS, VERIFIED_STATS } from '../data/profile';
import type { PillarIconKey } from '../data/types';
import { SectionHeading } from './SectionHeading';

const PILLAR_ICONS: Record<PillarIconKey, typeof Cpu> = {
  cpu: Cpu,
  layers: Layers,
  compass: Compass,
};

export function About() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="about"
      className="border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeading eyebrow="Profile & Focus" title="A Little About Me" />

        {/* Concise Biography + CGPA & Experience Metrics */}
        <div className="mt-8 grid grid-cols-1 items-center gap-8 lg:grid-cols-12">
          <motion.div
            initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.25 }}
            transition={{ duration: 0.42, ease: [0.16, 1, 0.3, 1] }}
            className="space-y-3.5 text-[15px] leading-[1.72] text-[#455163] lg:col-span-7"
          >
            {ABOUT_PARAGRAPHS.map((paragraph, idx) => (
              <p
                key={idx}
                className={
                  idx === 0
                    ? 'text-[16px] font-semibold leading-[1.65] text-[#0A1324]'
                    : ''
                }
              >
                {paragraph}
              </p>
            ))}
          </motion.div>

          {/* Verified Snapshot: CGPA & Experience */}
          <div className="grid grid-cols-1 gap-3.5 sm:grid-cols-2 lg:col-span-5 lg:grid-cols-1">
            {VERIFIED_STATS.map((stat, idx) => {
              const Icon = idx === 0 ? GraduationCap : Briefcase;
              return (
                <motion.div
                  key={stat.label}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  viewport={{ once: true, amount: 0.3 }}
                  transition={{
                    duration: 0.4,
                    delay: idx * 0.06,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -2 }}
                  className="group flex items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] px-4 py-4 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#3B69B0]/55 hover:bg-white hover:shadow-[0_10px_24px_rgba(10,19,36,0.06)] sm:px-5"
                >
                  <div className="flex min-w-0 flex-1 items-center gap-3 sm:gap-3.5">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#3B69B0] transition-colors duration-200 group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </div>
                    <div className="min-w-0">
                      <p className="font-display text-[14.5px] font-bold text-[#0A1324]">
                        {stat.label}
                      </p>
                      <p className="text-[12.5px] leading-snug text-[#5D697A] sm:text-[13px]">
                        {stat.context}
                      </p>
                    </div>
                  </div>
                  <span className="shrink-0 text-right font-display text-lg font-bold tracking-tight text-[#3B69B0] whitespace-nowrap tabular-nums sm:text-2xl">
                    {stat.value}
                  </span>
                </motion.div>
              );
            })}
          </div>
        </div>

        {/* Three Balanced Focus Pillars */}
        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-3">
          {ABOUT_PILLARS.map((pillar, idx) => {
            const Icon = PILLAR_ICONS[pillar.icon];
            return (
              <motion.article
                key={pillar.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.4,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="group flex h-full flex-col rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] p-6 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#3B69B0]/55 hover:bg-white hover:shadow-[0_12px_28px_rgba(10,19,36,0.06)]"
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#3B69B0] transition-colors duration-200 group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white">
                    <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                  </div>
                  <h3 className="font-display text-[17.5px] font-bold text-[#0A1324]">
                    {pillar.title}
                  </h3>
                </div>

                <p className="mt-3 text-[14px] leading-[1.65] text-[#5D697A]">
                  {pillar.description}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
