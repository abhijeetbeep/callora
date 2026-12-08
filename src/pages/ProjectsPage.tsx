import { useState } from 'react';
import { CALLORA_PROJECTS, ProjectItem } from '../data/calloraData';
import { DimensionalProjectCard } from '../components/DimensionalProjectCard';
import { ProjectDetailModal } from '../components/ProjectDetailModal';
import { LiveProductShowcaseSection } from '../components/LiveProductShowcaseSection';

interface ProjectsPageProps {
  onNavigate: (path: string) => void;
}

const FILTERS = ['All', 'BPO & Customer Operations', 'AI & Automation', 'Tech & Development', 'Digital Marketing'];

export function ProjectsPage({ onNavigate }: ProjectsPageProps) {
  const [filter, setFilter] = useState('All');
  const [selected, setSelected] = useState<ProjectItem | null>(null);
  const [originRect, setOriginRect] = useState<DOMRect | null>(null);

  const visibleProjects =
    filter === 'All'
      ? CALLORA_PROJECTS
      : CALLORA_PROJECTS.filter((p) => p.category.toLowerCase().includes(filter.toLowerCase()));

  return (
    <main className="min-h-screen bg-white pt-28 pb-20">
      <div className="mx-auto max-w-7xl px-6 space-y-12">
        <section className="rounded-3xl border border-[#E2E8F0] bg-[#F8FBFF] p-8 sm:p-12">
          <p className="text-xs font-semibold tracking-widest text-[#2563EB]">
            CALLORA PORTFOLIO
          </p>
          <h1
            className="mt-3 max-w-3xl font-display text-4xl sm:text-5xl font-extrabold tracking-tight text-[#0F172A]"
            style={{ textWrap: 'balance' }}
          >
            Dimensional Systems Built for Real Operational Impact.
          </h1>
          <p className="mt-4 max-w-2xl text-base leading-relaxed text-[#475569]">
            Inspect how Callora unites customer operations pods, intelligent automation pipelines, and custom enterprise platforms.
          </p>

          <div className="mt-7 flex flex-wrap items-center gap-1.5 rounded-xl bg-white p-1.5 border border-[#E2E8F0] w-fit">
            {FILTERS.map((f) => (
              <button
                key={f}
                type="button"
                onClick={() => setFilter(f)}
                className={`rounded-lg px-3 py-1.5 text-xs font-semibold transition-colors whitespace-nowrap ${
                  filter === f
                    ? 'bg-[#2563EB] text-white'
                    : 'text-[#475569] hover:bg-[#EFF6FF] hover:text-[#0F172A]'
                }`}
              >
                {f}
              </button>
            ))}
          </div>
        </section>

        <section className="grid grid-cols-1 gap-7 md:grid-cols-2">
          {visibleProjects.map((project) => (
            <DimensionalProjectCard
              key={project.id}
              project={project}
              onOpen={(p, rect) => {
                setOriginRect(rect ?? null);
                setSelected(p);
              }}
            />
          ))}
        </section>

        <section className="pt-8 border-t border-[#E2E8F0]">
          <LiveProductShowcaseSection onNavigate={onNavigate} />
        </section>
      </div>

      <ProjectDetailModal
        project={selected}
        originRect={originRect}
        onClose={() => setSelected(null)}
        onBookConsultation={() => onNavigate('/appointment')}
      />
    </main>
  );
}
