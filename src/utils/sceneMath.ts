export type ChapterId =
  | 'hero'
  | 'intro'
  | 'services'
  | 'process'
  | 'technology'
  | 'projects'
  | 'cta';

export interface ChapterPreset {
  id: ChapterId;
  label: string;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  sphereOffset: [number, number, number];
  sphereScale: number;
  serviceSpread: number;
  workflowReveal: number;
  ecosystemExpand: number;
  convergence: number;
}

export const CHAPTER_PRESETS: ChapterPreset[] = [
  {
    id: 'hero',
    label: 'Overview',
    cameraPos: [0, 0.35, 9.6],
    lookAt: [0, 0, 0],
    sphereOffset: [2.75, 0.12, 0],
    sphereScale: 1.0,
    serviceSpread: 0.0,
    workflowReveal: 0.0,
    ecosystemExpand: 0.0,
    convergence: 0.0,
  },
  {
    id: 'intro',
    label: 'Connected Ops',
    cameraPos: [-1.2, 0.7, 9.8],
    lookAt: [0.4, 0, 0],
    sphereOffset: [-2.4, 0.1, -0.4],
    sphereScale: 0.85,
    serviceSpread: 0.35,
    workflowReveal: 0.0,
    ecosystemExpand: 0.15,
    convergence: 0.0,
  },
  {
    id: 'services',
    label: 'Services',
    cameraPos: [0, 1.35, 11.4],
    lookAt: [0, -0.1, 0],
    sphereOffset: [0, 0.2, -1.6],
    sphereScale: 0.55,
    serviceSpread: 1.0,
    workflowReveal: 0.15,
    ecosystemExpand: 0.25,
    convergence: 0.0,
  },
  {
    id: 'process',
    label: 'Process',
    cameraPos: [0.4, 2.2, 11.6],
    lookAt: [0, 0.0, 0],
    sphereOffset: [0, 1.5, -2.5],
    sphereScale: 0.35,
    serviceSpread: 0.55,
    workflowReveal: 1.0,
    ecosystemExpand: 0.35,
    convergence: 0.0,
  },
  {
    id: 'technology',
    label: 'Technology',
    cameraPos: [-0.8, 1.1, 10.8],
    lookAt: [0, 0.1, 0],
    sphereOffset: [0, 0.15, -0.6],
    sphereScale: 0.72,
    serviceSpread: 0.65,
    workflowReveal: 0.45,
    ecosystemExpand: 1.0,
    convergence: 0.15,
  },
  {
    id: 'projects',
    label: 'Projects',
    cameraPos: [1.4, 0.8, 10.6],
    lookAt: [0.2, 0, 0],
    sphereOffset: [-2.6, 0.3, -1.2],
    sphereScale: 0.65,
    serviceSpread: 0.4,
    workflowReveal: 0.25,
    ecosystemExpand: 0.6,
    convergence: 0.45,
  },
  {
    id: 'cta',
    label: 'Ecosystem',
    cameraPos: [0, 0.35, 8.8],
    lookAt: [0, 0, 0],
    sphereOffset: [0, 0.1, 0],
    sphereScale: 1.08,
    serviceSpread: 0.12,
    workflowReveal: 0.15,
    ecosystemExpand: 0.25,
    convergence: 1.0,
  },
];

export function clamp01(value: number): number {
  return Math.max(0, Math.min(1, value));
}

export function lerp(a: number, b: number, t: number): number {
  return a + (b - a) * t;
}

export function smoothstep(t: number): number {
  const x = clamp01(t);
  return x * x * (3 - 2 * x);
}

/**
 * Exponential frame-rate independent damping factor: 1 - exp(-k * dt)
 */
export function expDampFactor(k: number, dt: number): number {
  if (dt <= 0) return 0;
  return 1 - Math.exp(-k * Math.min(dt, 0.1));
}

export interface InterpolatedSceneState {
  activeChapter: ChapterId;
  cameraPos: [number, number, number];
  lookAt: [number, number, number];
  sphereOffset: [number, number, number];
  sphereScale: number;
  serviceSpread: number;
  workflowReveal: number;
  ecosystemExpand: number;
  convergence: number;
}

/**
 * Computes smoothly interpolated 3D scene camera and morph parameters
 * for a normalized global scroll progress in [0, 1].
 */
