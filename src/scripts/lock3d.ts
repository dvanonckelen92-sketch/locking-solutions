// 3D-demonstratieslot voor de hero: een europrofielcilinder met doorzichtige
// behuizing. De sleutel schuift erin, de pinnen zakken tot op de breuklijn
// (die blauw oplicht) en sleutel, rotor en nok draaien een kwartslag.
// Eenheden: millimeter. Z wijst naar de kijker (voorkant van de cilinder).
import * as THREE from 'three';
import { OrbitControls } from 'three/examples/jsm/controls/OrbitControls.js';
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js';

export interface LockApi {
  replay: () => void;
  dispose: () => void;
}

interface Options {
  /** Wordt aangeroepen als het slot open of dicht gaat (voor het label) */
  onState?: (open: boolean) => void;
  reducedMotion?: boolean;
  interactive?: boolean;
}

const BLUE = 0x05c1ed;
const INK = 0x1f2529;

const PLUG_R = 6.3; // straal van de rotor = hoogte van de breuklijn
const SHEAR_Y = -PLUG_R;
const PINS_Z = [10, 15, 20, 25, 30];
const CUTS = [1.2, 0.3, 1.9, 0.8, 1.5]; // insnijdingsdiepte per pin
const KEY_EDGE = -4.5; // onderkant van de sleutelbaard
const DRIVER_LEN = 4.5;
const CHAMBER_BOTTOM = -22;
const LOCKED_TOP = -1.2; // bovenkant sleutelpin zonder sleutel
const KEY_OUT = 34; // hoe ver de sleutel aanvankelijk buiten zit

const easeOut = (t: number) => 1 - Math.pow(1 - t, 3);
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);
const backOut = (t: number) => {
  const c1 = 1.6;
  const c3 = c1 + 1;
  return 1 + c3 * Math.pow(t - 1, 3) + c1 * Math.pow(t - 1, 2);
};
const clamp01 = (t: number) => Math.min(1, Math.max(0, t));

/** Europrofiel: cirkel van Ø17 met een vin naar onder, totale hoogte 33 mm. */
function profileShape(withBore: boolean) {
  const s = new THREE.Shape();
  const r = 8.5;
  const half = 5;
  const meet = -Math.sqrt(r * r - half * half);
  const a0 = Math.atan2(meet, half);
  s.moveTo(half, meet);
  s.absarc(0, 0, r, a0, Math.PI - a0, false);
  s.lineTo(-half, -19.5);
  s.absarc(0, -19.5, half, Math.PI, Math.PI * 2, false);
  s.lineTo(half, meet);
  if (withBore) {
    const hole = new THREE.Path();
    hole.absarc(0, 0, PLUG_R + 0.25, 0, Math.PI * 2, true);
    s.holes.push(hole);
  }
  return s;
}

function housingHalf(z0: number, length: number, mat: THREE.Material, edgeMat: THREE.LineBasicMaterial) {
  const geo = new THREE.ExtrudeGeometry(profileShape(true), {
    depth: length,
    bevelEnabled: true,
    bevelThickness: 0.6,
    bevelSize: 0.5,
    bevelSegments: 3,
    curveSegments: 56,
  });
  geo.translate(0, 0, z0);
  const g = new THREE.Group();
  g.add(new THREE.Mesh(geo, mat));
  g.add(new THREE.LineSegments(new THREE.EdgesGeometry(geo, 30), edgeMat));
  return g;
}

/** Sleutelbaard als profiel in het ZY-vlak, met V-insnijdingen boven elke pin. */
function keyBladeGeometry() {
  const s = new THREE.Shape();
  const top = 3.4;
  const tipZ = 6;
  const outZ = 40;
  s.moveTo(tipZ + 1.2, top);
  s.lineTo(outZ, top);
  s.lineTo(outZ, KEY_EDGE);
  // onderrand van buiten naar de punt, met insnijdingen
  for (let i = PINS_Z.length - 1; i >= 0; i--) {
    const z = PINS_Z[i];
    const d = CUTS[i];
    s.lineTo(z + 1.7, KEY_EDGE);
    s.lineTo(z + 0.45, KEY_EDGE + d);
    s.lineTo(z - 0.45, KEY_EDGE + d);
    s.lineTo(z - 1.7, KEY_EDGE);
  }
  s.lineTo(tipZ + 0.6, KEY_EDGE);
  s.lineTo(tipZ - 0.4, KEY_EDGE + 1.6);
  s.lineTo(tipZ - 0.4, top - 1.6);
  s.lineTo(tipZ + 1.2, top);
  const geo = new THREE.ExtrudeGeometry(s, { depth: 2, bevelEnabled: false, curveSegments: 4 });
  // vorm-x -> wereld-z, extrusie -> wereld-x
  geo.rotateY(-Math.PI / 2);
  geo.translate(1, 0, 0);
  return geo;
}

