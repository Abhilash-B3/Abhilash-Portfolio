import { useState } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { Briefcase, Calendar, Check, MapPin } from 'lucide-react';
import { EXPERIENCES } from '../data/experience';
import { SectionHeading } from './SectionHeading';

export function Experience() {
  const prefersReducedMotion = useReducedMotion();
  const [highlightedId, setHighlightedId] = useState<string>(EXPERIENCES[0].id);

  return (
    <section
      id="experience"
      className="border-b border-[#E2E8F0] bg-[#F4F6FA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-5 sm:flex-row sm:items-end">
          <SectionHeading
            eyebrow="Career Timeline"
            title="Professional Experience"
          />

          <div
            role="group"
            aria-label="Highlight experience role"
            className="inline-flex items-center gap-1.5 self-start rounded-xl border border-[#E2E8F0] bg-white p-1.5 sm:self-auto"
          >
            {EXPERIENCES.map((exp) => {
              const isSelected = highlightedId === exp.id;
              return (
                <button
                  key={exp.id}
                  type="button"
                  onClick={() => setHighlightedId(exp.id)}
                  aria-pressed={isSelected}
                  className={`rounded-lg px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#0A1324] text-white'
                      : 'text-[#5D697A] hover:bg-[#F4F6FA] hover:text-[#0A1324]'
                  }`}
                >
                  {exp.company}
                </button>
              );
            })}
          </div>
        </div>

        {/* Balanced Compact Side-by-Side Cards */}
        <div className="mt-8 grid grid-cols-1 gap-6 lg:grid-cols-2">
          {EXPERIENCES.map((exp, idx) => {
            const isFocused = highlightedId === exp.id;
            return (
              <motion.article
                key={exp.id}
                onMouseEnter={() => setHighlightedId(exp.id)}
                initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.25 }}
                transition={{
                  duration: 0.42,
                  delay: idx * 0.08,
                  ease: [0.16, 1, 0.3, 1],
                }}
                whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                className={`flex h-full flex-col rounded-xl border bg-white p-5 transition-[border-color,box-shadow] duration-200 sm:p-6 ${
                  isFocused
                    ? 'border-[#3B69B0]/65 shadow-[0_14px_34px_rgba(10,19,36,0.07)]'
                    : 'border-[#E2E8F0] hover:border-[#CBD5E1]'
                }`}
              >
                <div className="flex flex-wrap items-start justify-between gap-3 border-b border-[#E2E8F0] pb-4">
                  <div>
                    <div className="flex items-center gap-2 text-[13px] font-semibold text-[#3B69B0]">
                      <Briefcase className="h-3.5 w-3.5" strokeWidth={2} />
                      <span>{exp.company}</span>
                    </div>
                    <h3 className="mt-1 font-display text-[19px] font-bold text-[#0A1324]">
                      {exp.role}
                    </h3>
                  </div>

                  <div className="flex flex-col items-start gap-1 text-[12.5px] text-[#5D697A] sm:items-end">
                    <span className="inline-flex items-center gap-1.5 font-semibold text-[#1E2F47] tabular-nums">
                      <Calendar
                        className="h-3.5 w-3.5 text-[#3B69B0]"
                        strokeWidth={1.9}
                      />
                      {exp.duration}
                    </span>
                    {exp.location && (
                      <span className="inline-flex items-center gap-1 text-[#5D697A]">
                        <MapPin className="h-3.5 w-3.5" strokeWidth={1.8} />
                        {exp.location}
                      </span>
                    )}
                  </div>
                </div>

                <p className="mt-4 text-[14.5px] leading-relaxed text-[#1E2F47]">
                  {exp.summary}
                </p>

                <ul className="mt-4 space-y-2.5">
                  {exp.responsibilities.map((item, rIdx) => (
                    <li
                      key={rIdx}
                      className="flex items-start gap-2.5 text-[14px] leading-[1.55] text-[#455163]"
                    >
                      <Check
                        aria-hidden="true"
                        className="mt-0.5 h-4 w-4 shrink-0 text-[#3B69B0]"
                        strokeWidth={2.2}
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