export function interpolateSceneByScroll(scrollProgress: number): InterpolatedSceneState {
  const p = clamp01(scrollProgress);
  const segments = CHAPTER_PRESETS.length - 1;
  const scaled = p * segments;
  const idx = Math.min(Math.floor(scaled), segments - 1);
  const localT = smoothstep(scaled - idx);

  const a = CHAPTER_PRESETS[idx];
  const b = CHAPTER_PRESETS[idx + 1];

  const nearestIdx = Math.min(
    CHAPTER_PRESETS.length - 1,
    Math.max(0, Math.round(scaled)),
  );

  return {
    activeChapter: CHAPTER_PRESETS[nearestIdx].id,
    cameraPos: [
      lerp(a.cameraPos[0], b.cameraPos[0], localT),
      lerp(a.cameraPos[1], b.cameraPos[1], localT),
      lerp(a.cameraPos[2], b.cameraPos[2], localT),
    ],
    lookAt: [
      lerp(a.lookAt[0], b.lookAt[0], localT),
      lerp(a.lookAt[1], b.lookAt[1], localT),
      lerp(a.lookAt[2], b.lookAt[2], localT),
    ],
    sphereOffset: [
      lerp(a.sphereOffset[0], b.sphereOffset[0], localT),
      lerp(a.sphereOffset[1], b.sphereOffset[1], localT),
      lerp(a.sphereOffset[2], b.sphereOffset[2], localT),
    ],
    sphereScale: lerp(a.sphereScale, b.sphereScale, localT),
    serviceSpread: lerp(a.serviceSpread, b.serviceSpread, localT),
    workflowReveal: lerp(a.workflowReveal, b.workflowReveal, localT),
    ecosystemExpand: lerp(a.ecosystemExpand, b.ecosystemExpand, localT),
    convergence: lerp(a.convergence, b.convergence, localT),
  };
}

/**
 * Computes spatial coordinates for the 6 service nodes as they transform from
 * tight orbital satellites around the sphere into a balanced 3D constellation.
 */
export function computeServiceNodePosition(
  index: number,
  total: number,
  spread: number,
  elapsed: number,
  isFocused: boolean,
  hasAnyFocus: boolean,
): [number, number, number] {
  const angle = (index / total) * Math.PI * 2 - Math.PI / 2;
  const orbitRadius = lerp(1.9, 4.15, spread);
  const orbitSpeed = lerp(0.28, 0.06, spread);
  const a = angle + elapsed * orbitSpeed;

  let x = Math.cos(a) * orbitRadius;
  let y = Math.sin(a) * lerp(0.95, 1.85, spread) + Math.sin(elapsed * 1.1 + index) * 0.14;
  let z = Math.sin(a * 2) * lerp(0.6, 0.9, spread);

  if (hasAnyFocus) {
    if (isFocused) {
      x = lerp(x, -1.55, 0.85);
      y = lerp(y, 0.15, 0.85);
      z = lerp(z, 2.4, 0.85);
    } else {
      x *= 1.18;
      z -= 2.2;
    }
  }

  return [x, y, z];
}

export interface AppointmentPayload {
  fullName: string;
  email: string;
  company: string;
  service: string;
  date: string;
  timeSlot: string;
  notes?: string;
}

export interface ContactPayload {
  name: string;
  email: string;
  company?: string;
  topic: string;
  message: string;
}

export function validateAppointmentInput(input: AppointmentPayload): string[] {
  const errors: string[] = [];
  if (!input.fullName || input.fullName.trim().length < 2) {
    errors.push('Please enter your full name.');
  }
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.push('Please enter a valid work email address.');
  }
  if (!input.company || input.company.trim().length < 2) {
    errors.push('Please enter your company or organization name.');
  }
  if (!input.service || input.service.trim().length === 0) {
    errors.push('Please select a Callora service.');
  }
  if (!input.date || !/^\d{4}-\d{2}-\d{2}$/.test(input.date)) {
    errors.push('Please choose a consultation date.');
  }
  if (!input.timeSlot || input.timeSlot.trim().length === 0) {
    errors.push('Please select a preferred time slot.');
  }
  return errors;
}

export function validateContactInput(input: ContactPayload): string[] {
  const errors: string[] = [];
  if (!input.name || input.name.trim().length < 2) {
    errors.push('Please enter your name.');
  }
  if (!input.email || !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(input.email.trim())) {
    errors.push('Please enter a valid email address.');
  }
  if (!input.topic || input.topic.trim().length < 2) {
    errors.push('Please select an inquiry topic.');
  }
  if (!input.message || input.message.trim().length < 10) {
    errors.push('Please provide at least 10 characters describing your inquiry.');
  }
  return errors;
}
