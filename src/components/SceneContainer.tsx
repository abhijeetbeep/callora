import { ReactNode, useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { Canvas, useThree } from '@react-three/fiber';
import { Environment, Lightformer, OrbitControls, PerspectiveCamera } from '@react-three/drei';
import { detectSoftwareGl } from '../three/materials';

export const SHARED_CAMERA_CONFIG = {
  fov: 44,
  near: 0.1,
  far: 100,
  defaultPosition: [0, 0.35, 9.6] as [number, number, number],
};

export interface SceneContainerProps {
  children: ReactNode;
  className?: string;
  testId?: string;
  ariaLabel?: string;
  backgroundColor?: string;
  fogDensity?: number;
  cameraPosition?: [number, number, number];
  fov?: number;
  enableOrbitControls?: boolean;
  orbitMinDistance?: number;
  orbitMaxDistance?: number;
  orbitMaxPolarAngle?: number;
  onOrbitStart?: () => void;
  ambientIntensity?: number;
  directionalIntensity?: number;
}

/**
 * Paces on-demand frame invalidation on software WebGL (SwiftShader / llvmpipe)
 * using WebGL2 fence sync so CPU rendering never starves the main thread.
 */
function SoftwareGlPacer({ active }: { active: boolean }) {
  const { gl, invalidate } = useThree();
  const mountedRef = useRef(true);

  useEffect(() => {
    mountedRef.current = true;
    if (!active) return;

    let timerId = 0;
    const webgl = gl.getContext() as WebGL2RenderingContext;

    const scheduleNext = () => {
      if (!mountedRef.current) return;
      const sync = webgl.fenceSync ? webgl.fenceSync(webgl.SYNC_GPU_COMMANDS_COMPLETE, 0) : null;
      webgl.flush();

      const poll = () => {
        if (!mountedRef.current) return;
        const status =
          sync && webgl.getSyncParameter
            ? webgl.getSyncParameter(sync, webgl.SYNC_STATUS)
            : webgl.SIGNALED;
        if (status === webgl.UNSIGNALED) {
          timerId = window.setTimeout(poll, 5);
        } else {
          if (sync && webgl.deleteSync) webgl.deleteSync(sync);
          timerId = window.setTimeout(() => {
            if (!mountedRef.current) return;
            invalidate();
            scheduleNext();
          }, 80);
        }
      };

      timerId = window.setTimeout(poll, 5);
    };

    invalidate();
    scheduleNext();

    return () => {
      mountedRef.current = false;
      window.clearTimeout(timerId);
    };
  }, [active, gl, invalidate]);

  return null;
}

export function SceneContainer({
  children,
  className = 'h-full w-full',
  testId,
  ariaLabel = 'Interactive Callora 3D Scene',
  backgroundColor = '#F6FAFF',
  fogDensity = 0.036,
  cameraPosition = SHARED_CAMERA_CONFIG.defaultPosition,
  fov = SHARED_CAMERA_CONFIG.fov,
  enableOrbitControls = false,
  orbitMinDistance = 4.5,
  orbitMaxDistance = 14,
  orbitMaxPolarAngle = Math.PI * 0.46,
  onOrbitStart,
  ambientIntensity = 0.75,
  directionalIntensity = 1.75,
}: SceneContainerProps) {
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  return (
    <div data-testid={testId} aria-label={ariaLabel} className={className}>
      <Canvas
        shadows={!isSoftwareGl}
        dpr={isSoftwareGl ? 1 : [1, 2]}
        frameloop={isSoftwareGl ? 'demand' : 'always'}
        gl={{
          antialias: !isSoftwareGl,
          powerPreference: 'high-performance',
          toneMapping: THREE.ACESFilmicToneMapping,
          toneMappingExposure: 1.12,
          outputColorSpace: THREE.SRGBColorSpace,
        }}
        onCreated={({ gl }) => {
          const dom = gl.domElement;
          dom.addEventListener('webglcontextlost', (e) => e.preventDefault(), false);
        }}
      >
        <SoftwareGlPacer active={isSoftwareGl} />

        {/* Consistent Light Theme Background & Horizon Fog */}
        <color attach="background" args={[backgroundColor]} />
        <fogExp2 attach="fog" args={[backgroundColor, fogDensity]} />

        {/* Shared PerspectiveCamera Configuration */}
        <PerspectiveCamera
          makeDefault
          fov={fov}
          near={SHARED_CAMERA_CONFIG.near}
          far={SHARED_CAMERA_CONFIG.far}
          position={cameraPosition}
        />

        {enableOrbitControls && (
          <OrbitControls
            makeDefault
            enableDamping={!isSoftwareGl}
            dampingFactor={0.06}
            minDistance={orbitMinDistance}
            maxDistance={orbitMaxDistance}
            maxPolarAngle={orbitMaxPolarAngle}
            onStart={onOrbitStart}
          />
        )}

        {/* Consistent Light Theme Lighting Rig (AmbientLight, HemisphereLight & DirectionalLights) */}
        <ambientLight intensity={ambientIntensity} color="#EFF6FF" />
        <hemisphereLight args={['#EFF6FF', '#DBEAFE', 0.9]} />

        <directionalLight
          position={[6, 9, 7]}
          intensity={directionalIntensity}
          color="#FFF7ED"
          castShadow={!isSoftwareGl}
          shadow-mapSize={[1024, 1024]}
          shadow-camera-left={-8}
          shadow-camera-right={8}
          shadow-camera-top={8}
          shadow-camera-bottom={-8}
          shadow-bias={-0.0005}
        />

        <directionalLight position={[-7, 4, -5]} intensity={0.85} color="#38BDF8" />

        {/* Procedural Studio Environment Reflections (Zero external .hdr URLs) */}
        <Environment resolution={128}>
          <group rotation={[-Math.PI / 3, 0, 0]}>
            <Lightformer
              form="rect"
              intensity={2.2}
              color="#FFFFFF"
              scale={[10, 4, 1]}
              position={[0, 5, -4]}
            />
            <Lightformer
              form="rect"
              intensity={1.4}
              color="#DBEAFE"
              scale={[8, 4, 1]}
              position={[-6, 2, 2]}
              rotation={[0, Math.PI / 2, 0]}
            />
            <Lightformer
              form="ring"
              intensity={1.1}
              color="#E0F2FE"
              scale={6}
              position={[5, 3, 4]}
            />
          </group>
        </Environment>

        {children}
      </Canvas>
    </div>
  );
}

export default SceneContainer;
