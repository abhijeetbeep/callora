import { Component, ReactNode, useEffect, useMemo, useRef, useState } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { SceneContainer } from '../SceneContainer';
import { createCalloraMaterials, detectSoftwareGl } from '../../three/materials';
import { createServiceSculptureAssembly } from '../../three/serviceScenes';
import { expDampFactor } from '../../utils/sceneMath';

interface ServiceDetail3DCanvasProps {
  slug: string;
  activeCapabilityIndex: number;
  capabilityTitles: string[];
  scrollProgressRef: React.MutableRefObject<number>;
}

class CanvasErrorBoundary extends Component<
  { fallback: ReactNode; children: ReactNode },
  { hasError: boolean }
> {
  state = { hasError: false };
  static getDerivedStateFromError() {
    return { hasError: true };
  }
  render() {
    if (this.state.hasError) return this.props.fallback;
    return this.props.children;
  }
}

function ServiceSculptureContent({
  slug,
  activeCapabilityIndex,
  capabilityTitles,
  scrollProgressRef,
  reducedMotion,
}: ServiceDetail3DCanvasProps & { reducedMotion: boolean }) {
  const { gl } = useThree();
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  const stateRef = useRef({
    activeCapabilityIndex,
    reducedMotion,
  });
  stateRef.current = { activeCapabilityIndex, reducedMotion };

  const assembly = useMemo(() => {
    const mats = createCalloraMaterials(isSoftwareGl, gl);
    const sculpture = createServiceSculptureAssembly(
      slug,
      Math.max(4, capabilityTitles.length),
      mats,
    );
    return { mats, sculpture };
  }, [slug, capabilityTitles.length, gl, isSoftwareGl]);

  useEffect(() => {
    return () => {
      assembly.sculpture.disposables.forEach((g) => g.dispose());
      assembly.sculpture.extraMaterials.forEach((m) => m.dispose());
      assembly.mats.dispose();
    };
  }, [assembly]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.08);
    const damp = expDampFactor(6.5, dt);
    const elapsed = stateRef.current.reducedMotion ? 0 : state.clock.elapsedTime;
    const activeIdx = stateRef.current.activeCapabilityIndex;
    const scrollP = scrollProgressRef.current;

    const { root, coreGroup, rings, items } = assembly.sculpture;

    // Scroll-driven rotation + subtle breathing float
    const targetRotY = scrollP * Math.PI * 1.4 + elapsed * 0.16;
    const targetRotX = Math.sin(scrollP * Math.PI) * 0.18;
    root.rotation.y += (targetRotY - root.rotation.y) * damp;
    root.rotation.x += (targetRotX - root.rotation.x) * damp;
    root.position.y += (Math.sin(elapsed * 0.9) * 0.08 - root.position.y) * damp;

    coreGroup.rotation.y = -elapsed * 0.22;
    rings.forEach((r, rIdx) => {
      r.rotation.z = elapsed * (rIdx % 2 === 0 ? 0.34 : -0.26) + scrollP * 1.2;
    });

    items.forEach((item, idx) => {
      const isSelected = idx === activeIdx;
      const floatY = Math.sin(elapsed * 1.3 + idx * 0.9) * 0.06;
      const popMultiplier = isSelected ? 1.18 : 1.0;

      const tx = item.basePos.x * popMultiplier;
      const ty = item.basePos.y + floatY + (isSelected ? 0.14 : 0);
      const tz = item.basePos.z * popMultiplier;

      item.group.position.x += (tx - item.group.position.x) * damp;
      item.group.position.y += (ty - item.group.position.y) * damp;
      item.group.position.z += (tz - item.group.position.z) * damp;

      const targetScale = isSelected ? 1.34 : 0.92;
      item.group.scale.x += (targetScale - item.group.scale.x) * damp;
      item.group.scale.y += (targetScale - item.group.scale.y) * damp;
      item.group.scale.z += (targetScale - item.group.scale.z) * damp;

      item.group.rotation.y = item.baseRot.y + (isSelected ? Math.sin(elapsed * 1.4) * 0.25 : 0);

      const mat = item.primaryMesh.material as THREE.MeshStandardMaterial;
      if (mat && mat.emissive) {
        mat.emissive.set(isSelected ? '#06B6D4' : '#0284C7');
        mat.emissiveIntensity += ((isSelected ? 0.48 : 0.06) - mat.emissiveIntensity) * damp;
      }
    });
  });

  return <primitive object={assembly.sculpture.root} />;
}

