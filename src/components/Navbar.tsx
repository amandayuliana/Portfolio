interface NavbarProps {
  onOpenContact?: () => void;
  scrollProgress?: number;
  isScrolled?: boolean;
  activeSection?: string;
}

const NAV_LINKS = [
  { label: 'Summary', href: '#summary', id: 'summary' },
  { label: 'Skills', href: '#skills', id: 'skills' },
  { label: 'Experience', href: '#experience', id: 'experience' },
  { label: 'Project', href: '#oams', id: 'oams' },
  { label: 'Highlights', href: '#highlights', id: 'highlights' },
  { label: 'Preview', href: '#preview', id: 'preview' },
  { label: 'Education', href: '#education', id: 'education' },
  { label: 'Publication', href: '#publication', id: 'publication' },
];

export function Navbar({
  scrollProgress = 0,
  isScrolled = false,
  activeSection = '',
}: NavbarProps) {
  return (
    <header
      className={`sticky top-0 z-40 border-b transition-colors duration-200 backdrop-blur-md ${
        isScrolled
          ? 'border-[#24344D] bg-[#05070B]/92 shadow-[0_12px_40px_rgba(0,0,0,0.45)]'
          : 'border-[#1E2A3D]/80 bg-[#05070B]/80'
      }`}
    >
      <div className="mx-auto flex h-16 max-w-[1280px] items-center justify-between gap-6 px-10">
        <a
          href="#home"
          className="font-display text-2xl font-bold uppercase tracking-tight text-white whitespace-nowrap shrink-0 transition-colors hover:text-[#38BDF8] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
        >
          AMANDA YULIANA
        </a>

        <nav
          aria-label="Primary navigation"
          className="flex items-center gap-5 text-sm font-medium text-slate-300"
        >
          {NAV_LINKS.map((link) => {
            const isActive = activeSection === link.id;
            return (
              <a
                key={link.href}
                href={link.href}
                className={`relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 after:absolute after:inset-x-0 after:bottom-0 after:h-px after:origin-left after:bg-[#38BDF8] after:transition-transform after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8] ${
                  isActive
                    ? 'text-[#38BDF8] after:scale-x-100'
                    : 'hover:text-[#38BDF8] after:scale-x-0 hover:after:scale-x-100'
                }`}
              >
                {link.label}
              </a>
            );
          })}
        </nav>

        <div className="flex items-center gap-3 shrink-0">
          <a
            href="#contact"
            className="inline-flex items-center justify-center rounded-lg border border-white/35 bg-[linear-gradient(120deg,#60A5FA_0%,#94A3B8_38%,#F8FAFC_68%,#38BDF8_100%)] px-4 py-2 text-sm font-semibold text-[#05070B] whitespace-nowrap shrink-0 shadow-[0_0_20px_rgba(56,189,248,0.22)] transition-all duration-150 hover:brightness-105 hover:shadow-[0_0_28px_rgba(56,189,248,0.42)] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#38BDF8]"
          >
            Contact
          </a>
        </div>
      </div>

      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 -bottom-px h-[2px] overflow-hidden bg-transparent"
      >
        <div
          className="h-full w-full origin-left bg-gradient-to-r from-[#2563EB] via-[#38BDF8] to-white transition-transform duration-75 ease-out"
          style={{
            transform: `scaleX(${Math.max(0, Math.min(1, scrollProgress))})`,
            opacity: isScrolled ? 1 : 0.35,
          }}
        />
      </div>
    </header>
  );
}
