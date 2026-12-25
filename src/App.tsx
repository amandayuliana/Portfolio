import { useEffect, useState } from 'react';
import {
  ArrowDownRight,
  ArrowUp,
  ArrowUpRight,
  Check,
  Copy,
  ExternalLink,
  Eye,
  Linkedin,
  Mail,
  MapPin,
  Maximize2,
  Phone,
  X,
} from 'lucide-react';
import { ContactModal } from './components/ContactModal';
import { LivePreviewStudio } from './components/LivePreviewStudio';
import { Navbar } from './components/Navbar';
import { OamsGallerySection } from './components/OamsGallerySection';
import { ProjectLightbox } from './components/ProjectLightbox';
import { PublicationSection } from './components/PublicationSection';
import { ScrollReveal } from './components/ScrollReveal';
import { useDesktopScale } from './hooks/useDesktopScale';
import { useScrollEffects } from './hooks/useScrollEffects';
import {
  EDUCATION_AND_ORG,
  HERO_METRICS,
  HIGHLIGHT_FILTER_CATEGORIES,
  OAMS_PROJECT,
  OAMS_SCREENSHOTS,
  OTHER_HIGHLIGHTS,
  PORTFOLIO_PROJECTS,
  PROFILE_CONTACT,
  PROFILE_PHOTOS,
  PUBLICATION_ASSETS,
  PortfolioProject,
  ProjectCategory,
  SKILL_GROUPS,
  WORK_EXPERIENCE,
} from './data/portfolioData';

const MARQUEE_ITEMS = [
  'Administrative Operations',
  'Data Processing',
  'Quality Control',
  'Google Apps Script & Sheets',
  'Production Coordination',
  'Islamic Financial Management',
];

