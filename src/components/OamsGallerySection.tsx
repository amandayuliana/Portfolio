import { useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import {
  Check,
  ChevronLeft,
  ChevronRight,
  Copy,
  ExternalLink,
  Maximize2,
  X,
} from 'lucide-react';
import { ProjectScreenshot } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface OamsGallerySectionProps {
  screenshots: ProjectScreenshot[];
  liveUrl?: string;
}

export function OamsGallerySection({ screenshots }: OamsGallerySectionProps) {
  const [copiedUrl, setCopiedUrl] = useState<string | null>(null);
  const [failedUrls, setFailedUrls] = useState<Record<string, boolean>>({});
  const [zoomIndex, setZoomIndex] = useState<number | null>(null);

  useEffect(() => {
    if (zoomIndex === null) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomIndex(null);
      if (e.key === 'ArrowLeft') {
        setZoomIndex((prev) =>
          prev === null ? null : (prev - 1 + screenshots.length) % screenshots.length
        );
      }
      if (e.key === 'ArrowRight') {
        setZoomIndex((prev) =>
          prev === null ? null : (prev + 1) % screenshots.length
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomIndex, screenshots.length]);

  const handleCopyUrl = async (url: string) => {
    const fullUrl =
      typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedUrl(url);
      setTimeout(
        () => setCopiedUrl((prev) => (prev === url ? null : prev)),
        2000
      );
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  const activeZoom = zoomIndex === null ? null : screenshots[zoomIndex];

  return (
    <div className="mt-16 border-t border-[#1E2A3D] pt-14">
      <ScrollReveal className="flex flex-row items-end justify-between gap-4">
        <div className="max-w-2xl space-y-2">
          <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
            OAMS Application Interface · {screenshots.length} Modules
          </p>
          <h3 className="text-3xl font-semibold tracking-tight text-white [text-wrap:balance]">
            Actual OAMS web application screens.
          </h3>
          <p className="text-sm leading-relaxed text-slate-400">
            Click any screen to zoom in for a full view.
          </p>
        </div>
      </ScrollReveal>

      <div className="mt-8 grid grid-cols-2 gap-6">
        {screenshots.map((shot, idx) => (
          <ScrollReveal
            key={shot.url}
            variant="scale"
            delay={(idx % 2) * 70}
            offset={20}
            className="flex"
          >
            <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#1E2A3D] bg-[#0E131D] transition-colors duration-200 hover:border-[#38BDF8]/50">
              <button
                type="button"
                onClick={() => setZoomIndex(idx)}
                aria-label={`Zoom in on OAMS ${shot.title}`}
                className="relative block w-full overflow-hidden border-b border-[#1E2A3D] bg-[#EDE7DC] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
              >
                {!failedUrls[shot.url] ? (
                  <img
                    src={shot.url}
                    alt={shot.alt}
                    loading="lazy"
                    referrerPolicy="no-referrer"
                    onError={() =>
                      setFailedUrls((prev) => ({ ...prev, [shot.url]: true }))
                    }
                    className="block h-auto w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                  />
                ) : (
                  <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#0B0F17] p-6 text-center">
                    <span className="font-mono-num text-xs text-slate-400">
                      {shot.title}
                    </span>
                  </div>
                )}

                <span
                  aria-hidden="true"
                  className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#05070B]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                >
                  <Maximize2 className="h-3.5 w-3.5" />
                </span>
              </button>

              <div className="flex flex-1 flex-col gap-1.5 p-5">
                <div className="flex items-center gap-2 text-xs text-slate-400">
                  <span className="font-mono-num text-[#38BDF8]">
                    {shot.code}
                  </span>
                  <span aria-hidden="true">·</span>
                  <span>OAMS Module</span>
                </div>
                <h4 className="text-base font-semibold tracking-tight text-white">
                  {shot.title}
                </h4>
                <p className="text-xs leading-relaxed text-slate-400">
                  {shot.caption}
                </p>
              </div>
            </article>
          </ScrollReveal>
        ))}
      </div>

      {activeZoom &&
        zoomIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`OAMS screenshot: ${activeZoom.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/92 p-6 backdrop-blur-md"
            onClick={() => setZoomIndex(null)}
          >
            <div
              className="relative flex max-h-[92dvh] w-full max-w-6xl flex-col overflow-hidden rounded-2xl border border-[#24344D] bg-[#0B0F17] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#1E2A3D] px-6 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono-num text-xs text-[#38BDF8]">
                    OAMS · Screen {activeZoom.code}/{screenshots.length}
                  </p>
                  <h4 className="truncate font-display text-lg font-semibold text-white">
                    {activeZoom.title}
                  </h4>
                </div>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() =>
                      setZoomIndex(
                        (zoomIndex - 1 + screenshots.length) % screenshots.length
                      )
                    }
                    aria-label="Previous OAMS screen"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/60 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() =>
                      setZoomIndex((zoomIndex + 1) % screenshots.length)
                    }
                    aria-label="Next OAMS screen"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/60 hover:text-white"
                  >
                    <ChevronRight className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomIndex(null)}
                    aria-label="Close image viewer"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-200 transition-colors hover:border-white hover:bg-white hover:text-[#05070B]"
                  >
                    <X className="h-4 w-4" />
                  </button>
                </div>
              </div>

              <div className="overflow-y-auto bg-[#EDE7DC]">
                <img
                  src={activeZoom.url}
                  alt={activeZoom.alt}
                  referrerPolicy="no-referrer"
                  className="block h-auto w-full object-contain"
                />
              </div>

              <div className="flex flex-row items-center justify-between gap-2 border-t border-[#1E2A3D] bg-[#080C14] px-6 py-3.5">
                <a
                  href={activeZoom.url}
                  target="_blank"
                  rel="noreferrer"
                  className="min-w-0 truncate font-mono-num text-[11px] text-[#60A5FA] transition-colors hover:text-[#38BDF8]"
                >
                  {activeZoom.url}
                </a>
                <div className="flex shrink-0 items-center gap-2">
                  <button
                    type="button"
                    onClick={() => handleCopyUrl(activeZoom.url)}
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#24344D] bg-[#141B29] px-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                  >
                    {copiedUrl === activeZoom.url ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#38BDF8]" />
                        Copied
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-slate-400" />
                        Copy URL
                      </>
                    )}
                  </button>
                  <a
                    href={activeZoom.url}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#24344D] bg-[#141B29] px-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                  >
                    <ExternalLink className="h-3.5 w-3.5 text-[#38BDF8]" />
                    Open Image
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
}
