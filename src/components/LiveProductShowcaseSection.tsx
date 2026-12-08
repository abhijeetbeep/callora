import { useEffect, useRef, useState } from 'react';
import { ArrowRight, ExternalLink, MonitorPlay } from 'lucide-react';
import { motion, useReducedMotion } from 'motion/react';
import {
  IN_DEVELOPMENT_PRODUCTS,
  SHOWCASE_DEMOS,
  ShowcaseDemo,
} from '../data/showcaseData';

interface LiveProductShowcaseSectionProps {
  compactHeader?: boolean;
  onNavigate?: (path: string) => void;
}

const EASE_PREMIUM = [0.22, 1, 0.36, 1] as const;

const CRM_LANES = [
  { name: 'New', deals: [{ title: 'Bella Casa', val: '€12k', color: '#94A3B8' }] },
  { name: 'Qualified', deals: [{ title: 'Alpine Sports', val: '€31k', color: '#1D4F91' }] },
  {
    name: 'Proposal',
    deals: [
      { title: 'GreenVolt', val: '€112k', color: '#6D5BD0' },
      { title: 'Nordwind', val: '€49k', color: '#6D5BD0' },
    ],
  },
  { name: 'Negotiation', deals: [{ title: 'MedLine', val: '€86k', color: '#E9A23B' }] },
];

