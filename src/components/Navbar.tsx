import { useEffect, useRef, useState } from 'react';
import { ChevronDown } from 'lucide-react';
import { AnimatePresence, LayoutGroup, motion, useReducedMotion } from 'motion/react';
import { CALLORA_SERVICES } from '../data/calloraData';

interface NavbarProps {
  currentPath: string;
  onNavigate: (path: string) => void;
}

const NAV_LINKS = [
  { label: 'About', path: '/about' },
  { label: 'Services', path: '/services' },
  { label: 'Projects', path: '/projects' },
  { label: 'Showcase', path: '/showcase' },
  { label: 'Dashboard', path: '/dashboard' },
  { label: 'Contact', path: '/contact' },
];

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const mobileListVariants = {
  hidden: { opacity: 0 },
  visible: {
    opacity: 1,
    transition: {
      staggerChildren: 0.045,
      delayChildren: 0.04,
    },
  },
  exit: {
    opacity: 0,
    transition: {
      staggerChildren: 0.025,
      staggerDirection: -1,
    },
  },
};

const mobileItemVariants = {
  hidden: { opacity: 0, x: -12 },
  visible: {
    opacity: 1,
    x: 0,
    transition: { duration: 0.24, ease: EASE_PREMIUM },
  },
  exit: {
    opacity: 0,
    x: -8,
    transition: { duration: 0.14, ease: EASE_PREMIUM },
  },
};