function keyBow(metal: THREE.Material) {
  const g = new THREE.Group();
  // hals tussen baard en kop
  const neck = new THREE.Mesh(new THREE.BoxGeometry(2, 8.6, 6), metal);
  neck.position.set(0, -0.55, 43);
  g.add(neck);
  // kop: afgeronde schijf met gat, antraciet met een blauwe ring
  const head = new THREE.Shape();
  head.absarc(0, 0, 11, 0, Math.PI * 2, false);
  const hole = new THREE.Path();
  hole.absarc(0, 4.5, 2.6, 0, Math.PI * 2, true);
  head.holes.push(hole);
  const headGeo = new THREE.ExtrudeGeometry(head, {
    depth: 3.2,
    bevelEnabled: true,
    bevelThickness: 0.8,
    bevelSize: 0.8,
    bevelSegments: 4,
    curveSegments: 48,
  });
  headGeo.rotateY(-Math.PI / 2);
  headGeo.translate(1.6, -0.5, 56);
  const headMat = new THREE.MeshStandardMaterial({ color: INK, roughness: 0.45, metalness: 0.15 });
  g.add(new THREE.Mesh(headGeo, headMat));
  const ring = new THREE.Mesh(
    new THREE.TorusGeometry(7.2, 0.55, 12, 64),
    new THREE.MeshStandardMaterial({ color: BLUE, emissive: BLUE, emissiveIntensity: 0.35, roughness: 0.3 })
  );
  ring.rotation.y = Math.PI / 2;
  ring.position.set(2.6, -0.5, 56);
  g.add(ring);
  const ring2 = ring.clone();
  ring2.position.x = -2.6;
  g.add(ring2);
  return g;
}

function spring(height: number, mat: THREE.Material) {
  const turns = 7;
  const pts: THREE.Vector3[] = [];
  const steps = turns * 24;
  for (let i = 0; i <= steps; i++) {
    const t = i / steps;
    const a = t * turns * Math.PI * 2;
    pts.push(new THREE.Vector3(Math.cos(a) * 1.15, -t * height, Math.sin(a) * 1.15));
  }
  const geo = new THREE.TubeGeometry(new THREE.CatmullRomCurve3(pts), steps, 0.2, 6, false);
  const mesh = new THREE.Mesh(geo, mat);
  mesh.userData.height = height;
  return mesh;
}

