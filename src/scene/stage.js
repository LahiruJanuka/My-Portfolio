import * as THREE from "three";
import { RoomEnvironment } from "three/addons/environments/RoomEnvironment.js";
import { createInstrument } from "./instrument";
import { poses } from "./poses";

const lerp = (a, b, t) => a + (b - a) * t;
const damp = (dt, speed) => 1 - Math.exp(-dt * speed);

export function createStage(canvas, { reducedMotion = false } = {}) {
  const renderer = new THREE.WebGLRenderer({
    canvas,
    antialias: true,
    alpha: true,
    powerPreference: "high-performance",
  });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.setClearColor(0x000000, 0);
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 0.82;
  renderer.outputColorSpace = THREE.SRGBColorSpace;

  const scene = new THREE.Scene();
  scene.fog = new THREE.FogExp2(0x08090b, 0.032);
  const camera = new THREE.PerspectiveCamera(38, 1, 0.1, 80);
  camera.position.set(0, 0.35, 9.6);

  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTexture = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTexture;
  if ("environmentIntensity" in scene) scene.environmentIntensity = 0.42;
  pmrem.dispose();

  const key = new THREE.DirectionalLight(0xffe6c4, 3.1);
  key.position.set(4, 6, 5);
  const rim = new THREE.DirectionalLight(0x8ea3b5, 2);
  rim.position.set(-6, -2.5, -4);
  const fill = new THREE.PointLight(0xffc48a, 9, 14, 2);
  fill.position.set(0, 0, 1.6);
  scene.add(key, rim, fill);

  const instrument = createInstrument();
  scene.add(instrument.root);

  let reduced = reducedMotion;
  let target = poses.overture;
  let activeName = "overture";
  let hovered = -1;
  let satelliteScale = instrument.satellites.map(() => 1);
  let raf = 0;
  let running = true;
  let visible = true;
  let width = 1;
  let height = 1;
  let isMobile = false;
  const pointer = { x: 0, y: 0 };
  const pointerTarget = { x: 0, y: 0 };

  const current = {
    x: target.x,
    y: target.y,
    scale: target.scale,
    spread: target.spread,
    core: target.core,
    tilts: target.tilts.map((t) => [...t]),
  };
  const cameraPos = camera.position.clone();
  const clock = new THREE.Clock();

  const resize = () => {
    const rect = canvas.getBoundingClientRect();
    width = Math.max(1, Math.round(rect.width));
    height = Math.max(1, Math.round(rect.height));
    isMobile = width < 760;
    renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, isMobile ? 1.6 : 2));
    renderer.setSize(width, height, false);
    camera.aspect = width / height;
    camera.updateProjectionMatrix();
  };

  const onPointer = (event) => {
    pointerTarget.x = (event.clientX / window.innerWidth) * 2 - 1;
    pointerTarget.y = (event.clientY / window.innerHeight) * 2 - 1;
  };

  const onVisibility = () => {
    running = !document.hidden;
    if (running) clock.getDelta();
  };

  const frame = () => {
    raf = requestAnimationFrame(frame);
    if (!running || !visible) return;

    const dt = Math.min(clock.getDelta(), 0.05);
    const t = clock.elapsedTime;
    const k = reduced ? 1 : damp(dt, 3.2);

    current.x = lerp(current.x, target.x, k);
    current.y = lerp(current.y, target.y, k);
    current.scale = lerp(current.scale, target.scale, k);
    current.spread = lerp(current.spread, target.spread, k);
    current.core = lerp(current.core, target.core, k);

    instrument.rings.forEach((ring, i) => {
      const tilt = target.tilts[i] || [0, 0, 0];
      current.tilts[i][0] = lerp(current.tilts[i][0], tilt[0], k);
      current.tilts[i][1] = lerp(current.tilts[i][1], tilt[1], k);
      current.tilts[i][2] = lerp(current.tilts[i][2], tilt[2], k);
      ring.pivot.rotation.set(
        current.tilts[i][0],
        current.tilts[i][1],
        current.tilts[i][2],
      );
      ring.pivot.scale.setScalar(current.spread);
      if (!reduced) ring.spinner.rotation.z += ring.speed * dt;
    });

    instrument.satellites.forEach((satellite, i) => {
      const goal = i === hovered ? 1.45 : 1;
      satelliteScale[i] = lerp(satelliteScale[i], goal, damp(dt, 8));
      satellite.scale.setScalar(satelliteScale[i]);
    });

    pointer.x = lerp(pointer.x, reduced ? 0 : pointerTarget.x, damp(dt, 2.5));
    pointer.y = lerp(pointer.y, reduced ? 0 : pointerTarget.y, damp(dt, 2.5));

    const mobileScale = isMobile ? 0.46 : 1;
    instrument.root.position.set(
      (isMobile ? 0.55 : current.x) + pointer.x * 0.12,
      current.y + pointer.y * -0.1 - (isMobile ? 0.45 : 0),
      0,
    );
    instrument.root.scale.setScalar(current.scale * mobileScale);
    instrument.root.rotation.z = pointer.x * 0.03;

    const pulse = reduced ? 0 : Math.sin(t * 1.15) * 0.035;
    instrument.core.scale.setScalar((1 + pulse) * current.core);
    instrument.coreGroup.rotation.z = reduced ? 0 : t * 0.04;
    instrument.halo.material.opacity = 0.26 + current.core * 0.2;
    instrument.materials.core.emissiveIntensity = 1.8 + current.core * 0.9;

    cameraPos.x = lerp(cameraPos.x, pointer.x * 0.32, damp(dt, 2));
    cameraPos.y = lerp(cameraPos.y, 0.35 + pointer.y * -0.2, damp(dt, 2));
    camera.position.copy(cameraPos);
    camera.lookAt(0.35, 0, 0);

    renderer.render(scene, camera);
  };

  const resizeObserver = new ResizeObserver(resize);
  resizeObserver.observe(canvas);
  const intersection = new IntersectionObserver(
    ([entry]) => {
      visible = entry.isIntersecting;
    },
    { threshold: 0 },
  );
  intersection.observe(canvas);

  window.addEventListener("pointermove", onPointer, { passive: true });
  document.addEventListener("visibilitychange", onVisibility);
  resize();
  frame();

  return {
    setPose(name) {
      if (poses[name]) {
        target = poses[name];
        activeName = name;
      }
    },
    getPose() {
      return activeName;
    },
    setReducedMotion(value) {
      reduced = value;
    },
    setFocusedProject(index) {
      hovered = index;
    },
    dispose() {
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      intersection.disconnect();
      window.removeEventListener("pointermove", onPointer);
      document.removeEventListener("visibilitychange", onVisibility);
      scene.traverse((obj) => {
        if (obj.geometry) obj.geometry.dispose();
        if (obj.material) {
          const mats = Array.isArray(obj.material) ? obj.material : [obj.material];
          mats.forEach((m) => {
            if (m.map) m.map.dispose();
            m.dispose();
          });
        }
      });
      envTexture.dispose();
      renderer.dispose();
    },
  };
}
