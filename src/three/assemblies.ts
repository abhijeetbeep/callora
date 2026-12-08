import * as THREE from 'three';
import { CalloraMaterialLibrary } from './materials';
import { CALLORA_SERVICES, HERO_NODES, PROCESS_STAGES, TECH_ECOSYSTEM_NODES } from '../data/calloraData';

export interface HeroAssemblyHandle {
  group: THREE.Group;
  outerGlass: THREE.Mesh;
  corePrism: THREE.Mesh;
  ringA: THREE.Mesh;
  ringB: THREE.Mesh;
  heroNodes: THREE.Group[];
  disposables: THREE.BufferGeometry[];
}

export function createHeroOrbAssembly(mats: CalloraMaterialLibrary): HeroAssemblyHandle {
  const group = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];

  // 1. Inner faceted cobalt core prism
  const coreGeo = new THREE.OctahedronGeometry(0.68, 1);
  disposables.push(coreGeo);
  const corePrism = new THREE.Mesh(coreGeo, mats.cobaltAlloy);
  corePrism.castShadow = true;
  group.add(corePrism);

  // 2. Lathe precision meridian collar around core
  const collarPoints = [
    new THREE.Vector2(0.84, -0.06),
    new THREE.Vector2(0.95, -0.04),
    new THREE.Vector2(0.98, 0),
    new THREE.Vector2(0.95, 0.04),
    new THREE.Vector2(0.84, 0.06),
  ];
  const collarGeo = new THREE.LatheGeometry(collarPoints, 48);
  disposables.push(collarGeo);
  const meridianCollar = new THREE.Mesh(collarGeo, mats.brushedSilver);
  group.add(meridianCollar);

  // 3. Outer translucent blue optical glass shell
  const sphereGeo = new THREE.SphereGeometry(1.42, 40, 40);
  disposables.push(sphereGeo);
  const outerGlass = new THREE.Mesh(sphereGeo, mats.opticalGlass);
  outerGlass.renderOrder = 2;
  group.add(outerGlass);

  // 4. Geodesic wire lattice overlay (subtle structural clarity)
  const wireGeo = new THREE.IcosahedronGeometry(1.46, 1);
  const edgesGeo = new THREE.EdgesGeometry(wireGeo, 1);
  wireGeo.dispose();
  disposables.push(edgesGeo);
  const wireMat = new THREE.LineBasicMaterial({
    color: '#3B82F6',
    transparent: true,
    opacity: 0.24,
  });
  const wireMesh = new THREE.LineSegments(edgesGeo, wireMat);
  group.add(wireMesh);

  // 5. Primary tilted orbital gyro ring
  const ringAGeo = new THREE.TorusGeometry(1.88, 0.032, 16, 72);
  disposables.push(ringAGeo);
  const ringA = new THREE.Mesh(ringAGeo, mats.cobaltAlloy);
  ringA.rotation.x = Math.PI * 0.36;
  ringA.rotation.y = Math.PI * 0.14;
  group.add(ringA);

  // 6. Secondary counter-tilted cyan gyro ring
  const ringBGeo = new THREE.TorusGeometry(2.14, 0.022, 16, 72);
  disposables.push(ringBGeo);
  const ringB = new THREE.Mesh(ringBGeo, mats.cyanCrystal);
  ringB.rotation.x = -Math.PI * 0.28;
  ringB.rotation.z = Math.PI * 0.22;
  group.add(ringB);

  // 7. Polar precision caps (north & south)
  const capGeo = new THREE.CylinderGeometry(0.18, 0.28, 0.14, 24);
  disposables.push(capGeo);
  const northCap = new THREE.Mesh(capGeo, mats.brushedSilver);
  northCap.position.y = 1.44;
  const southCap = new THREE.Mesh(capGeo, mats.brushedSilver);
  southCap.position.y = -1.44;
  southCap.rotation.x = Math.PI;
  group.add(northCap, southCap);

  // 8. Soft radial contact shadow beneath hero centerpiece
  const shadowGeo = new THREE.CircleGeometry(2.3, 32);
  disposables.push(shadowGeo);
  const shadowDisc = new THREE.Mesh(shadowGeo, mats.contactShadow);
  shadowDisc.rotation.x = -Math.PI / 2;
  shadowDisc.position.y = -2.35;
  group.add(shadowDisc);

  // 9. Four clickable composite satellite nodes
  const nodeCoreGeo = new THREE.OctahedronGeometry(0.16, 0);
  const nodeRingGeo = new THREE.TorusGeometry(0.24, 0.018, 12, 32);
  const nodeCapGeo = new THREE.CylinderGeometry(0.08, 0.08, 0.06, 16);
  const hitGeo = new THREE.SphereGeometry(0.36, 12, 12);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  disposables.push(nodeCoreGeo, nodeRingGeo, nodeCapGeo, hitGeo);

  const nodeAngles = [
    [1.72, 0.92, 0.72],
    [-1.68, 0.65, 0.85],
    [1.55, -0.82, 0.95],
    [-1.48, -0.78, 0.82],
  ];

  const heroNodes: THREE.Group[] = HERO_NODES.map((node, idx) => {
    const ng = new THREE.Group();
    const [nx, ny, nz] = nodeAngles[idx % nodeAngles.length];
    ng.position.set(nx, ny, nz);

    const core = new THREE.Mesh(nodeCoreGeo, idx % 2 === 0 ? mats.cyanCrystal : mats.cobaltAlloy);
    const ring = new THREE.Mesh(nodeRingGeo, mats.brushedSilver);
    ring.rotation.x = Math.PI * 0.35;
    const cap = new THREE.Mesh(nodeCapGeo, mats.alabasterCeramic);
    cap.position.y = -0.18;

    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData = { kind: 'hero', index: idx, id: node.id };

    ng.add(core, ring, cap, hitMesh);
    group.add(ng);
    return ng;
  });

  return {
    group,
    outerGlass,
    corePrism,
    ringA,
    ringB,
    heroNodes,
    disposables,
  };
}

