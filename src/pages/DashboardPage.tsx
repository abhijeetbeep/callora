import { useEffect, useState } from 'react';
import { RefreshCw, ArrowRight } from 'lucide-react';
import {
  Dashboard3DWidgetCanvas,
  TelemetryPillar,
  TelemetrySeriesPoint,
} from '../three/Dashboard3DWidgetCanvas';

interface DashboardPageProps {
  onNavigate: (path: string) => void;
}

const FALLBACK_PILLARS: TelemetryPillar[] = [
  { id: 'staff-aug', label: 'Staff Augmentation', score: 97.2, throughput: 128, unit: 'embedded specialists' },
  { id: 'ai', label: 'AI Automation Rate', score: 68.5, throughput: 3840, unit: 'tasks/hr' },
  { id: 'digital', label: 'Platform Uptime', score: 99.95, throughput: 940, unit: 'req/sec' },
  { id: 'hiring', label: 'Talent Acquisition', score: 93.2, throughput: 42, unit: 'active pods' },
  { id: 'tech', label: 'API Velocity', score: 98.1, throughput: 610, unit: 'ops/sec' },
  { id: 'marketing', label: 'Pipeline Velocity', score: 91.6, throughput: 315, unit: 'leads/wk' },
  { id: 'bpo', label: 'Customer Ops SLA', score: 96.4, throughput: 1420, unit: 'tickets/hr' },
];

const FALLBACK_SERIES: TelemetrySeriesPoint[] = Array.from({ length: 24 }, (_, i) => ({
  hour: `${String(i).padStart(2, '0')}:00`,
  humanOps: Math.round(62 + Math.sin(i * 0.45) * 18),
  aiAutomated: Math.round(74 + Math.cos(i * 0.35) * 16),
  slaCompliance: Number((95.5 + Math.sin(i * 0.3) * 2.2).toFixed(1)),
}));

