import { useEffect, useMemo, useRef } from 'react';
import * as THREE from 'three';
import { useFrame, useThree } from '@react-three/fiber';
import { createCalloraMaterials, detectSoftwareGl } from './materials';
import { expDampFactor } from '../utils/sceneMath';
import { SceneContainer } from '../components/SceneContainer';

export interface TelemetryPillar {
  id: string;
  label: string;
  score: number;
  throughput: number;
  unit: string;
}

export interface TelemetrySeriesPoint {
  hour: string;
  humanOps: number;
  aiAutomated: number;
  slaCompliance: number;
}

interface Dashboard3DWidgetCanvasProps {
  pillars: TelemetryPillar[];
  series: TelemetrySeriesPoint[];
  selectedPillarIdx: number;
  onSelectPillar: (idx: number) => void;
  viewMode: 'overview' | 'throughput' | 'harmony';
}

const _dummy = new THREE.Object3D();
const _targetCam = new THREE.Vector3();

function Dashboard3DContent({
  pillars,
  series,
  selectedPillarIdx,
  onSelectPillar,
  viewMode,
  userControllingRef,
  cameraPresetDirtyRef,
}: Dashboard3DWidgetCanvasProps & {
  userControllingRef: React.MutableRefObject<boolean>;
  cameraPresetDirtyRef: React.MutableRefObject<boolean>;
}) {
  const { gl, camera } = useThree();
  const isSoftwareGl = useMemo(() => detectSoftwareGl(), []);

  const dataRef = useRef({
    pillars,
    series,
    selectedPillarIdx,
    viewMode,
    onSelectPillar,
  });

  dataRef.current = {
    pillars,
    series,
    selectedPillarIdx,
    viewMode,
    onSelectPillar,
  };

  const sceneAssets = useMemo(() => {
    const mats = createCalloraMaterials(isSoftwareGl, gl);

    const discGeo = new THREE.CylinderGeometry(4.4, 4.5, 0.12, 48);
    const ringBorderGeo = new THREE.TorusGeometry(4.42, 0.03, 12, 64);

    // 1. Central 3D SLA Harmonic Gyro Core
    const coreGroup = new THREE.Group();
    const coreGeo = new THREE.OctahedronGeometry(0.62, 1);
    const coreInnerGeo = new THREE.OctahedronGeometry(0.32, 0);
    const coreRingGeo = new THREE.TorusGeometry(1.05, 0.03, 12, 48);
    const coreMesh = new THREE.Mesh(coreGeo, mats.opticalGlass);
    const coreInner = new THREE.Mesh(coreInnerGeo, mats.cobaltAlloy);
    const coreRingA = new THREE.Mesh(coreRingGeo, mats.cobaltAlloy);
    const coreRingB = new THREE.Mesh(coreRingGeo, mats.cyanCrystal);
    coreRingA.rotation.x = Math.PI * 0.34;
    coreRingB.rotation.z = Math.PI * 0.34;
    coreGroup.position.y = 1.45;
    coreGroup.add(coreMesh, coreInner, coreRingA, coreRingB);

    // 2. Seven Interactive Service Pillar Towers
    const towerBaseGeo = new THREE.CylinderGeometry(0.34, 0.42, 0.14, 6);
    const towerBarGeo = new THREE.BoxGeometry(0.38, 1, 0.38);
    const towerCapGeo = new THREE.OctahedronGeometry(0.22, 0);
    const hitGeo = new THREE.CylinderGeometry(0.48, 0.48, 2.2, 8);
    const hitMat = new THREE.MeshBasicMaterial({ visible: false });

    const towersRoot = new THREE.Group();
    const pillarMeshes: {
      group: THREE.Group;
      bar: THREE.Mesh;
      cap: THREE.Mesh;
      hit: THREE.Mesh;
    }[] = [];

    for (let i = 0; i < 7; i++) {
      const angle = (i / 7) * Math.PI * 2;
      const rx = Math.cos(angle) * 2.15;
      const rz = Math.sin(angle) * 2.15;

      const g = new THREE.Group();
      g.position.set(rx, 0, rz);

      const base = new THREE.Mesh(towerBaseGeo, mats.brushedSilver);
      base.position.y = 0.04;

      const barMat = (i % 2 === 0 ? mats.cobaltAlloy : mats.cyanCrystal).clone();
      const bar = new THREE.Mesh(towerBarGeo, barMat);
      bar.position.y = 0.6;

      const cap = new THREE.Mesh(towerCapGeo, mats.alabasterCeramic);
      cap.position.y = 1.35;

      const hit = new THREE.Mesh(hitGeo, hitMat);
      hit.position.y = 1.0;
      hit.userData = { pillarIdx: i };

      g.add(base, bar, cap, hit);
      towersRoot.add(g);
      pillarMeshes.push({ group: g, bar, cap, hit });
    }

    // 3. Outer 24-Hour Instanced Telemetry Bar Ring
    const barInstGeo = new THREE.BoxGeometry(0.16, 1, 0.16);
    const barInstMat = new THREE.MeshStandardMaterial({
      color: '#FFFFFF',
      roughness: 0.25,
      metalness: 0.45,
    });
    const seriesBars = new THREE.InstancedMesh(barInstGeo, barInstMat, 48);
    seriesBars.frustumCulled = false;
    const colorA = new THREE.Color('#2563EB');
    const colorB = new THREE.Color('#06B6D4');
    for (let i = 0; i < 48; i++) {
      seriesBars.setColorAt(i, i < 24 ? colorA : colorB);
    }
    if (seriesBars.instanceColor) seriesBars.instanceColor.needsUpdate = true;

    return {
      mats,
      discGeo,
      ringBorderGeo,
      coreGroup,
      coreInner,
      coreRingA,
      coreRingB,
      coreGeo,
      coreInnerGeo,
      coreRingGeo,
      towersRoot,
      pillarMeshes,
      towerBaseGeo,
      towerBarGeo,
      towerCapGeo,
      hitGeo,
      hitMat,
      seriesBars,
      barInstGeo,
      barInstMat,
    };
  }, [gl, isSoftwareGl]);

  const raycaster = useMemo(() => new THREE.Raycaster(), []);
  const pointer = useMemo(() => new THREE.Vector2(), []);
  const lastViewModeRef = useRef(viewMode);

  useEffect(() => {
    const interactables = sceneAssets.pillarMeshes.map((p) => p.hit);
    const onClick = (e: MouseEvent) => {
      const rect = gl.domElement.getBoundingClientRect();
      if (rect.width === 0 || rect.height === 0) return;
      pointer.set(
        ((e.clientX - rect.left) / rect.width) * 2 - 1,
        -((e.clientY - rect.top) / rect.height) * 2 + 1,
      );
      raycaster.setFromCamera(pointer, camera);
      const hits = raycaster.intersectObjects(interactables, false);
      if (hits.length > 0 && typeof hits[0].object.userData?.pillarIdx === 'number') {
        dataRef.current.onSelectPillar(hits[0].object.userData.pillarIdx);
      }
    };

    gl.domElement.addEventListener('click', onClick);
    return () => {
      gl.domElement.removeEventListener('click', onClick);
    };
  }, [camera, gl.domElement, pointer, raycaster, sceneAssets.pillarMeshes]);

  useEffect(() => {
    return () => {
      sceneAssets.discGeo.dispose();
      sceneAssets.ringBorderGeo.dispose();
      sceneAssets.coreGeo.dispose();
      sceneAssets.coreInnerGeo.dispose();
      sceneAssets.coreRingGeo.dispose();
      sceneAssets.towerBaseGeo.dispose();
      sceneAssets.towerBarGeo.dispose();
      sceneAssets.towerCapGeo.dispose();
      sceneAssets.hitGeo.dispose();
      sceneAssets.hitMat.dispose();
      sceneAssets.barInstGeo.dispose();
      sceneAssets.barInstMat.dispose();
      sceneAssets.pillarMeshes.forEach((p) => (p.bar.material as THREE.Material).dispose());
      sceneAssets.mats.dispose();
    };
  }, [sceneAssets]);

  useFrame((state, rawDelta) => {
    const dt = Math.min(rawDelta, 0.08);
    const elapsed = state.clock.elapsedTime;
    const damp = expDampFactor(6.0, dt);

    const { pillars: curPillars, series: curSeries, selectedPillarIdx: selIdx, viewMode: vm } =
      dataRef.current;

    if (vm !== lastViewModeRef.current) {
      lastViewModeRef.current = vm;
      cameraPresetDirtyRef.current = true;
      userControllingRef.current = false;
    }

    if (cameraPresetDirtyRef.current && !userControllingRef.current) {
      if (vm === 'overview') _targetCam.set(0, 4.6, 8.6);
      else if (vm === 'throughput') _targetCam.set(5.4, 3.8, 6.2);
      else _targetCam.set(0, 7.2, 4.2);

      camera.position.lerp(_targetCam, damp);
      if (camera.position.distanceTo(_targetCam) < 0.05) {
        cameraPresetDirtyRef.current = false;
      }
    }

    sceneAssets.coreInner.rotation.y = elapsed * 0.7;
    sceneAssets.coreRingA.rotation.z = elapsed * 0.45;
    sceneAssets.coreRingB.rotation.y = -elapsed * 0.35;

    sceneAssets.pillarMeshes.forEach((pm, idx) => {
      const pData = curPillars[idx];
      const normH = pData ? Math.max(0.4, ((pData.score - 55) / 45) * 1.9) : 1.0;
      const selected = idx === selIdx;

      pm.bar.scale.y += (normH - pm.bar.scale.y) * damp;
      pm.bar.position.y = 0.1 + pm.bar.scale.y * 0.5;
      pm.cap.position.y = 0.25 + pm.bar.scale.y;
      pm.cap.rotation.y = elapsed * (selected ? 1.8 : 0.6);

      const m = pm.bar.material as THREE.MeshStandardMaterial;
      m.emissive.set(selected ? '#06B6D4' : '#000000');
      m.emissiveIntensity = selected ? 0.5 : 0;
    });

    for (let i = 0; i < 24; i++) {
      const pt = curSeries[i] ?? { humanOps: 60, aiAutomated: 75, slaCompliance: 96 };
      const angle = (i / 24) * Math.PI * 2;
      const hHuman = 0.25 + (pt.humanOps / 100) * 1.15;
      const hAi = 0.25 + (pt.aiAutomated / 100) * 1.35;

      _dummy.position.set(Math.cos(angle) * 3.35, hHuman * 0.5, Math.sin(angle) * 3.35);
      _dummy.rotation.set(0, -angle, 0);
      _dummy.scale.set(1, hHuman, 1);
      _dummy.updateMatrix();
      sceneAssets.seriesBars.setMatrixAt(i, _dummy.matrix);

      _dummy.position.set(Math.cos(angle) * 3.72, hAi * 0.5, Math.sin(angle) * 3.72);
      _dummy.rotation.set(0, -angle, 0);
      _dummy.scale.set(1, hAi, 1);
      _dummy.updateMatrix();
      sceneAssets.seriesBars.setMatrixAt(24 + i, _dummy.matrix);
    }
    sceneAssets.seriesBars.instanceMatrix.needsUpdate = true;
  });

  return (
    <>
      <mesh
        geometry={sceneAssets.discGeo}
        material={sceneAssets.mats.alabasterCeramic}
        position={[0, -0.1, 0]}
      />
      <mesh
        geometry={sceneAssets.ringBorderGeo}
        material={sceneAssets.mats.brushedSilver}
        rotation={[Math.PI / 2, 0, 0]}
        position={[0, -0.02, 0]}
      />
      <primitive object={sceneAssets.coreGroup} />
      <primitive object={sceneAssets.towersRoot} />
      <primitive object={sceneAssets.seriesBars} />
    </>
  );
}

export function Dashboard3DWidgetCanvas(props: Dashboard3DWidgetCanvasProps) {
  const userControllingRef = useRef(false);
  const cameraPresetDirtyRef = useRef(true);

  return (
    <SceneContainer
      testId="dashboard-3d-canvas"
      ariaLabel="Interactive 3D Real-Time Operations Data Visualization"
      className="h-full w-full min-h-[380px] rounded-2xl overflow-hidden border border-[#E2E8F0] bg-[#F8FBFF]"
      backgroundColor="#F8FBFF"
      fogDensity={0.045}
      cameraPosition={[0, 4.6, 8.6]}
      fov={42}
      enableOrbitControls
      orbitMinDistance={4.5}
      orbitMaxDistance={14}
      orbitMaxPolarAngle={Math.PI * 0.46}
      onOrbitStart={() => {
        userControllingRef.current = true;
        cameraPresetDirtyRef.current = false;
      }}
    >
      <Dashboard3DContent
        {...props}
        userControllingRef={userControllingRef}
        cameraPresetDirtyRef={cameraPresetDirtyRef}
      />
    </SceneContainer>
  );
}