export interface ServiceNodeHandle {
  group: THREE.Group;
  hitMesh: THREE.Mesh;
  haloRing: THREE.Mesh;
  accentMesh: THREE.Mesh;
  index: number;
  id: string;
}

export function createServiceNodesAssembly(mats: CalloraMaterialLibrary): {
  root: THREE.Group;
  nodes: ServiceNodeHandle[];
  disposables: THREE.BufferGeometry[];
} {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];

  // Shared composite building geometries
  const basePedestalPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.42, 0),
    new THREE.Vector2(0.38, 0.12),
    new THREE.Vector2(0.24, 0.22),
    new THREE.Vector2(0, 0.22),
  ];
  const pedestalGeo = new THREE.LatheGeometry(basePedestalPoints, 24);
  const ringGeo = new THREE.TorusGeometry(0.62, 0.022, 12, 40);
  const hitGeo = new THREE.SphereGeometry(0.82, 12, 12);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  disposables.push(pedestalGeo, ringGeo, hitGeo);

  // Beveled hexagon prism for ExtrudeGeometry silhouettes
  const hexShape = new THREE.Shape();
  for (let i = 0; i < 6; i++) {
    const a = (i / 6) * Math.PI * 2;
    const x = Math.cos(a) * 0.28;
    const y = Math.sin(a) * 0.28;
    if (i === 0) hexShape.moveTo(x, y);
    else hexShape.lineTo(x, y);
  }
  hexShape.closePath();
  const hexGeo = new THREE.ExtrudeGeometry(hexShape, {
    depth: 0.26,
    bevelEnabled: true,
    bevelThickness: 0.04,
    bevelSize: 0.035,
    bevelSegments: 2,
  });
  hexGeo.center();
  disposables.push(hexGeo);

  const cylGeo = new THREE.CylinderGeometry(0.14, 0.18, 0.44, 16);
  const octGeo = new THREE.OctahedronGeometry(0.26, 0);
  const dodecaGeo = new THREE.DodecahedronGeometry(0.25, 0);
  const torusKnotGeo = new THREE.TorusKnotGeometry(0.22, 0.055, 48, 8, 2, 3);
  const finGeo = new THREE.BoxGeometry(0.52, 0.12, 0.12);
  disposables.push(cylGeo, octGeo, dodecaGeo, torusKnotGeo, finGeo);

  const nodes: ServiceNodeHandle[] = CALLORA_SERVICES.map((svc, idx) => {
    const g = new THREE.Group();

    // Part 1: Matte alabaster base pedestal (grounded pivot)
    const pedestal = new THREE.Mesh(pedestalGeo, mats.alabasterCeramic);
    pedestal.position.y = -0.45;
    g.add(pedestal);

    // Part 2: Primary beveled/sculpted body tailored to index (7 services)
    let primary: THREE.Mesh;
    if (idx === 0) {
      primary = new THREE.Mesh(hexGeo, mats.cobaltAlloy);
    } else if (idx === 1) {
      primary = new THREE.Mesh(torusKnotGeo, mats.cyanCrystal);
    } else if (idx === 2) {
      primary = new THREE.Mesh(hexGeo, mats.opticalGlass);
      primary.rotation.x = Math.PI / 4;
    } else if (idx === 3) {
      primary = new THREE.Mesh(cylGeo, mats.cobaltAlloy);
    } else if (idx === 4) {
      primary = new THREE.Mesh(octGeo, mats.cobaltAlloy);
    } else if (idx === 5) {
      primary = new THREE.Mesh(octGeo, mats.cyanCrystal);
    } else {
      primary = new THREE.Mesh(dodecaGeo, mats.cobaltAlloy);
    }
    primary.position.y = 0.05;
    g.add(primary);

    // Part 3: Brushed silver orbital halo collar
    const haloRing = new THREE.Mesh(ringGeo, mats.brushedSilver);
    haloRing.rotation.x = Math.PI * 0.38;
    haloRing.rotation.y = idx * 0.45;
    g.add(haloRing);

    // Part 4: Precision cross-bar or beacon accent
    const accentMesh = new THREE.Mesh(finGeo, idx % 2 === 0 ? mats.cyanCrystal : mats.brushedSilver);
    accentMesh.position.y = 0.36;
    accentMesh.rotation.y = idx * 0.6;
    g.add(accentMesh);

    // Invisible raycast proxy
    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData = { kind: 'service', index: idx, id: svc.id };
    g.add(hitMesh);

    root.add(g);
    return {
      group: g,
      hitMesh,
      haloRing,
      accentMesh,
      index: idx,
      id: svc.id,
    };
  });

  return { root, nodes, disposables };
}