export function mountLock(container: HTMLElement, opts: Options = {}): LockApi {
  const { onState, reducedMotion = false, interactive = true } = opts;

  const renderer = new THREE.WebGLRenderer({ antialias: true, alpha: true, powerPreference: 'low-power' });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio, 2));
  renderer.outputColorSpace = THREE.SRGBColorSpace;
  renderer.toneMapping = THREE.ACESFilmicToneMapping;
  renderer.toneMappingExposure = 1.05;
  container.appendChild(renderer.domElement);

  const scene = new THREE.Scene();
  const pmrem = new THREE.PMREMGenerator(renderer);
  const envTex = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
  scene.environment = envTex;

  const camera = new THREE.PerspectiveCamera(28, 1, 1, 1000);
  // Het model is ±100 mm lang (achterkant cilinder tot sleutelkop) en staat rond de oorsprong
  // Vooral van opzij, zodat de pinnen en de breuklijn goed zichtbaar zijn
  camera.position.set(118, 34, 52);
  const target = new THREE.Vector3(0, -5, 6);
  camera.lookAt(target);

  const key = new THREE.DirectionalLight(0xffffff, 1.6);
  key.position.set(40, 80, 60);
  scene.add(key);
  scene.add(new THREE.AmbientLight(0xffffff, 0.25));

  // Materialen
  const nickel = new THREE.MeshStandardMaterial({ color: 0xd5dade, metalness: 1, roughness: 0.3 });
  const brass = new THREE.MeshStandardMaterial({ color: 0xcaa255, metalness: 1, roughness: 0.28 });
  const copper = new THREE.MeshStandardMaterial({ color: 0xb8743a, metalness: 1, roughness: 0.32 });
  const steel = new THREE.MeshStandardMaterial({ color: 0x9aa3a9, metalness: 1, roughness: 0.38 });
  const glass = new THREE.MeshPhysicalMaterial({
    color: 0xf4f8fa,
    metalness: 0,
    roughness: 0.06,
    transparent: true,
    opacity: 0.2,
    clearcoat: 1,
    clearcoatRoughness: 0.05,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const edgeMat = new THREE.LineBasicMaterial({ color: INK, transparent: true, opacity: 0.32 });

  // Het geheel, iets gekanteld zodat de pinnen goed zichtbaar zijn
  const model = new THREE.Group();
  model.position.set(0, 2, -14);
  scene.add(model);

  // Behuizing: voorste en achterste helft, met een opening voor de nok
  model.add(housingHalf(5, 30, glass, edgeMat));
  model.add(housingHalf(-35, 30, glass, edgeMat));

  // Draaiend deel: rotor, sleutel, sleutelpinnen en nok
  const rotor = new THREE.Group();
  model.add(rotor);

  const plugGeo = new THREE.CylinderGeometry(PLUG_R, PLUG_R, 30.6, 56, 1);
  plugGeo.rotateX(Math.PI / 2);
  // Rotor ook doorzichtig, zodat sleutelbaard en sleutelpinnen zichtbaar zijn
  const plugGlass = new THREE.MeshPhysicalMaterial({
    color: 0xdfe9ee,
    metalness: 0,
    roughness: 0.1,
    transparent: true,
    opacity: 0.32,
    clearcoat: 1,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const plug = new THREE.Mesh(plugGeo, plugGlass);
  plug.position.z = 20.3;
  plug.renderOrder = 1;
  rotor.add(plug);
  const plugEdges = new THREE.LineSegments(new THREE.EdgesGeometry(plugGeo, 30), edgeMat);
  plugEdges.position.z = 20.3;
  rotor.add(plugEdges);
  // metalen voorplaat van de rotor
  const face = new THREE.Mesh(new THREE.CylinderGeometry(PLUG_R, PLUG_R, 0.8, 56).rotateX(Math.PI / 2), nickel);
  face.position.z = 35.4;
  rotor.add(face);
  // sleutelgat op de voorkant
  const keyway = new THREE.Mesh(
    new THREE.BoxGeometry(2.3, 9, 0.4),
    new THREE.MeshStandardMaterial({ color: INK, roughness: 0.8 })
  );
  keyway.position.set(0, -0.6, 35.85);
  rotor.add(keyway);
  // achterste rotor (zonder pinnen), zodat de nok niet in het luchtledige hangt
  const plugBack = new THREE.Mesh(plugGeo, nickel);
  plugBack.position.z = -20.3;
  rotor.add(plugBack);

  // Nok in de opening tussen beide helften
  const cam = new THREE.Shape();
  cam.absarc(0, 0, 6.6, Math.PI * 0.62, Math.PI * 2.38, false);
  cam.lineTo(2.6, -15);
  cam.absarc(0, -15, 2.6, 0, Math.PI, true);
  cam.lineTo(-2.6, -5);
  const camGeo = new THREE.ExtrudeGeometry(cam, {
    depth: 8.4,
    bevelEnabled: true,
    bevelThickness: 0.4,
    bevelSize: 0.4,
    bevelSegments: 2,
    curveSegments: 40,
  });
  camGeo.translate(0, 0, -4.2);
  rotor.add(new THREE.Mesh(camGeo, copper));

  // Sleutel
  const keyGroup = new THREE.Group();
  keyGroup.add(new THREE.Mesh(keyBladeGeometry(), nickel));
  keyGroup.add(keyBow(nickel));
  rotor.add(keyGroup);

  // Pinnen: sleutelpin (messing, draait mee), drijfpin en veer (blijven in de behuizing)
  const keyPins: THREE.Mesh[] = [];
  const drivers: THREE.Mesh[] = [];
  const springs: THREE.Mesh[] = [];
  const keyPinLen = CUTS.map((d) => KEY_EDGE + d - SHEAR_Y);
  PINS_Z.forEach((z, i) => {
    const kp = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, keyPinLen[i], 24), brass);
    // afgeronde punt bovenaan
    const tip = new THREE.Mesh(new THREE.SphereGeometry(1.25, 20, 10, 0, Math.PI * 2, 0, Math.PI / 2), brass);
    tip.position.y = keyPinLen[i] / 2;
    kp.add(tip);
    kp.position.z = z;
    rotor.add(kp);
    keyPins.push(kp);

    const dr = new THREE.Mesh(new THREE.CylinderGeometry(1.25, 1.25, DRIVER_LEN, 24), steel);
    dr.position.z = z;
    model.add(dr);
    drivers.push(dr);

    const sp = spring(8, steel);
    sp.position.z = z;
    model.add(sp);
    springs.push(sp);
  });

  // De breuklijn: een dun blauw vlak dat oplicht als alle pinnen erop staan
  const shearMat = new THREE.MeshBasicMaterial({
    color: BLUE,
    transparent: true,
    opacity: 0,
    side: THREE.DoubleSide,
    depthWrite: false,
  });
  const shear = new THREE.Mesh(new THREE.PlaneGeometry(12, 31), shearMat);
  shear.rotation.x = -Math.PI / 2;
  shear.position.set(0, SHEAR_Y, 20.5);
  model.add(shear);
  const shearLineMat = new THREE.LineBasicMaterial({ color: BLUE, transparent: true, opacity: 0.25 });
  const shearLine = new THREE.LineSegments(new THREE.EdgesGeometry(new THREE.PlaneGeometry(12, 31)), shearLineMat);
  shearLine.rotation.x = -Math.PI / 2;
  shearLine.position.copy(shear.position);
  model.add(shearLine);

  /** Zet elke pin op basis van de hoogte van de bovenkant van de sleutelpin. */
  const setPins = (tops: number[]) => {
    PINS_Z.forEach((_, i) => {
      const len = keyPinLen[i];
      const boundary = tops[i] - len;
      keyPins[i].position.y = boundary + len / 2;
      drivers[i].position.y = boundary - DRIVER_LEN / 2;
      const springTop = boundary - DRIVER_LEN;
      const h = springTop - CHAMBER_BOTTOM;
      springs[i].position.y = springTop;
      springs[i].scale.y = h / springs[i].userData.height;
    });
  };

  // Tijdlijn (seconden)
  const T_KEY = [0.25, 1.25];
  const T_PINS = 1.3;
  const T_SHEAR = 1.95;
  const T_TURN = [2.25, 3.15];
  const TOTAL = 3.3;

  let start = performance.now();
  let opened = false;

  const apply = (t: number) => {
    const k = easeOut(clamp01((t - T_KEY[0]) / (T_KEY[1] - T_KEY[0])));
    keyGroup.position.z = KEY_OUT * (1 - k);
    // Tijdens het inschuiven duwt de baard de pinnen omlaag; zit de sleutel volledig,
    // dan springen ze omhoog in de insnijdingen en staan ze precies op de breuklijn.
    const tipZ = 6 + keyGroup.position.z;
    const tops = PINS_Z.map((z, i) => {
      const pushed = clamp01((z + 1.5 - tipZ) / 2.5); // 0 = nog niet bereikt, 1 = baard eronder
      const riding = LOCKED_TOP + (KEY_EDGE - LOCKED_TOP) * pushed;
      const settle = backOut(clamp01((t - T_PINS - i * 0.08) / 0.4));
      return riding + CUTS[i] * settle;
    });
    setPins(tops);
    const s = clamp01((t - T_SHEAR) / 0.35);
    shearMat.opacity = 0.32 * s;
    shearLineMat.opacity = 0.25 + 0.75 * s;
    const r = easeInOut(clamp01((t - T_TURN[0]) / (T_TURN[1] - T_TURN[0])));
    rotor.rotation.z = (-Math.PI / 2) * r;
    const isOpen = t >= T_SHEAR;
    if (isOpen !== opened) {
      opened = isOpen;
      onState?.(isOpen);
    }
  };

  // Bediening: slepen op toestellen met een muis; op touch niet, zodat scrollen gewoon werkt
  let controls: OrbitControls | null = null;
  if (interactive) {
    controls = new OrbitControls(camera, renderer.domElement);
    controls.target.copy(target);
    controls.enableZoom = false;
    controls.enablePan = false;
    controls.enableDamping = true;
    controls.dampingFactor = 0.08;
    controls.rotateSpeed = 0.7;
    controls.minPolarAngle = Math.PI * 0.18;
    controls.maxPolarAngle = Math.PI * 0.72;
    controls.autoRotateSpeed = 0.9;
    controls.addEventListener('start', () => {
      if (controls) controls.autoRotate = false;
    });
    controls.update();
  }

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

  // Enkel tekenen als het slot in beeld is en het tabblad zichtbaar is
  let visible = true;
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible) loop();
  });
  io.observe(container);

  let raf = 0;
  let disposed = false;
  const loop = () => {
    cancelAnimationFrame(raf);
    if (disposed || !visible || document.hidden) return;
    raf = requestAnimationFrame(loop);
    const t = reducedMotion ? TOTAL : (performance.now() - start) / 1000;
    apply(Math.min(t, TOTAL));
    if (controls) {
      if (!reducedMotion && t > TOTAL + 0.6 && !controls.autoRotate && !userMoved) controls.autoRotate = true;
      controls.update();
    }
    renderer.render(scene, camera);
  };
  let userMoved = false;
  controls?.addEventListener('start', () => (userMoved = true));
  const onVis = () => loop();
  document.addEventListener('visibilitychange', onVis);
  loop();

  return {
    replay() {
      start = performance.now();
      opened = true;
      onState?.(false);
      opened = false;
      loop();
    },
    dispose() {
      disposed = true;
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      document.removeEventListener('visibilitychange', onVis);
      controls?.dispose();
      pmrem.dispose();
      envTex.dispose();
      renderer.dispose();
      renderer.domElement.remove();
    },
  };
}
