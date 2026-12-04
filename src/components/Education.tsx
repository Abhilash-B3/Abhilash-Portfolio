import { motion, useReducedMotion } from 'motion/react';
import { Calendar, GraduationCap } from 'lucide-react';
import { EDUCATION } from '../data/education';
import { SectionHeading } from './SectionHeading';

export function Education() {
  const prefersReducedMotion = useReducedMotion();
  const [undergraduate, ...secondary] = EDUCATION;

  return (
    <section
      id="education"
      className="border-b border-[#E2E8F0] bg-[#F4F6FA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeading eyebrow="Academic Foundation" title="Education" />

        <div className="mt-8 space-y-5">
          {/* Featured Undergraduate Degree */}
          {undergraduate && (
            <motion.article
              initial={prefersReducedMotion ? false : { opacity: 0, y: 18 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true, amount: 0.25 }}
              transition={{ duration: 0.48, ease: [0.16, 1, 0.3, 1] }}
              whileHover={prefersReducedMotion ? undefined : { y: -3 }}
              className="rounded-xl border border-[#CBD5E1] bg-white p-6 shadow-[0_12px_34px_rgba(10,19,36,0.06)] transition-[border-color,box-shadow] duration-200 hover:border-[#3B69B0]/60 sm:p-9"
            >
              <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-start">
                <div className="max-w-2xl">
                  <div className="flex items-center gap-2 text-[13.5px] font-semibold text-[#3B69B0]">
                    <GraduationCap className="h-4 w-4" strokeWidth={2} />
                    <span>{undergraduate.level}</span>
                  </div>

                  <h3 className="mt-2.5 font-display text-2xl font-bold tracking-tight text-[#0A1324] sm:text-[27px]">
                    {undergraduate.degree}
                  </h3>

                  <p className="mt-2 text-[16px] font-semibold text-[#1E2F47]">
                    {undergraduate.institution}
                  </p>

                  {undergraduate.details && (
                    <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5D697A]">
                      {undergraduate.details}
                    </p>
                  )}
                </div>

                <div className="flex flex-row flex-wrap items-center gap-6 border-t border-[#E2E8F0] pt-5 lg:flex-col lg:items-end lg:border-t-0 lg:pt-0">
                  <div className="flex items-center gap-2 text-[14px] font-medium text-[#5D697A] tabular-nums">
                    <Calendar
                      className="h-4 w-4 text-[#3B69B0]"
                      strokeWidth={1.9}
                    />
                    <span>{undergraduate.duration}</span>
                  </div>

                  <div className="rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] px-5 py-3 text-left lg:text-right">
                    <p className="text-[12px] font-semibold text-[#5D697A]">
                      {undergraduate.scoreLabel}
                    </p>
                    <p className="mt-0.5 font-display text-2xl font-bold text-[#0A1324] tabular-nums">
                      {undergraduate.scoreValue}
                    </p>
                  </div>
                </div>
              </div>
            </motion.article>
          )}

          {/* Secondary Academic Progression */}
          <div className="grid grid-cols-1 gap-6 md:grid-cols-2">
            {secondary.map((item, idx) => (
              <motion.article
                key={item.id}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className="flex flex-col justify-between rounded-xl border border-[#E2E8F0] bg-white p-6 transition-[border-color,box-shadow] duration-200 hover:border-[#3B69B0]/55 hover:shadow-[0_12px_28px_rgba(10,19,36,0.05)] sm:p-7"
              >
                <div>
                  <div className="flex items-center justify-between gap-4 text-[13px]">
                    <span className="font-semibold text-[#3B69B0]">
                      {item.level}
                    </span>
                    <span className="font-mono text-[#5D697A] tabular-nums">
                      {item.duration}
                    </span>
                  </div>

                  <h3 className="mt-3 font-display text-[18.5px] font-bold leading-snug text-[#0A1324]">
                    {item.degree}
                  </h3>

                  <p className="mt-1.5 text-[14.5px] font-medium text-[#455163]">
                    {item.institution}
                  </p>
                </div>

                <div className="mt-6 flex items-baseline justify-between border-t border-[#E2E8F0] pt-4">
                  <span className="text-[13px] font-medium text-[#5D697A]">
                    {item.scoreLabel}
                  </span>
                  <span className="font-display text-xl font-bold text-[#0A1324] tabular-nums">
                    {item.scoreValue}
                  </span>
                </div>
              </motion.article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
