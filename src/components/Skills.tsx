import { useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { Brain, Code2, Database, Globe, Users, Wrench } from 'lucide-react';
import { SKILL_CATEGORIES } from '../data/skills';
import type { SkillCategoryIcon } from '../data/types';
import { SectionHeading } from './SectionHeading';

const ICON_MAP: Record<SkillCategoryIcon, typeof Code2> = {
  code: Code2,
  globe: Globe,
  database: Database,
  brain: Brain,
  wrench: Wrench,
  users: Users,
};

export function Skills() {
  const prefersReducedMotion = useReducedMotion();
  const [selectedId, setSelectedId] = useState<string>('all');

  const visibleCategories = useMemo(() => {
    if (selectedId === 'all') return SKILL_CATEGORIES;
    return SKILL_CATEGORIES.filter((cat) => cat.id === selectedId);
  }, [selectedId]);

  return (
    <section
      id="skills"
      className="border-b border-[#E2E8F0] bg-white py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <SectionHeading eyebrow="Capabilities & Stack" title="Technical Skills" />

        {/* Interactive Skill Domain Filter */}
        <div
          role="group"
          aria-label="Filter skill categories"
          className="mt-6 flex flex-wrap items-center gap-2"
        >
          <button
            type="button"
            onClick={() => setSelectedId('all')}
            aria-pressed={selectedId === 'all'}
            className={`rounded-lg border px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 ${
              selectedId === 'all'
                ? 'border-[#0A1324] bg-[#0A1324] text-white'
                : 'border-[#E2E8F0] bg-[#F4F6FA] text-[#5D697A] hover:border-[#3B69B0] hover:bg-white hover:text-[#0A1324]'
            }`}
          >
            All Categories
          </button>

          {SKILL_CATEGORIES.map((category) => {
            const isSelected = selectedId === category.id;
            return (
              <button
                key={category.id}
                type="button"
                onClick={() => setSelectedId(category.id)}
                aria-pressed={isSelected}
                className={`rounded-lg border px-3.5 py-1.5 text-[13px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                  isSelected
                    ? 'border-[#0A1324] bg-[#0A1324] text-white'
                    : 'border-[#E2E8F0] bg-[#F4F6FA] text-[#5D697A] hover:border-[#3B69B0] hover:bg-white hover:text-[#0A1324]'
                }`}
              >
                {category.title}
              </button>
            );
          })}
        </div>

        {/* Balanced Interactive Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className={`mt-7 grid grid-cols-1 gap-5 ${
            visibleCategories.length === 1
              ? 'max-w-xl'
              : 'md:grid-cols-2 lg:grid-cols-3'
          }`}
        >
          <AnimatePresence mode="popLayout">
            {visibleCategories.map((category, idx) => {
              const Icon = ICON_MAP[category.icon];
              return (
                <motion.article
                  key={category.id}
                  layout={!prefersReducedMotion}
                  initial={prefersReducedMotion ? false : { opacity: 0, y: 14 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={
                    prefersReducedMotion
                      ? { opacity: 0 }
                      : { opacity: 0, scale: 0.96 }
                  }
                  transition={{
                    duration: 0.32,
                    delay: idx * 0.04,
                    ease: [0.16, 1, 0.3, 1],
                  }}
                  whileHover={prefersReducedMotion ? undefined : { y: -3 }}
                  className="group flex flex-col rounded-xl border border-[#E2E8F0] bg-[#F4F6FA] p-5 transition-[border-color,background-color,box-shadow] duration-200 hover:border-[#3B69B0]/60 hover:bg-white hover:shadow-[0_12px_28px_rgba(10,19,36,0.06)]"
                >
                  <div className="flex items-center gap-3 border-b border-[#E2E8F0] pb-3.5">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white text-[#3B69B0] transition-colors duration-200 group-hover:border-[#0A1324] group-hover:bg-[#0A1324] group-hover:text-white">
                      <Icon className="h-[18px] w-[18px]" strokeWidth={1.9} />
                    </div>
                    <h3 className="font-display text-[16px] font-bold text-[#0A1324]">
                      {category.title}
                    </h3>
                  </div>

                  <ul className="mt-4 grid grid-cols-1 gap-x-3 gap-y-2.5 min-[380px]:grid-cols-2">
                    {category.skills.map((skill) => (
                      <li
                        key={skill}
                        className="flex items-center gap-2 text-[13.5px] font-medium text-[#1E2F47]"
                      >
                        <span
                          aria-hidden="true"
                          className="h-1.5 w-1.5 shrink-0 rounded-full bg-[#3B69B0]"
                        />
                        <span className="leading-snug">{skill}</span>
                      </li>
                    ))}
                  </ul>
                </motion.article>
              );
            })}
          </AnimatePresence>
        </motion.div>
      </div>
    </section>
  );
}