export function LiveProductShowcaseSection({
  compactHeader = false,
  onNavigate,
}: LiveProductShowcaseSectionProps) {
  const [selectedKey, setSelectedKey] = useState<ShowcaseDemo['key']>('crm');
  const [viewerVisible, setViewerVisible] = useState(false);
  const [showHint, setShowHint] = useState(true);
  const viewerRef = useRef<HTMLDivElement>(null);
  const reducedMotion = Boolean(useReducedMotion());

  const activeDemo =
    SHOWCASE_DEMOS.find((d) => d.key === selectedKey) ?? SHOWCASE_DEMOS[0];

  useEffect(() => {
    const el = viewerRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setViewerVisible(true);
      return;
    }
    const obs = new IntersectionObserver(
      (entries) => {
        if (entries.some((e) => e.isIntersecting)) {
          setViewerVisible(true);
          obs.disconnect();
        }
      },
      { rootMargin: '250px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  useEffect(() => {
    if (!viewerVisible) return;
    const timer = window.setTimeout(() => setShowHint(false), 5000);
    return () => window.clearTimeout(timer);
  }, [viewerVisible, selectedKey]);

  const handleSelectDemo = (key: ShowcaseDemo['key'], scrollToViewer = false) => {
    setSelectedKey(key);
    setViewerVisible(true);
    setShowHint(true);
    if (scrollToViewer && viewerRef.current) {
      viewerRef.current.scrollIntoView({
        behavior: reducedMotion ? 'auto' : 'smooth',
        block: 'center',
      });
    }
  };

  return (
    <div className="space-y-16 sm:space-y-20">
      {/* 1. Interactive Browser-Frame Live Product Viewer */}
      <div className="space-y-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
          <div className="max-w-3xl space-y-2">
            <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
              LIVE INTERACTIVE SOFTWARE DEMOS
            </p>
            <h2
              className="font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              {compactHeader
                ? 'Seven Working Business Platforms. Try Them Live.'
                : 'Business Software Built to Be Used.'}
            </h2>
            <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
              Callora designs and builds CRMs, learning platforms, online stores, booking engines, SaaS consoles, property portals, and ERPs. Every demo below runs live sample data locally in your browser.
            </p>
          </div>

          {onNavigate && (
            <button
              type="button"
              onClick={() => onNavigate('/showcase')}
              className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
            >
              <MonitorPlay className="h-4 w-4" />
              <span>Dedicated Showcase View</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          )}
        </div>

        {/* Product Switcher Tabs */}
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div
            role="tablist"
            aria-label="Choose a live product demo"
            className="inline-flex max-w-full overflow-x-auto rounded-full border border-[#E2E8F0] bg-[#F1F5F9] p-1 gap-1"
          >
            {SHOWCASE_DEMOS.map((demo) => {
              const isSelected = demo.key === selectedKey;
              return (
                <button
                  key={demo.key}
                  type="button"
                  role="tab"
                  aria-selected={isSelected}
                  onClick={() => handleSelectDemo(demo.key)}
                  className={`inline-flex items-center gap-2 rounded-full px-3.5 py-1.5 text-xs sm:text-sm font-semibold whitespace-nowrap transition-all duration-150 ${
                    isSelected
                      ? 'bg-white text-[#0F172A] shadow-sm'
                      : 'text-[#475569] hover:text-[#0F172A]'
                  }`}
                >
                  <span
                    aria-hidden="true"
                    className="h-2 w-2 rounded-full shrink-0"
                    style={{ backgroundColor: demo.dotColor }}
                  />
                  <span>{demo.tabLabel}</span>
                </button>
              );
            })}
          </div>

          <span className="text-xs text-[#64748B]">
            Sample data saved in browser · Includes Reset Demo inside each app
          </span>
        </div>

        {/* Browser Window Frame */}
        <div
          ref={viewerRef}
          className="overflow-hidden rounded-2xl border border-[#CBD5E1] bg-white shadow-[0_28px_72px_rgba(15,23,42,0.12)]"
        >
          <div className="flex h-10 items-center justify-between gap-3 border-b border-[#E2E8F0] bg-[#F1F5F9] px-4">
            <div className="flex items-center gap-1.5 shrink-0" aria-hidden="true">
              <span className="h-2.5 w-2.5 rounded-full bg-[#FF5F57]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#FEBC2E]" />
              <span className="h-2.5 w-2.5 rounded-full bg-[#28C840]" />
            </div>

            <div className="mx-auto flex h-6 max-w-[60%] min-w-[160px] items-center justify-center rounded-md border border-[#E2E8F0] bg-white px-3 text-xs font-medium text-[#475569] truncate">
              callora · {activeDemo.title}
            </div>

            <a
              href={activeDemo.demoPath}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-1 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
            >
              <span className="hidden sm:inline">Open full screen</span>
              <ExternalLink className="h-3.5 w-3.5" />
            </a>
          </div>

          <div className="relative h-[min(66vh,580px)] w-full bg-[#F8FBFF]">
            {viewerVisible ? (
              <iframe
                key={activeDemo.key}
                src={activeDemo.demoPath}
                title={`${activeDemo.title} — Live interactive Callora demo`}
                loading="lazy"
                className="h-full w-full border-0 bg-white"
              />
            ) : (
              <div className="flex h-full w-full items-center justify-center text-sm font-medium text-[#475569]">
                Preparing {activeDemo.title} interactive workspace...
              </div>
            )}

            <div
              aria-hidden="true"
              className={`pointer-events-none absolute bottom-4 left-1/2 -translate-x-1/2 rounded-full bg-[#0F172A]/85 px-4 py-1.5 text-xs font-medium text-white backdrop-blur-sm transition-opacity duration-500 ${
                showHint ? 'opacity-100' : 'opacity-0'
              }`}
            >
              This is a live working demo, not a screenshot. Click around.
            </div>
          </div>
        </div>

        {/* Live Caption Bar */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-3 rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] px-5 py-3.5">
          <p className="text-xs sm:text-sm text-[#475569]">
            <span className="font-bold text-[#0F172A]">{activeDemo.title}.</span>{' '}
            {activeDemo.description}
          </p>
          <a
            href={activeDemo.demoPath}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap shrink-0"
          >
            <span>Open {activeDemo.tabLabel} Demo</span>
            <ExternalLink className="h-3.5 w-3.5" />
          </a>
        </div>
      </div>

      {/* 2. Seven Products. Seven Identities. Bento Showcase */}
      <div className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            BESPOKE PRODUCT IDENTITIES
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Seven Products. Seven Identities.
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
            Each demo is designed for its own users and domain—with real create, edit, approve, book, checkout, and export workflows. Click any card to preview or launch full screen.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2 lg:grid-cols-6">
          {/* Tile 1: Meridian CRM (4 cols) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.4, ease: EASE_PREMIUM }}
            className="lg:col-span-4 flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#0B1B33] text-[#E6ECF5] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="p-6 sm:p-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-2xl font-bold">Meridian CRM</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('crm', true)}
                  className="text-xs font-semibold text-[#E9A23B] hover:underline"
                >
                  Preview Live
                </button>
              </div>
              <p className="text-sm text-[#CBD5E1] max-w-md">
                Pipeline, forecasting, and customer timelines for B2B sales teams.
              </p>
              <a
                href="/showcase/crm/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#E9A23B] hover:underline"
              >
                <span>Open the CRM</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
            <div className="px-6 sm:px-7 pt-2">
              <div className="grid grid-cols-2 sm:grid-cols-4 gap-2.5">
                {CRM_LANES.map((lane) => (
                  <div
                    key={lane.name}
                    className="rounded-t-xl bg-[#13294B] p-2.5 space-y-1.5 min-h-[120px]"
                  >
                    <p className="text-[11px] font-medium text-slate-300">{lane.name}</p>
                    {lane.deals.map((deal) => (
                      <div
                        key={deal.title}
                        className="rounded-md bg-white p-2 text-[11px] text-[#0F1B2D]"
                      >
                        <p className="font-semibold truncate">{deal.title}</p>
                        <p className="text-[#475569]">{deal.val}</p>
                        <span
                          className="mt-1 block h-[3px] rounded-full"
                          style={{ backgroundColor: deal.color }}
                        />
                      </div>
                    ))}
                  </div>
                ))}
              </div>
            </div>
          </motion.div>

          {/* Tile 2: Lumen LMS (2 cols, 2 rows on lg) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.42, ease: EASE_PREMIUM }}
            className="lg:col-span-2 lg:row-span-2 flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#EADFD0] bg-[#FBF6EE] text-[#2B211A] p-6 sm:p-7 transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-2xl font-semibold">Lumen Learning</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('lms', true)}
                  className="text-xs font-semibold text-[#C8553D] hover:underline"
                >
                  Preview
                </button>
              </div>
              <p className="text-sm text-[#5C4B3E]">
                Courses, video lessons, graded quizzes, and certificates with instructor analytics.
              </p>
              <a
                href="/showcase/lms/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#C8553D] hover:underline"
              >
                <span>Start learning</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-6 overflow-hidden rounded-2xl bg-white shadow-[0_12px_32px_rgba(43,33,26,0.1)]">
              <img
                src="/src/assets/images/services/staff-augmentation-hero.jpg"
                alt="Lumen learning workspace preview"
                loading="lazy"
                className="h-40 w-full object-cover"
              />
              <div className="p-3.5 text-xs space-y-1.5">
                <p className="font-bold text-[#2B211A]">Modern Web Development</p>
                <p className="text-[#6B5A4D]">Lesson 5 of 9 · Flexbox in practice</p>
                <div className="h-1.5 w-full rounded-full bg-[#EADFD0] overflow-hidden">
                  <span className="block h-full w-[64%] rounded-full bg-[#C8553D]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tile 3: Maison Nord (2 cols, 2 rows on lg) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.44, ease: EASE_PREMIUM }}
            className="lg:col-span-2 lg:row-span-2 flex flex-col justify-between overflow-hidden rounded-[24px] border border-[#E5DEC9] bg-[#F6F2EC] text-[#151413] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="p-6 sm:p-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-2xl font-normal">Maison Nord</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('shop', true)}
                  className="text-xs font-semibold text-[#151413] hover:underline"
                >
                  Preview
                </button>
              </div>
              <p className="text-sm text-[#4A4640]">
                A premium storefront with variants, wishlist, checkout, and order tracking.
              </p>
              <a
                href="/showcase/shop/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-xs font-semibold uppercase tracking-widest text-[#151413] border-b border-[#151413] pb-0.5"
              >
                <span>Shop the demo</span>
                <ExternalLink className="h-3 w-3" />
              </a>
            </div>
            <div className="mt-4 aspect-[4/3] w-full overflow-hidden">
              <img
                src="/src/assets/images/services/digital-solutions-hero.jpg"
                alt="Maison Nord curated storefront aesthetic"
                loading="lazy"
                className="h-full w-full object-cover"
              />
            </div>
          </motion.div>

          {/* Tile 4: Calm Booking (2 cols) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.46, ease: EASE_PREMIUM }}
            className="lg:col-span-2 flex flex-col justify-between rounded-[24px] border border-[#E2E8F0] bg-white p-6 sm:p-7 text-[#0F172A] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-2xl font-bold">Calm</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('booking', true)}
                  className="text-xs font-semibold text-[#2F6F55] hover:underline"
                >
                  Preview
                </button>
              </div>
              <p className="text-sm text-[#475569]">
                Appointment booking with live availability, rescheduling, and studio schedule.
              </p>
              <a
                href="/showcase/booking/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#2F6F55] hover:underline"
              >
                <span>Book a visit</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-medium">
              {[1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11, 12, 13, 14].map((d) => (
                <span
                  key={d}
                  className={`flex aspect-square items-center justify-center rounded-full ${
                    d === 5
                      ? 'bg-[#2F6F55] text-white font-bold'
                      : [1, 2, 7, 14].includes(d)
                        ? 'text-[#CBD5E1]'
                        : 'text-[#0F172A]'
                  }`}
                >
                  {d}
                </span>
              ))}
            </div>
          </motion.div>

          {/* Tile 5: Stratus Console (2 cols) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.48, ease: EASE_PREMIUM }}
            className="lg:col-span-2 flex flex-col justify-between rounded-[24px] bg-[#0F172A] p-6 sm:p-7 text-[#F8FAFC] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-2xl font-bold">Stratus Console</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('saas-admin', true)}
                  className="text-xs font-semibold text-[#818CF8] hover:underline"
                >
                  Preview
                </button>
              </div>
              <p className="text-sm text-slate-300">
                Multi-tenant admin: organizations, roles, billing, usage, and audit logs.
              </p>
              <a
                href="/showcase/saas-admin/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#818CF8] hover:underline"
              >
                <span>Open the console</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-5 space-y-3 text-xs text-slate-300">
              <div>
                <div className="flex justify-between">
                  <span>Seats · 7 of 250</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-slate-700 overflow-hidden">
                  <span className="block h-full w-[16%] rounded-full bg-[#6366F1]" />
                </div>
              </div>
              <div>
                <div className="flex justify-between">
                  <span>API calls · 3.1M of 5M</span>
                </div>
                <div className="mt-1.5 h-1.5 rounded-full bg-slate-700 overflow-hidden">
                  <span className="block h-full w-[62%] rounded-full bg-[#6366F1]" />
                </div>
              </div>
            </div>
          </motion.div>

          {/* Tile 6: Aurelia Estates (4 cols) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.5, ease: EASE_PREMIUM }}
            className="lg:col-span-4 relative min-h-[300px] flex flex-col justify-between overflow-hidden rounded-[24px] bg-[#1E3A34] text-white transition-transform duration-300 hover:scale-[1.01]"
          >
            <img
              src="/src/assets/images/project_growth_analytics_1795775465658.jpg"
              alt="Aurelia Estates architectural portal preview"
              loading="lazy"
              className="absolute inset-0 h-full w-full object-cover opacity-55"
            />
            <div
              aria-hidden="true"
              className="absolute inset-0 bg-gradient-to-t from-[#14201C]/85 via-[#14201C]/50 to-[#14201C]/65"
            />
            <div className="relative z-10 p-6 sm:p-7 space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-serif text-2xl sm:text-3xl font-medium">Aurelia Estates</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('realestate', true)}
                  className="text-xs font-semibold text-[#E9D6B0] hover:underline"
                >
                  Preview Live
                </button>
              </div>
              <p className="text-sm text-slate-200 max-w-md">
                A property portal with map search, galleries, saved homes, mortgage calculator, and viewing requests.
              </p>
              <a
                href="/showcase/realestate/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#E9D6B0] hover:underline"
              >
                <span>Find a home</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>
          </motion.div>

          {/* Tile 7: Ledger ERP (2 cols) */}
          <motion.div
            initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, amount: 0.12 }}
            transition={{ duration: reducedMotion ? 0.1 : 0.52, ease: EASE_PREMIUM }}
            className="lg:col-span-2 flex flex-col justify-between rounded-[24px] border border-[#E2E8F0] bg-[#F2F4F8] p-6 sm:p-7 text-[#0F172A] transition-transform duration-300 hover:scale-[1.01]"
          >
            <div className="space-y-2">
              <div className="flex items-center justify-between gap-2">
                <h4 className="font-display text-2xl font-bold">Ledger ERP</h4>
                <button
                  type="button"
                  onClick={() => handleSelectDemo('erp', true)}
                  className="text-xs font-semibold text-[#2563EB] hover:underline"
                >
                  Preview
                </button>
              </div>
              <p className="text-sm text-[#475569]">
                Inventory, procurement approvals, sales, finance, and HR in one place.
              </p>
              <a
                href="/showcase/erp/index.html"
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-1.5 pt-1 text-sm font-semibold text-[#2563EB] hover:underline"
              >
                <span>Open the ERP</span>
                <ExternalLink className="h-3.5 w-3.5" />
              </a>
            </div>

            <div className="mt-5 overflow-hidden rounded-xl border border-[#E2E8F0] bg-white text-[11px]">
              <div className="grid grid-cols-3 bg-[#F8FAFC] px-3 py-2 font-semibold text-[#475569] border-b border-[#E2E8F0]">
                <span>Purchase order</span>
                <span>Total</span>
                <span>Status</span>
              </div>
              <div className="grid grid-cols-3 px-3 py-2 border-b border-[#F1F5F9]">
                <span className="truncate font-medium">PO-2041 Tech</span>
                <span>€6,400</span>
                <span className="font-semibold text-[#C93400]">Pending</span>
              </div>
              <div className="grid grid-cols-3 px-3 py-2">
                <span className="truncate font-medium">PO-2040 Baltic</span>
                <span>€8,840</span>
                <span className="font-semibold text-[#15803D]">Approved</span>
              </div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* 3. Products We're Building (CALFIT & DocuSense) */}
      <div className="space-y-6">
        <div className="max-w-2xl space-y-2">
          <p className="text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
            PROPRIETARY SOFTWARE LABS
          </p>
          <h3 className="font-display text-2xl sm:text-3xl font-extrabold tracking-tight text-[#0F172A]">
            Products We&apos;re Building.
          </h3>
          <p className="text-sm sm:text-base leading-relaxed text-[#475569]">
            Alongside client delivery and augmentation, we build and operate our own software products.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-2">
          {IN_DEVELOPMENT_PRODUCTS.map((prod) => {
            const isDark = prod.theme === 'dark';
            return (
              <motion.article
                key={prod.id}
                initial={reducedMotion ? { opacity: 1 } : { opacity: 0, y: 16 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.15 }}
                transition={{ duration: reducedMotion ? 0.1 : 0.45, ease: EASE_PREMIUM }}
                className={`flex flex-col justify-between rounded-[26px] p-7 sm:p-9 ${
                  isDark
                    ? 'bg-gradient-to-br from-[#0F172A] via-[#1E293B] to-[#0F172A] text-white shadow-[0_20px_54px_rgba(15,23,42,0.16)]'
                    : 'border border-[#DBEAFE] bg-[#EFF6FF] text-[#0B1F44]'
                }`}
              >
                <div>
                  <span
                    className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold ${
                      isDark
                        ? 'bg-[#FFD60A]/15 text-[#FFD60A]'
                        : 'bg-[#DBEAFE] text-[#1D4ED8]'
                    }`}
                  >
                    {prod.status}
                  </span>

                  <h4 className="mt-5 font-display text-3xl sm:text-4xl font-extrabold tracking-tight">
                    {prod.namePrefix}
                    <span className={isDark ? 'text-[#FFD60A]' : 'text-[#2563EB]'}>
                      {prod.nameHighlight}
                    </span>
                  </h4>

                  <p
                    className={`mt-3 text-sm sm:text-base leading-relaxed ${
                      isDark ? 'text-slate-300' : 'text-[#334155]'
                    }`}
                  >
                    {prod.summary}
                  </p>

                  <ul className="mt-6 grid grid-cols-1 sm:grid-cols-2 gap-x-5 gap-y-2.5 text-xs sm:text-sm">
                    {prod.features.map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <span
                          className={`mt-1.5 h-1.5 w-1.5 rounded-full shrink-0 ${
                            isDark ? 'bg-[#FFD60A]' : 'bg-[#2563EB]'
                          }`}
                        />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                <p
                  className={`mt-7 border-t pt-4 font-mono text-xs ${
                    isDark
                      ? 'border-white/10 text-slate-400'
                      : 'border-[#BFDBFE] text-[#475569]'
                  }`}
                >
                  {prod.stack}
                </p>
              </motion.article>
            );
          })}
        </div>
      </div>
    </div>
  );
}
