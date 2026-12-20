import * as THREE from "three";

const TAU = Math.PI * 2;

function glowTexture() {
  const size = 256;
  const canvas = document.createElement("canvas");
  canvas.width = size;
  canvas.height = size;
  const ctx = canvas.getContext("2d");
  const g = ctx.createRadialGradient(size / 2, size / 2, 0, size / 2, size / 2, size / 2);
  g.addColorStop(0, "rgba(255, 206, 156, 0.95)");
  g.addColorStop(0.28, "rgba(255, 160, 90, 0.42)");
  g.addColorStop(0.6, "rgba(255, 130, 60, 0.12)");
  g.addColorStop(1, "rgba(255, 120, 50, 0)");
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, size, size);
  const tex = new THREE.CanvasTexture(canvas);
  tex.colorSpace = THREE.SRGBColorSpace;
  return tex;
}

function makeMaterials() {
  return {
    brass: new THREE.MeshStandardMaterial({
      color: 0xb4925e,
      metalness: 1,
      roughness: 0.29,
      envMapIntensity: 1.25,
    }),
    graphite: new THREE.MeshStandardMaterial({
      color: 0x23272c,
      metalness: 0.88,
      roughness: 0.36,
      envMapIntensity: 1.05,
    }),
    bone: new THREE.MeshStandardMaterial({
      color: 0xeae5d9,
      metalness: 0.25,
      roughness: 0.5,
      envMapIntensity: 0.8,
    }),
    plate: new THREE.MeshStandardMaterial({
      color: 0x0c0e10,
      metalness: 0.5,
      roughness: 0.45,
      envMapIntensity: 0.8,
    }),
    glass: new THREE.MeshPhysicalMaterial({
      color: 0x9db0bd,
      metalness: 0,
      roughness: 0.16,
      transparent: true,
      opacity: 0.15,
      side: THREE.DoubleSide,
      depthWrite: false,
      envMapIntensity: 1.4,
    }),
    core: new THREE.MeshStandardMaterial({
      color: 0xffd9b0,
      emissive: 0xff8a3d,
      emissiveIntensity: 2.6,
      roughness: 0.42,
      metalness: 0.1,
    }),
  };
}

/**
 * One precision instrument: five tilted rings, tick marks, four satellite
 * plates, a glass core and a warm halo. Everything is procedural geometry.
 */
export function createInstrument() {
  const root = new THREE.Group();
  const rings = [];
  const satellites = [];
  const materials = makeMaterials();

  const addRing = ({
    radius,
    tube,
    material,
    tilt,
    speed,
    ticks = 0,
    tickMaterial = materials.bone,
    arc = TAU,
    plates = false,
  }) => {
    const pivot = new THREE.Group();
    pivot.rotation.set(tilt[0], tilt[1], tilt[2]);

    const spinner = new THREE.Group();
    const torus = new THREE.Mesh(
      new THREE.TorusGeometry(radius, tube, 8, Math.max(120, Math.round(radius * 90)), arc),
      material,
    );
    spinner.add(torus);

    if (ticks > 0) {
      const tickGeo = new THREE.BoxGeometry(0.007, 1, 0.007);
      const inst = new THREE.InstancedMesh(tickGeo, tickMaterial, ticks);
      const dummy = new THREE.Object3D();
      for (let i = 0; i < ticks; i += 1) {
        const a = (i / ticks) * TAU;
        const long = i % 8 === 0;
        const len = long ? 0.16 : 0.07;
        const r = radius + len / 2 + 0.03;
        dummy.position.set(Math.cos(a) * r, Math.sin(a) * r, 0);
        dummy.rotation.set(0, 0, a - Math.PI / 2);
        dummy.scale.set(1, len, 1);
        dummy.updateMatrix();
        inst.setMatrixAt(i, dummy.matrix);
      }
      inst.instanceMatrix.needsUpdate = true;
      spinner.add(inst);
    }

    if (plates) {
      for (let i = 0; i < 4; i += 1) {
        const a = (i / 4) * TAU + 0.52;
        const group = new THREE.Group();
        group.position.set(Math.cos(a) * radius, Math.sin(a) * radius, 0.015);
        group.rotation.z = a;
        const frame = new THREE.Mesh(new THREE.BoxGeometry(0.4, 0.26, 0.012), materials.brass);
        const face = new THREE.Mesh(new THREE.BoxGeometry(0.35, 0.21, 0.018), materials.plate);
        face.position.z = 0.006;
        group.add(frame, face);
        spinner.add(group);
        satellites.push(group);
      }
    }

    pivot.add(spinner);
    root.add(pivot);
    const ring = { pivot, spinner, speed, baseTilt: tilt };
    rings.push(ring);
    return ring;
  };

  addRing({
    radius: 2.32,
    tube: 0.022,
    material: materials.graphite,
    tilt: [0.42, 0.2, 0.08],
    speed: 0.05,
    ticks: 120,
    tickMaterial: materials.bone,
    plates: true,
  });
  addRing({
    radius: 1.84,
    tube: 0.03,
    material: materials.brass,
    tilt: [1.12, -0.22, 0.32],
    speed: -0.038,
    ticks: 72,
    tickMaterial: materials.brass,
  });
  addRing({
    radius: 1.38,
    tube: 0.014,
    material: materials.bone,
    tilt: [0.2, 0.9, -0.18],
    speed: 0.062,
    ticks: 48,
    tickMaterial: materials.graphite,
  });
  addRing({
    radius: 0.92,
    tube: 0.024,
    material: materials.brass,
    tilt: [1.38, 0.32, 0.58],
    speed: -0.08,
  });
  addRing({
    radius: 0.58,
    tube: 0.01,
    material: materials.graphite,
    tilt: [0.7, 0.42, 1.08],
    speed: 0.1,
  });

  // Partial arcs for a more drafted, less mechanical silhouette.
  [
    [2.06, [0.9, 0.35, -0.1], 1.15],
    [1.62, [0.35, 1.2, 0.4], 0.9],
    [1.1, [1.3, -0.2, 0.9], 1.35],
  ].forEach(([radius, tilt, arc]) => {
    const mesh = new THREE.Mesh(
      new THREE.TorusGeometry(radius, 0.006, 6, 120, arc),
      materials.bone,
    );
    mesh.rotation.set(tilt[0], tilt[1], tilt[2]);
    root.add(mesh);
  });

  // Spindle through the core.
  const spindle = new THREE.Mesh(
    new THREE.CylinderGeometry(0.004, 0.004, 4.4, 6),
    materials.brass,
  );
  spindle.rotation.x = Math.PI / 2;
  root.add(spindle);

  const coreGroup = new THREE.Group();
  const core = new THREE.Mesh(new THREE.IcosahedronGeometry(0.135, 4), materials.core);
  const shell = new THREE.Mesh(new THREE.SphereGeometry(0.3, 40, 40), materials.glass);
  const halo = new THREE.Sprite(
    new THREE.SpriteMaterial({
      map: glowTexture(),
      color: 0xffb877,
      transparent: true,
      opacity: 0.55,
      depthWrite: false,
      blending: THREE.AdditiveBlending,
    }),
  );
  halo.scale.setScalar(2.6);
  coreGroup.add(halo, shell, core);
  root.add(coreGroup);

  return { root, rings, satellites, core, coreGroup, shell, halo, materials };
}
