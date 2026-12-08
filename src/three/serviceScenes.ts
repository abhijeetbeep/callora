import * as THREE from 'three';
import { CalloraMaterialLibrary } from './materials';

export interface Service3DPart {
  group: THREE.Group;
  primaryMesh: THREE.Mesh;
  basePos: THREE.Vector3;
  baseRot: THREE.Euler;
}

export interface Service3DAssembly {
  root: THREE.Group;
  coreGroup: THREE.Group;
  rings: THREE.Mesh[];
  items: Service3DPart[];
  disposables: THREE.BufferGeometry[];
  extraMaterials: THREE.Material[];
}

function createProfileCardGeo(): THREE.ExtrudeGeometry {
  const shape = new THREE.Shape();
  const w = 0.28;
  const h = 0.36;
  const r = 0.05;
  shape.moveTo(-w + r, -h);
  shape.lineTo(w - r, -h);
  shape.quadraticCurveTo(w, -h, w, -h + r);
  shape.lineTo(w, h - r);
  shape.quadraticCurveTo(w, h, w - r, h);
  shape.lineTo(-w + r, h);
  shape.quadraticCurveTo(-w, h, -w, h - r);
  shape.lineTo(-w, -h + r);
  shape.quadraticCurveTo(-w, -h, -w + r, -h);

  const geo = new THREE.ExtrudeGeometry(shape, {
    depth: 0.05,
    bevelEnabled: true,
    bevelThickness: 0.015,
    bevelSize: 0.015,
    bevelSegments: 2,
  });
  geo.center();
  return geo;
}

