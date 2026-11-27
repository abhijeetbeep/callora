import * as THREE from 'three';

export function detectSoftwareGl(): boolean {
  if (typeof document === 'undefined') return false;
  try {
    const canvas = document.createElement('canvas');
    const gl = canvas.getContext('webgl2');
    if (!gl) return true;
    const ext = gl.getExtension('WEBGL_debug_renderer_info');
    const param = ext ? ext.UNMASKED_RENDERER_WEBGL : gl.RENDERER;
    const gpu = String(gl.getParameter(param) || '');
    gl.getExtension('WEBGL_lose_context')?.loseContext();
    return /SwiftShader|llvmpipe|softpipe|Software|Basic Render/i.test(gpu);
  } catch {
    return true;
  }
}

export interface CalloraMaterialLibrary {
  opticalGlass: THREE.MeshPhysicalMaterial;
  cyanCrystal: THREE.MeshPhysicalMaterial;
  cobaltAlloy: THREE.MeshStandardMaterial;
  brushedSilver: THREE.MeshStandardMaterial;
  alabasterCeramic: THREE.MeshStandardMaterial;
  conduitInactive: THREE.MeshStandardMaterial;
  conduitActive: THREE.MeshStandardMaterial;
  gridFloor: THREE.MeshStandardMaterial;
  contactShadow: THREE.MeshBasicMaterial;
  dispose: () => void;
}

function createMicroGridTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 256;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#F8FBFF';
  ctx.fillRect(0, 0, size, size);

  ctx.strokeStyle = 'rgba(37, 99, 235, 0.08)';
  ctx.lineWidth = 1;
  const step = 32;
  for (let i = 0; i <= size; i += step) {
    ctx.beginPath();
    ctx.moveTo(i, 0);
    ctx.lineTo(i, size);
    ctx.stroke();

    ctx.beginPath();
    ctx.moveTo(0, i);
    ctx.lineTo(size, i);
    ctx.stroke();
  }

  ctx.fillStyle = 'rgba(6, 182, 212, 0.18)';
  for (let x = 0; x <= size; x += step) {
    for (let y = 0; y <= size; y += step) {
      ctx.beginPath();
      ctx.arc(x, y, 1.5, 0, Math.PI * 2);
      ctx.fill();
    }
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(16, 16);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createBrushedBumpTexture(maxAnisotropy: number): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;

  ctx.fillStyle = '#808080';
  ctx.fillRect(0, 0, size, size);
  for (let y = 0; y < size; y += 2) {
    const shade = 116 + ((y * 17) % 28);
    ctx.fillStyle = `rgb(${shade},${shade},${shade})`;
    ctx.fillRect(0, y, size, 1);
  }

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.NoColorSpace;
  tex.wrapS = THREE.RepeatWrapping;
  tex.wrapT = THREE.RepeatWrapping;
  tex.repeat.set(3, 3);
  tex.anisotropy = maxAnisotropy;
  return tex;
}

function createContactShadowTexture(): THREE.CanvasTexture {
  const size = 128;
  const canvas = document.createElement('canvas');
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext('2d')!;
  const grad = ctx.createRadialGradient(size / 2, size / 2, 4, size / 2, size / 2, size / 2);
  grad.addColorStop(0, 'rgba(37, 99, 235, 0.28)');
  grad.addColorStop(0.5, 'rgba(15, 23, 42, 0.10)');
  grad.addColorStop(1, 'rgba(15, 23, 42, 0)');
  ctx.fillStyle = grad;
  ctx.fillRect(0, 0, size, size);

  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

export function createCalloraMaterials(
  isSoftwareGl: boolean,
  renderer: THREE.WebGLRenderer,
): CalloraMaterialLibrary {
  const maxAniso = Math.min(8, renderer.capabilities.getMaxAnisotropy() || 1);
  const gridTex = createMicroGridTexture(maxAniso);
  const bumpTex = createBrushedBumpTexture(maxAniso);
  const shadowTex = createContactShadowTexture();

  const opticalGlass = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#60A5FA'),
    metalness: 0.05,
    roughness: 0.08,
    transmission: isSoftwareGl ? 0 : 0.88,
    transparent: true,
    opacity: isSoftwareGl ? 0.38 : 1,
    ior: 1.52,
    thickness: 1.2,
    attenuationColor: new THREE.Color('#2563EB'),
    attenuationDistance: 2.2,
    clearcoat: 1.0,
    clearcoatRoughness: 0.06,
    depthWrite: false,
  });

  const cyanCrystal = new THREE.MeshPhysicalMaterial({
    color: new THREE.Color('#06B6D4'),
    metalness: 0.12,
    roughness: 0.12,
    clearcoat: 1.0,
    clearcoatRoughness: 0.08,
    emissive: new THREE.Color('#0284C7'),
    emissiveIntensity: 0.14,
  });

  const cobaltAlloy = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#2563EB'),
    metalness: 0.82,
    roughness: 0.24,
    bumpMap: bumpTex,
    bumpScale: 0.008,
  });

  const brushedSilver = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#E2E8F0'),
    metalness: 0.86,
    roughness: 0.22,
    bumpMap: bumpTex,
    bumpScale: 0.006,
  });

  const alabasterCeramic = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFFFFF'),
    metalness: 0.06,
    roughness: 0.68,
  });

  const conduitInactive = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#CBD5E1'),
    metalness: 0.35,
    roughness: 0.45,
    transparent: true,
    opacity: 0.72,
  });

  const conduitActive = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#06B6D4'),
    emissive: new THREE.Color('#2563EB'),
    emissiveIntensity: 0.55,
    metalness: 0.3,
    roughness: 0.18,
  });

  const gridFloor = new THREE.MeshStandardMaterial({
    color: new THREE.Color('#FFFFFF'),
    map: gridTex,
    roughness: 0.88,
    metalness: 0.02,
    transparent: true,
    opacity: 0.9,
  });

  const contactShadow = new THREE.MeshBasicMaterial({
    map: shadowTex,
    transparent: true,
    depthWrite: false,
    opacity: 0.85,
  });

  return {
    opticalGlass,
    cyanCrystal,
    cobaltAlloy,
    brushedSilver,
    alabasterCeramic,
    conduitInactive,
    conduitActive,
    gridFloor,
    contactShadow,
    dispose: () => {
      gridTex.dispose();
      bumpTex.dispose();
      shadowTex.dispose();
      opticalGlass.dispose();
      cyanCrystal.dispose();
      cobaltAlloy.dispose();
      brushedSilver.dispose();
      alabasterCeramic.dispose();
      conduitInactive.dispose();
      conduitActive.dispose();
      gridFloor.dispose();
      contactShadow.dispose();
    },
  };
}