export interface ProcessWorkflowHandle {
  root: THREE.Group;
  stations: {
    group: THREE.Group;
    beacon: THREE.Mesh;
    ring: THREE.Mesh;
    hitMesh: THREE.Mesh;
    index: number;
  }[];
  conduits: THREE.Mesh[];
  pulseSphere: THREE.Mesh;
  curve: THREE.CatmullRomCurve3;
  disposables: THREE.BufferGeometry[];
}

export function createProcessWorkflowAssembly(mats: CalloraMaterialLibrary): ProcessWorkflowHandle {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];

  const stationCoords: THREE.Vector3[] = [
    new THREE.Vector3(-4.2, -0.35, 0.6),
    new THREE.Vector3(-1.4, 0.25, -0.3),
    new THREE.Vector3(1.4, -0.15, 0.4),
    new THREE.Vector3(4.2, 0.35, -0.2),
  ];

  const baseGeo = new THREE.CylinderGeometry(0.46, 0.56, 0.16, 24);
  const stemGeo = new THREE.CylinderGeometry(0.12, 0.2, 0.45, 16);
  const beaconGeo = new THREE.OctahedronGeometry(0.28, 0);
  const ringGeo = new THREE.TorusGeometry(0.54, 0.025, 12, 36);
  const hitGeo = new THREE.SphereGeometry(0.75, 12, 12);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  disposables.push(baseGeo, stemGeo, beaconGeo, ringGeo, hitGeo);

  const stations = PROCESS_STAGES.map((stage, idx) => {
    const g = new THREE.Group();
    g.position.copy(stationCoords[idx]);

    const base = new THREE.Mesh(baseGeo, mats.alabasterCeramic);
    base.position.y = -0.35;
    const stem = new THREE.Mesh(stemGeo, mats.brushedSilver);
    stem.position.y = -0.08;
    const beacon = new THREE.Mesh(beaconGeo, mats.cobaltAlloy.clone());
    beacon.position.y = 0.28;
    const ring = new THREE.Mesh(ringGeo, mats.cyanCrystal.clone());
    ring.rotation.x = Math.PI / 2;
    ring.position.y = -0.24;

    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData = { kind: 'process', index: idx, id: stage.id };

    g.add(base, stem, beacon, ring, hitMesh);
    root.add(g);
    return { group: g, beacon, ring, hitMesh, index: idx };
  });

  // 3 segmented TubeGeometry conduits connecting the 4 stations
  const conduits: THREE.Mesh[] = [];
  for (let i = 0; i < stationCoords.length - 1; i++) {
    const p0 = stationCoords[i];
    const p1 = stationCoords[i + 1];
    const mid = p0.clone().lerp(p1, 0.5);
    mid.y += 0.35;
    const segCurve = new THREE.CatmullRomCurve3([p0, mid, p1]);
    const tubeGeo = new THREE.TubeGeometry(segCurve, 28, 0.045, 10, false);
    disposables.push(tubeGeo);
    const tubeMesh = new THREE.Mesh(tubeGeo, mats.conduitInactive.clone());
    root.add(tubeMesh);
    conduits.push(tubeMesh);
  }

  const curve = new THREE.CatmullRomCurve3(stationCoords);
  const pulseGeo = new THREE.SphereGeometry(0.11, 16, 16);
  disposables.push(pulseGeo);
  const pulseSphere = new THREE.Mesh(pulseGeo, mats.cyanCrystal);
  root.add(pulseSphere);

  return { root, stations, conduits, pulseSphere, curve, disposables };
}

