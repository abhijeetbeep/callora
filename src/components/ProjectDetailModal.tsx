import { X, ArrowRight, CheckCircle2 } from 'lucide-react';
import { ProjectItem } from '../data/calloraData';

interface ProjectDetailModalProps {
  project: ProjectItem | null;
  onClose: () => void;
  onBookConsultation: () => void;
}

export function ProjectDetailModal({
  project,
  onClose,
  onBookConsultation,
}: ProjectDetailModalProps) {
  if (!project) return null;

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/35 p-4 sm:p-6"
      onClick={onClose}
    >
      <div
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E2E8F0] bg-white p-6 sm:p-8 shadow-[0_24px_80px_rgba(15,23,42,0.18)]"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close project details"
          className="absolute right-5 top-5 rounded-lg border border-[#E2E8F0] bg-white p-2 text-[#475569] hover:bg-[#F8FBFF] hover:text-[#0F172A]"
        >
          <X className="h-4 w-4" />
        </button>

        <p className="text-xs font-semibold text-[#2563EB]">
          {project.category} · {project.year}
        </p>
        <h2
          id="project-modal-title"
          className="mt-2 font-display text-2xl sm:text-3xl font-bold tracking-tight text-[#0F172A] pr-10"
        >
          {project.title}
        </h2>

        <div className="mt-5 aspect-[16/9] w-full overflow-hidden rounded-xl border border-[#E2E8F0] bg-[#EFF6FF]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover"
          />
        </div>

        <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2">
          <div className="space-y-2">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
              Operational Challenge
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">{project.challenge}</p>
          </div>
          <div className="space-y-2">
            <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
              Callora Architecture
            </h3>
            <p className="text-sm leading-relaxed text-[#475569]">{project.solution}</p>
          </div>
        </div>

        <div className="mt-6 rounded-xl border border-[#DBEAFE] bg-[#F8FBFF] p-5">
          <h3 className="text-xs font-semibold tracking-wide text-[#0F172A]">
            Measured Operational Outcomes
          </h3>
          <ul className="mt-3 space-y-2">
            {project.impact.map((item) => (
              <li key={item} className="flex items-start gap-2.5 text-sm text-[#0F172A]">
                <CheckCircle2 className="mt-0.5 h-4 w-4 shrink-0 text-[#2563EB]" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
          <p className="mt-4 text-xs text-[#475569]">
            Stack: {project.stack.join(' · ')}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center justify-end gap-3">
          <button
            type="button"
            onClick={onClose}
            className="rounded-lg border border-[#E2E8F0] bg-white px-4 py-2 text-sm font-semibold text-[#0F172A] hover:bg-[#F8FBFF]"
          >
            Close
          </button>
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookConsultation();
            }}
            className="inline-flex items-center gap-2 rounded-lg bg-[#2563EB] px-5 py-2 text-sm font-semibold text-white hover:bg-[#1D4ED8]"
          >
            <span>Plan Similar Solution</span>
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>
    </div>
  );
}
