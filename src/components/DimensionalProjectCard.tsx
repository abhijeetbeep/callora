import { useRef, useState } from 'react';
import { ArrowUpRight } from 'lucide-react';
import { ProjectItem } from '../data/calloraData';

interface DimensionalProjectCardProps {
  project: ProjectItem;
  onOpen: (project: ProjectItem, originRect?: DOMRect | null) => void;
}

export function DimensionalProjectCard({ project, onOpen }: DimensionalProjectCardProps) {
  const cardRef = useRef<HTMLButtonElement>(null);
  const [tilt, setTilt] = useState({ rx: 0, ry: 0, hovered: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLButtonElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width - 0.5;
    const py = (e.clientY - rect.top) / rect.height - 0.5;
    setTilt({ rx: -py * 8, ry: px * 10, hovered: true });
  };

  const handleMouseLeave = () => {
    setTilt({ rx: 0, ry: 0, hovered: false });
  };

  return (
    <div className="perspective-stage">
      <button
        ref={cardRef}
        type="button"
        onClick={() => onOpen(project, cardRef.current?.getBoundingClientRect() ?? null)}
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        style={{
          transform: `rotateX(${tilt.rx}deg) rotateY(${tilt.ry}deg) translateZ(${tilt.hovered ? 8 : 0}px)`,
        }}
        className="group w-full text-left rounded-2xl border border-[#E2E8F0] bg-white p-4 shadow-[0_12px_36px_rgba(15,23,42,0.05)] transition-transform duration-200 ease-out hover:border-[#93C5FD] hover:shadow-[0_20px_50px_rgba(37,99,235,0.12)] focus-visible:outline-2 focus-visible:outline-[#2563EB]"
      >
        <div className="relative aspect-[4/3] w-full overflow-hidden rounded-xl bg-[#EFF6FF]">
          <img
            src={project.image}
            alt={project.title}
            referrerPolicy="no-referrer"
            className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-[1.04]"
          />
        </div>

        <div className="mt-4 space-y-2 px-1 pb-1">
          <p className="text-xs font-medium text-[#475569]">
            {project.category} · {project.year}
          </p>
          <div className="flex items-start justify-between gap-3">
            <h3 className="font-display text-lg font-bold tracking-tight text-[#0F172A] group-hover:text-[#2563EB] transition-colors">
              {project.title}
            </h3>
            <span className="mt-0.5 inline-flex h-7 w-7 shrink-0 items-center justify-center rounded-lg bg-[#EFF6FF] text-[#2563EB] transition-transform duration-150 group-hover:translate-x-0.5 group-hover:-translate-y-0.5">
              <ArrowUpRight className="h-4 w-4" />
            </span>
          </div>
          <p className="text-sm leading-relaxed text-[#475569] line-clamp-2">
            {project.summary}
          </p>
        </div>
      </button>
    </div>
  );
}
