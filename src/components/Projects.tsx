import { memo, useCallback, useEffect, useMemo, useState } from 'react';
import { AnimatePresence, motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Github, X } from 'lucide-react';
import { PROJECT_CATEGORIES, PROJECTS } from '../data/projects';
import type { ProjectCategory, ProjectItem } from '../data/types';
import { ProjectCard } from './ProjectCard';
import { ProjectVisual } from './ProjectVisual';
import { SectionHeading } from './SectionHeading';

export const Projects = memo(function Projects() {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('All');
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(
    null
  );
  const prefersReducedMotion = useReducedMotion();

  const handleInspect = useCallback((project: ProjectItem) => {
    setSelectedProject(project);
  }, []);

  const filteredProjects = useMemo(() => {
    if (activeCategory === 'All') return PROJECTS;
    return PROJECTS.filter((project) =>
      project.categories.includes(activeCategory)
    );
  }, [activeCategory]);

  const categoryCounts = useMemo(() => {
    const counts: Record<ProjectCategory, number> = {
      All: PROJECTS.length,
      'AI / ML': 0,
      'Full Stack': 0,
      'Web Applications': 0,
      Innovation: 0,
    };
    for (const project of PROJECTS) {
      for (const cat of project.categories) {
        counts[cat] += 1;
      }
    }
    return counts;
  }, []);

  useEffect(() => {
    if (!selectedProject) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') setSelectedProject(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [selectedProject]);

  return (
    <section
      id="projects"
      className="border-b border-[#E2E8F0] bg-[#F4F6FA] py-14 sm:py-16"
    >
      <div className="mx-auto max-w-[1160px] px-5 sm:px-8">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <SectionHeading
            eyebrow="Selected Engineering Work"
            title="Featured Projects"
          />

          {/* Interactive Category Filter Control */}
          <div
            role="group"
            aria-label="Filter projects by category"
            className="flex flex-wrap items-center gap-1.5 self-start rounded-xl border border-[#E2E8F0] bg-white p-1.5 lg:self-auto"
          >
            {PROJECT_CATEGORIES.map((category) => {
              const isSelected = activeCategory === category;
              return (
                <button
                  key={category}
                  type="button"
                  onClick={() => setActiveCategory(category)}
                  aria-pressed={isSelected}
                  className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-1.5 text-[12.5px] font-semibold whitespace-nowrap transition-colors duration-150 ${
                    isSelected
                      ? 'bg-[#0A1324] text-white'
                      : 'text-[#5D697A] hover:bg-[#F4F6FA] hover:text-[#0A1324]'
                  }`}
                >
                  <span>{category}</span>
                  <span
                    className={`font-mono text-[11px] tabular-nums ${
                      isSelected ? 'text-slate-300' : 'text-[#94A3B8]'
                    }`}
                  >
                    {categoryCounts[category]}
                  </span>
                </button>
              );
            })}
          </div>
        </div>

        {/* Responsive 3 / 2 / 1 Column Grid */}
        <motion.div
          layout={!prefersReducedMotion}
          className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filteredProjects.map((project, idx) => (
              <ProjectCard
                key={project.id}
                project={project}
                index={idx}
                onInspect={handleInspect}
              />
            ))}
          </AnimatePresence>
        </motion.div>
      </div>

      {/* Interactive Project Detail Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.18 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-[70] flex items-center justify-center bg-[#0A1324]/70 p-4 backdrop-blur-sm sm:p-6"
            role="dialog"
            aria-modal="true"
            aria-labelledby="project-modal-title"
          >
            <motion.div
              initial={
                prefersReducedMotion
                  ? { opacity: 1 }
                  : { opacity: 0, y: 16, scale: 0.97 }
              }
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={
                prefersReducedMotion
                  ? { opacity: 0 }
                  : { opacity: 0, y: 10, scale: 0.97 }
              }
              transition={{ duration: 0.22, ease: [0.16, 1, 0.3, 1] }}
              onClick={(event) => event.stopPropagation()}
              className="relative max-h-[90vh] w-full max-w-xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white shadow-[0_28px_72px_rgba(10,19,36,0.35)]"
            >
              <button
                type="button"
                onClick={() => setSelectedProject(null)}
                aria-label="Close project overview"
                className="absolute right-3.5 top-3.5 z-10 inline-flex h-9 w-9 items-center justify-center rounded-lg bg-[#0A1324]/85 text-white transition-colors hover:bg-[#0A1324]"
              >
                <X className="h-4 w-4" strokeWidth={2} />
              </button>

              <ProjectVisual
                visualKey={selectedProject.visualKey}
                title={selectedProject.title}
              />

              <div className="p-6">
                <p className="text-[12.5px] font-semibold text-[#3B69B0]">
                  {selectedProject.categories.join(' · ')}
                </p>

                <h3
                  id="project-modal-title"
                  className="mt-1.5 font-display text-2xl font-bold text-[#0A1324]"
                >
                  {selectedProject.title}
                </h3>

                {selectedProject.subtitle && (
                  <p className="mt-1 text-[13.5px] font-medium text-[#5D697A]">
                    {selectedProject.subtitle}
                  </p>
                )}

                <p className="mt-3.5 text-[15px] leading-[1.7] text-[#455163]">
                  {selectedProject.description}
                </p>

                <div className="mt-5 border-t border-[#E2E8F0] pt-4">
                  <p className="text-[12px] font-semibold text-[#5D697A]">
                    Verified Technologies
                  </p>
                  <p className="mt-1.5 text-[13.5px] font-medium leading-relaxed text-[#0A1324]">
                    {selectedProject.technologies.join(' · ')}
                  </p>
                </div>

                <div className="mt-6 flex flex-wrap items-center gap-3 border-t border-[#E2E8F0] pt-5">
                  <a
                    href={selectedProject.githubUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 rounded-lg bg-[#0A1324] px-5 py-2.5 text-[13.5px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B69B0]"
                  >
                    <Github className="h-4 w-4" strokeWidth={2} />
                    <span>Open GitHub Repository</span>
                  </a>

                  {selectedProject.liveUrl && (
                    <a
                      href={selectedProject.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-1.5 rounded-lg border border-[#CBD5E1] bg-white px-5 py-2.5 text-[13.5px] font-semibold text-[#0A1324] whitespace-nowrap transition-colors hover:border-[#0A1324] hover:bg-[#F4F6FA]"
                    >
                      <span>Visit Live Website</span>
                      <ArrowUpRight className="h-4 w-4" strokeWidth={2.2} />
                    </a>
                  )}
                </div>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
});
