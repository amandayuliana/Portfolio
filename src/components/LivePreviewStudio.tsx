import { ArrowUpRight, ExternalLink } from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface LivePreviewStudioProps {
  projects: PortfolioProject[];
  activeProjectId: string;
  onSelectProject: (id: string) => void;
  onOpenLightbox: (project: PortfolioProject) => void;
}

export function LivePreviewStudio({
  projects,
  activeProjectId,
  onSelectProject,
  onOpenLightbox,
}: LivePreviewStudioProps) {
  const active = projects.find((p) => p.id === activeProjectId) ?? projects[0];

  return (
    <section
      id="preview"
      className="relative scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#080C14] py-28"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 h-px bg-gradient-to-r from-transparent via-[#38BDF8]/50 to-transparent"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute left-1/2 top-24 h-72 w-[640px] -translate-x-1/2 rounded-full bg-[#2563EB]/12 blur-[120px]"
      />

      <div className="relative mx-auto max-w-[1280px] px-10">
        <ScrollReveal className="max-w-2xl space-y-3">
          <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
            05 · Interactive Brief Preview
          </p>
          <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Compare each project’s challenge, approach, and impact side by side.
          </h2>
          <p className="text-sm leading-relaxed text-slate-400">
            Select an entry on the left to inspect its structured executive brief without visual clutter.
          </p>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-12 items-start gap-8">
          <ScrollReveal
            variant="slide-left"
            offset={24}
            delay={60}
            className="col-span-4 divide-y divide-[#1E2A3D] border-y border-[#1E2A3D]"
          >
            {projects.map((project) => {
              const isSelected = project.id === active.id;
              return (
                <button
                  key={project.id}
                  type="button"
                  onClick={() => onSelectProject(project.id)}
                  className={`group flex w-full items-start justify-between gap-4 px-3 py-4 text-left transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8] ${
                    isSelected ? 'bg-[#141B29]' : 'hover:bg-[#0E131D]/80'
                  }`}
                >
                  <div className="min-w-0 space-y-1">
                    <div className="flex items-center gap-2 text-xs text-slate-400">
                      <span
                        className={`font-mono-num ${
                          isSelected ? 'text-[#38BDF8]' : 'text-slate-500'
                        }`}
                      >
                        {project.code}
                      </span>
                      <span aria-hidden="true">·</span>
                      <span>{project.category}</span>
                      <span aria-hidden="true">·</span>
                      <span className="font-mono-num">{project.year}</span>
                    </div>
                    <h3
                      className={`truncate text-sm font-semibold transition-colors ${
                        isSelected
                          ? 'text-white'
                          : 'text-slate-300 group-hover:text-white'
                      }`}
                    >
                      {project.title}
                    </h3>
                  </div>
                  <ArrowUpRight
                    className={`mt-1 h-4 w-4 shrink-0 transition-all duration-150 ${
                      isSelected
                        ? 'translate-x-0.5 -translate-y-0.5 text-[#38BDF8]'
                        : 'text-slate-600 group-hover:text-slate-300'
                    }`}
                  />
                </button>
              );
            })}
          </ScrollReveal>

          <ScrollReveal
            variant="scale"
            offset={24}
            delay={120}
            className="col-span-8 overflow-hidden rounded-2xl border border-[#24344D] bg-[#0B0F17] shadow-[0_24px_70px_rgba(0,0,0,0.5)]"
          >
            <div className="flex items-center justify-end gap-4 border-b border-[#1E2A3D] bg-[#05070B] px-5 py-3">
              <span className="shrink-0 font-mono-num text-[11px] text-[#60A5FA]">
                {active.duration} · {active.year}
              </span>
            </div>

            <div className="space-y-6 p-8">
              <div className="space-y-2">
                <p className="text-xs text-[#60A5FA]">
                  {active.client} · {active.role}
                </p>
                <h3 className="font-display text-2xl font-semibold tracking-tight text-white">
                  {active.title}
                </h3>
                <p className="text-sm leading-relaxed text-slate-300">
                  {active.summary}
                </p>
              </div>

              <div className="grid grid-cols-3 gap-4 border-y border-[#1E2A3D] py-4">
                {active.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono-num text-2xl font-semibold text-[#38BDF8]">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div className="grid grid-cols-2 gap-6">
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Challenge
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {active.challenge}
                  </p>
                </div>
                <div className="space-y-1.5">
                  <h4 className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                    Approach &amp; Outcome
                  </h4>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {active.solution}
                  </p>
                </div>
              </div>

              <div className="flex flex-row items-center justify-between gap-4 border-t border-[#1E2A3D] pt-5">
                <p className="text-xs leading-relaxed text-slate-400">
                  {active.deliverables.join(' · ')}
                </p>
                <div className="flex shrink-0 flex-wrap items-center gap-2">
                  {active.liveUrl && (
                    <a
                      href={active.liveUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex h-9 items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      View Project
                      <ExternalLink className="h-3.5 w-3.5" />
                    </a>
                  )}
                  <button
                    type="button"
                    onClick={() => onOpenLightbox(active)}
                    className="inline-flex h-9 items-center gap-1.5 rounded-lg border border-[#24344D] bg-[#141B29] px-4 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:border-[#38BDF8]/70 hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    View Details
                    <ArrowUpRight className="h-3.5 w-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