export interface EcosystemHandle {
  root: THREE.Group;
  techGroups: {
    group: THREE.Group;
    hitMesh: THREE.Mesh;
    index: number;
    id: string;
  }[];
  particles: THREE.InstancedMesh;
  connections: THREE.LineSegments;
  disposables: THREE.BufferGeometry[];
}

export function createTechEcosystemAssembly(mats: CalloraMaterialLibrary): EcosystemHandle {
  const root = new THREE.Group();
  const disposables: THREE.BufferGeometry[] = [];

  const pillarPoints = [
    new THREE.Vector2(0, 0),
    new THREE.Vector2(0.28, 0),
    new THREE.Vector2(0.22, 0.36),
    new THREE.Vector2(0.30, 0.44),
    new THREE.Vector2(0, 0.44),
  ];
  const pillarGeo = new THREE.LatheGeometry(pillarPoints, 20);
  const prismGeo = new THREE.IcosahedronGeometry(0.22, 0);
  const haloGeo = new THREE.TorusGeometry(0.40, 0.018, 10, 32);
  const hitGeo = new THREE.SphereGeometry(0.6, 10, 10);
  const hitMat = new THREE.MeshBasicMaterial({ visible: false });
  disposables.push(pillarGeo, prismGeo, haloGeo, hitGeo);

  const positions: THREE.Vector3[] = [];
  const techGroups = TECH_ECOSYSTEM_NODES.map((tech, idx) => {
    const angle = (idx / TECH_ECOSYSTEM_NODES.length) * Math.PI * 2;
    const rx = Math.cos(angle) * 3.8;
    const ry = Math.sin(angle * 2) * 0.65;
    const rz = Math.sin(angle) * 2.4;
    const pos = new THREE.Vector3(rx, ry, rz);
    positions.push(pos);

    const g = new THREE.Group();
    g.position.copy(pos);

    const base = new THREE.Mesh(pillarGeo, mats.alabasterCeramic);
    base.position.y = -0.4;
    const prism = new THREE.Mesh(prismGeo, idx % 2 === 0 ? mats.cobaltAlloy : mats.cyanCrystal);
    prism.position.y = 0.2;
    const halo = new THREE.Mesh(haloGeo, mats.brushedSilver);
    halo.rotation.x = Math.PI * 0.42;

    const hitMesh = new THREE.Mesh(hitGeo, hitMat);
    hitMesh.userData = { kind: 'tech', index: idx, id: tech.id };

    g.add(base, prism, halo, hitMesh);
    root.add(g);

    return { group: g, hitMesh, index: idx, id: tech.id };
  });

  // Connecting mesh lines between tech pillars
  const lineCoords: number[] = [];
  for (let i = 0; i < positions.length; i++) {
    const a = positions[i];
    const b = positions[(i + 1) % positions.length];
    const c = positions[(i + 2) % positions.length];
    lineCoords.push(a.x, a.y, a.z, b.x, b.y, b.z);
    lineCoords.push(a.x, a.y, a.z, c.x, c.y, c.z);
  }
  const lineGeo = new THREE.BufferGeometry();
  lineGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
  disposables.push(lineGeo);
  const lineMat = new THREE.LineBasicMaterial({
    color: '#3B82F6',
    transparent: true,
    opacity: 0.35,
  });
  const connections = new THREE.LineSegments(lineGeo, lineMat);
  root.add(connections);

  // Instanced floating geometric telemetry particles (> 20 items -> InstancedMesh)
  const particleCount = 96;
  const partGeo = new THREE.OctahedronGeometry(0.055, 0);
  disposables.push(partGeo);
  const partMat = new THREE.MeshStandardMaterial({
    color: '#3B82F6',
    roughness: 0.25,
    metalness: 0.45,
  });
  const particles = new THREE.InstancedMesh(partGeo, partMat, particleCount);
  particles.frustumCulled = false;

  const dummy = new THREE.Object3D();
  const color = new THREE.Color();
  for (let i = 0; i < particleCount; i++) {
    const theta = (i / particleCount) * Math.PI * 2 * 3;
    const radius = 2.6 + (i % 7) * 0.65;
    dummy.position.set(
      Math.cos(theta) * radius,
      ((i % 9) - 4) * 0.48,
      Math.sin(theta) * radius * 0.72,
    );
    const s = 0.75 + (i % 5) * 0.16;
    dummy.scale.setScalar(s);
    dummy.updateMatrix();
    particles.setMatrixAt(i, dummy.matrix);
    color.set(i % 3 === 0 ? '#06B6D4' : i % 3 === 1 ? '#2563EB' : '#93C5FD');
    particles.setColorAt(i, color);
  }
  particles.instanceMatrix.needsUpdate = true;
  if (particles.instanceColor) particles.instanceColor.needsUpdate = true;
  root.add(particles);

  return { root, techGroups, particles, connections, disposables };
}
