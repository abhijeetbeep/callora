import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowRight, CheckCircle2, RotateCcw, Sparkles, Activity } from 'lucide-react';
import {
  CALLORA_PROJECTS,
  CALLORA_SERVICES,
  HERO_NODES,
  PROCESS_STAGES,
  ProjectItem,
  TECH_ECOSYSTEM_NODES,
} from '../data/calloraData';
import { CalloraWorldCanvas, WorldInteractionEvent } from '../three/CalloraWorldCanvas';
import { CHAPTER_PRESETS, ChapterId, interpolateSceneByScroll } from '../utils/sceneMath';
import { DimensionalProjectCard } from '../components/DimensionalProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { LiveProductShowcaseSection } from '../components/LiveProductShowcaseSection';

gsap.registerPlugin(ScrollTrigger);

interface HomePageProps {
  onNavigate: (path: string) => void;
}

export function HomePage({ onNavigate }: HomePageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const scrollProgressRef = useRef<number>(0);

  const [activeChapter, setActiveChapter] = useState<ChapterId>('hero');
  const [selectedHeroNodeId, setSelectedHeroNodeId] = useState<string>(HERO_NODES[0].id);
  const [focusedServiceIndex, setFocusedServiceIndex] = useState<number | null>(null);
  const [activeProcessIndex, setActiveProcessIndex] = useState<number>(0);
  const [activeTechIndex, setActiveTechIndex] = useState<number>(0);
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [selectedProjectOrigin, setSelectedProjectOrigin] = useState<DOMRect | null>(null);
  const [reducedMotion, setReducedMotion] = useState(false);

  const [telemetrySummary, setTelemetrySummary] = useState<{
    sla: string;
    automation: string;
    uptime: string;
  }>({
    sla: '96.4%',
    automation: '3,840 tasks/hr',
    uptime: '99.95%',
  });

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);
    return () => mq.removeEventListener('change', onChange);
  }, []);

  useEffect(() => {
    let active = true;
    fetch('/api/telemetry')
      .then((r) => (r.ok ? r.json() : null))
      .then((data) => {
        if (!active || !data?.pillars) return;
        const bpo = data.pillars.find((p: { id: string }) => p.id === 'bpo');
        const ai = data.pillars.find((p: { id: string }) => p.id === 'ai');
        const dig = data.pillars.find((p: { id: string }) => p.id === 'digital');
        setTelemetrySummary({
          sla: bpo ? `${bpo.score}%` : '96.4%',
          automation: ai ? `${ai.throughput.toLocaleString()} ${ai.unit}` : '3,840 tasks/hr',
          uptime: dig ? `${dig.score}%` : '99.95%',
        });
      })
      .catch(() => {
        // Keep initial defaults if offline
      });
    return () => {
      active = false;
    };
  }, []);

  useEffect(() => {
    const root = containerRef.current;
    if (!root) return;

    const ctx = gsap.context(() => {
      ScrollTrigger.create({
        trigger: root,
        start: 'top top',
        end: 'bottom bottom',
        scrub: 0.4,
        onUpdate: (self) => {
          scrollProgressRef.current = self.progress;
          const nextState = interpolateSceneByScroll(self.progress);
          setActiveChapter((prev) => (prev === nextState.activeChapter ? prev : nextState.activeChapter));
        },
      });
    }, root);

    return () => {
      ctx.revert();
    };
  }, []);

  useEffect(() => {
    document.body.dataset.activeChapter = activeChapter;
  }, [activeChapter]);

  const handle3DSelect = (ev: WorldInteractionEvent) => {
    if (ev.kind === 'hero') {
      setSelectedHeroNodeId(ev.id);
    } else if (ev.kind === 'service' && typeof ev.index === 'number') {
      setFocusedServiceIndex(ev.index);
    } else if (ev.kind === 'process' && typeof ev.index === 'number') {
      setActiveProcessIndex(ev.index);
    } else if (ev.kind === 'tech' && typeof ev.index === 'number') {
      setActiveTechIndex(ev.index);
    }
  };

  const scrollToSection = (id: ChapterId) => {
    const el = document.getElementById(`chapter-${id}`);
    el?.scrollIntoView({ behavior: reducedMotion ? 'auto' : 'smooth' });
  };

  const activeHeroNode = HERO_NODES.find((n) => n.id === selectedHeroNodeId) ?? HERO_NODES[0];
  const focusedService =
    focusedServiceIndex !== null ? CALLORA_SERVICES[focusedServiceIndex] : null;
  const activeStage = PROCESS_STAGES[activeProcessIndex] ?? PROCESS_STAGES[0];
  const activeTech = TECH_ECOSYSTEM_NODES[activeTechIndex] ?? TECH_ECOSYSTEM_NODES[0];

  return (
    <div ref={containerRef} className="relative min-h-screen bg-transparent">
      {/* Persistent Continuous 3D World */}
      <CalloraWorldCanvas
        scrollProgressRef={scrollProgressRef}
        focusedServiceIndex={focusedServiceIndex}
        activeProcessIndex={activeProcessIndex}
        activeTechIndex={activeTechIndex}
        onSelectObject={handle3DSelect}
        reducedMotion={reducedMotion}
      />

      {/* Side Chapter Progress Rail (Desktop) */}
      <aside
        aria-label="Scroll chapter navigation"
        className="fixed right-5 top-1/2 z-30 hidden xl:flex -translate-y-1/2 flex-col items-end gap-2.5 rounded-2xl border border-[#E2E8F0] bg-white/90 px-3 py-3.5 shadow-[0_8px_28px_rgba(15,23,42,0.06)]"
      >
        {CHAPTER_PRESETS.map((ch, idx) => {
          const isCurrent = activeChapter === ch.id;
          return (
            <button
              key={ch.id}
              type="button"
              onClick={() => scrollToSection(ch.id)}
              className="group flex items-center gap-2.5 text-right focus-visible:outline-2 focus-visible:outline-[#2563EB] rounded"
            >
              <span
                className={`text-[11px] font-semibold transition-colors ${
                  isCurrent
                    ? 'text-[#2563EB]'
                    : 'text-[#64748B] group-hover:text-[#0F172A]'
                }`}
              >
                0{idx + 1} · {ch.label}
              </span>
              <span
                className={`h-2 rounded-full transition-all duration-200 ${
                  isCurrent ? 'w-5 bg-[#2563EB]' : 'w-2 bg-[#CBD5E1] group-hover:bg-[#3B82F6]'
                }`}
              />
            </button>
          );
        })}
      </aside>

      {/* Main Scroll Journey Overlay (pointer-events-none wrapper so 3D canvas stays interactive in open air) */}
      <main className="relative z-10 pointer-events-none">
        {/* CHAPTER 1: INTERACTIVE 3D HERO */}
        <section
          id="chapter-hero"
          className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-4 sm:px-6 pt-20 sm:pt-24 pb-24 sm:pb-16"
        >
          {/* Mobile unobstructed 3D sphere stage */}
          <div className="flex lg:hidden h-[220px] w-full items-end justify-center pb-3">
            <span className="pointer-events-auto rounded-lg border border-[#E2E8F0] bg-white/90 px-3 py-1 text-[11px] font-medium text-[#475569]">
              Tap 3D nodes or scroll to explore
            </span>
          </div>

          <div className="grid grid-cols-1 items-center gap-12 lg:grid-cols-12">
            <div className="pointer-events-auto lg:col-span-6 space-y-5 sm:space-y-6 rounded-3xl border border-[#E2E8F0] bg-white/92 p-6 sm:p-9 shadow-[0_20px_60px_rgba(15,23,42,0.06)]">
              <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                CALLORA · INTELLIGENT OPERATIONS
              </p>

              <h1
                className="font-display font-extrabold tracking-tight text-[#0F172A]"
                style={{ fontSize: 'clamp(2.15rem, 4.2vw, 3.85rem)', lineHeight: 1.08, textWrap: 'balance' }}
              >
                Smarter Business.
                <br />
                <span className="text-[#2563EB]">Better Operations.</span>
              </h1>

              <p className="max-w-xl text-sm sm:text-lg leading-relaxed text-[#475569]">
                Empowering businesses with staff augmentation, AI-powered automation, intelligent operations, and innovative digital technology.
              </p>

              <div className="flex flex-wrap items-center gap-3 pt-1">
                <button
                  type="button"
                  onClick={() => onNavigate('/appointment')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-5 sm:px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.28)] transition-transform duration-150 hover:bg-[#1D4ED8] active:scale-[0.98]"
                >
                  <span>Let&apos;s Build Together</span>
                  <ArrowRight className="h-4 w-4" />
                </button>
                <button
                  type="button"
                  onClick={() => scrollToSection('services')}
                  className="inline-flex items-center gap-2 rounded-xl border border-[#CBD5E1] bg-white px-5 sm:px-6 py-3 text-sm font-semibold text-[#0F172A] transition-colors hover:border-[#3B82F6] hover:bg-[#EFF6FF]"
                >
                  <span>Explore Our Services</span>
                </button>
              </div>

              {/* Interactive Hero Node Inspector */}
              <div className="border-t border-[#E2E8F0] pt-5 space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-2">
                  <span className="text-xs font-semibold text-[#475569]">
                    Inspect 3D Ecosystem Nodes
                  </span>
                  <div className="flex flex-wrap gap-1.5">
                    {HERO_NODES.map((hn) => (
                      <button
                        key={hn.id}
                        type="button"
                        onClick={() => setSelectedHeroNodeId(hn.id)}
                        className={`rounded-lg px-2.5 py-1 text-xs font-semibold transition-colors ${
                          selectedHeroNodeId === hn.id
                            ? 'bg-[#EFF6FF] text-[#2563EB] border border-[#93C5FD]'
                            : 'bg-[#F8FBFF] text-[#475569] border border-[#E2E8F0] hover:text-[#0F172A]'
                        }`}
                      >
                        {hn.label}
                      </button>
                    ))}
                  </div>
                </div>

                <div className="rounded-xl border border-[#DBEAFE] bg-[#F8FBFF] p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-3">
                  <div>
                    <p className="text-xs font-semibold text-[#2563EB] tabular-nums">
                      {activeHeroNode.label} · {activeHeroNode.metric}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {activeHeroNode.summary}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={() => onNavigate(`/services/${activeHeroNode.serviceSlug}`)}
                    className="shrink-0 text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
                  >
                    View Service →
                  </button>
                </div>
              </div>
            </div>

            {/* Right 6 columns remain open so the 3D optical sphere is unobstructed & clickable */}
            <div className="hidden lg:flex lg:col-span-6 items-end justify-end h-[460px]">
              <p className="pointer-events-auto rounded-xl border border-[#E2E8F0] bg-white/90 px-3.5 py-2 text-xs font-medium text-[#475569]">
                Move cursor or click orbiting 3D nodes to inspect
              </p>
            </div>
          </div>
        </section>

        {/* CHAPTER 2: INTRODUCTION — CONNECTED OPERATIONS */}
        <section
          id="chapter-intro"
          className="mx-auto flex min-h-[88vh] max-w-7xl items-center px-6 py-20"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 w-full items-center">
            <div className="hidden lg:block lg:col-span-6" />
            <div className="pointer-events-auto lg:col-span-6 space-y-6 rounded-3xl border border-[#E2E8F0] bg-white/94 p-8 shadow-[0_16px_48px_rgba(15,23,42,0.06)]">
              <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                01 · CONNECTED ARCHITECTURE
              </p>
              <h2
                className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                One Continuous System Replacing Fragmented Operations.
              </h2>
              <p className="text-base leading-relaxed text-[#475569]">
                Most growing organizations operate across disconnected vendors—separate support teams, isolated automation scripts, and ad-hoc software tools. Callora unifies customer operations, AI workflows, engineering, and talent into a single orchestrated ecosystem.
              </p>

              {/* Real-time Telemetry Strip */}
              <div className="grid grid-cols-3 gap-4 border-y border-[#E2E8F0] py-4">
                <div>
                  <p className="text-xs text-[#475569]">Live Ops SLA</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#2563EB] tabular-nums">
                    {telemetrySummary.sla}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#475569]">AI Throughput</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                    {telemetrySummary.automation}
                  </p>
                </div>
                <div>
                  <p className="text-xs text-[#475569]">Platform Uptime</p>
                  <p className="mt-1 font-mono text-lg font-bold text-[#06B6D4] tabular-nums">
                    {telemetrySummary.uptime}
                  </p>
                </div>
              </div>

              <div className="flex flex-wrap items-center gap-4">
                <button
                  type="button"
                  onClick={() => onNavigate('/dashboard')}
                  className="inline-flex items-center gap-2 rounded-xl bg-[#EFF6FF] border border-[#BFDBFE] px-4 py-2.5 text-sm font-semibold text-[#2563EB] hover:bg-[#DBEAFE] transition-colors"
                >
                  <Activity className="h-4 w-4" />
                  <span>Open Live 3D Telemetry Dashboard</span>
                </button>
                <button
                  type="button"
                  onClick={() => onNavigate('/about')}
                  className="text-sm font-semibold text-[#0F172A] hover:text-[#2563EB]"
                >
                  About Callora →
                </button>
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 3: INTERACTIVE 3D SERVICES CONSTELLATION */}
        <section
          id="chapter-services"
          className="mx-auto flex min-h-screen max-w-7xl flex-col justify-center px-6 py-24"
        >
          <div className="pointer-events-auto max-w-3xl rounded-3xl border border-[#E2E8F0] bg-white/92 p-7 shadow-[0_12px_40px_rgba(15,23,42,0.05)]">
            <div className="flex flex-wrap items-center justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                  02 · SEVEN CORE CAPABILITIES
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                  Interactive 3D Service Constellation
                </h2>
              </div>

              {focusedServiceIndex !== null && (
                <button
                  type="button"
                  onClick={() => setFocusedServiceIndex(null)}
                  className="inline-flex items-center gap-1.5 rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-3 py-1.5 text-xs font-semibold text-[#2563EB] hover:bg-[#DBEAFE]"
                >
                  <RotateCcw className="h-3.5 w-3.5" />
                  <span>Return to All 7 Nodes</span>
                </button>
              )}
            </div>

            <p className="mt-2 text-sm leading-relaxed text-[#475569]">
              Select any of the seven 3D service nodes in space or below to bring its architecture into focus.
            </p>

            {/* 7 Interactive Spatial Selector Controls */}
            <div className="mt-5 grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-2.5">
              {CALLORA_SERVICES.map((svc, idx) => {
                const isSelected = focusedServiceIndex === idx;
                const isLast = idx === CALLORA_SERVICES.length - 1;
                return (
                  <button
                    key={svc.id}
                    type="button"
                    onClick={() => setFocusedServiceIndex(isSelected ? null : idx)}
                    className={`rounded-xl border px-3.5 py-2.5 text-left transition-all duration-150 ${
                      isLast
                        ? 'sm:col-span-2 sm:w-[calc(50%-0.3125rem)] sm:mx-auto md:col-span-1 md:w-full md:mx-0 md:col-start-2'
                        : ''
                    } ${
                      isSelected
                        ? 'border-[#2563EB] bg-[#EFF6FF] shadow-sm'
                        : svc.isPrimary
                          ? 'border-[#93C5FD] ring-1 ring-[#DBEAFE] bg-[#F8FBFF] hover:border-[#2563EB] hover:bg-white'
                          : 'border-[#E2E8F0] bg-[#F8FBFF] hover:border-[#93C5FD] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between gap-1.5">
                      <p className="font-mono text-[11px] font-semibold text-[#2563EB]">
                        {svc.index}
                      </p>
                      {svc.isPrimary && (
                        <span className="rounded-full bg-[#EFF6FF] px-1.5 py-0.5 text-[10px] font-semibold text-[#2563EB]">
                          Primary
                        </span>
                      )}
                    </div>
                    <p className="mt-0.5 text-sm font-semibold text-[#0F172A] truncate">
                      {svc.title}
                    </p>
                  </button>
                );
              })}
            </div>

            {/* Focused Service Detail Reveal */}
            {focusedService ? (
              <div className="mt-5 rounded-2xl border border-[#BFDBFE] bg-[#F8FBFF] p-5 space-y-4">
                <div className="flex flex-wrap items-start justify-between gap-4">
                  <div>
                    <p className="text-xs font-semibold text-[#2563EB]">
                      {focusedService.index} · {focusedService.tagline}
                    </p>
                    <h3 className="mt-1 font-display text-xl font-bold text-[#0F172A]">
                      {focusedService.title}
                    </h3>
                  </div>
                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onNavigate(`/appointment?service=${encodeURIComponent(focusedService.title)}`)}
                      className="rounded-lg border border-[#BFDBFE] bg-white px-3.5 py-2 text-xs font-semibold text-[#2563EB] hover:bg-[#EFF6FF]"
                    >
                      Book Call
                    </button>
                    <button
                      type="button"
                      onClick={() => onNavigate(`/services/${focusedService.slug}`)}
                      className="inline-flex items-center gap-1.5 rounded-lg bg-[#2563EB] px-4 py-2 text-xs font-semibold text-white hover:bg-[#1D4ED8]"
                    >
                      <span>Service Details</span>
                      <ArrowRight className="h-3.5 w-3.5" />
                    </button>
                  </div>
                </div>

                <p className="text-sm leading-relaxed text-[#475569]">
                  {focusedService.description}
                </p>

                <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 pt-1">
                  {focusedService.outcomes.map((o) => (
                    <div
                      key={o.label}
                      className="rounded-xl border border-[#E2E8F0] bg-white px-3.5 py-2.5"
                    >
                      <p className="text-[11px] text-[#475569]">{o.label}</p>
                      <p className="mt-0.5 font-mono text-base font-bold text-[#0F172A] tabular-nums">
                        {o.value}
                      </p>
                    </div>
                  ))}
                </div>
              </div>
            ) : (
              <div className="mt-5 flex items-center justify-between border-t border-[#E2E8F0] pt-4">
                <p className="text-xs text-[#475569]">
                  Click any node above or directly inside the 3D scene to inspect deliverables.
                </p>
                <button
                  type="button"
                  onClick={() => onNavigate('/services')}
                  className="text-xs font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
                >
                  View Full Services Matrix →
                </button>
              </div>
            )}
          </div>
        </section>

        {/* CHAPTER 4: INTERACTIVE 3D BUSINESS PROCESS */}
        <section
          id="chapter-process"
          className="mx-auto flex min-h-screen max-w-7xl flex-col justify-end px-6 py-24"
        >
          <div className="pointer-events-auto rounded-3xl border border-[#E2E8F0] bg-white/94 p-7 sm:p-9 shadow-[0_16px_50px_rgba(15,23,42,0.06)]">
            <div className="max-w-2xl">
              <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                03 · CONNECTED WORKFLOW
              </p>
              <h2
                className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                style={{ textWrap: 'balance' }}
              >
                From Business Challenges to Smarter Solutions.
              </h2>
            </div>

            <div className="mt-7 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {PROCESS_STAGES.map((stage, idx) => {
                const isActive = idx === activeProcessIndex;
                return (
                  <button
                    key={stage.id}
                    type="button"
                    onMouseEnter={() => setActiveProcessIndex(idx)}
                    onClick={() => setActiveProcessIndex(idx)}
                    className={`rounded-2xl border p-4 text-left transition-all duration-150 ${
                      isActive
                        ? 'border-[#2563EB] bg-[#EFF6FF] shadow-sm'
                        : 'border-[#E2E8F0] bg-[#F8FBFF] hover:border-[#93C5FD] hover:bg-white'
                    }`}
                  >
                    <div className="flex items-center justify-between">
                      <span className="font-mono text-xs font-bold text-[#2563EB]">
                        {stage.number}
                      </span>
                      <span className="text-xs font-medium text-[#475569]">
                        {isActive ? 'Active Stage' : 'Select'}
                      </span>
                    </div>
                    <h3 className="mt-2 font-display text-lg font-bold text-[#0F172A]">
                      {stage.title}
                    </h3>
                    <p className="mt-1 text-xs leading-relaxed text-[#475569]">
                      {stage.summary}
                    </p>
                  </button>
                );
              })}
            </div>

            <div className="mt-5 rounded-2xl border border-[#DBEAFE] bg-[#F8FBFF] p-5 flex flex-col lg:flex-row lg:items-center justify-between gap-5">
              <div className="space-y-1.5 max-w-2xl">
                <p className="text-xs font-semibold text-[#2563EB]">
                  Stage {activeStage.number} — {activeStage.title}
                </p>
                <p className="text-sm leading-relaxed text-[#0F172A]">{activeStage.detail}</p>
              </div>
              <div className="flex flex-wrap gap-3 shrink-0">
                {activeStage.deliverables.map((d) => (
                  <span
                    key={d}
                    className="inline-flex items-center gap-1.5 text-xs font-medium text-[#475569]"
                  >
                    <CheckCircle2 className="h-3.5 w-3.5 text-[#06B6D4]" />
                    <span>{d}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* CHAPTER 5: 3D TECHNOLOGY ECOSYSTEM */}
        <section
          id="chapter-technology"
          className="mx-auto flex min-h-screen max-w-7xl items-center px-6 py-24"
        >
          <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 w-full items-center">
            <div className="pointer-events-auto lg:col-span-6 rounded-3xl border border-[#E2E8F0] bg-white/94 p-7 sm:p-9 shadow-[0_16px_50px_rgba(15,23,42,0.06)] space-y-6">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                  04 · TECHNOLOGY INSTALLATION
                </p>
                <h2
                  className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]"
                  style={{ textWrap: 'balance' }}
                >
                  Technology That Connects Everything.
                </h2>
                <p className="mt-2 text-sm leading-relaxed text-[#475569]">
                  Select any technology pillar to highlight its position in the 3D ecosystem and inspect how it integrates across operations.
                </p>
              </div>

              <div className="grid grid-cols-2 gap-2.5">
                {TECH_ECOSYSTEM_NODES.map((tech, idx) => {
                  const selected = idx === activeTechIndex;
                  return (
                    <button
                      key={tech.id}
                      type="button"
                      onClick={() => setActiveTechIndex(idx)}
                      className={`rounded-xl border px-3.5 py-2.5 text-left transition-colors ${
                        selected
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0F172A]'
                          : 'border-[#E2E8F0] bg-[#F8FBFF] text-[#475569] hover:border-[#93C5FD] hover:text-[#0F172A]'
                      }`}
                    >
                      <p className="text-[11px] font-medium text-[#2563EB]">{tech.category}</p>
                      <p className="mt-0.5 text-sm font-semibold text-[#0F172A] truncate">
                        {tech.title}
                      </p>
                    </button>
                  );
                })}
              </div>

              <div className="rounded-2xl border border-[#DBEAFE] bg-[#F8FBFF] p-5 space-y-3">
                <div className="flex items-center justify-between gap-2">
                  <h3 className="font-display text-lg font-bold text-[#0F172A]">
                    {activeTech.title}
                  </h3>
                  <span className="font-mono text-sm font-bold text-[#2563EB] tabular-nums">
                    {activeTech.metricValue}
                  </span>
                </div>
                <p className="text-sm leading-relaxed text-[#475569]">{activeTech.summary}</p>
                <p className="text-xs text-[#475569]">
                  Connected to: <span className="font-semibold text-[#0F172A]">{activeTech.connections.join(' · ')}</span>
                </p>
              </div>
            </div>
            <div className="hidden lg:block lg:col-span-6" />
          </div>
        </section>

        {/* CHAPTER 6: DIMENSIONAL PROJECTS SHOWCASE */}
        <section
          id="chapter-projects"
          className="mx-auto max-w-7xl px-6 py-24"
        >
          <div className="pointer-events-auto rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF]/96 p-7 sm:p-10 shadow-[0_18px_54px_rgba(15,23,42,0.06)]">
            <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
                  05 · DELIVERED SYSTEMS
                </p>
                <h2 className="mt-1 font-display text-3xl sm:text-4xl font-bold tracking-tight text-[#0F172A]">
                  Featured Callora Deployments
                </h2>
              </div>
              <button
                type="button"
                onClick={() => onNavigate('/projects')}
                className="inline-flex items-center gap-1.5 text-sm font-semibold text-[#2563EB] hover:underline whitespace-nowrap"
              >
                <span>View All Projects</span>
                <ArrowRight className="h-4 w-4" />
              </button>
            </div>

            <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2">
              {CALLORA_PROJECTS.map((project) => (
                <DimensionalProjectCard
                  key={project.id}
                  project={project}
                  onOpen={(p, rect) => {
                    setSelectedProjectOrigin(rect ?? null);
                    setSelectedProject(p);
                  }}
                />
              ))}
            </div>
          </div>

          {/* Interactive 7-Product Live Demos & Proprietary Products Showcase */}
          <div className="pointer-events-auto mt-10 rounded-3xl border border-[#E2E8F0] bg-white/96 p-7 sm:p-10 shadow-[0_18px_54px_rgba(15,23,42,0.06)]">
            <LiveProductShowcaseSection compactHeader onNavigate={onNavigate} />
          </div>
        </section>

        {/* CHAPTER 7: CONVERGENT FINAL CTA */}
        <section
          id="chapter-cta"
          className="mx-auto flex min-h-[75vh] max-w-7xl items-center justify-center px-6 py-24"
        >
          <div className="pointer-events-auto max-w-2xl w-full text-center rounded-3xl border border-[#DBEAFE] bg-white/95 p-8 sm:p-12 shadow-[0_24px_70px_rgba(37,99,235,0.12)] space-y-6">
            <div className="mx-auto inline-flex h-12 w-12 items-center justify-center rounded-2xl bg-[#EFF6FF] text-[#2563EB]">
              <Sparkles className="h-6 w-6" />
            </div>

            <h2
              className="font-display text-3xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
              style={{ textWrap: 'balance' }}
            >
              Build Smarter Operations with <span className="text-[#2563EB]">Callora</span>.
            </h2>

            <p className="mx-auto max-w-lg text-base leading-relaxed text-[#475569]">
              Every capability—from staff augmentation and AI workflows to custom software and 24/7 customer operations—converges around your operational goals.
            </p>

            <div className="flex flex-wrap items-center justify-center gap-3 pt-2">
              <button
                type="button"
                onClick={() => onNavigate('/appointment')}
                className="inline-flex items-center gap-2 rounded-xl bg-[#2563EB] px-6 py-3 text-sm font-semibold text-white shadow-[0_10px_28px_rgba(37,99,235,0.28)] hover:bg-[#1D4ED8]"
              >
                <span>Schedule Consultation</span>
                <ArrowRight className="h-4 w-4" />
              </button>
              <button
                type="button"
                onClick={() => onNavigate('/contact')}
                className="rounded-xl border border-[#CBD5E1] bg-white px-6 py-3 text-sm font-semibold text-[#0F172A] hover:border-[#3B82F6] hover:bg-[#EFF6FF]"
              >
                Contact Our Team
              </button>
            </div>
          </div>
        </section>
      </main>

      <ProjectDetailModal
        project={selectedProject}
        originRect={selectedProjectOrigin}
        onClose={() => setSelectedProject(null)}
        onBookConsultation={() => onNavigate('/appointment')}
      />
    </div>
  );
}
