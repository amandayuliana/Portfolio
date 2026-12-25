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
import { EDUCATION_AND_ORG, ProjectScreenshot } from '../data/portfolioData';
import { ScrollReveal } from './ScrollReveal';

interface PublicationSectionProps {
  assets: ProjectScreenshot[];
}

export function PublicationSection({ assets }: PublicationSectionProps) {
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
          prev === null ? null : (prev - 1 + assets.length) % assets.length
        );
      }
      if (e.key === 'ArrowRight') {
        setZoomIndex((prev) =>
          prev === null ? null : (prev + 1) % assets.length
        );
      }
    };

    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomIndex, assets.length]);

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

  const activeZoom = zoomIndex === null ? null : assets[zoomIndex];
  const { publication } = EDUCATION_AND_ORG;

  return (
    <section
      id="publication"
      className="scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#05070B] py-28"
    >
      <div className="mx-auto max-w-[1280px] px-10">
        <ScrollReveal className="flex flex-row items-end justify-between gap-6">
          <div className="max-w-2xl space-y-3">
            <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
              07 · Publication
            </p>
            <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
              Peer-reviewed journal publication and ASEAN market dashboard.
            </h2>
            <p className="break-words text-sm leading-relaxed text-slate-400">
              {publication.citation}
            </p>
          </div>

          <a
            href={publication.doiUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white whitespace-nowrap transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            View Publication
            <ExternalLink className="h-4 w-4" />
          </a>
        </ScrollReveal>

        <div className="mt-10 grid grid-cols-3 gap-6 border-y border-[#1E2A3D] py-6">
          <ScrollReveal delay={0} offset={16} className="space-y-1">
            <p className="font-mono-num text-3xl font-semibold text-[#38BDF8]">
              F = 8.542
            </p>
            <p className="text-xs text-slate-400">
              F-table 3.06 · Sig. 0.001 (&lt; α 0.05)
            </p>
          </ScrollReveal>

          <ScrollReveal delay={60} offset={16} className="space-y-1">
            <p className="font-mono-num text-3xl font-semibold text-white">
              26,906.05
            </p>
            <p className="text-xs text-slate-400">Total ASEAN Volume (2023)</p>
          </ScrollReveal>

          <ScrollReveal delay={120} offset={16} className="space-y-1">
            <p className="font-mono-num text-3xl font-semibold text-white">
              11.5%
            </p>
            <p className="text-xs text-slate-400">
              Highest Growth · Indonesia (2019–2023)
            </p>
          </ScrollReveal>
        </div>

        <div className="mt-10 grid grid-cols-2 gap-6">
          {assets.map((asset, idx) => {
            const isCopied = copiedUrl === asset.url;
            return (
              <ScrollReveal
                key={asset.url}
                variant="scale"
                delay={idx * 80}
                offset={20}
                className="flex"
              >
                <article className="group flex w-full flex-col overflow-hidden rounded-2xl border border-[#1E2A3D] bg-[#0E131D] transition-colors duration-200 hover:border-[#38BDF8]/50">
                  <button
                    type="button"
                    onClick={() => setZoomIndex(idx)}
                    aria-label={`Zoom in on ${asset.title}`}
                    className="relative flex aspect-[4/3] w-full items-center justify-center overflow-hidden border-b border-[#1E2A3D] bg-[#F3F4F6] p-2 text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                  >
                    {!failedUrls[asset.url] ? (
                      <img
                        src={asset.url}
                        alt={asset.alt}
                        loading="lazy"
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedUrls((prev) => ({
                            ...prev,
                            [asset.url]: true,
                          }))
                        }
                        className="block h-full w-full object-contain transition-transform duration-300 ease-out group-hover:scale-[1.015]"
                      />
                    ) : (
                      <span className="font-mono-num text-xs text-slate-500">
                        {asset.title}
                      </span>
                    )}

                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/15 bg-[#05070B]/75 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                    >
                      <Maximize2 className="h-3.5 w-3.5" />
                    </span>
                  </button>

                  <div className="flex flex-1 flex-col justify-between gap-4 p-5">
                    <div className="space-y-1.5">
                      <div className="flex items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono-num text-[#38BDF8]">
                          {asset.code}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>DOI {publication.doi}</span>
                      </div>
                      <h3 className="text-base font-semibold tracking-tight text-white">
                        {asset.title}
                      </h3>
                      <p className="text-xs leading-relaxed text-slate-400">
                        {asset.caption}
                      </p>
                    </div>

                    <div className="flex items-center justify-between gap-2 border-t border-[#1E2A3D] pt-3">
                      <a
                        href={asset.url}
                        target="_blank"
                        rel="noreferrer"
                        title={asset.url}
                        className="min-w-0 flex-1 truncate font-mono-num text-[11px] text-[#60A5FA] transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                      >
                        {asset.url}
                      </a>
                      <div className="flex shrink-0 items-center gap-1.5">
                        <button
                          type="button"
                          onClick={() => handleCopyUrl(asset.url)}
                          aria-label={`Copy image URL for ${asset.title}`}
                          className="inline-flex h-7 items-center gap-1 rounded-md border border-[#24344D] bg-[#141B29] px-2 text-[11px] font-medium text-slate-200 whitespace-nowrap shrink-0 transition-colors hover:border-[#38BDF8]/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                        >
                          {isCopied ? (
                            <>
                              <Check className="h-3 w-3 text-[#38BDF8]" />
                              Copied
                            </>
                          ) : (
                            <>
                              <Copy className="h-3 w-3 text-slate-400" />
                              Copy
                            </>
                          )}
                        </button>
                        <a
                          href={asset.url}
                          target="_blank"
                          rel="noreferrer"
                          aria-label={`Open raw image for ${asset.title}`}
                          className="inline-flex h-7 w-7 items-center justify-center rounded-md border border-[#24344D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/70 hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                        >
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      </div>
                    </div>
                  </div>
                </article>
              </ScrollReveal>
            );
          })}
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-between gap-3 text-xs text-slate-400">
          <span>
            MBISKU: Jurnal Manajemen Bisnis dan Keuangan · eISSN 3047-4914 · August 2024
          </span>
          <a
            href={publication.doiUrl}
            target="_blank"
            rel="noreferrer"
            className="inline-flex items-center gap-1.5 font-mono-num text-[#38BDF8] transition-colors hover:text-white"
          >
            DOI: {publication.doi}
            <ExternalLink className="h-3 w-3" />
          </a>
        </div>
      </div>

      {activeZoom &&
        zoomIndex !== null &&
        typeof document !== 'undefined' &&
        createPortal(
          <div
            role="dialog"
            aria-modal="true"
            aria-label={`Publication image: ${activeZoom.title}`}
            className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/92 p-6 backdrop-blur-md"
            onClick={() => setZoomIndex(null)}
          >
            <div
              className="relative flex max-h-[92dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[#24344D] bg-[#0B0F17] shadow-2xl"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex items-center justify-between gap-4 border-b border-[#1E2A3D] px-6 py-3.5">
                <div className="min-w-0">
                  <p className="font-mono-num text-xs text-[#38BDF8]">
                    Publication · {activeZoom.code}/{assets.length}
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
                        (zoomIndex - 1 + assets.length) % assets.length
                      )
                    }
                    aria-label="Previous publication image"
                    className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/60 hover:text-white"
                  >
                    <ChevronLeft className="h-4 w-4" />
                  </button>
                  <button
                    type="button"
                    onClick={() => setZoomIndex((zoomIndex + 1) % assets.length)}
                    aria-label="Next publication image"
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

              <div className="overflow-y-auto bg-[#F3F4F6] p-3">
                <img
                  src={activeZoom.url}
                  alt={activeZoom.alt}
                  referrerPolicy="no-referrer"
                  className="mx-auto block h-auto max-h-[72vh] w-auto object-contain"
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
                    href={publication.doiUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#2563EB] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B82F6]"
                  >
                    View Publication
                    <ExternalLink className="h-3.5 w-3.5" />
                  </a>
                </div>
              </div>
            </div>
          </div>,
          document.body
        )}
    </section>
  );
}
