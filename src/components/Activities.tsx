import { motion, useReducedMotion } from 'motion/react';
import {
  Award,
  Code2,
  ExternalLink,
  Sparkles,
  Terminal,
  Trophy,
} from 'lucide-react';
import { ACTIVITIES_DATA } from '../data/profile';
import type { ActivityIconKey } from '../data/types';
import { SectionHeading } from './SectionHeading';

const ACTIVITY_ICONS: Record<ActivityIconKey, typeof Trophy> = {
  trophy: Trophy,
  sparkles: Sparkles,
  terminal: Terminal,
  code: Code2,
  award: Award,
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
            const isFeatured = Boolean(item.certificateUrl);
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
                className={`group flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] p-6 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#3B69B0]/55 hover:bg-white hover:shadow-[0_14px_32px_rgba(10,19,36,0.06)] sm:p-7 ${
                  isFeatured ? 'md:col-span-2' : ''
                }`}
              >
                <div>
                  <div className="flex flex-wrap items-center justify-between gap-3 border-b border-[#E2E8F0] pb-4">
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

                {item.certificateUrl && (
                  <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                    <a
                      href={item.certificateUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      aria-label={`View certificate for ${item.title}`}
                      className="inline-flex items-center gap-1.5 text-[13.5px] font-semibold text-[#3B69B0] whitespace-nowrap transition-colors hover:text-[#0A1324]"
                    >
                      <span>View Certificate</span>
                      <ExternalLink
                        className="h-3.5 w-3.5 shrink-0"
                        strokeWidth={2}
                      />
                    </a>
                  </div>
                )}
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