function StaticServiceFallback({
  capabilityTitles,
  activeCapabilityIndex,
}: {
  capabilityTitles: string[];
  activeCapabilityIndex: number;
}) {
  const activeTitle = capabilityTitles[activeCapabilityIndex] ?? capabilityTitles[0];

  return (
    <div className="relative flex h-full w-full flex-col items-center justify-center overflow-hidden rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F8FBFF] via-white to-[#EFF6FF] p-8 text-center">
      <div className="relative flex h-44 w-44 items-center justify-center">
        <div className="absolute inset-0 rounded-full border-2 border-dashed border-[#93C5FD]/80 animate-[spin_24s_linear_infinite]" />
        <div className="absolute inset-4 rounded-full border border-[#3B82F6]/40" />
        <div className="flex h-24 w-24 items-center justify-center rounded-2xl border border-[#BFDBFE] bg-white shadow-[0_16px_40px_rgba(37,99,235,0.16)]">
          <span className="font-mono text-2xl font-bold text-[#2563EB]">
            {String(activeCapabilityIndex + 1).padStart(2, '0')}
          </span>
        </div>
      </div>
      <p className="mt-6 text-xs font-semibold uppercase tracking-widest text-[#2563EB]">
        Active Capability
      </p>
      <p className="mt-1.5 font-display text-lg font-bold text-[#0F172A]">{activeTitle}</p>
      <div className="mt-4 flex flex-wrap justify-center gap-1.5">
        {capabilityTitles.map((title, idx) => (
          <span
            key={title}
            className={`h-1.5 rounded-full transition-all ${
              idx === activeCapabilityIndex ? 'w-6 bg-[#2563EB]' : 'w-2 bg-[#CBD5E1]'
            }`}
          />
        ))}
      </div>
    </div>
  );
}

export function ServiceDetail3DCanvas({
  slug,
  activeCapabilityIndex,
  capabilityTitles,
  scrollProgressRef,
}: ServiceDetail3DCanvasProps) {
  const [reducedMotion, setReducedMotion] = useState(false);
  const [isLowPerf, setIsLowPerf] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setReducedMotion(mq.matches);
    const onChange = (e: MediaQueryListEvent) => setReducedMotion(e.matches);
    mq.addEventListener('change', onChange);

    const lowCores = typeof navigator !== 'undefined' && navigator.hardwareConcurrency > 0 && navigator.hardwareConcurrency <= 2;
    const softGl = detectSoftwareGl();
    setIsLowPerf(lowCores || softGl);

    return () => mq.removeEventListener('change', onChange);
  }, []);

  const fallback = (
    <StaticServiceFallback
      capabilityTitles={capabilityTitles}
      activeCapabilityIndex={activeCapabilityIndex}
    />
  );

  if (reducedMotion || isLowPerf) {
    return fallback;
  }

  return (
    <CanvasErrorBoundary fallback={fallback}>
      <div className="relative h-full w-full overflow-hidden rounded-3xl border border-[#DBEAFE] bg-gradient-to-br from-[#F8FBFF] via-white to-[#EFF6FF] shadow-[0_24px_60px_rgba(37,99,235,0.10)]">
        <SceneContainer
          ariaLabel="Interactive 3D Service Capability Architecture"
          className="h-full w-full"
          cameraPosition={[0, 0.55, 6.2]}
          fov={42}
          backgroundColor="#F6FAFF"
          fogDensity={0.04}
          enableOrbitControls
          orbitMinDistance={4.2}
          orbitMaxDistance={8.5}
          orbitMaxPolarAngle={Math.PI * 0.65}
        >
          <ServiceSculptureContent
            slug={slug}
            activeCapabilityIndex={activeCapabilityIndex}
            capabilityTitles={capabilityTitles}
            scrollProgressRef={scrollProgressRef}
            reducedMotion={reducedMotion}
          />
        </SceneContainer>

        <div className="pointer-events-none absolute inset-x-4 bottom-4 flex items-center justify-between gap-3 rounded-2xl border border-white/80 bg-white/90 px-4 py-2.5 shadow-sm backdrop-blur-md">
          <div className="min-w-0">
            <p className="text-[10px] font-semibold uppercase tracking-widest text-[#2563EB]">
              Capability {String(activeCapabilityIndex + 1).padStart(2, '0')} / {String(capabilityTitles.length).padStart(2, '0')}
            </p>
            <p className="truncate text-xs font-bold text-[#0F172A]">
              {capabilityTitles[activeCapabilityIndex] ?? capabilityTitles[0]}
            </p>
          </div>
          <span className="hidden sm:inline-flex shrink-0 rounded-lg border border-[#DBEAFE] bg-[#EFF6FF] px-2.5 py-1 text-[10px] font-semibold text-[#2563EB]">
            Interactive 3D
          </span>
        </div>
      </div>
    </CanvasErrorBoundary>
  );
}

export default ServiceDetail3DCanvas;
