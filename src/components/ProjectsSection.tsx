import { useMemo, useState } from 'react';
import { ArrowUpRight, BookOpen, Github, Globe } from 'lucide-react';
import { useReducedMotion } from 'motion/react';
import { projects } from '../data/projects';
import type { ProjectItem } from '../data/types';
import {
  extractUniqueProjectTags,
  filterProjectsByTag,
  getPrimaryProjectUrl,
  hasLongerDescription,
  partitionFeaturedProjects,
} from '../utils/portfolioLogic';
import type { DetailModalPayload } from './DetailModal';
import { ResilientImage } from './ResilientImage';
import { SectionHeader } from './SectionHeader';

interface ProjectsSectionProps {
  onOpenDetail: (payload: DetailModalPayload) => void;
}

function toProjectModalPayload(project: ProjectItem): DetailModalPayload {
  const links: DetailModalPayload['links'] = [];
  if (project.links.live) {
    links.push({ label: 'Live Demo', href: project.links.live, icon: 'live' });
  }
  if (project.links.repo) {
    links.push({ label: 'Source Repo', href: project.links.repo, icon: 'repo' });
  }
  if (project.links.other) {
    links.push({
      label: project.links.otherLabel || 'Reference',
      href: project.links.other,
      icon: 'external',
    });
  }

  return {
    kind: 'project',
    title: project.title,
    subtitle: `PROJECT · ${project.year}${project.isPlaceholder ? ' · PLACEHOLDER' : ''}`,
    image: project.image,
    imageAlt: project.imageAlt,
    fullDescription: project.fullDescription,
    metaItems: [`Year: ${project.year}`, project.featured ? 'Featured Case' : 'Selected Build'],
    tags: project.tags,
    isPlaceholder: project.isPlaceholder,
    links,
  };
}

