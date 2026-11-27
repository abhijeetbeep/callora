import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Contact', path: '/contact' },
];

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    onNavigate(path);
  };

  return (
    <header className="fixed top-0 left-0 right-0 z-40 border-b border-[#E2E8F0] bg-white/95 shadow-[0_4px_24px_rgba(15,23,42,0.04)]">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 py-3.5">
        {/* Zone 1: Brand wordmark + logo */}
        <a
          href="/"
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          className="flex items-center gap-2.5 whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] rounded-md"
        >
          <img
            src="/assets/aistudio/logo_38347d0f.png"
            alt="Callora logo"
            className="h-8 w-8 object-contain"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#0F172A]">
            Callora
          </span>
        </a>

        {/* Zone 2: 5 concise single-line text links */}
        <nav aria-label="Main navigation" className="hidden md:flex items-center gap-7">
          {NAV_LINKS.map((link) => {
            const isActive =
              currentPath === link.path ||
              (link.path === '/services' && currentPath.startsWith('/services/'));
            return (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.path);
                }}
                className={`relative py-1 text-sm font-medium whitespace-nowrap shrink-0 transition-colors duration-150 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                  isActive
                    ? 'text-[#2563EB]'
                    : 'text-[#475569] hover:text-[#2563EB]'
                }`}
              >
                {link.label}
                {isActive && (
                  <span className="absolute inset-x-0 -bottom-0.5 h-0.5 bg-[#2563EB] rounded-full" />
                )}
              </a>
            );
          })}
        </nav>

        {/* Zone 3: Primary CTA + Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <a
            href="/appointment"
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/appointment');
            }}
            className="hidden sm:inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 shadow-[0_4px_14px_rgba(37,99,235,0.22)] transition-transform duration-150 hover:bg-[#1D4ED8] active:scale-[0.98] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB]"
          >
            Book Consultation
          </a>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            className="inline-flex md:hidden items-center justify-center rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#0F172A] hover:bg-[#F8FBFF] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Menu Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-[#E2E8F0] bg-white px-6 py-4">
          <nav aria-label="Mobile navigation" className="flex flex-col gap-3">
            <a
              href="/"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/');
              }}
              className={`py-2 text-base font-medium ${
                currentPath === '/' ? 'text-[#2563EB]' : 'text-[#0F172A]'
              }`}
            >
              Home
            </a>
            {NAV_LINKS.map((link) => (
              <a
                key={link.path}
                href={link.path}
                onClick={(e) => {
                  e.preventDefault();
                  handleLinkClick(link.path);
                }}
                className={`py-2 text-base font-medium ${
                  currentPath === link.path ? 'text-[#2563EB]' : 'text-[#0F172A]'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="/appointment"
              onClick={(e) => {
                e.preventDefault();
                handleLinkClick('/appointment');
              }}
              className="mt-2 inline-flex items-center justify-center rounded-lg bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white"
            >
              Book Consultation
            </a>
          </nav>
        </div>
      )}
    </header>
  );
}
