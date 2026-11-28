// 3D-cijferschijf van een kluis, als beeld voor de 24/7-wachtdienst.
// Een gekartelde draaiknop met wijzerplaat draait heen en weer zoals bij het
// invoeren van een combinatie; het middenstuk met "24/7" blijft rechtop staan.
// Met een muis kantelt de schijf licht mee en kan je de knop zelf draaien.
import * as THREE from 'three';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface DialApi {
  dispose: () => void;
}

interface Options {
  label: string; // "WACHTDIENST" of "SERVICE DE GARDE"
  reducedMotion?: boolean;
  interactive?: boolean;
}

const BLUE = '#05c1ed';
const INK = '#1f2529';
const SAND = '#f2ece5';

const R_KNOB = 44; // straal draaiknop
const R_FACE = 40; // straal wijzerplaat
const R_HUB = 21; // straal middenstuk

/** Wijzerplaat: antraciet met streepjes en de cijfers 0-55. */
function faceTexture(): THREE.CanvasTexture {
  const size = 1024;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const mid = size / 2;
  const scale = mid / R_FACE;
  g.fillStyle = INK;
  g.beginPath();
  g.arc(mid, mid, mid, 0, Math.PI * 2);
  g.fill();
  // fijne concentrische ring
  g.strokeStyle = 'rgba(255,255,255,0.08)';
  g.lineWidth = 2;
  g.beginPath();
  g.arc(mid, mid, (R_HUB + 3) * scale, 0, Math.PI * 2);
  g.stroke();
  g.translate(mid, mid);
  for (let i = 0; i < 60; i++) {
    const major = i % 5 === 0;
    g.save();
    g.rotate((i / 60) * Math.PI * 2);
    g.strokeStyle = major ? '#ffffff' : 'rgba(255,255,255,0.45)';
    g.lineWidth = major ? 5 : 2.5;
    g.lineCap = 'round';
    g.beginPath();
    g.moveTo(0, -(R_FACE - 1.4) * scale);
    g.lineTo(0, -(R_FACE - (major ? 6.2 : 4)) * scale);
    g.stroke();
    if (major) {
      g.fillStyle = '#ffffff';
      g.font = `600 ${3.6 * scale}px "Inter Variable", system-ui, sans-serif`;
      g.textAlign = 'center';
      g.textBaseline = 'middle';
      g.fillText(String(i), 0, -(R_FACE - 10.6) * scale);
    }
    g.restore();
  }
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Middenstuk: zandkleurig met "24/7" en het label in blauw. */
function hubTexture(label: string): THREE.CanvasTexture {
  const size = 512;
  const c = document.createElement('canvas');
  c.width = c.height = size;
  const g = c.getContext('2d')!;
  const mid = size / 2;
  g.fillStyle = SAND;
  g.fillRect(0, 0, size, size);
  g.fillStyle = INK;
  g.textAlign = 'center';
  g.textBaseline = 'alphabetic';
  g.font = `700 150px "Plus Jakarta Sans Variable", system-ui, sans-serif`;
  g.fillText('24/7', mid, mid + 34);
  g.fillStyle = '#04566a';
  g.font = `600 ${label.length > 12 ? 34 : 40}px "Inter Variable", system-ui, sans-serif`;
  // letterafstand nabootsen
  const spaced = label.split('').join(' ');
  g.fillText(spaced, mid, mid + 104);
  const tex = new THREE.CanvasTexture(c);
  tex.colorSpace = THREE.SRGBColorSpace;
  tex.anisotropy = 8;
  return tex;
}

/** Gekartelde rand: een tandwielvorm met veel kleine ribbels. */
function knurledShape(radius: number, teeth: number, depth: number) {
  const s = new THREE.Shape();
  const steps = teeth * 4;
  for (let i = 0; i <= steps; i++) {
    const a = (i / steps) * Math.PI * 2;
    const phase = i % 4;
    const r = phase === 1 || phase === 2 ? radius : radius - depth;
    const x = Math.cos(a) * r;
    const y = Math.sin(a) * r;
    if (i === 0) s.moveTo(x, y);
    else s.lineTo(x, y);
  }
  return s;
}

export async function mountDial(container: HTMLElement, opts: Options): Promise<DialApi> {
  const { label, reducedMotion = false, interactive = true } = opts;

  // Lettertypes moeten geladen zijn voor ze op de textures getekend worden
  try {
    await Promise.all([
      document.fonts.load('700 150px "Plus Jakarta Sans Variable"'),
      document.fonts.load('600 40px "Inter Variable"'),
    ]);
  } catch {
    /* terugvallen op systeemlettertype */
  }

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(30, 1, 1, 1000);
  camera.position.set(0, 0, 215);
  camera.lookAt(0, 0, 0);

  const light = new THREE.DirectionalLight(0xffffff, 1.4);
  light.position.set(-60, 90, 120);
  scene.add(light);
  scene.add(new THREE.AmbientLight(0xffffff, 0.2));

  const nickel = new THREE.MeshStandardMaterial({ color: 0xd5dade, metalness: 1, roughness: 0.28 });
  const dark = new THREE.MeshStandardMaterial({ color: INK, metalness: 0.4, roughness: 0.45 });
  const blue = new THREE.MeshStandardMaterial({ color: BLUE, emissive: BLUE, emissiveIntensity: 0.25, roughness: 0.35 });

  const model = new THREE.Group();
  scene.add(model);

  // Vaste rozet achter de knop, met het blauwe wijzertje bovenaan
  const plateGeo = new THREE.CylinderGeometry(R_KNOB + 9, R_KNOB + 10, 3, 96);
  plateGeo.rotateX(Math.PI / 2);
  const plate = new THREE.Mesh(plateGeo, dark);
  plate.position.z = -3;
  model.add(plate);
  const pointerShape = new THREE.Shape();
  pointerShape.moveTo(0, -4.2);
  pointerShape.lineTo(4.2, 3);
  pointerShape.lineTo(-4.2, 3);
  pointerShape.lineTo(0, -4.2);
  const pointerGeo = new THREE.ExtrudeGeometry(pointerShape, { depth: 1.6, bevelEnabled: false });
  const pointer = new THREE.Mesh(pointerGeo, blue);
  pointer.position.set(0, R_KNOB + 5, -1.6);
  model.add(pointer);

  // Draaiknop: gekartelde rand + wijzerplaat
  const knob = new THREE.Group();
  model.add(knob);
  const knurlGeo = new THREE.ExtrudeGeometry(knurledShape(R_KNOB, 90, 1.1), {
    depth: 9,
    bevelEnabled: true,
    bevelThickness: 0.8,
    bevelSize: 0.6,
    bevelSegments: 2,
    curveSegments: 1,
  });
  knurlGeo.translate(0, 0, -2);
  knob.add(new THREE.Mesh(knurlGeo, nickel));
  const face = new THREE.Mesh(
    new THREE.CircleGeometry(R_FACE, 128),
    new THREE.MeshStandardMaterial({ map: faceTexture(), metalness: 0.2, roughness: 0.55 })
  );
  face.position.z = 7.9;
  knob.add(face);
  // verhoogde binnenrand van de knop
  const lip = new THREE.Mesh(new THREE.TorusGeometry(R_FACE + 0.6, 0.9, 12, 128), nickel);
  lip.position.z = 7.9;
  knob.add(lip);

  // Middenstuk: blijft rechtop, met een blauwe ring
  const hub = new THREE.Group();
  model.add(hub);
  const hubGeo = new THREE.CylinderGeometry(R_HUB, R_HUB, 5, 96);
  hubGeo.rotateX(Math.PI / 2);
  const hubMesh = new THREE.Mesh(hubGeo, new THREE.MeshStandardMaterial({ color: SAND, roughness: 0.6 }));
  hubMesh.position.z = 10;
  hub.add(hubMesh);
  // tekst op een aparte schijf: de UV's van een cilinderdeksel staan een kwartslag gedraaid
  const hubFace = new THREE.Mesh(
    new THREE.CircleGeometry(R_HUB, 96),
    new THREE.MeshStandardMaterial({ map: hubTexture(label), roughness: 0.6 })
  );
  hubFace.position.z = 12.52;
  hub.add(hubFace);
  const hubRing = new THREE.Mesh(new THREE.TorusGeometry(R_HUB + 0.6, 0.9, 12, 96), blue);
  hubRing.position.z = 12.4;
  hub.add(hubRing);

  // Grootte volgen
  const resize = () => {
    const w = container.clientWidth;
    const h = container.clientHeight;
    if (!w || !h) return;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    camera.updateProjectionMatrix();
  };
  const ro = new ResizeObserver(resize);
  ro.observe(container);
  resize();

  // Combinatie: 0 -> -264° -> -96° -> -360°, met korte pauzes (zoals de 2D-versie)
  const keys: [number, number][] = [
    [0, 0],
    [0.36, 0],
    [1.35, -264],
    [1.71, -264],
    [2.7, -96],
    [3.06, -96],
    [4.05, -360],
  ];
  const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
  const comboAngle = (t: number) => {
    if (t >= keys[keys.length - 1][0]) return keys[keys.length - 1][1];
    for (let i = 1; i < keys.length; i++) {
      const [t1, a1] = keys[i];
      const [t0, a0] = keys[i - 1];
      if (t <= t1) return a0 + (a1 - a0) * ease((t - t0) / (t1 - t0 || 1));
    }
    return 0;
  };

  // Interactie: kantelen naar de muis, knop slepen om te draaien
  let tiltX = 0;
  let tiltY = 0;
  let wantX = 0;
  let wantY = 0;
  let userAngle = 0;
  let dragging = false;
  let lastAngle = 0;
  const angleAt = (e: PointerEvent) => {
    const r = renderer.domElement.getBoundingClientRect();
    return Math.atan2(e.clientY - (r.top + r.height / 2), e.clientX - (r.left + r.width / 2));
  };
  const onMove = (e: PointerEvent) => {
    const r = container.getBoundingClientRect();
    wantY = ((e.clientX - (r.left + r.width / 2)) / r.width) * 0.6;
    wantX = ((e.clientY - (r.top + r.height / 2)) / r.height) * 0.5;
    if (dragging) {
      const a = angleAt(e);
      let d = a - lastAngle;
      if (d > Math.PI) d -= Math.PI * 2;
      if (d < -Math.PI) d += Math.PI * 2;
      userAngle -= (d * 180) / Math.PI;
      lastAngle = a;
    }
  };
  const onDown = (e: PointerEvent) => {
    dragging = true;
    lastAngle = angleAt(e);
    renderer.domElement.setPointerCapture(e.pointerId);
  };
  const onUp = () => (dragging = false);
  const onLeave = () => {
    wantX = 0;
    wantY = 0;
  };
  if (interactive) {
    window.addEventListener('pointermove', onMove);
    renderer.domElement.addEventListener('pointerdown', onDown);
    window.addEventListener('pointerup', onUp);
    container.addEventListener('pointerleave', onLeave);
  }

  // Animeren enkel als de schijf in beeld is; de combinatie start bij het eerste zicht
  let visible = false;
  let start = 0;
  let raf = 0;
  let disposed = false;
  const loop = () => {
    cancelAnimationFrame(raf);
    if (disposed || !visible || document.hidden) return;
    raf = requestAnimationFrame(loop);
    const now = performance.now();
    if (!start) start = now;
    const t = reducedMotion ? 99 : (now - start) / 1000;
    const angle = comboAngle(t) + userAngle;
    // CSS-rotatie met de klok = negatieve hoek rond z
    knob.rotation.z = (-angle * Math.PI) / 180;
    // rustige basiskanteling plus muis
    const idle = reducedMotion ? 0 : Math.sin(now / 2400) * 0.05;
    tiltX += (wantX - tiltX) * 0.08;
    tiltY += (wantY - tiltY) * 0.08;
    model.rotation.x = -0.22 + tiltX;
    model.rotation.y = 0.18 + tiltY + idle;
    renderer.render(scene, camera);
  };
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) loop();
  });
  io.observe(container);
  const onVis = () => loop();
  document.addEventListener('visibilitychange', onVis);

  return {
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
      pmrem.dispose();
      envTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
