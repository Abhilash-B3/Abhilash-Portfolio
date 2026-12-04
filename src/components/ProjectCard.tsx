import { memo } from 'react';
import { motion, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Expand, Github } from 'lucide-react';
import type { ProjectItem } from '../data/types';
import { ProjectVisual } from './ProjectVisual';

interface ProjectCardProps {
  project: ProjectItem;
  index: number;
  onInspect: (project: ProjectItem) => void;
}

export const ProjectCard = memo(function ProjectCard({
  project,
  index,
  onInspect,
}: ProjectCardProps) {
  const prefersReducedMotion = useReducedMotion();

  return (
    <motion.article
      layout={!prefersReducedMotion}
      initial={prefersReducedMotion ? false : { opacity: 0, y: 16 }}
      animate={{ opacity: 1, y: 0 }}
      exit={prefersReducedMotion ? { opacity: 0 } : { opacity: 0, scale: 0.96 }}
      transition={{
        duration: 0.35,
        delay: Math.min(index * 0.04, 0.22),
        ease: [0.16, 1, 0.3, 1],
      }}
      whileHover={prefersReducedMotion ? undefined : { y: -4 }}
      className="group flex h-full flex-col overflow-hidden rounded-xl border border-[#E2E8F0] bg-white transition-[border-color,box-shadow] duration-200 hover:border-[#3B69B0]/65 hover:shadow-[0_14px_34px_rgba(10,19,36,0.08)]"
    >
      {/* Interactive Visual Header */}
      <button
        type="button"
        onClick={() => onInspect(project)}
        aria-label={`Inspect ${project.title} details`}
        className="relative block w-full overflow-hidden text-left focus-visible:outline-offset-[-2px]"
      >
        <div className="transition-transform duration-300 ease-out group-hover:scale-[1.03]">
          <ProjectVisual visualKey={project.visualKey} title={project.title} />
        </div>
        <span
          aria-hidden="true"
          className="absolute bottom-2.5 right-2.5 inline-flex h-8 w-8 items-center justify-center rounded-lg bg-[#0A1324]/80 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
        >
          <Expand className="h-4 w-4" strokeWidth={2} />
        </span>
      </button>

      <div className="flex flex-1 flex-col p-5">
        <p className="text-[12px] font-semibold text-[#3B69B0]">
          {project.categories.join(' · ')}
        </p>

        <h3 className="mt-1.5 font-display text-[18px] font-bold leading-snug text-[#0A1324] transition-colors group-hover:text-[#3B69B0]">
          <button
            type="button"
            onClick={() => onInspect(project)}
            className="text-left hover:underline underline-offset-4"
          >
            {project.title}
          </button>
        </h3>

        {project.subtitle && (
          <p className="mt-0.5 text-[12.5px] font-medium text-[#5D697A]">
            {project.subtitle}
          </p>
        )}

        <p className="mt-2.5 flex-1 text-[13.5px] leading-[1.6] text-[#455163]">
          {project.description}
        </p>

        <div className="mt-4 border-t border-[#E2E8F0] pt-3">
          <p className="text-[12px] font-medium leading-relaxed text-[#5D697A]">
            {project.technologies.map((tech, techIndex) => (
              <span key={tech}>
                <span className="text-[#1E2F47]">{tech}</span>
                {techIndex < project.technologies.length - 1 && (
                  <span aria-hidden="true" className="mx-1.5 text-[#CBD5E1]">
                    ·
                  </span>
                )}
              </span>
            ))}
          </p>
        </div>

        <div className="mt-3.5 flex flex-wrap items-center justify-between gap-3 border-t border-[#E2E8F0] pt-3.5">
          <div className="flex items-center gap-4">
            <a
              href={project.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`View ${project.title} repository on GitHub`}
              className="inline-flex items-center gap-1.5 text-[13px] font-semibold text-[#0A1324] whitespace-nowrap transition-colors hover:text-[#3B69B0]"
            >
              <Github className="h-4 w-4" strokeWidth={1.9} />
              <span>GitHub</span>
            </a>

            <button
              type="button"
              onClick={() => onInspect(project)}
              className="text-[13px] font-semibold text-[#5D697A] whitespace-nowrap transition-colors hover:text-[#0A1324]"
            >
              Overview
            </button>
          </div>

          {project.liveUrl && (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Open live website for ${project.title}`}
              className="inline-flex items-center gap-1 rounded-lg bg-[#0A1324] px-3 py-1.5 text-[12.5px] font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B69B0]"
            >
              <span>Live Project</span>
              <ArrowUpRight className="h-3.5 w-3.5" strokeWidth={2.2} />
            </a>
          )}
        </div>
      </div>
    </motion.article>
  );
});
