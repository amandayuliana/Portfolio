import { useEffect } from 'react';
import {
  ChevronLeft,
  ChevronRight,
  ExternalLink,
  X,
} from 'lucide-react';
import { PortfolioProject } from '../data/portfolioData';
import { useDesktopScale } from '../hooks/useDesktopScale';

interface ProjectLightboxProps {
  project: PortfolioProject | null;
  onClose: () => void;
  onPrev: () => void;
  onNext: () => void;
  onOpenContact: (subject?: string) => void;
}

export function ProjectLightbox({
  project,
  onClose,
  onPrev,
  onNext,
  onOpenContact,
}: ProjectLightboxProps) {
  const { viewportWidth } = useDesktopScale();
  const modalScale =
    viewportWidth < 944
      ? Math.max(0.35, Math.floor(((viewportWidth - 48) / 896) * 1000) / 1000)
      : 1;

  useEffect(() => {
    if (!project) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowLeft') onPrev();
      if (e.key === 'ArrowRight') onNext();
    };
    window.addEventListener('keydown', handleKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', handleKey);
    };
  }, [project, onClose, onPrev, onNext]);

  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-label={`Project details: ${project.title}`}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/90 p-6 backdrop-blur-md"
      onClick={onClose}
    >
      <div
        className="relative flex max-h-[90dvh] w-[896px] max-w-full flex-col overflow-hidden rounded-2xl border border-[#24344D] bg-[#0B0F17] shadow-2xl"
        style={
          modalScale < 1
            ? {
                zoom: modalScale,
                maxWidth: 'none',
                maxHeight: `${Math.floor(90 / modalScale)}dvh`,
              }
            : undefined
        }
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between gap-4 border-b border-[#1E2A3D] px-7 py-4">
          <div className="min-w-0">
            <p className="font-mono-num text-xs text-[#38BDF8]">
              {project.code} · {project.category} · {project.year}
            </p>
            <h2 className="truncate font-display text-xl font-semibold text-white">
              {project.title}
            </h2>
          </div>

          <div className="flex shrink-0 items-center gap-2">
            <button
              type="button"
              onClick={onPrev}
              aria-label="Previous entry"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <ChevronLeft className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onNext}
              aria-label="Next entry"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/60 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <ChevronRight className="h-4 w-4" />
            </button>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close details"
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-200 transition-colors hover:border-white hover:bg-white hover:text-[#05070B] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
            >
              <X className="h-4 w-4" />
            </button>
          </div>
        </div>

        <div className="space-y-8 overflow-y-auto p-8">
          <div className="grid grid-cols-4 gap-6 border-b border-[#1E2A3D] pb-6">
            <div>
              <p className="text-xs text-slate-400">Organization</p>
              <p className="mt-1 text-sm font-medium text-white">{project.client}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Role</p>
              <p className="mt-1 text-sm font-medium text-white">{project.role}</p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Duration</p>
              <p className="mt-1 font-mono-num text-sm font-medium text-white">
                {project.duration}
              </p>
            </div>
            <div>
              <p className="text-xs text-slate-400">Year</p>
              <p className="mt-1 font-mono-num text-sm font-medium text-white">
                {project.year}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-12 gap-8">
            <div className="col-span-7 space-y-5">
              <div>
                <h3 className="text-sm font-semibold text-[#60A5FA]">
                  Overview
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-300">
                  {project.summary}
                </p>
              </div>
              <div className="grid grid-cols-2 gap-5">
                <div>
                  <h4 className="text-sm font-semibold text-white">Challenge</h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {project.challenge}
                  </p>
                </div>
                <div>
                  <h4 className="text-sm font-semibold text-white">
                    Approach &amp; Outcome
                  </h4>
                  <p className="mt-1.5 text-sm leading-relaxed text-slate-400">
                    {project.solution}
                  </p>
                </div>
              </div>
            </div>

            <div className="col-span-5 space-y-6">
              <div className="grid grid-cols-3 gap-4 border-y border-[#1E2A3D] py-4">
                {project.metrics.map((metric) => (
                  <div key={metric.label}>
                    <p className="font-mono-num text-xl font-semibold text-[#38BDF8]">
                      {metric.value}
                    </p>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {metric.label}
                    </p>
                  </div>
                ))}
              </div>

              <div>
                <h4 className="mb-2 text-xs text-slate-400">
                  Tools &amp; Deliverables
                </h4>
                <p className="text-sm leading-relaxed text-slate-200">
                  {project.deliverables.join(' · ')}
                </p>
              </div>

              <div className="space-y-2.5">
                {project.liveUrl && (
                  <a
                    href={project.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white transition-colors hover:bg-[#3B82F6] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    View Project
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
                <button
                  type="button"
                  onClick={() => {
                    onClose();
                    onOpenContact(`Inquiry regarding: ${project.title}`);
                  }}
                  className={`inline-flex h-11 w-full items-center justify-center rounded-lg px-5 text-sm font-semibold transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                    project.liveUrl
                      ? 'border border-[#24344D] bg-[#141B29] text-slate-100 hover:border-[#38BDF8]/70 hover:text-white'
                      : 'bg-[#2563EB] text-white hover:bg-[#3B82F6]'
                  }`}
                >
                  Discuss This Experience
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
