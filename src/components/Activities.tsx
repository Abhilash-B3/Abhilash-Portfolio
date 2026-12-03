import { motion, useReducedMotion } from 'motion/react';
import { Code2, Sparkles, Terminal, Trophy } from 'lucide-react';
import { ACTIVITIES_DATA } from '../data/profile';
import type { ActivityIconKey } from '../data/types';
import { SectionHeading } from './SectionHeading';

const ACTIVITY_ICONS: Record<ActivityIconKey, typeof Trophy> = {
  trophy: Trophy,
  sparkles: Sparkles,
  terminal: Terminal,
  code: Code2,
};

export function Activities() {
  const prefersReducedMotion = useReducedMotion();

  return (
    <section
      id="activities"
      className="border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeading
          eyebrow="Community & Initiative"
          title="Co-Curricular Activities & Achievements"
        />

        <div className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2">
          {ACTIVITIES_DATA.map((item, idx) => {
            const Icon = ACTIVITY_ICONS[item.icon];
            return (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.2 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.06,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -4 }}
                className="group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] p-7 transition-all duration-200 hover:border-[#3B69B0]/55 hover:bg-white hover:shadow-[0_14px_32px_rgba(10,19,36,0.06)]"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 border-b border-[#E2E8F0] pb-4">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#3B69B0] transition-colors duration-200 group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white">
                      <Icon className="h-[19px] w-[19px]" strokeWidth={1.9} />
                    </div>
                    <span className="text-[13px] font-semibold text-[#3B69B0]">
                      {item.category}
                    </span>
                  </div>

                  <h3 className="mt-5 font-display text-[19px] font-bold leading-snug text-[#0A1324]">
                    {item.title}
                  </h3>

                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#455163]">
                    {item.description}
                  </p>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