function ProjectCard({
  project,
  featuredLayout = false,
  onOpenDetail,
}: {
  project: ProjectItem;
  featuredLayout?: boolean;
  onOpenDetail: (payload: DetailModalPayload) => void;
}) {
  const prefersReducedMotion = useReducedMotion();
  const [tilt, setTilt] = useState({ rx: 0, ry: 0 });
  const primaryUrl = getPrimaryProjectUrl(project) || '#projects';
  const showReadMore = hasLongerDescription(project.shortDescription, project.fullDescription);

  const handlePointerMove = (e: React.PointerEvent<HTMLElement>) => {
    if (prefersReducedMotion || featuredLayout) return;
    const rect = e.currentTarget.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({
      rx: Number((-py * 4).toFixed(2)),
      ry: Number((px * 4).toFixed(2)),
    });
  };

  const resetTilt = () => {
    if (tilt.rx !== 0 || tilt.ry !== 0) {
      setTilt({ rx: 0, ry: 0 });
    }
  };

  return (
    <article
      onPointerMove={handlePointerMove}
      onPointerLeave={resetTilt}
      style={
        !prefersReducedMotion && !featuredLayout
          ? {
              transform: `perspective(900px) rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg)`,
              transition: 'transform 180ms cubic-bezier(0.16, 1, 0.3, 1)',
            }
          : undefined
      }
      className={`group relative flex flex-col border border-[var(--border)] bg-[var(--surface)] transition-colors duration-150 hover:border-[var(--accent)] ${
        featuredLayout ? 'lg:grid lg:grid-cols-12' : 'h-full'
      }`}
    >
      {/* Thumbnail */}
      <div
        className={`relative overflow-hidden border-b border-[var(--border)] bg-[var(--surface-2)] ${
          featuredLayout
            ? 'aspect-[4/3] lg:col-span-7 lg:aspect-auto lg:border-r lg:border-b-0'
            : 'aspect-[4/3]'
        }`}
      >
        <ResilientImage
          src={project.image}
          alt={project.imageAlt}
          className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.03]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#0A0F1C]/65 via-transparent to-transparent"
        />
        <div className="pointer-events-none absolute top-3 left-3 flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.12em]">
          {project.featured && (
            <span className="bg-[var(--accent)] px-2 py-0.5 font-semibold text-white dark:text-[#0A0F1C]">
              Featured
            </span>
          )}
          <span className="border border-[var(--border)] bg-[#0A0F1C]/85 px-2 py-0.5 text-[#E6ECFA] tabular-nums">
            {project.year}
          </span>
        </div>
      </div>

      {/* Content */}
      <div
        className={`flex flex-1 flex-col justify-between gap-5 p-5 sm:p-6 ${
          featuredLayout ? 'lg:col-span-5 lg:p-7' : ''
        }`}
      >
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-x-2 gap-y-1 font-mono text-[11px] uppercase tracking-[0.1em] text-[var(--accent)]">
            {project.tags.map((tag, idx) => (
              <span key={tag} className="inline-flex items-center gap-2">
                <span>{tag}</span>
                {idx < project.tags.length - 1 && (
                  <span className="text-[var(--muted)]" aria-hidden="true">
                    ·
                  </span>
                )}
              </span>
            ))}
          </div>

          <h3 className="font-display text-xl font-bold leading-snug text-[var(--text)] transition-colors group-hover:text-[var(--accent)]">
            <a
              href={primaryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="after:absolute after:inset-0 focus-visible:outline-none"
            >
              <span>{project.title}</span>
              <ArrowUpRight
                className="ml-1.5 inline-block h-4 w-4 align-text-top opacity-70 transition-transform group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
                aria-hidden="true"
              />
            </a>
          </h3>

          <p className="line-clamp-3 font-sans text-sm leading-relaxed text-[var(--muted)]">
            {project.shortDescription}
          </p>
        </div>

        {/* Action Row */}
        <div className="relative z-10 flex items-center justify-between gap-3 border-t border-[var(--border)] pt-4">
          {showReadMore ? (
            <button
              type="button"
              aria-label={`Read more about ${project.title}`}
              onClick={(e) => {
                e.stopPropagation();
                onOpenDetail(toProjectModalPayload(project));
              }}
              className="inline-flex h-10 items-center gap-1.5 border border-[var(--border)] bg-[var(--surface-2)] px-3 font-mono text-[11px] font-semibold uppercase tracking-[0.12em] text-[var(--text)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
            >
              <BookOpen className="h-3.5 w-3.5" aria-hidden="true" />
              <span>Read More</span>
            </button>
          ) : (
            <span className="font-mono text-[11px] text-[var(--muted)]">DETAILS</span>
          )}

          <div className="flex items-center gap-2">
            {project.links.repo && (
              <a
                href={project.links.repo}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} GitHub repository`}
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Github className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
            {project.links.live && (
              <a
                href={project.links.live}
                target="_blank"
                rel="noopener noreferrer"
                onClick={(e) => e.stopPropagation()}
                aria-label={`${project.title} live demo`}
                className="inline-flex h-10 w-10 items-center justify-center border border-[var(--border)] bg-[var(--surface-2)] text-[var(--muted)] transition-colors hover:border-[var(--accent)] hover:text-[var(--accent)]"
              >
                <Globe className="h-4 w-4" aria-hidden="true" />
              </a>
            )}
          </div>
        </div>
      </div>
    </article>
  );
}

export function ProjectsSection({ onOpenDetail }: ProjectsSectionProps) {
  const [activeTag, setActiveTag] = useState<string>('All');
  const allTags = useMemo(() => ['All', ...extractUniqueProjectTags(projects)], []);

  const filteredProjects = useMemo(
    () => filterProjectsByTag(projects, activeTag),
    [activeTag]
  );

  const { featured, grid } = useMemo(
    () => partitionFeaturedProjects(filteredProjects),
    [filteredProjects]
  );

  return (
    <section id="projects" className="py-12 md:py-16">
      <div className="mx-auto max-w-[1320px] px-4 sm:px-6 lg:px-8">
        <SectionHeader
          index="03"
          title="Projects"
        />

        {/* Interactive Filter Chips */}
        <div
          role="group"
          aria-label="Filter projects by technology"
          className="mb-8 flex flex-wrap items-center gap-2"
        >
          {allTags.map((tag) => {
            const active = activeTag === tag;
            return (
              <button
                key={tag}
                type="button"
                aria-pressed={active}
                onClick={() => setActiveTag(tag)}
                className={`clip-chamfer-sm h-10 px-3.5 font-mono text-xs uppercase tracking-[0.1em] whitespace-nowrap shrink-0 transition-colors duration-150 ${
                  active
                    ? 'bg-[var(--accent)] font-semibold text-white dark:text-[#0A0F1C]'
                    : 'border border-[var(--border)] bg-[var(--surface)] text-[var(--muted)] hover:border-[var(--accent)] hover:text-[var(--text)]'
                }`}
              >
                {tag}
              </button>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredProjects.length === 0 ? (
          <div className="border border-[var(--border)] bg-[var(--surface)] p-8 text-center">
            <p className="font-mono text-sm text-[var(--muted)]">
              No projects match filter &ldquo;{activeTag}&rdquo;.
            </p>
            <button
              type="button"
              onClick={() => setActiveTag('All')}
              className="mt-4 border border-[var(--accent)] px-4 py-2 font-mono text-xs uppercase tracking-[0.12em] text-[var(--accent)]"
            >
              Reset Filter
            </button>
          </div>
        ) : (
          <div className="space-y-8">
            {featured && (
              <ProjectCard
                project={featured}
                featuredLayout
                onOpenDetail={onOpenDetail}
              />
            )}

            {grid.length > 0 && (
              <div className="grid grid-cols-1 gap-6 md:grid-cols-2 lg:grid-cols-3">
                {grid.map((project) => (
                  <ProjectCard
                    key={project.id}
                    project={project}
                    onOpenDetail={onOpenDetail}
                  />
                ))}
              </div>
            )}
          </div>
        )}
      </div>
    </section>
  );
}