export default function App() {
  const [selectedCategory, setSelectedCategory] =
    useState<ProjectCategory>('All');
  const [activePreviewId, setActivePreviewId] = useState<string>(
    PORTFOLIO_PROJECTS[0].id
  );
  const [lightboxProject, setLightboxProject] =
    useState<PortfolioProject | null>(null);
  const [contactOpen, setContactOpen] = useState(false);
  const [contactSubject, setContactSubject] = useState('');
  const [copiedPhotoUrl, setCopiedPhotoUrl] = useState<string | null>(null);
  const [zoomedPhoto, setZoomedPhoto] = useState<{
    label: string;
    url: string;
    alt: string;
  } | null>(null);
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});
  const [activeSection, setActiveSection] = useState('summary');
  const { scrollY, progress, direction, isScrolled } = useScrollEffects();
  const { scale, viewportWidth } = useDesktopScale();

  // Escape-to-close for portrait zoom modal
  useEffect(() => {
    if (!zoomedPhoto) return;
    const originalOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setZoomedPhoto(null);
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = originalOverflow;
      window.removeEventListener('keydown', onKey);
    };
  }, [zoomedPhoto]);

  // Track active navigation section while scrolling down or up
  useEffect(() => {
    const ids = [
      'summary',
      'skills',
      'experience',
      'oams',
      'highlights',
      'preview',
      'education',
      'publication',
    ];
    const sections = ids
      .map((id) => document.getElementById(id))
      .filter((el): el is HTMLElement => el !== null);

    if (sections.length === 0) return;

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            setActiveSection(entry.target.id);
          }
        });
      },
      {
        rootMargin: '-30% 0px -55% 0px',
        threshold: 0,
      }
    );

    sections.forEach((sec) => observer.observe(sec));
    return () => observer.disconnect();
  }, []);

  const effectiveScrollY = scale > 0 ? scrollY / scale : scrollY;
  const heroGlowShift = Math.min(140, effectiveScrollY * 0.22);
  const heroImageParallax = Math.min(48, effectiveScrollY * 0.12);
  const heroImageScale = 1 + Math.min(0.06, effectiveScrollY * 0.00014);
  const showBackToTop = effectiveScrollY > 420;
  const photoModalScale =
    viewportWidth < 720
      ? Math.max(0.45, Math.floor(((viewportWidth - 32) / 672) * 1000) / 1000)
      : 1;

  const filteredHighlights =
    selectedCategory === 'All'
      ? OTHER_HIGHLIGHTS
      : OTHER_HIGHLIGHTS.filter((p) => p.category === selectedCategory);

  const openContact = (subject = '') => {
    setContactSubject(subject);
    setContactOpen(true);
  };

  const handleCopyPhotoUrl = async (url: string) => {
    const fullUrl =
      typeof window !== 'undefined' ? `${window.location.origin}${url}` : url;
    try {
      await navigator.clipboard.writeText(fullUrl);
      setCopiedPhotoUrl(url);
      setTimeout(
        () => setCopiedPhotoUrl((prev) => (prev === url ? null : prev)),
        2000
      );
    } catch {
      // Ignore clipboard failures in restricted iframes
    }
  };

  const openProjectLightbox = (project: PortfolioProject) => {
    setLightboxProject(project);
  };

  const stepLightbox = (delta: number) => {
    if (!lightboxProject) return;
    const idx = PORTFOLIO_PROJECTS.findIndex(
      (p) => p.id === lightboxProject.id
    );
    const nextIdx =
      (idx + delta + PORTFOLIO_PROJECTS.length) % PORTFOLIO_PROJECTS.length;
    setLightboxProject(PORTFOLIO_PROJECTS[nextIdx]);
  };

  const jumpToLivePreview = (projectId: string) => {
    setActivePreviewId(projectId);
    const el = document.getElementById('preview');
    if (el) el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  };

  return (
    <>
      <div
        id="home"
        className="min-h-screen bg-[#05070B] text-[#F8FAFC]"
        style={scale < 1 ? { width: '1280px', zoom: scale } : undefined}
      >
        <Navbar
          onOpenContact={() => openContact()}
          scrollProgress={progress}
          isScrolled={isScrolled}
          activeSection={activeSection}
        />

        <main>
          {/* 1. Split-Screen Hero (Summary) */}
          <section id="summary" className="relative scroll-mt-16 overflow-hidden py-20">
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(${heroGlowShift * 0.35}px, ${heroGlowShift}px, 0)`,
              }}
              className="pointer-events-none absolute -top-24 right-1/4 h-[460px] w-[540px] rounded-full bg-[#2563EB]/18 blur-[130px] will-change-transform"
            />
            <div
              aria-hidden="true"
              style={{
                transform: `translate3d(-${heroGlowShift * 0.25}px, ${heroGlowShift * 0.7}px, 0)`,
              }}
              className="pointer-events-none absolute top-32 -right-20 h-[340px] w-[380px] rounded-full bg-[#38BDF8]/12 blur-[110px] will-change-transform"
            />

            <div className="relative mx-auto max-w-[1280px] px-10">
              <p className="mb-5 font-mono-num text-xs tracking-wider text-[#38BDF8]">
                {PROFILE_CONTACT.headline}
              </p>

              <div className="grid grid-cols-12 items-stretch gap-12">
                <div className="col-span-7 flex flex-col justify-between gap-6">
                  <div className="space-y-6">
                    <h1 className="text-[3.5rem] font-bold leading-[1.08] tracking-tight text-white [text-wrap:balance]">
                      Structured operations, reliable data, and web-based systems.
                    </h1>

                    <p className="max-w-xl text-justify text-base leading-relaxed text-slate-300">
                      {PROFILE_CONTACT.summary}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-4 pt-2">
                    <a
                      href="#experience"
                      className="inline-flex h-12 w-auto items-center justify-center gap-2 rounded-lg border border-white/35 bg-[linear-gradient(120deg,#60A5FA_0%,#94A3B8_38%,#F8FAFC_68%,#38BDF8_100%)] px-6 text-sm font-semibold text-[#05070B] whitespace-nowrap shrink-0 shadow-[0_0_24px_rgba(56,189,248,0.22)] transition-all duration-150 hover:brightness-105 hover:shadow-[0_0_32px_rgba(56,189,248,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      View Experience
                      <ArrowDownRight className="h-4 w-4" />
                    </a>
                  </div>
                </div>

                <div className="relative col-span-5">
                  <div
                    style={{
                      transform: `translate3d(0, ${heroImageParallax * 0.45}px, 0) scale(${Math.min(1.02, heroImageScale)})`,
                    }}
                    className="absolute inset-0 mx-auto flex h-full w-full max-w-[310px] flex-col overflow-hidden rounded-2xl border border-[#24344D] bg-[#0E131D] shadow-[0_24px_80px_rgba(37,99,235,0.18)] will-change-transform"
                  >
                    <button
                      type="button"
                      onClick={() => setZoomedPhoto(PROFILE_PHOTOS.upperShot)}
                      aria-label="Zoom in on Amanda Yuliana formal headshot"
                      className="group relative block min-h-0 w-full flex-1 overflow-hidden bg-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                    >
                      {!failedImages.heroPortrait ? (
                        <img
                          src={PROFILE_PHOTOS.upperShot.url}
                          alt={PROFILE_PHOTOS.upperShot.alt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({
                              ...prev,
                              heroPortrait: true,
                            }))
                          }
                          className="h-full w-full origin-[50%_22%] scale-[1.14] object-cover object-[50%_22%] transition-transform duration-500 ease-out group-hover:scale-[1.16]"
                        />
                      ) : (
                        <div className="flex h-full w-full items-center justify-center bg-gradient-to-br from-[#0E131D] via-[#172554] to-[#05070B]" />
                      )}

                      <span
                        aria-hidden="true"
                        className="pointer-events-none absolute right-3 top-3 inline-flex h-8 w-8 items-center justify-center rounded-lg border border-white/20 bg-[#05070B]/70 text-white opacity-0 backdrop-blur-sm transition-opacity duration-200 group-hover:opacity-100"
                      >
                        <Maximize2 className="h-3.5 w-3.5" />
                      </span>
                    </button>

                    <div className="shrink-0 space-y-2 border-t border-[#1E2A3D] bg-[#0B0F17] p-3.5">
                      <div>
                        <p className="font-mono-num text-[11px] text-[#38BDF8]">
                          {PROFILE_CONTACT.location}
                        </p>
                        <p className="mt-0.5 text-xs text-slate-300">
                          Experience across Indonesia &amp; Malaysia
                        </p>
                        <p className="mt-0.5 text-xs font-medium text-emerald-400">
                          Open to opportunities
                        </p>
                      </div>
                      <div className="flex items-center justify-between gap-2 border-t border-[#1E2A3D]/80 pt-2">
                        <a
                          href={PROFILE_PHOTOS.upperShot.url}
                          target="_blank"
                          rel="noreferrer"
                          title={PROFILE_PHOTOS.upperShot.url}
                          className="min-w-0 flex-1 truncate font-mono-num text-[11px] text-[#60A5FA] transition-colors hover:text-[#38BDF8]"
                        >
                          {PROFILE_PHOTOS.upperShot.url}
                        </a>
                        <div className="flex shrink-0 items-center gap-1">
                          <button
                            type="button"
                            onClick={() =>
                              handleCopyPhotoUrl(PROFILE_PHOTOS.upperShot.url)
                            }
                            aria-label="Copy formal headshot URL"
                            className="inline-flex h-6 items-center gap-1 rounded-md border border-[#24344D] bg-[#141B29] px-2 text-[10px] font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                          >
                            {copiedPhotoUrl === PROFILE_PHOTOS.upperShot.url ? (
                              <>
                                <Check className="h-2.5 w-2.5 text-[#38BDF8]" />
                                Copied
                              </>
                            ) : (
                              <>
                                <Copy className="h-2.5 w-2.5 text-slate-400" />
                                Copy
                              </>
                            )}
                          </button>
                          <a
                            href={PROFILE_PHOTOS.upperShot.url}
                            target="_blank"
                            rel="noreferrer"
                            aria-label="Open formal headshot image"
                            className="inline-flex h-6 w-6 items-center justify-center rounded-md border border-[#24344D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                          >
                            <ExternalLink className="h-2.5 w-2.5" />
                          </a>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-16 grid grid-cols-4 gap-8 border-y border-[#1E2A3D] py-7">
                {HERO_METRICS.map((metric, idx) => (
                  <ScrollReveal key={metric.label} delay={idx * 70} offset={18}>
                    <div className="space-y-1">
                      <p className="font-mono-num text-4xl font-medium tracking-tight text-white">
                        {metric.value}
                      </p>
                      <p className="text-xs text-slate-400">{metric.label}</p>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          <div
            aria-hidden="true"
            className="overflow-hidden border-b border-[#1E2A3D]/80 bg-[#080C14] py-4"
          >
            <div
              className={`animate-marquee flex items-center gap-10 text-sm tracking-wide text-slate-400 ${
                direction === 'up' ? 'marquee-reverse' : ''
              }`}
            >
              {[
                ...MARQUEE_ITEMS,
                ...MARQUEE_ITEMS,
                ...MARQUEE_ITEMS,
                ...MARQUEE_ITEMS,
              ].map((item, idx) => (
                <span
                  key={idx}
                  className="inline-flex items-center gap-10 whitespace-nowrap"
                >
                  <span>{item}</span>
                  <span className="h-1 w-1 rounded-full bg-[#38BDF8]/70" />
                </span>
              ))}
            </div>
          </div>

          {/* 2. Technical & Professional Skills (01) */}
          <section
            id="skills"
            className="scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#080C14] py-28"
          >
            <div className="mx-auto max-w-[1280px] px-10">
              <ScrollReveal className="max-w-xl space-y-3">
                <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
                  01 · Technical &amp; Professional Skills
                </p>
                <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                  Core competencies in administration, data, quality, and web tools.
                </h2>
              </ScrollReveal>

              <div className="mt-12 space-y-10 border-t border-[#1E2A3D] pt-10">
                <div className="space-y-6">
                  <p className="font-mono-num text-xs text-[#60A5FA]">
                    Technical Skills
                  </p>
                  <div className="grid grid-cols-3 gap-8">
                    {SKILL_GROUPS.map((group, idx) => (
                      <ScrollReveal
                        key={group.index}
                        delay={idx * 90}
                        offset={24}
                        className="space-y-4"
                      >
                        <p className="font-mono-num text-sm text-[#38BDF8]">
                          {group.index}.
                        </p>
                        <h3 className="text-xl font-semibold tracking-tight text-white">
                          {group.title}
                        </h3>
                        <p className="text-sm leading-relaxed text-slate-400">
                          {group.description}
                        </p>
                        <ul className="space-y-2 border-t border-[#1E2A3D]/80 pt-4 text-sm text-slate-300">
                          {group.points.map((pt) => (
                            <li key={pt}>{pt}</li>
                          ))}
                        </ul>
                      </ScrollReveal>
                    ))}
                  </div>
                </div>

                <ScrollReveal
                  delay={120}
                  offset={20}
                  className="space-y-2 border-t border-[#1E2A3D] pt-8"
                >
                  <p className="font-mono-num text-xs text-[#60A5FA]">
                    Professional Skills
                  </p>
                  <p className="text-sm leading-relaxed text-slate-300">
                    {EDUCATION_AND_ORG.professionalSkills.join(' · ')}
                  </p>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* 3. Work Experience (02) */}
          <section id="experience" className="scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#05070B] py-28">
            <div className="mx-auto max-w-[1280px] px-10">
              <ScrollReveal className="flex flex-row items-end justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
                    02 · Work Experience
                  </p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    {WORK_EXPERIENCE.length} roles across production, education, quality control, and statistics.
                  </h2>
                </div>
              </ScrollReveal>

              <div className="mt-12 divide-y divide-[#1E2A3D] border-y border-[#1E2A3D]">
                {WORK_EXPERIENCE.map((item, idx) => (
                  <ScrollReveal
                    key={`${item.company}-${item.role}-${item.period}`}
                    delay={(idx % 4) * 55}
                    offset={20}
                    className="grid grid-cols-12 gap-8 py-7"
                  >
                    <div className="col-span-3 space-y-1 pt-0.5">
                      <p className="font-mono-num text-xs text-[#60A5FA]">
                        {item.period}
                      </p>
                      <p className="text-xs text-slate-400">
                        {item.company}
                        <span aria-hidden="true"> · </span>
                        {item.location}
                      </p>
                    </div>

                    <div className="col-span-9 space-y-3">
                      <div className="flex flex-wrap items-baseline gap-2">
                        <h3 className="text-lg font-semibold tracking-tight text-white">
                          {item.role}
                        </h3>
                        <span aria-hidden="true" className="text-slate-600">
                          ·
                        </span>
                        <span className="text-xs text-slate-400">{item.type}</span>
                      </div>

                      <ul className="space-y-2 text-sm leading-relaxed text-slate-300">
                        {item.bullets.map((bullet) => (
                          <li
                            key={bullet}
                            className="flex items-start gap-3"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]/70"
                            />
                            <span className="flex-1 text-justify">{bullet}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* 4. Project (03) */}
          <section
            id="oams"
            className="scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#080C14] py-28"
          >
            <div className="mx-auto max-w-[1280px] px-10">
              <ScrollReveal className="flex flex-row items-end justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
                    03 · Project
                  </p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    {OAMS_PROJECT.title}
                  </h2>
                  <p className="text-sm leading-relaxed text-slate-400">
                    Featured personal web application with full interface documentation ({OAMS_SCREENSHOTS.length} module screens) and live Google Apps Script deployment.
                  </p>
                </div>

                {OAMS_PROJECT.liveUrl && (
                  <a
                    href={OAMS_PROJECT.liveUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex h-11 w-fit shrink-0 items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-5 text-sm font-semibold text-white whitespace-nowrap transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_24px_rgba(56,189,248,0.28)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                  >
                    View Project
                    <ExternalLink className="h-4 w-4" />
                  </a>
                )}
              </ScrollReveal>

              <ScrollReveal variant="scale" offset={24} className="mt-10">
                <article className="group grid grid-cols-12 overflow-hidden rounded-2xl border border-[#1E2A3D] bg-[#0E131D] transition-colors duration-200 hover:border-[#38BDF8]/50">
                  <button
                    type="button"
                    onClick={() => openProjectLightbox(OAMS_PROJECT)}
                    aria-label={`View details for ${OAMS_PROJECT.title}`}
                    className="relative col-span-7 block w-full overflow-hidden border-r border-[#1E2A3D] bg-[#EDE7DC] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                  >
                    {!failedImages[OAMS_PROJECT.id] ? (
                      <img
                        src={OAMS_PROJECT.image}
                        alt={OAMS_PROJECT.alt}
                        referrerPolicy="no-referrer"
                        onError={() =>
                          setFailedImages((prev) => ({
                            ...prev,
                            [OAMS_PROJECT.id]: true,
                          }))
                        }
                        className="block h-full w-full object-contain transition-transform duration-500 ease-out group-hover:scale-[1.015]"
                      />
                    ) : (
                      <div className="flex aspect-[16/9] w-full items-center justify-center bg-[#0B0F17] p-6">
                        <span className="font-display text-lg font-semibold text-white">
                          {OAMS_PROJECT.title}
                        </span>
                      </div>
                    )}
                  </button>

                  <div className="col-span-5 flex flex-col justify-between gap-6 p-8">
                    <div className="space-y-4">
                      <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                        <span className="font-mono-num text-[#38BDF8]">
                          {OAMS_PROJECT.category}
                        </span>
                        <span aria-hidden="true">·</span>
                        <span>{OAMS_PROJECT.client}</span>
                        <span aria-hidden="true">·</span>
                        <span className="font-mono-num">{OAMS_PROJECT.year}</span>
                      </div>

                      <p className="text-sm leading-relaxed text-slate-300">
                        {OAMS_PROJECT.summary}
                      </p>

                      <div className="grid grid-cols-3 gap-4 border-y border-[#1E2A3D] py-4">
                        {OAMS_PROJECT.metrics.map((m) => (
                          <div key={m.label}>
                            <p className="font-mono-num text-xl font-semibold text-[#38BDF8]">
                              {m.value}
                            </p>
                            <p className="mt-0.5 text-[11px] text-slate-400">
                              {m.label}
                            </p>
                          </div>
                        ))}
                      </div>

                      <p className="text-xs leading-relaxed text-slate-400">
                        {OAMS_PROJECT.deliverables.join(' · ')}
                      </p>
                    </div>

                    <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E2A3D] pt-4">
                      <button
                        type="button"
                        onClick={() => openProjectLightbox(OAMS_PROJECT)}
                        className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                      >
                        View Details
                        <ArrowUpRight className="h-3.5 w-3.5" />
                      </button>

                      <button
                        type="button"
                        onClick={() => jumpToLivePreview(OAMS_PROJECT.id)}
                        className="inline-flex items-center gap-1.5 text-xs font-medium text-slate-400 transition-colors hover:text-[#60A5FA] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Brief Preview
                      </button>
                    </div>
                  </div>
                </article>
              </ScrollReveal>

              <OamsGallerySection
                screenshots={OAMS_SCREENSHOTS}
                liveUrl={OAMS_PROJECT.liveUrl}
              />
            </div>
          </section>

          {/* 5. Highlights (04) */}
          <section
            id="highlights"
            className="scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#05070B] py-28"
          >
            <div className="mx-auto max-w-[1280px] px-10">
              <ScrollReveal className="flex flex-row items-end justify-between gap-6">
                <div className="max-w-2xl space-y-3">
                  <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
                    04 · Highlights
                  </p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    Selected operational roles, data workflows, and published research.
                  </h2>
                </div>

                <div
                  role="tablist"
                  aria-label="Filter highlight categories"
                  className="flex w-fit flex-wrap items-center gap-1 rounded-xl border border-[#1E2A3D] bg-[#0E131D] p-1"
                >
                  {HIGHLIGHT_FILTER_CATEGORIES.map((category) => {
                    const isActive = selectedCategory === category;
                    return (
                      <button
                        key={category}
                        type="button"
                        role="tab"
                        aria-selected={isActive}
                        onClick={() => setSelectedCategory(category)}
                        className={`rounded-lg px-3.5 py-2 text-xs font-semibold whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                          isActive
                            ? 'bg-[#2563EB] text-white'
                            : 'text-slate-400 hover:text-white'
                        }`}
                      >
                        {category}
                      </button>
                    );
                  })}
                </div>
              </ScrollReveal>

              <div className="mt-10 grid grid-cols-2 gap-6">
                {filteredHighlights.map((project, idx) => (
                  <ScrollReveal
                    key={project.id}
                    variant="scale"
                    delay={(idx % 2) * 80}
                    offset={24}
                    className="flex"
                  >
                    <article className="group flex w-full flex-col justify-between gap-6 rounded-2xl border border-[#1E2A3D] bg-[#0E131D] p-7 transition-colors duration-200 hover:border-[#38BDF8]/50">
                      <div className="space-y-4">
                        <div className="flex flex-wrap items-center gap-2 text-xs text-slate-400">
                          <span className="font-mono-num text-[#38BDF8]">
                            {project.code}
                          </span>
                          <span aria-hidden="true">·</span>
                          <span>{project.category}</span>
                          <span aria-hidden="true">·</span>
                          <span className="font-mono-num">{project.year}</span>
                        </div>

                        <div className="space-y-1.5">
                          <h3 className="text-xl font-semibold tracking-tight text-white">
                            <button
                              type="button"
                              onClick={() => openProjectLightbox(project)}
                              className="text-left transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                            >
                              {project.title}
                            </button>
                          </h3>
                          <p className="text-xs text-[#60A5FA]">
                            {project.client} · {project.role}
                          </p>
                        </div>

                        <p className="text-sm leading-relaxed text-slate-300">
                          {project.subtitle}
                        </p>

                        <div className="grid grid-cols-3 gap-4 border-y border-[#1E2A3D] py-4">
                          {project.metrics.map((m) => (
                            <div key={m.label}>
                              <p className="font-mono-num text-lg font-semibold text-[#38BDF8]">
                                {m.value}
                              </p>
                              <p className="mt-0.5 text-[11px] text-slate-400">
                                {m.label}
                              </p>
                            </div>
                          ))}
                        </div>

                        <p className="text-xs leading-relaxed text-slate-400">
                          {project.deliverables.join(' · ')}
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-3 border-t border-[#1E2A3D] pt-4">
                        <button
                          type="button"
                          onClick={() => openProjectLightbox(project)}
                          className="inline-flex items-center gap-1.5 text-xs font-semibold text-white transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                        >
                          View Details
                          <ArrowUpRight className="h-3.5 w-3.5" />
                        </button>
                      </div>
                    </article>
                  </ScrollReveal>
                ))}
              </div>
            </div>
          </section>

          {/* 6. Interactive Live Preview Studio (05) */}
          <LivePreviewStudio
            projects={PORTFOLIO_PROJECTS}
            activeProjectId={activePreviewId}
            onSelectProject={setActivePreviewId}
            onOpenLightbox={openProjectLightbox}
          />

          {/* 7. Education, Organization & Publication (06) */}
          <section
            id="education"
            className="scroll-mt-16 border-t border-[#1E2A3D]/80 bg-[#05070B] py-28"
          >
            <div className="mx-auto grid max-w-[1280px] grid-cols-12 gap-12 px-10">
              <ScrollReveal
                variant="slide-left"
                offset={22}
                className="col-span-5 space-y-8"
              >
                <div className="space-y-3">
                  <p className="font-mono-num text-xs tracking-wider text-[#38BDF8]">
                    06 · Education, Organization &amp; Publication
                  </p>
                  <h2 className="text-4xl font-semibold tracking-tight text-white [text-wrap:balance]">
                    Academic foundation, leadership, and published research.
                  </h2>
                </div>

                <div className="space-y-1.5 border-t border-[#1E2A3D] pt-5">
                  <p className="font-mono-num text-xs text-[#60A5FA]">
                    Education · {EDUCATION_AND_ORG.education.period}
                  </p>
                  <h3 className="text-base font-semibold text-white">
                    {EDUCATION_AND_ORG.education.degree}
                  </h3>
                  <p className="text-xs text-slate-400">
                    {EDUCATION_AND_ORG.education.institution}
                    <span aria-hidden="true"> · </span>
                    <span className="font-mono-num text-[#38BDF8]">
                      {EDUCATION_AND_ORG.education.gpa}
                    </span>
                  </p>
                </div>
              </ScrollReveal>

              <div className="col-span-7 space-y-8">
                <ScrollReveal delay={60} offset={20} className="space-y-3">
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="font-mono-num text-xs text-[#60A5FA]">
                      Organizational Experience
                    </p>
                    <p className="font-mono-num text-xs text-slate-400">
                      {EDUCATION_AND_ORG.organization.period}
                    </p>
                  </div>
                  <div>
                    <h3 className="text-lg font-semibold text-white">
                      {EDUCATION_AND_ORG.organization.role}
                    </h3>
                    <p className="mt-0.5 text-xs text-slate-400">
                      {EDUCATION_AND_ORG.organization.name}
                    </p>
                  </div>
                  <ul className="space-y-2 pt-1 text-sm leading-relaxed text-slate-300">
                    {EDUCATION_AND_ORG.organization.bullets.map((bullet) => (
                      <li key={bullet} className="flex items-start gap-3">
                        <span
                          aria-hidden="true"
                          className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#38BDF8]/70"
                        />
                        <span className="flex-1 text-justify">{bullet}</span>
                      </li>
                    ))}
                  </ul>
                </ScrollReveal>

                <ScrollReveal
                  delay={120}
                  offset={20}
                  className="space-y-2.5 border-t border-[#1E2A3D] pt-6"
                >
                  <p className="font-mono-num text-xs text-[#60A5FA]">
                    Publication (2024)
                  </p>
                  <p className="text-justify text-sm leading-relaxed text-slate-300">
                    {EDUCATION_AND_ORG.publication.citation}
                  </p>
                  <div className="flex flex-wrap items-center gap-4 pt-1">
                    <a
                      href={EDUCATION_AND_ORG.publication.doiUrl}
                      target="_blank"
                      rel="noreferrer"
                      className="inline-flex items-center gap-1.5 text-xs font-semibold text-[#38BDF8] transition-colors hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      View Publication
                      <ExternalLink className="h-3 w-3" />
                    </a>
                    <span aria-hidden="true" className="text-slate-600">
                      ·
                    </span>
                    <a
                      href="#publication"
                      className="font-mono-num text-xs text-slate-300 transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      DOI: {EDUCATION_AND_ORG.publication.doi}
                    </a>
                  </div>
                </ScrollReveal>
              </div>
            </div>
          </section>

          {/* 8. Publication (07) */}
          <PublicationSection assets={PUBLICATION_ASSETS} />

          {/* 9. Closing CTA (Get in Touch) */}
          <section
            id="contact"
            className="relative scroll-mt-16 overflow-hidden border-t border-[#1E2A3D] py-28"
          >
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-80 bg-gradient-to-t from-[#2563EB]/16 via-[#0E131D]/30 to-transparent"
            />

            <div className="relative mx-auto max-w-[1280px] px-10">
              <ScrollReveal variant="scale" offset={26}>
                <div className="flex flex-row items-stretch justify-between gap-6 rounded-2xl border border-[#24344D] bg-[#0E131D] p-10">
                  <div className="relative w-[225px] shrink-0">
                    <button
                      type="button"
                      onClick={() => setZoomedPhoto(PROFILE_PHOTOS.fullShot)}
                      aria-label="Zoom in on Amanda Yuliana professional studio portrait"
                      className="group absolute inset-0 block h-full w-full overflow-hidden rounded-2xl border border-[#24344D] bg-[#C7CACF] transition-colors hover:border-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <img
                        src={PROFILE_PHOTOS.fullShot.url}
                        alt={PROFILE_PHOTOS.fullShot.alt}
                        referrerPolicy="no-referrer"
                        className="h-full w-full origin-[47%_53%] scale-[1.06] object-cover object-[47%_53%] transition-transform duration-300 group-hover:scale-[1.09]"
                      />
                    </button>
                  </div>

                  <div className="flex min-w-0 flex-1 flex-col justify-between gap-5 self-stretch">
                    <p className="font-display text-xl font-semibold leading-none tracking-wide text-[#38BDF8]">
                      Get in Touch
                    </p>

                    <div className="my-auto grid w-fit max-w-full grid-cols-[min-content] gap-2.5">
                      <h2 className="whitespace-nowrap text-4xl font-semibold tracking-tight text-white">
                        Ready to contribute to
                        <br />{' '}
                        your team and operations.
                      </h2>
                      <p className="min-w-0 text-justify text-sm leading-relaxed text-slate-400">
                        Open to full-time, contract, and project opportunities in administrative operations, data processing, quality control, and web-based management systems.
                      </p>
                    </div>

                    <div className="flex items-center gap-2">
                      <a
                        href={PROFILE_PHOTOS.fullShot.url}
                        target="_blank"
                        rel="noreferrer"
                        title={PROFILE_PHOTOS.fullShot.url}
                        className="min-w-0 flex-1 truncate font-mono-num text-[11px] text-[#60A5FA] transition-colors hover:text-[#38BDF8]"
                      >
                        {PROFILE_PHOTOS.fullShot.url}
                      </a>
                      <button
                        type="button"
                        onClick={() =>
                          handleCopyPhotoUrl(PROFILE_PHOTOS.fullShot.url)
                        }
                        aria-label="Copy studio portrait URL"
                        className="inline-flex h-6 shrink-0 items-center gap-1 rounded-md border border-[#24344D] bg-[#141B29] px-2 text-[10px] font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                      >
                        {copiedPhotoUrl === PROFILE_PHOTOS.fullShot.url ? (
                          <>
                            <Check className="h-2.5 w-2.5 text-[#38BDF8]" />
                            Copied
                          </>
                        ) : (
                          <>
                            <Copy className="h-2.5 w-2.5 text-slate-400" />
                            Copy
                          </>
                        )}
                      </button>
                      <a
                        href={PROFILE_PHOTOS.fullShot.url}
                        target="_blank"
                        rel="noreferrer"
                        aria-label="Open studio portrait image"
                        className="inline-flex h-6 w-6 shrink-0 items-center justify-center rounded-md border border-[#24344D] bg-[#141B29] text-slate-300 transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                      >
                        <ExternalLink className="h-2.5 w-2.5" />
                      </a>
                    </div>
                  </div>

                  <div className="w-[400px] shrink-0 space-y-3">
                    <button
                      type="button"
                      onClick={() => openContact('Career Opportunity / Collaboration')}
                      className="inline-flex h-12 w-full items-center justify-center gap-2 rounded-lg bg-[#2563EB] px-6 text-sm font-semibold text-white whitespace-nowrap transition-all hover:bg-[#3B82F6] hover:shadow-[0_0_28px_rgba(56,189,248,0.32)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
                    >
                      <Mail className="h-4 w-4" />
                      Send Message
                    </button>

                    <div className="grid grid-cols-1 divide-y divide-[#1E2A3D] rounded-xl border border-[#24344D] bg-[#0B0F17]">
                      <a
                        href={`mailto:${PROFILE_CONTACT.email}`}
                        className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#141B29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                      >
                        <Mail className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono-num text-[11px] text-slate-400">
                            Email
                          </p>
                          <p className="break-all text-sm font-medium text-slate-100 transition-colors group-hover:text-[#38BDF8]">
                            {PROFILE_CONTACT.email}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#38BDF8]" />
                      </a>

                      <a
                        href={PROFILE_CONTACT.linkedinUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#141B29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                      >
                        <Linkedin className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono-num text-[11px] text-slate-400">
                            LinkedIn
                          </p>
                          <p className="whitespace-nowrap text-sm font-medium text-slate-100 transition-colors group-hover:text-[#38BDF8]">
                            {PROFILE_CONTACT.linkedinUrl}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#38BDF8]" />
                      </a>

                      <a
                        href={PROFILE_CONTACT.whatsappUrl}
                        target="_blank"
                        rel="noreferrer"
                        className="group flex items-start gap-3 px-4 py-3 transition-colors hover:bg-[#141B29] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-[#38BDF8]"
                      >
                        <Phone className="mt-0.5 h-4 w-4 shrink-0 text-[#38BDF8]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono-num text-[11px] text-slate-400">
                            Phone
                          </p>
                          <p className="font-mono-num text-sm font-medium text-slate-100 transition-colors group-hover:text-[#38BDF8]">
                            {PROFILE_CONTACT.displayPhone}
                          </p>
                        </div>
                        <ArrowUpRight className="mt-1 h-3.5 w-3.5 shrink-0 text-slate-500 transition-colors group-hover:text-[#38BDF8]" />
                      </a>

                      <div className="flex items-start gap-3 px-4 py-3">
                        <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#60A5FA]" />
                        <div className="min-w-0 flex-1">
                          <p className="font-mono-num text-[11px] text-slate-400">
                            Location
                          </p>
                          <p className="text-sm font-medium text-slate-200">
                            {PROFILE_CONTACT.contactLocation}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </ScrollReveal>
            </div>
          </section>
        </main>

        <footer className="border-t border-[#1E2A3D]/80 bg-[#05070B] py-8">
          <div className="mx-auto flex max-w-[1280px] flex-row items-center justify-between gap-4 px-10 text-xs text-slate-400">
            <p className="uppercase">{PROFILE_CONTACT.name.toUpperCase()} - PROFESSIONAL PORTFOLIO</p>
          </div>
        </footer>
      </div>

      <button
        type="button"
        onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })}
        aria-label="Back to top"
        style={{
          opacity: showBackToTop ? 1 : 0,
          transform: showBackToTop
            ? 'translate3d(0, 0, 0) scale(1)'
            : 'translate3d(0, 16px, 0) scale(0.92)',
          pointerEvents: showBackToTop ? 'auto' : 'none',
        }}
        className="fixed bottom-6 right-6 z-30 inline-flex h-11 w-11 items-center justify-center rounded-xl border border-[#24344D] bg-[#0E131D]/90 text-[#38BDF8] backdrop-blur-md shadow-[0_12px_32px_rgba(0,0,0,0.5)] transition-all duration-300 hover:border-[#38BDF8] hover:bg-[#2563EB] hover:text-white focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
      >
        <ArrowUp className="h-4 w-4" />
      </button>

      <ProjectLightbox
        project={lightboxProject}
        onClose={() => setLightboxProject(null)}
        onPrev={() => stepLightbox(-1)}
        onNext={() => stepLightbox(1)}
        onOpenContact={(subject) => openContact(subject)}
      />

      {zoomedPhoto && (
        <div
          role="dialog"
          aria-modal="true"
          aria-label={zoomedPhoto.label}
          className="fixed inset-0 z-50 flex items-center justify-center bg-[#05070B]/92 p-6 backdrop-blur-md"
          onClick={() => setZoomedPhoto(null)}
        >
          <div
            className="relative flex max-h-[92dvh] w-[672px] max-w-full flex-col overflow-hidden rounded-2xl border border-[#24344D] bg-[#0B0F17] shadow-2xl"
            style={
              photoModalScale < 1
                ? {
                    zoom: photoModalScale,
                    maxWidth: 'none',
                    maxHeight: `${Math.floor(92 / photoModalScale)}dvh`,
                  }
                : undefined
            }
            onClick={(e) => e.stopPropagation()}
          >
            <div className="flex items-center justify-between gap-4 border-b border-[#1E2A3D] px-5 py-3.5">
              <div className="min-w-0">
                <p className="font-mono-num text-xs text-[#38BDF8]">
                  Amanda Yuliana
                </p>
                <h4 className="truncate font-display text-base font-semibold text-white">
                  {zoomedPhoto.label}
                </h4>
              </div>
              <button
                type="button"
                onClick={() => setZoomedPhoto(null)}
                aria-label="Close photo viewer"
                className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border border-[#1E2A3D] bg-[#141B29] text-slate-200 transition-colors hover:border-white hover:bg-white hover:text-[#05070B]"
              >
                <X className="h-4 w-4" />
              </button>
            </div>
            <div className="flex items-center justify-center overflow-y-auto bg-[#05070B] p-4">
              <img
                src={zoomedPhoto.url}
                alt={zoomedPhoto.alt}
                referrerPolicy="no-referrer"
                className="block max-h-[68vh] w-auto rounded-lg object-contain"
              />
            </div>
            <div className="flex flex-row items-center justify-between gap-2 border-t border-[#1E2A3D] bg-[#080C14] px-5 py-3.5">
              <a
                href={zoomedPhoto.url}
                target="_blank"
                rel="noreferrer"
                className="min-w-0 truncate font-mono-num text-[11px] text-[#60A5FA] transition-colors hover:text-[#38BDF8]"
              >
                {zoomedPhoto.url}
              </a>
              <div className="flex shrink-0 items-center gap-2">
                <button
                  type="button"
                  onClick={() => handleCopyPhotoUrl(zoomedPhoto.url)}
                  className="inline-flex h-8 items-center gap-1.5 rounded-md border border-[#24344D] bg-[#141B29] px-2.5 text-xs font-medium text-slate-200 whitespace-nowrap transition-colors hover:border-[#38BDF8]/70 hover:text-white"
                >
                  {copiedPhotoUrl === zoomedPhoto.url ? (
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
                  href={zoomedPhoto.url}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex h-8 items-center gap-1.5 rounded-md bg-[#2563EB] px-3 text-xs font-semibold text-white whitespace-nowrap transition-colors hover:bg-[#3B82F6]"
                >
                  Open Image
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
              </div>
            </div>
          </div>
        </div>
      )}

      <ContactModal
        isOpen={contactOpen}
        initialSubject={contactSubject}
        onClose={() => setContactOpen(false)}
      />
    </>
  );
}
