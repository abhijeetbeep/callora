import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { createCalloraMaterials, detectSoftwareGl } from './materials';
import {
  createHeroOrbAssembly,
  createProcessWorkflowAssembly,
  createServiceNodesAssembly,
  createTechEcosystemAssembly,
} from './assemblies';
import {
  computeServiceNodePosition,
  expDampFactor,
  interpolateSceneByScroll,
} from '../utils/sceneMath';
import { SceneContainer, SHARED_CAMERA_CONFIG } from '../components/SceneContainer';

export interface WorldInteractionEvent {
  kind: 'hero' | 'service' | 'process' | 'tech';
  id: string;
  index?: number;
}

interface CalloraWorldCanvasProps {
  scrollProgressRef: React.MutableRefObject<number>;
  focusedServiceIndex: number | null;
  activeProcessIndex: number;
  activeTechIndex: number;
  onSelectObject: (event: WorldInteractionEvent) => void;
  reducedMotion?: boolean;
}

// Pre-allocated scratch vectors outside render loop (zero GC)
const _camPosTarget = new THREE.Vector3();
const _lookTarget = new THREE.Vector3();
const _currentLook = new THREE.Vector3(0, 0, 0);
const _pulsePos = new THREE.Vector3();
const _mouseVec = new THREE.Vector2();

