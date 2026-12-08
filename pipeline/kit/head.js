import * as THREE from 'three';
import { RoomEnvironment } from 'three/addons/environments/RoomEnvironment.js';

const W = 720, H = 1280;
await document.fonts.load('44px AB'); await document.fonts.load('900 20px IN'); await document.fonts.load('800 20px IN'); await document.fonts.load('700 20px IN');
const TIM = await (await fetch('timing.json')).json();
const L = TIM.lines.map(l => l.start), LD = TIM.lines.map(l => l.dur);
const S = {}; TIM.lines.forEach(l => { if (S[l.scene] === undefined) S[l.scene] = l.start; }); S.intro = 0;
const END = (i) => L[i] + LD[i];

const clamp = (x, a = 0, b = 1) => Math.min(b, Math.max(a, x));
const lerp = (a, b, k) => a + (b - a) * k;
const ease = k => { k = clamp(k); return k * k * (3 - 2 * k); };
const eob = k => { k = clamp(k); const c = 1.9; return 1 + (c + 1) * Math.pow(k - 1, 3) + c * Math.pow(k - 1, 2); };
const rnd = i => { const x = Math.sin(i * 127.1 + 311.7) * 43758.5453; return x - Math.floor(x); };
const V = (x, y, z) => new THREE.Vector3(x, y, z);

const renderer = new THREE.WebGLRenderer({ canvas: document.getElementById('c'), antialias: true, preserveDrawingBuffer: true });
renderer.setSize(W, H, false); renderer.shadowMap.enabled = true; renderer.shadowMap.type = THREE.PCFShadowMap;
renderer.toneMapping = THREE.ACESFilmicToneMapping; renderer.toneMappingExposure = 1.05; renderer.outputColorSpace = THREE.SRGBColorSpace;
const scene = new THREE.Scene();
scene.environment = new THREE.PMREMGenerator(renderer).fromScene(new RoomEnvironment(), 0.04).texture; scene.environmentIntensity = 0.4;
const camera = new THREE.PerspectiveCamera(40, W / H, 0.05, 1500);

// sky (redrawn per frame)
const skyC = document.createElement('canvas'); skyC.width = 4; skyC.height = 512; const skyG = skyC.getContext('2d');
const skyT = new THREE.CanvasTexture(skyC); skyT.colorSpace = THREE.SRGBColorSpace; scene.background = skyT;
scene.fog = new THREE.Fog('#cfe3ff', 45, 130);
const cl = (a, b, k) => new THREE.Color(a).lerp(new THREE.Color(b), k);
function sky(k, dark) {
  const top = cl('#3f86e0', '#141a44', k).lerp(new THREE.Color('#05060f'), dark), mid = cl('#8fc0f2', '#6a4a86', k).lerp(new THREE.Color('#0b0c1c'), dark), bot = cl('#d8ecff', '#f0955a', k).lerp(new THREE.Color('#1a1220'), dark);
  const g = skyG.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, '#' + top.getHexString()); g.addColorStop(0.6, '#' + mid.getHexString()); g.addColorStop(1, '#' + bot.getHexString());
  skyG.fillStyle = g; skyG.fillRect(0, 0, 4, 512); skyT.needsUpdate = true; scene.fog.color.copy(bot).lerp(mid, 0.3);
}

const mat = (color, o = {}) => new THREE.MeshStandardMaterial({ color, roughness: o.r ?? 0.8, metalness: o.m ?? 0, emissive: o.e ?? 0x000000, emissiveIntensity: o.ei ?? 1, transparent: o.t !== undefined, opacity: o.t ?? 1, flatShading: !!o.flat, side: o.ds ? THREE.DoubleSide : THREE.FrontSide });
function box(w, h, d, m, x = 0, y = 0, z = 0, p) { const b = new THREE.Mesh(new THREE.BoxGeometry(w, h, d), m); b.position.set(x, y, z); b.castShadow = b.receiveShadow = true; (p || scene).add(b); return b; }
function cyl(r1, r2, h, m, x, y, z, p, seg = 16) { const c = new THREE.Mesh(new THREE.CylinderGeometry(r1, r2, h, seg), m); c.position.set(x, y, z); c.castShadow = c.receiveShadow = true; (p || scene).add(c); return c; }
function canvasTex(w, h, draw) { const c = document.createElement('canvas'); c.width = w; c.height = h; const g = c.getContext('2d'); draw(g, w, h); const t = new THREE.CanvasTexture(c); t.colorSpace = THREE.SRGBColorSpace; t.anisotropy = 4; t.userData = { c, g, draw }; return t; }
function plane(w, h, tex, x, y, z, ry, p, basic) { const m = new THREE.Mesh(new THREE.PlaneGeometry(w, h), basic ? new THREE.MeshBasicMaterial({ map: tex, toneMapped: false, transparent: true }) : new THREE.MeshStandardMaterial({ map: tex, roughness: 0.6, transparent: true })); m.position.set(x, y, z); m.rotation.y = ry; (p || scene).add(m); return m; }

// lights
const hemi = new THREE.HemisphereLight('#bcd8ff', '#5d6b3a', 1.4); scene.add(hemi);
const sun = new THREE.DirectionalLight('#fff3dc', 2.6); sun.position.set(-18, 26, -14); sun.castShadow = true; sun.shadow.mapSize.set(1536, 1536);
Object.assign(sun.shadow.camera, { left: -20, right: 20, top: 20, bottom: -20, near: 1, far: 90 }); sun.shadow.bias = -0.0006; scene.add(sun);