export function Navbar({ currentPath, onNavigate }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);
  const [mobileServicesOpen, setMobileServicesOpen] = useState(false);
  const [servicesDropdownOpen, setServicesDropdownOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const reducedMotion = Boolean(useReducedMotion());
  const servicesDropdownRef = useRef<HTMLDivElement>(null);
  const closeDropdownTimerRef = useRef<number | null>(null);

  const clearDropdownCloseTimer = () => {
    if (closeDropdownTimerRef.current !== null) {
      window.clearTimeout(closeDropdownTimerRef.current);
      closeDropdownTimerRef.current = null;
    }
  };

  const openServicesDropdown = () => {
    clearDropdownCloseTimer();
    setServicesDropdownOpen(true);
  };

  const scheduleCloseServicesDropdown = () => {
    clearDropdownCloseTimer();
    closeDropdownTimerRef.current = window.setTimeout(() => {
      setServicesDropdownOpen(false);
      closeDropdownTimerRef.current = null;
    }, 120);
  };

  useEffect(() => {
    const handleScroll = () => {
      const next = window.scrollY > 14;
      setScrolled((prev) => (prev === next ? prev : next));
    };
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    const onPointerDown = (e: MouseEvent) => {
      if (
        servicesDropdownRef.current &&
        !servicesDropdownRef.current.contains(e.target as Node)
      ) {
        setServicesDropdownOpen(false);
      }
    };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setServicesDropdownOpen(false);
      }
    };
    window.addEventListener('mousedown', onPointerDown);
    window.addEventListener('keydown', onKeyDown);
    return () => {
      window.removeEventListener('mousedown', onPointerDown);
      window.removeEventListener('keydown', onKeyDown);
      clearDropdownCloseTimer();
    };
  }, []);

  useEffect(() => {
    if (!mobileOpen) return;

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        setMobileOpen(false);
      }
    };
    const onResize = () => {
      if (window.innerWidth >= 768) {
        setMobileOpen(false);
      }
    };

    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('resize', onResize);
    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('resize', onResize);
    };
  }, [mobileOpen]);

  const handleLinkClick = (path: string) => {
    setMobileOpen(false);
    setServicesDropdownOpen(false);
    onNavigate(path);
  };

  const isRouteActive = (linkPath: string) =>
    currentPath === linkPath ||
    (linkPath === '/services' && currentPath.startsWith('/services/'));

  const isAppointmentActive = currentPath === '/appointment';

  return (
    <header
      className={`fixed top-0 left-0 right-0 z-40 border-b transition-[background-color,border-color,box-shadow,backdrop-filter] duration-300 ease-out ${
        scrolled
          ? 'border-[#DBEAFE] bg-white/90 backdrop-blur-xl shadow-[0_10px_32px_rgba(15,23,42,0.08)]'
          : 'border-[#E2E8F0]/90 bg-white/85 backdrop-blur-md shadow-[0_4px_24px_rgba(15,23,42,0.03)]'
      }`}
    >
      <div
        className={`mx-auto flex max-w-7xl items-center justify-between gap-8 px-6 transition-[padding] duration-300 ease-out ${
          scrolled ? 'py-2.5' : 'py-3.5'
        }`}
      >
        {/* Zone 1: Brand wordmark + logo */}
        <motion.a
          href="/"
          aria-current={currentPath === '/' ? 'page' : undefined}
          onClick={(e) => {
            e.preventDefault();
            handleLinkClick('/');
          }}
          whileTap={reducedMotion ? undefined : { scale: 0.97 }}
          transition={{ duration: 0.14, ease: EASE_PREMIUM }}
          className="group relative flex items-center gap-2.5 whitespace-nowrap shrink-0 rounded-lg px-1.5 py-1 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:bg-[#EFF6FF]/60 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB]"
        >
          <img
            src="/assets/aistudio/logo_38347d0f.png"
            alt="Callora logo"
            className="h-8 w-8 object-contain transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-0.5 group-hover:scale-[1.03]"
          />
          <span className="font-display text-lg font-bold tracking-tight text-[#0F172A] transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[2px] group-hover:text-[#2563EB]">
            Callora
          </span>
        </motion.a>

        {/* Zone 2: Concise single-line text links with travelling active indicator & Services dropdown */}
        <LayoutGroup id="callora-desktop-nav">
          <nav aria-label="Main navigation" className="hidden md:flex items-center md:gap-1 lg:gap-2">
            {NAV_LINKS.map((link) => {
              const isActive = isRouteActive(link.path);

              if (link.path === '/services') {
                return (
                  <div
                    key={link.path}
                    ref={servicesDropdownRef}
                    className="relative flex items-center"
                    onMouseEnter={openServicesDropdown}
                    onMouseLeave={scheduleCloseServicesDropdown}
                  >
                    <div className="flex items-center">
                      <motion.a
                        href={link.path}
                        aria-current={isActive ? 'page' : undefined}
                        onClick={(e) => {
                          e.preventDefault();
                          handleLinkClick(link.path);
                        }}
                        whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                        transition={{ duration: 0.14, ease: EASE_PREMIUM }}
                        className={`group relative flex items-center gap-1 px-2.5 lg:px-3.5 py-2 rounded-lg text-sm whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                          isActive
                            ? 'font-semibold text-[#2563EB]'
                            : 'font-medium text-[#475569] hover:text-[#2563EB] hover:bg-[#EFF6FF]/75 hover:shadow-[0_2px_14px_rgba(37,99,235,0.09)]'
                        }`}
                      >
                        {isActive && (
                          <motion.span
                            layoutId="callora-nav-active-pill"
                            aria-hidden="true"
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }
                            }
                            className="absolute inset-0 -z-10 rounded-lg bg-[#EFF6FF] shadow-[inset_0_0_0_1px_rgba(191,219,254,0.8)]"
                          />
                        )}

                        <span className="relative inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[2.5px]">
                          {link.label}
                        </span>
                        <ChevronDown
                          className={`h-3.5 w-3.5 transition-transform duration-200 ${
                            servicesDropdownOpen ? 'rotate-180 text-[#2563EB]' : ''
                          }`}
                          aria-hidden="true"
                        />

                        {!isActive && (
                          <span
                            aria-hidden="true"
                            className="pointer-events-none absolute left-3.5 right-3.5 bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-[#2563EB]/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                          />
                        )}

                        {isActive && (
                          <motion.span
                            layoutId="callora-nav-active-underline"
                            aria-hidden="true"
                            transition={
                              reducedMotion
                                ? { duration: 0 }
                                : { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }
                            }
                            className="pointer-events-none absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-[#2563EB] shadow-[0_1px_6px_rgba(37,99,235,0.35)]"
                          />
                        )}
                      </motion.a>
                    </div>

                    <AnimatePresence>
                      {servicesDropdownOpen && (
                        <motion.div
                          initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 8, scale: 0.98 }}
                          animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0, scale: 1 }}
                          exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: 6, scale: 0.98 }}
                          transition={{ duration: reducedMotion ? 0.08 : 0.18, ease: EASE_PREMIUM }}
                          role="menu"
                          aria-label="Callora services"
                          className="absolute left-0 top-full mt-2 w-80 rounded-2xl border border-[#E2E8F0] bg-white/95 p-2 shadow-[0_20px_50px_rgba(15,23,42,0.14)] backdrop-blur-xl z-50"
                        >
                          <div className="space-y-1">
                            {CALLORA_SERVICES.map((svc) => {
                              const svcActive = currentPath === `/services/${svc.slug}`;
                              return (
                                <a
                                  key={svc.id}
                                  role="menuitem"
                                  href={`/services/${svc.slug}`}
                                  onClick={(e) => {
                                    e.preventDefault();
                                    handleLinkClick(`/services/${svc.slug}`);
                                  }}
                                  className={`flex items-center justify-between gap-2 rounded-xl px-3 py-2 text-left transition-colors ${
                                    svcActive
                                      ? 'bg-[#EFF6FF] text-[#2563EB]'
                                      : svc.isPrimary
                                        ? 'border border-[#DBEAFE] bg-[#F8FBFF] text-[#0F172A] hover:border-[#93C5FD] hover:bg-[#EFF6FF]'
                                        : 'text-[#0F172A] hover:bg-[#F8FBFF] hover:text-[#2563EB]'
                                  }`}
                                >
                                  <div className="min-w-0">
                                    <div className="flex items-center gap-2">
                                      <span className="font-mono text-[11px] font-bold text-[#2563EB]">
                                        {svc.index}
                                      </span>
                                      <span className="text-xs font-semibold truncate">
                                        {svc.title}
                                      </span>
                                    </div>
                                  </div>
                                  {svc.isPrimary && (
                                    <span className="shrink-0 rounded-full bg-[#EFF6FF] border border-[#BFDBFE] px-2 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                                      Primary
                                    </span>
                                  )}
                                </a>
                              );
                            })}
                          </div>
                          <div className="mt-2 border-t border-[#E2E8F0] pt-2 px-1">
                            <a
                              role="menuitem"
                              href="/services"
                              onClick={(e) => {
                                e.preventDefault();
                                handleLinkClick('/services');
                              }}
                              className="flex items-center justify-between rounded-lg px-2 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                            >
                              <span>Explore All 7 Services</span>
                              <span>→</span>
                            </a>
                          </div>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              }

              return (
                <motion.a
                  key={link.path}
                  href={link.path}
                  aria-current={isActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick(link.path);
                  }}
                  whileTap={reducedMotion ? undefined : { scale: 0.96 }}
                  transition={{ duration: 0.14, ease: EASE_PREMIUM }}
                  className={`group relative px-2.5 lg:px-3.5 py-2 rounded-lg text-sm whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#2563EB] ${
                    isActive
                      ? 'font-semibold text-[#2563EB]'
                      : 'font-medium text-[#475569] hover:text-[#2563EB] hover:bg-[#EFF6FF]/75 hover:shadow-[0_2px_14px_rgba(37,99,235,0.09)]'
                  }`}
                >
                  {/* Travelling active soft pill background */}
                  {isActive && (
                    <motion.span
                      layoutId="callora-nav-active-pill"
                      aria-hidden="true"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }
                      }
                      className="absolute inset-0 -z-10 rounded-lg bg-[#EFF6FF] shadow-[inset_0_0_0_1px_rgba(191,219,254,0.8)]"
                    />
                  )}

                  {/* Link label with subtle upward float on hover */}
                  <span className="relative inline-block transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[2.5px]">
                    {link.label}
                  </span>

                  {/* Hover underline: grows left-to-right and retracts smoothly on mouse leave */}
                  {!isActive && (
                    <span
                      aria-hidden="true"
                      className="pointer-events-none absolute left-3.5 right-3.5 bottom-1 h-[2px] origin-left scale-x-0 rounded-full bg-[#2563EB]/75 transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-x-100"
                    />
                  )}

                  {/* Travelling active underline indicator */}
                  {isActive && (
                    <motion.span
                      layoutId="callora-nav-active-underline"
                      aria-hidden="true"
                      transition={
                        reducedMotion
                          ? { duration: 0 }
                          : { type: 'spring', stiffness: 420, damping: 34, mass: 0.8 }
                      }
                      className="pointer-events-none absolute left-3.5 right-3.5 bottom-1 h-[2px] rounded-full bg-[#2563EB] shadow-[0_1px_6px_rgba(37,99,235,0.35)]"
                    />
                  )}
                </motion.a>
              );
            })}
          </nav>
        </LayoutGroup>

        {/* Zone 3: Primary CTA + Animated Mobile Toggle */}
        <div className="flex items-center gap-3 shrink-0">
          <motion.a
            href="/appointment"
            aria-current={isAppointmentActive ? 'page' : undefined}
            onClick={(e) => {
              e.preventDefault();
              handleLinkClick('/appointment');
            }}
            whileTap={reducedMotion ? undefined : { scale: 0.96 }}
            transition={{ duration: 0.14, ease: EASE_PREMIUM }}
            className={`group hidden sm:inline-flex items-center justify-center rounded-lg px-4 py-2 text-sm font-semibold text-white whitespace-nowrap shrink-0 transition-all duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] hover:-translate-y-[2px] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#2563EB] ${
              isAppointmentActive
                ? 'bg-[#1D4ED8] ring-2 ring-[#93C5FD] ring-offset-2 shadow-[0_8px_22px_rgba(37,99,235,0.34)]'
                : 'bg-[#2563EB] shadow-[0_4px_14px_rgba(37,99,235,0.22)] hover:bg-[#1D4ED8] hover:shadow-[0_10px_24px_rgba(37,99,235,0.32)]'
            }`}
          >
            <span className="transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:-translate-y-[1px]">
              Book Consultation
            </span>
          </motion.a>

          <motion.button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            aria-controls="callora-mobile-menu"
            whileTap={reducedMotion ? undefined : { scale: 0.93 }}
            transition={{ duration: 0.12 }}
            className="inline-flex md:hidden h-10 w-10 items-center justify-center rounded-lg border border-[#E2E8F0] bg-white/90 text-[#0F172A] transition-colors duration-200 hover:border-[#93C5FD] hover:bg-[#EFF6FF]/60 focus-visible:outline-2 focus-visible:outline-[#2563EB]"
          >
            <span className="relative flex h-4 w-5 flex-col items-center justify-between" aria-hidden="true">
              <motion.span
                animate={
                  mobileOpen
                    ? { y: 7, rotate: 45 }
                    : { y: 0, rotate: 0 }
                }
                transition={reducedMotion ? { duration: 0 } : { duration: 0.26, ease: EASE_PREMIUM }}
                className="block h-[2px] w-5 origin-center rounded-full bg-current"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { opacity: 0, scaleX: 0 }
                    : { opacity: 1, scaleX: 1 }
                }
                transition={reducedMotion ? { duration: 0 } : { duration: 0.18, ease: EASE_PREMIUM }}
                className="block h-[2px] w-5 origin-center rounded-full bg-current"
              />
              <motion.span
                animate={
                  mobileOpen
                    ? { y: -7, rotate: -45 }
                    : { y: 0, rotate: 0 }
                }
                transition={reducedMotion ? { duration: 0 } : { duration: 0.26, ease: EASE_PREMIUM }}
                className="block h-[2px] w-5 origin-center rounded-full bg-current"
              />
            </span>
          </motion.button>
        </div>
      </div>

      {/* Animated Mobile Menu Drawer + Scrim */}
      <AnimatePresence>
        {mobileOpen && (
          <>
            <motion.div
              key="mobile-backdrop"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              transition={reducedMotion ? { duration: 0 } : { duration: 0.22 }}
              onClick={() => setMobileOpen(false)}
              aria-hidden="true"
              className="fixed inset-x-0 top-full h-screen bg-slate-900/20 backdrop-blur-[2px] md:hidden"
            />

            <motion.div
              id="callora-mobile-menu"
              key="mobile-drawer"
              initial={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              animate={reducedMotion ? { opacity: 1 } : { opacity: 1, y: 0 }}
              exit={reducedMotion ? { opacity: 0 } : { opacity: 0, y: -10 }}
              transition={reducedMotion ? { duration: 0.05 } : { duration: 0.26, ease: EASE_PREMIUM }}
              className="relative md:hidden max-h-[calc(100dvh-4rem)] overflow-y-auto border-t border-[#E2E8F0] bg-white/95 backdrop-blur-xl px-6 py-5 shadow-[0_20px_48px_rgba(15,23,42,0.12)]"
            >
              <motion.nav
                aria-label="Mobile navigation"
                variants={reducedMotion ? undefined : mobileListVariants}
                initial="hidden"
                animate="visible"
                exit="exit"
                className="flex flex-col gap-1.5"
              >
                <motion.a
                  variants={reducedMotion ? undefined : mobileItemVariants}
                  href="/"
                  aria-current={currentPath === '/' ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/');
                  }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                    currentPath === '/'
                      ? 'bg-[#EFF6FF] font-semibold text-[#2563EB]'
                      : 'text-[#0F172A] hover:bg-[#F8FBFF] hover:text-[#2563EB]'
                  }`}
                >
                  <span>Home</span>
                  {currentPath === '/' && (
                    <span className="h-2 w-2 rounded-full bg-[#2563EB]" />
                  )}
                </motion.a>

                {NAV_LINKS.map((link) => {
                  const isActive = isRouteActive(link.path);
                  if (link.path === '/services') {
                    return (
                      <motion.div
                        key={link.path}
                        variants={reducedMotion ? undefined : mobileItemVariants}
                        className="flex flex-col gap-1"
                      >
                        <div className="flex items-center justify-between gap-2">
                          <a
                            href={link.path}
                            aria-current={isActive ? 'page' : undefined}
                            onClick={(e) => {
                              e.preventDefault();
                              handleLinkClick(link.path);
                            }}
                            className={`flex-1 rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                              isActive
                                ? 'bg-[#EFF6FF] font-semibold text-[#2563EB]'
                                : 'text-[#0F172A] hover:bg-[#F8FBFF] hover:text-[#2563EB]'
                            }`}
                          >
                            Services (7)
                          </a>
                          <button
                            type="button"
                            onClick={() => setMobileServicesOpen((prev) => !prev)}
                            aria-expanded={mobileServicesOpen}
                            aria-label="Toggle services list"
                            className="rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] p-2.5 text-[#475569] hover:text-[#2563EB]"
                          >
                            <ChevronDown
                              className={`h-4 w-4 transition-transform duration-200 ${
                                mobileServicesOpen ? 'rotate-180 text-[#2563EB]' : ''
                              }`}
                            />
                          </button>
                        </div>

                        {mobileServicesOpen && (
                          <div className="ml-3 flex flex-col gap-1 border-l-2 border-[#DBEAFE] pl-3 py-1">
                            {CALLORA_SERVICES.map((svc) => (
                              <a
                                key={svc.id}
                                href={`/services/${svc.slug}`}
                                onClick={(e) => {
                                  e.preventDefault();
                                  handleLinkClick(`/services/${svc.slug}`);
                                }}
                                className={`flex items-center justify-between rounded-lg px-2.5 py-1.5 text-xs font-semibold transition-colors ${
                                  currentPath === `/services/${svc.slug}`
                                    ? 'bg-[#EFF6FF] text-[#2563EB]'
                                    : svc.isPrimary
                                      ? 'text-[#2563EB] bg-[#F8FBFF]'
                                      : 'text-[#475569] hover:bg-[#F8FBFF] hover:text-[#0F172A]'
                                }`}
                              >
                                <span>
                                  {svc.index}. {svc.title}
                                </span>
                                {svc.isPrimary && (
                                  <span className="rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[10px] text-[#2563EB]">
                                    Primary
                                  </span>
                                )}
                              </a>
                            ))}
                          </div>
                        )}
                      </motion.div>
                    );
                  }

                  return (
                    <motion.a
                      key={link.path}
                      variants={reducedMotion ? undefined : mobileItemVariants}
                      href={link.path}
                      aria-current={isActive ? 'page' : undefined}
                      onClick={(e) => {
                        e.preventDefault();
                        handleLinkClick(link.path);
                      }}
                      whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                      className={`flex items-center justify-between rounded-xl px-3.5 py-2.5 text-base font-medium transition-colors ${
                        isActive
                          ? 'bg-[#EFF6FF] font-semibold text-[#2563EB]'
                          : 'text-[#0F172A] hover:bg-[#F8FBFF] hover:text-[#2563EB]'
                      }`}
                    >
                      <span>{link.label}</span>
                      {isActive && <span className="h-2 w-2 rounded-full bg-[#2563EB]" />}
                    </motion.a>
                  );
                })}

                <motion.a
                  variants={reducedMotion ? undefined : mobileItemVariants}
                  href="/appointment"
                  aria-current={isAppointmentActive ? 'page' : undefined}
                  onClick={(e) => {
                    e.preventDefault();
                    handleLinkClick('/appointment');
                  }}
                  whileTap={reducedMotion ? undefined : { scale: 0.98 }}
                  className="mt-3 inline-flex items-center justify-center rounded-xl bg-[#2563EB] px-4 py-3 text-sm font-semibold text-white shadow-[0_8px_20px_rgba(37,99,235,0.24)] transition-colors hover:bg-[#1D4ED8]"
                >
                  Book Consultation
                </motion.a>
              </motion.nav>
            </motion.div>
          </>
        )}
      </AnimatePresence>
    </header>
  );
}