function CalloraWorldContent({
  scrollProgressRef,
  focusedServiceIndex,
  activeProcessIndex,
  activeTechIndex,
  onSelectObject,
  reducedMotion = false,
}: CalloraWorldCanvasProps) {
  const { gl, camera, size } = useThree();
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  const stateRef = useRef({
    focusedServiceIndex,
    activeProcessIndex,
    activeTechIndex,
    reducedMotion,
    onSelectObject,
  });

  stateRef.current = {
    focusedServiceIndex,
    activeProcessIndex,
    activeTechIndex,
    reducedMotion,
    onSelectObject,
  };

  const assemblies = useMemo(() => {
    const mats = createCalloraMaterials(isSoftwareGl, gl);
    const floorGeo = new THREE.PlaneGeometry(42, 42);
    const hero = createHeroOrbAssembly(mats);
    const services = createServiceNodesAssembly(mats);
    const process = createProcessWorkflowAssembly(mats);
    const ecosystem = createTechEcosystemAssembly(mats);

    const interactables: THREE.Object3D[] = [
      ...hero.heroNodes.map((n) => n.children[n.children.length - 1]),
      ...services.nodes.map((n) => n.hitMesh),
      ...process.stations.map((s) => s.hitMesh),
      ...ecosystem.techGroups.map((t) => t.hitMesh),
    ];

    return {
      mats,
      floorGeo,
      hero,
      services,
      process,
      ecosystem,
      interactables,
    };
  }, [gl, isSoftwareGl]);

  const pointerRef = useRef({ x: 0, y: 0 });
  const hoveredRef = useRef<WorldInteractionEvent | null>(null);
  const raycaster = useMemo(() => new THREE.Raycaster(), []);

  useEffect(() => {
    let lastRaycastTime = 0;

    const handlePointerMove = (e: PointerEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      const px = ((e.clientX - rect.left) / rect.width) * 2 - 1;
      const py = -((e.clientY - rect.top) / rect.height) * 2 + 1;
      pointerRef.current.x = px;
      pointerRef.current.y = py;

      const now = performance.now();
      if (now - lastRaycastTime < 75) return;
      lastRaycastTime = now;

      _mouseVec.set(px, py);
      raycaster.setFromCamera(_mouseVec, camera);
      const hits = raycaster.intersectObjects(assemblies.interactables, false);
      if (hits.length > 0 && hits[0].object.userData?.kind) {
        hoveredRef.current = hits[0].object.userData as WorldInteractionEvent;
        gl.domElement.style.cursor = 'pointer';
      } else {
        hoveredRef.current = null;
        gl.domElement.style.cursor = 'default';
      }
    };

    const handleClick = (e: MouseEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      _mouseVec.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(_mouseVec, camera);
      const hits = raycaster.intersectObjects(assemblies.interactables, false);
      if (hits.length > 0 && hits[0].object.userData?.kind) {
        stateRef.current.onSelectObject(hits[0].object.userData as WorldInteractionEvent);
      }
    };

    window.addEventListener('pointermove', handlePointerMove, { passive: true });
    gl.domElement.addEventListener('click', handleClick);

    return () => {
      window.removeEventListener('pointermove', handlePointerMove);
      gl.domElement.removeEventListener('click', handleClick);
    };
  }, [assemblies.interactables, camera, gl.domElement, raycaster]);

  useEffect(() => {
    return () => {
      assemblies.floorGeo.dispose();
      assemblies.hero.disposables.forEach((g) => g.dispose());
      assemblies.services.disposables.forEach((g) => g.dispose());
      assemblies.process.disposables.forEach((g) => g.dispose());
      assemblies.ecosystem.disposables.forEach((g) => g.dispose());
      assemblies.mats.dispose();
    };
  }, [assemblies]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.08);
    const elapsed = stateRef.current.reducedMotion ? 0 : state.clock.elapsedTime;
    const damp = expDampFactor(6.5, dt);

    const scrollP = scrollProgressRef.current;
    const sceneState = interpolateSceneByScroll(scrollP);
    const { focusedServiceIndex: focusedIdx, activeProcessIndex: procIdx, activeTechIndex: techIdx } =
      stateRef.current;

    const aspect = size.width / Math.max(1, size.height);
    const isNarrow = aspect < 1.05;
    const parallaxX = isNarrow ? 0 : pointerRef.current.x * 0.42;
    const parallaxY = isNarrow ? 0 : pointerRef.current.y * 0.24;

    const offsetX = isNarrow ? 0 : sceneState.sphereOffset[0];
    const offsetY = isNarrow && sceneState.activeChapter === 'hero' ? 2.15 : sceneState.sphereOffset[1];

    // 1. Camera damping
    _camPosTarget.set(
      sceneState.cameraPos[0] + parallaxX,
      sceneState.cameraPos[1] + parallaxY,
      isNarrow ? sceneState.cameraPos[2] + 3.2 : sceneState.cameraPos[2],
    );
    camera.position.lerp(_camPosTarget, damp);

    _lookTarget.set(sceneState.lookAt[0], sceneState.lookAt[1], sceneState.lookAt[2]);
    _currentLook.lerp(_lookTarget, damp);
    camera.lookAt(_currentLook);

    const { hero, services, process, ecosystem } = assemblies;
    const hoveredUserData = hoveredRef.current;

    // 2. Hero Orb Sphere transformation
    hero.group.position.x += (offsetX - hero.group.position.x) * damp;
    hero.group.position.y +=
      (offsetY + Math.sin(elapsed * 0.9) * 0.08 - hero.group.position.y) * damp;
    hero.group.position.z += (sceneState.sphereOffset[2] - hero.group.position.z) * damp;

    const targetScale = isNarrow ? sceneState.sphereScale * 0.78 : sceneState.sphereScale;
    hero.group.scale.x += (targetScale - hero.group.scale.x) * damp;
    hero.group.scale.y += (targetScale - hero.group.scale.y) * damp;
    hero.group.scale.z += (targetScale - hero.group.scale.z) * damp;

    hero.corePrism.rotation.y = elapsed * 0.45 + scrollP * Math.PI * 2;
    hero.corePrism.rotation.x = Math.sin(elapsed * 0.35) * 0.25;
    hero.ringA.rotation.z = elapsed * 0.32;
    hero.ringB.rotation.y = -elapsed * 0.28;
    hero.outerGlass.rotation.y = elapsed * 0.12;

    hero.heroNodes.forEach((hn, idx) => {
      const isHovered = hoveredUserData?.kind === 'hero' && hoveredUserData.index === idx;
      const targetS = isHovered ? 1.35 : 1.0;
      hn.scale.x += (targetS - hn.scale.x) * damp;
      hn.scale.y += (targetS - hn.scale.y) * damp;
      hn.scale.z += (targetS - hn.scale.z) * damp;
      hn.rotation.y = elapsed * 0.6 + idx;
    });

    // 3. Seven Service Nodes constellation
    const hasFocus = focusedIdx !== null;
    const serviceOpacityScale = Math.max(
      0.25,
      sceneState.serviceSpread * 0.95 + (1 - sceneState.convergence) * 0.25,
    );
    services.root.visible = serviceOpacityScale > 0.15;
    services.nodes.forEach((sn, idx) => {
      const isFocused = focusedIdx === idx;
      const [tx, ty, tz] = computeServiceNodePosition(
        idx,
        services.nodes.length,
        sceneState.serviceSpread,
        elapsed * 0.65,
        isFocused,
        hasFocus,
      );
      sn.group.position.x += (tx + (isNarrow ? 0 : offsetX * 0.15) - sn.group.position.x) * damp;
      sn.group.position.y += (ty - sn.group.position.y) * damp;
      sn.group.position.z += (tz - sn.group.position.z) * damp;

      const isHover = hoveredUserData?.kind === 'service' && hoveredUserData.index === idx;
      const baseScale =
        (0.45 + sceneState.serviceSpread * 0.6) *
        (hasFocus ? (isFocused ? 1.38 : 0.72) : isHover ? 1.2 : 1.0);
      sn.group.scale.x += (baseScale - sn.group.scale.x) * damp;
      sn.group.scale.y += (baseScale - sn.group.scale.y) * damp;
      sn.group.scale.z += (baseScale - sn.group.scale.z) * damp;
      sn.haloRing.rotation.z = elapsed * 0.45 + idx;
      sn.accentMesh.rotation.y = elapsed * 0.55 + idx;
    });

    // 4. Four-stage Process Workflow illumination
    const wfScale = sceneState.workflowReveal;
    process.root.visible = wfScale > 0.08;
    process.root.scale.setScalar(0.3 + wfScale * 0.7);
    process.root.position.y = (1 - wfScale) * -2.6;
    process.stations.forEach((st, idx) => {
      const isActive = idx <= procIdx;
      const isCurrent = idx === procIdx;
      const mat = st.beacon.material as THREE.MeshStandardMaterial;
      mat.emissive.set(isCurrent ? '#06B6D4' : isActive ? '#2563EB' : '#000000');
      mat.emissiveIntensity = isCurrent ? 0.65 : isActive ? 0.25 : 0;
      st.beacon.rotation.y = elapsed * (isCurrent ? 1.4 : 0.4);
      const s = isCurrent ? 1.28 : 1.0;
      st.group.scale.x += (s - st.group.scale.x) * damp;
      st.group.scale.y += (s - st.group.scale.y) * damp;
      st.group.scale.z += (s - st.group.scale.z) * damp;
    });
    process.conduits.forEach((tube, idx) => {
      const active = idx < procIdx;
      const mat = tube.material as THREE.MeshStandardMaterial;
      mat.color.set(active ? '#06B6D4' : '#CBD5E1');
      mat.emissive.set(active ? '#2563EB' : '#000000');
      mat.emissiveIntensity = active ? 0.5 : 0;
    });
    const curveT = (elapsed * 0.22) % 1;
    process.curve.getPointAt(curveT, _pulsePos);
    process.pulseSphere.position.copy(_pulsePos);

    // 5. Technology Ecosystem expansion
    const eco = sceneState.ecosystemExpand;
    ecosystem.root.visible = eco > 0.06;
    ecosystem.root.scale.setScalar(0.45 + eco * 0.62);
    ecosystem.root.rotation.y = elapsed * 0.08;
    ecosystem.techGroups.forEach((tg, idx) => {
      const isSelected = idx === techIdx;
      const targetS = isSelected ? 1.32 : 0.95;
      tg.group.scale.x += (targetS - tg.group.scale.x) * damp;
      tg.group.scale.y += (targetS - tg.group.scale.y) * damp;
      tg.group.scale.z += (targetS - tg.group.scale.z) * damp;
      tg.group.rotation.y = -elapsed * 0.2 + idx;
    });
  });

  return (
    <>
      <mesh
        geometry={assemblies.floorGeo}
        material={assemblies.mats.gridFloor}
        rotation={[-Math.PI / 2, 0, 0]}
        position={[0, -2.42, 0]}
        receiveShadow={!isSoftwareGl}
      />
      <primitive object={assemblies.hero.group} />
      <primitive object={assemblies.services.root} />
      <primitive object={assemblies.process.root} />
      <primitive object={assemblies.ecosystem.root} />
    </>
  );
}

export function CalloraWorldCanvas(props: CalloraWorldCanvasProps) {
  return (
    <SceneContainer
      testId="hero-3d-canvas"
      ariaLabel="Interactive Callora 3D Digital Ecosystem"
      className="fixed inset-0 z-0 h-screen w-screen pointer-events-auto"
      cameraPosition={SHARED_CAMERA_CONFIG.defaultPosition}
      fov={SHARED_CAMERA_CONFIG.fov}
      backgroundColor="#F6FAFF"
      fogDensity={0.036}
    >
      <CalloraWorldContent {...props} />
    </SceneContainer>
  );
}