export function createServiceSculptureAssembly(
  slug: string,
  itemCount: number,
  mats: CalloraMaterialLibrary,
): Service3DAssembly {
  const root = new THREE.Group();
  const coreGroup = new THREE.Group();
  root.add(coreGroup);

  const rings: THREE.Mesh[] = [];
  const items: Service3DPart[] = [];
  const disposables: THREE.BufferGeometry[] = [];
  const extraMaterials: THREE.Material[] = [];

  const count = Math.max(4, itemCount);

  // Subtle base contact shadow
  const shadowGeo = new THREE.CircleGeometry(2.5, 32);
  disposables.push(shadowGeo);
  const shadow = new THREE.Mesh(shadowGeo, mats.contactShadow);
  shadow.rotation.x = -Math.PI / 2;
  shadow.position.y = -2.1;
  root.add(shadow);

  if (slug === 'staff-augmentation') {
    // Interconnected 3D professional profiles, team nodes, and workforce network
    const coreRingGeo = new THREE.TorusGeometry(1.1, 0.045, 16, 64);
    const outerRingGeo = new THREE.TorusGeometry(1.95, 0.025, 14, 72);
    const hubGeo = new THREE.OctahedronGeometry(0.54, 1);
    const cardGeo = createProfileCardGeo();
    const badgeGeo = new THREE.SphereGeometry(0.11, 16, 16);
    disposables.push(coreRingGeo, outerRingGeo, hubGeo, cardGeo, badgeGeo);

    const hub = new THREE.Mesh(hubGeo, mats.opticalGlass);
    const innerCore = new THREE.Mesh(new THREE.OctahedronGeometry(0.28, 0), mats.cobaltAlloy);
    disposables.push(innerCore.geometry);

    const ringA = new THREE.Mesh(coreRingGeo, mats.cobaltAlloy);
    ringA.rotation.x = Math.PI * 0.35;
    const ringB = new THREE.Mesh(outerRingGeo, mats.brushedSilver);
    ringB.rotation.x = -Math.PI * 0.32;
    ringB.rotation.z = Math.PI * 0.12;
    rings.push(ringA, ringB);
    coreGroup.add(hub, innerCore, ringA, ringB);

    const lineCoords: number[] = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const r = i % 2 === 0 ? 1.85 : 1.55;
      const pos = new THREE.Vector3(
        Math.cos(a) * r,
        Math.sin(a * 2) * 0.68,
        Math.sin(a) * r * 0.85,
      );
      lineCoords.push(0, 0, 0, pos.x, pos.y, pos.z);

      const g = new THREE.Group();
      g.position.copy(pos);

      const mat = (i % 2 === 0 ? mats.cobaltAlloy : mats.cyanCrystal).clone();
      extraMaterials.push(mat);
      const card = new THREE.Mesh(cardGeo, mat);
      const badge = new THREE.Mesh(badgeGeo, mats.alabasterCeramic);
      badge.position.set(0, 0.28, 0.06);
      g.add(card, badge);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: card,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(0, -a + Math.PI / 2, 0),
      });
    }

    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    disposables.push(netGeo);
    const netMat = new THREE.LineBasicMaterial({ color: '#3B82F6', transparent: true, opacity: 0.42 });
    extraMaterials.push(netMat);
    root.add(new THREE.LineSegments(netGeo, netMat));
  } else if (slug === 'ai-automation') {
    // 3D AI processor, layered neural wafers, and synaptic nodes
    const waferGeo = new THREE.BoxGeometry(1.3, 0.08, 1.3);
    const coreGeo = new THREE.IcosahedronGeometry(0.46, 1);
    const ringGeo = new THREE.TorusGeometry(1.55, 0.03, 16, 64);
    const nodeGeo = new THREE.OctahedronGeometry(0.24, 0);
    const haloGeo = new THREE.TorusGeometry(0.36, 0.018, 10, 32);
    disposables.push(waferGeo, coreGeo, ringGeo, nodeGeo, haloGeo);

    for (let w = -1; w <= 1; w++) {
      const wafer = new THREE.Mesh(waferGeo, w === 0 ? mats.cobaltAlloy : mats.opticalGlass);
      wafer.position.y = w * 0.26;
      coreGroup.add(wafer);
    }
    const core = new THREE.Mesh(coreGeo, mats.cyanCrystal);
    const ringA = new THREE.Mesh(ringGeo, mats.brushedSilver);
    ringA.rotation.x = Math.PI * 0.42;
    const ringB = new THREE.Mesh(ringGeo, mats.cobaltAlloy);
    ringB.rotation.y = Math.PI * 0.35;
    ringB.scale.setScalar(1.18);
    rings.push(ringA, ringB);
    coreGroup.add(core, ringA, ringB);

    const lineCoords: number[] = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const pos = new THREE.Vector3(
        Math.cos(a) * 1.9,
        Math.cos(a * 3) * 0.65,
        Math.sin(a) * 1.55,
      );
      lineCoords.push(0, 0, 0, pos.x, pos.y, pos.z);

      const g = new THREE.Group();
      g.position.copy(pos);
      const mat = (i % 2 === 0 ? mats.cyanCrystal : mats.cobaltAlloy).clone();
      extraMaterials.push(mat);
      const nMesh = new THREE.Mesh(nodeGeo, mat);
      const hMesh = new THREE.Mesh(haloGeo, mats.brushedSilver);
      hMesh.rotation.x = Math.PI * 0.4;
      g.add(nMesh, hMesh);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: nMesh,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(0, a, 0),
      });
    }

    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    disposables.push(netGeo);
    const netMat = new THREE.LineBasicMaterial({ color: '#06B6D4', transparent: true, opacity: 0.48 });
    extraMaterials.push(netMat);
    root.add(new THREE.LineSegments(netGeo, netMat));
  } else if (slug === 'digital-solutions') {
    // Interconnected glass dashboards and digital interface layers
    const panelGeo = new THREE.BoxGeometry(1.7, 1.05, 0.06);
    const frameGeo = new THREE.BoxGeometry(1.76, 1.11, 0.03);
    const barGeo = new THREE.BoxGeometry(0.45, 0.14, 0.08);
    const ringGeo = new THREE.TorusGeometry(2.05, 0.024, 12, 64);
    disposables.push(panelGeo, frameGeo, barGeo, ringGeo);

    const ring = new THREE.Mesh(ringGeo, mats.brushedSilver);
    ring.rotation.x = Math.PI * 0.45;
    rings.push(ring);
    coreGroup.add(ring);

    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1) - 0.5;
      const pos = new THREE.Vector3(t * 1.4, t * 1.15, -Math.abs(t) * 0.9 + 0.4);
      const g = new THREE.Group();
      g.position.copy(pos);

      const mat = (i % 2 === 0 ? mats.opticalGlass : mats.cyanCrystal).clone();
      extraMaterials.push(mat);
      const panel = new THREE.Mesh(panelGeo, mat);
      panel.scale.setScalar(0.75);
      const frame = new THREE.Mesh(frameGeo, mats.brushedSilver);
      frame.scale.setScalar(0.75);
      frame.position.z = -0.025;
      const relief = new THREE.Mesh(barGeo, mats.cobaltAlloy);
      relief.position.set(-0.22, 0.15, 0.04);

      g.add(frame, panel, relief);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: panel,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(-0.18, 0.35, 0),
      });
    }
  } else if (slug === 'hiring-solutions') {
    // Interactive candidate profiles and talent-matching networks
    const ringAGeo = new THREE.TorusGeometry(1.35, 0.038, 16, 64);
    const ringBGeo = new THREE.TorusGeometry(1.85, 0.026, 16, 64);
    const prismGeo = new THREE.CylinderGeometry(0.32, 0.32, 0.55, 6);
    const cardGeo = createProfileCardGeo();
    disposables.push(ringAGeo, ringBGeo, prismGeo, cardGeo);

    const centerHub = new THREE.Mesh(prismGeo, mats.cobaltAlloy);
    const ringA = new THREE.Mesh(ringAGeo, mats.cyanCrystal);
    ringA.rotation.x = Math.PI * 0.38;
    const ringB = new THREE.Mesh(ringBGeo, mats.brushedSilver);
    ringB.rotation.y = Math.PI * 0.25;
    rings.push(ringA, ringB);
    coreGroup.add(centerHub, ringA, ringB);

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const pos = new THREE.Vector3(Math.cos(a) * 1.78, Math.sin(a * 2) * 0.52, Math.sin(a) * 1.45);
      const g = new THREE.Group();
      g.position.copy(pos);

      const mat = (i % 2 === 0 ? mats.cobaltAlloy : mats.cyanCrystal).clone();
      extraMaterials.push(mat);
      const card = new THREE.Mesh(cardGeo, mat);
      g.add(card);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: card,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(0.1, -a, 0),
      });
    }
  } else if (slug === 'tech-development') {
    // Floating code panels, application interfaces, and layered software architecture
    const tierGeo = new THREE.CylinderGeometry(1.05, 1.15, 0.16, 8);
    const cubeGeo = new THREE.BoxGeometry(0.36, 0.36, 0.36);
    const bladeGeo = new THREE.BoxGeometry(0.7, 0.45, 0.05);
    const ringGeo = new THREE.TorusGeometry(1.75, 0.024, 12, 64);
    disposables.push(tierGeo, cubeGeo, bladeGeo, ringGeo);

    for (let t = 0; t < 3; t++) {
      const tier = new THREE.Mesh(tierGeo, t === 1 ? mats.opticalGlass : mats.alabasterCeramic);
      tier.position.y = (t - 1) * 0.62;
      tier.scale.setScalar(1 - t * 0.12);
      coreGroup.add(tier);
    }
    const orbit = new THREE.Mesh(ringGeo, mats.cobaltAlloy);
    orbit.rotation.x = Math.PI * 0.42;
    rings.push(orbit);
    coreGroup.add(orbit);

    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const pos = new THREE.Vector3(Math.cos(a) * 1.72, ((i % 3) - 1) * 0.58, Math.sin(a) * 1.55);
      const g = new THREE.Group();
      g.position.copy(pos);

      const mat = (i % 2 === 0 ? mats.cobaltAlloy : mats.cyanCrystal).clone();
      extraMaterials.push(mat);
      const mesh = new THREE.Mesh(i % 2 === 0 ? cubeGeo : bladeGeo, mat);
      g.add(mesh);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: mesh,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(0.2, a, 0),
      });
    }
  } else if (slug === 'digital-marketing') {
    // Analytics dashboards, growth columns, and multi-channel rings
    const discGeo = new THREE.CylinderGeometry(2.1, 2.2, 0.1, 48);
    const barGeo = new THREE.BoxGeometry(0.34, 1, 0.34);
    const ringGeo = new THREE.TorusGeometry(1.85, 0.028, 12, 64);
    disposables.push(discGeo, barGeo, ringGeo);

    const disc = new THREE.Mesh(discGeo, mats.alabasterCeramic);
    disc.position.y = -1.1;
    const ringA = new THREE.Mesh(ringGeo, mats.brushedSilver);
    ringA.rotation.x = Math.PI * 0.38;
    const ringB = new THREE.Mesh(ringGeo, mats.cyanCrystal);
    ringB.rotation.z = Math.PI * 0.34;
    rings.push(ringA, ringB);
    coreGroup.add(disc, ringA, ringB);

    for (let i = 0; i < count; i++) {
      const t = i / Math.max(1, count - 1) - 0.5;
      const h = 0.65 + (i / count) * 1.35;
      const pos = new THREE.Vector3(t * 2.75, -1.05 + h * 0.5, Math.sin(i * 0.8) * 0.45);
      const g = new THREE.Group();
      g.position.copy(pos);

      const mat = (i % 2 === 0 ? mats.cobaltAlloy : mats.cyanCrystal).clone();
      extraMaterials.push(mat);
      const bar = new THREE.Mesh(barGeo, mat);
      bar.scale.y = h;
      g.add(bar);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: bar,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(0, i * 0.25, 0),
      });
    }
  } else {
    // bpo-customer-operations: 3D communication network, support globe & connected channels
    const globeGeo = new THREE.SphereGeometry(0.92, 32, 32);
    const ringAGeo = new THREE.TorusGeometry(1.38, 0.03, 14, 64);
    const ringBGeo = new THREE.TorusGeometry(1.72, 0.024, 14, 64);
    const satGeo = new THREE.OctahedronGeometry(0.24, 0);
    const satRingGeo = new THREE.TorusGeometry(0.35, 0.016, 10, 28);
    disposables.push(globeGeo, ringAGeo, ringBGeo, satGeo, satRingGeo);

    const globe = new THREE.Mesh(globeGeo, mats.opticalGlass);
    const inner = new THREE.Mesh(new THREE.OctahedronGeometry(0.45, 1), mats.cobaltAlloy);
    disposables.push(inner.geometry);
    const ringA = new THREE.Mesh(ringAGeo, mats.cobaltAlloy);
    ringA.rotation.x = Math.PI * 0.34;
    const ringB = new THREE.Mesh(ringBGeo, mats.cyanCrystal);
    ringB.rotation.y = Math.PI * 0.4;
    rings.push(ringA, ringB);
    coreGroup.add(globe, inner, ringA, ringB);

    const lineCoords: number[] = [];
    for (let i = 0; i < count; i++) {
      const a = (i / count) * Math.PI * 2;
      const pos = new THREE.Vector3(
        Math.cos(a) * 1.85,
        Math.sin(a * 2) * 0.62,
        Math.sin(a) * 1.55,
      );
      lineCoords.push(0, 0, 0, pos.x, pos.y, pos.z);

      const g = new THREE.Group();
      g.position.copy(pos);
      const mat = (i % 2 === 0 ? mats.cyanCrystal : mats.cobaltAlloy).clone();
      extraMaterials.push(mat);
      const sat = new THREE.Mesh(satGeo, mat);
      const sRing = new THREE.Mesh(satRingGeo, mats.brushedSilver);
      sRing.rotation.x = Math.PI * 0.4;
      g.add(sat, sRing);
      root.add(g);

      items.push({
        group: g,
        primaryMesh: sat,
        basePos: pos.clone(),
        baseRot: new THREE.Euler(0, a, 0),
      });
    }

    const netGeo = new THREE.BufferGeometry();
    netGeo.setAttribute('position', new THREE.Float32BufferAttribute(lineCoords, 3));
    disposables.push(netGeo);
    const netMat = new THREE.LineBasicMaterial({ color: '#2563EB', transparent: true, opacity: 0.4 });
    extraMaterials.push(netMat);
    root.add(new THREE.LineSegments(netGeo, netMat));
  }

  return { root, coreGroup, rings, items, disposables, extraMaterials };
}