export function DashboardPage({ onNavigate }: DashboardPageProps) {
  const [pillars, setPillars] = useState<TelemetryPillar[]>(FALLBACK_PILLARS);
  const [series, setSeries] = useState<TelemetrySeriesPoint[]>(FALLBACK_SERIES);
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [viewMode, setViewMode] = useState<'overview' | 'throughput' | 'harmony'>('overview');
  const [lastUpdated, setLastUpdated] = useState<string>('Live');
  const [loading, setLoading] = useState(false);

  const loadTelemetry = async () => {
    setLoading(true);
    try {
      const res = await fetch('/api/telemetry');
      if (res.ok) {
        const data = await res.json();
        if (Array.isArray(data.pillars)) setPillars(data.pillars);
        if (Array.isArray(data.series)) setSeries(data.series);
        setLastUpdated(new Date(data.timestamp).toLocaleTimeString());
      }
    } catch {
      // keep existing readings
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadTelemetry();
    const timer = window.setInterval(loadTelemetry, 5000);
    return () => window.clearInterval(timer);
  }, []);

  const activePillar = pillars[selectedIdx] ?? pillars[0];

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-6 space-y-8">
        {/* Header Bar */}
        <section className="flex flex-col md:flex-row md:items-end justify-between gap-4 border-b border-[#E2E8F0] pb-6">
          <div>
            <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
              REAL-TIME 3D TELEMETRY
            </p>
            <h1 className="mt-1 font-display text-3xl sm:text-4xl font-extrabold tracking-tight text-[#0F172A]">
              Callora Operations Intelligence Dashboard
            </h1>
            <p className="mt-2 text-sm text-[#475569]">
              Drag to orbit, scroll to zoom, or click any 3D pillar tower to inspect live operational performance.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-2.5">
            <span className="font-mono text-xs text-[#475569] tabular-nums">
              Synced: {lastUpdated}
            </span>
            <button
              type="button"
              onClick={loadTelemetry}
              disabled={loading}
              className="inline-flex items-center gap-1.5 rounded-lg border border-[#E2E8F0] bg-[#F8FBFF] px-3 py-2 text-xs font-semibold text-[#0F172A] hover:bg-[#EFF6FF]"
            >
              <RefreshCw className={`h-3.5 w-3.5 text-[#2563EB] ${loading ? 'animate-spin' : ''}`} />
              <span>Refresh Feed</span>
            </button>
          </div>
        </section>

        {/* Main 3D Data Visualization Stage + Inspector */}
        <section className="grid grid-cols-1 gap-6 lg:grid-cols-12 items-stretch">
          <div className="lg:col-span-8 flex flex-col gap-3">
            {/* Compact camera controls */}
            <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E2E8F0] bg-[#F8FBFF] px-4 py-2.5">
              <div className="flex items-center gap-1.5">
                {(
                  [
                    { id: 'overview', label: '3D Overview' },
                    { id: 'throughput', label: 'Throughput Angle' },
                    { id: 'harmony', label: 'Top Orbital' },
                  ] as const
                ).map((mode) => (
                  <button
                    key={mode.id}
                    type="button"
                    onClick={() => setViewMode(mode.id)}
                    className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors ${
                      viewMode === mode.id
                        ? 'bg-white text-[#2563EB] shadow-sm'
                        : 'text-[#475569] hover:text-[#0F172A]'
                    }`}
                  >
                    {mode.label}
                  </button>
                ))}
              </div>
              <p className="text-xs text-[#475569]">
                Inner Ring: Human Ops · Outer Ring: AI Automation
              </p>
            </div>

            <div className="h-[440px]">
              <Dashboard3DWidgetCanvas
                pillars={pillars}
                series={series}
                selectedPillarIdx={selectedIdx}
                onSelectPillar={(idx) => setSelectedIdx(idx)}
                viewMode={viewMode}
              />
            </div>
          </div>

          {/* Right Pillar Inspector */}
          <div className="lg:col-span-4 flex flex-col justify-between rounded-2xl border border-[#E2E8F0] bg-[#F8FBFF] p-6 space-y-5">
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-xs font-semibold tracking-wide text-[#2563EB]">
                  Selected 3D Pillar
                </span>
                <span className="font-mono text-xs text-[#475569] tabular-nums">
                  {String(selectedIdx + 1).padStart(2, '0')} / {String(pillars.length).padStart(2, '0')}
                </span>
              </div>

              <div className="rounded-xl border border-[#DBEAFE] bg-white p-5 space-y-2">
                <h2 className="font-display text-xl font-bold text-[#0F172A]">
                  {activePillar.label}
                </h2>
                <div className="flex items-baseline justify-between pt-2">
                  <div>
                    <p className="text-xs text-[#475569]">Performance Score</p>
                    <p className="font-mono text-3xl font-bold text-[#2563EB] tabular-nums">
                      {activePillar.score}%
                    </p>
                  </div>
                  <div className="text-right">
                    <p className="text-xs text-[#475569]">Live Throughput</p>
                    <p className="font-mono text-lg font-bold text-[#0F172A] tabular-nums">
                      {activePillar.throughput.toLocaleString()} {activePillar.unit}
                    </p>
                  </div>
                </div>
              </div>

              <div className="space-y-2">
                <p className="text-xs font-semibold text-[#475569]">All Operational Pillars</p>
                <div className="space-y-1.5">
                  {pillars.map((p, idx) => (
                    <button
                      key={p.id}
                      type="button"
                      onClick={() => setSelectedIdx(idx)}
                      className={`w-full flex items-center justify-between rounded-xl border px-3.5 py-2 text-left text-xs transition-colors ${
                        selectedIdx === idx
                          ? 'border-[#2563EB] bg-[#EFF6FF] text-[#0F172A] font-semibold'
                          : 'border-[#E2E8F0] bg-white text-[#475569] hover:border-[#93C5FD]'
                      }`}
                    >
                      <span>{p.label}</span>
                      <span className="font-mono tabular-nums text-[#2563EB]">{p.score}%</span>
                    </button>
                  ))}
                </div>
              </div>
            </div>

            <button
              type="button"
              onClick={() => onNavigate('/appointment')}
              className="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-[#2563EB] px-4 py-2.5 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
            >
              <span>Optimize Your Telemetry</span>
              <ArrowRight className="h-4 w-4" />
            </button>
          </div>
        </section>

        {/* Tabular 24-Hour Telemetry Sample */}
        <section className="rounded-2xl border border-[#E2E8F0] bg-white p-6 space-y-4">
          <div className="flex items-center justify-between">
            <h2 className="font-display text-lg font-bold text-[#0F172A]">
              24-Hour Operational Load Distribution
            </h2>
            <span className="text-xs text-[#475569]">Hourly Normalized Index</span>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-left text-xs">
              <thead>
                <tr className="border-b border-[#E2E8F0] text-[#475569]">
                  <th className="py-2.5 pr-4 font-semibold">Window</th>
                  <th className="py-2.5 pr-4 font-semibold">Human Ops Load</th>
                  <th className="py-2.5 pr-4 font-semibold">AI Automated Share</th>
                  <th className="py-2.5 font-semibold">SLA Compliance</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-[#E2E8F0] font-mono tabular-nums">
                {series.slice(0, 8).map((row) => (
                  <tr key={row.hour} className="text-[#0F172A]">
                    <td className="py-2.5 pr-4">{row.hour}</td>
                    <td className="py-2.5 pr-4">{row.humanOps}%</td>
                    <td className="py-2.5 pr-4 text-[#06B6D4] font-semibold">{row.aiAutomated}%</td>
                    <td className="py-2.5 text-[#2563EB] font-semibold">{row.slaCompliance}%</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </div>
    </main>
  );
}
