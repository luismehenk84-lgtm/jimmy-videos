// ================= DAS PASSIERT DIR NIE 01 – DIE FAHRRADKETTE =================
RED = new Set(['kette', 'blaskapelle.', 'nie', 'warum.']);
iss.visible = false; lane.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const TOT = TIM.total;
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const POP = w(1, 4), OFF = w(2, 0), ARRIVE = w(3, 1), FIGHT = w(3, 4), FIX = L[4], MARCH = L[5], FIN = L[6];
const GOLD = mat('#e2b33c', { r: 0.25, m: 0.8 });

// ---------- set: quiet street ----------
house(-16, -10, '#f2d9b3', '#b5523b', 0, 8, 6, 4.2); house(-6, -10, '#cfe0ea', '#4a5f7a', 0, 8, 6, 3.8); house(4, -10, '#efe6d8', '#8a5a3a', 0, 8, 6, 4.4); house(14, -10, '#d9e8c8', '#7a3a3a', 0, 8, 6, 3.6); house(24, -10, '#f0d0d0', '#5a3a3a', 0, 8, 6, 4);
tree(-11, -6.5, 0.8); tree(-1, -6.5, 0.7); tree(9, -6.5, 0.85); tree(19, -6.5, 0.75);

// ---------- bike + you ----------
const bike = new THREE.Group(); scene.add(bike); bike.scale.setScalar(1.35);
const wheels = [-0.55, 0.55].map(x => { const wl = new THREE.Mesh(new THREE.TorusGeometry(0.36, 0.045, 8, 28), mat('#111')); wl.position.set(x, 0.38, 0); bike.add(wl); for (let i = 0; i < 4; i++) { const sp = box(0.66, 0.015, 0.015, mat('#aaa'), 0, 0, 0, wl); sp.rotation.z = i * Math.PI / 4; } return wl; });
const fm = mat('#1d6fd0', { r: 0.4, m: 0.5 });
const tube = (x1, y1, x2, y2) => { const dx = x2 - x1, dy = y2 - y1, l = Math.hypot(dx, dy); const c = cyl(0.03, 0.03, l, fm, (x1 + x2) / 2, (y1 + y2) / 2, 0, bike, 8); c.rotation.z = Math.atan2(dy, dx) - Math.PI / 2; return c; };
tube(-0.55, 0.38, -0.05, 0.4); tube(-0.05, 0.4, 0.42, 0.86); tube(-0.05, 0.4, -0.15, 0.9); tube(-0.15, 0.9, 0.42, 0.86); tube(0.42, 0.86, 0.55, 0.38); tube(-0.55, 0.38, -0.15, 0.9);
box(0.26, 0.06, 0.12, mat('#222'), -0.17, 0.95, 0, bike); box(0.05, 0.05, 0.46, mat('#222'), 0.44, 1.0, 0, bike);
const chain = new THREE.Mesh(new THREE.TorusGeometry(0.28, 0.018, 6, 30), mat('#777', { m: 0.8, r: 0.3 })); chain.scale.set(1.0, 0.35, 1); chain.position.set(-0.3, 0.39, 0.06); bike.add(chain);
const you = person({ shirt: '#2f9a4a', pants: '#2a3a5a', comb: '#3a2a1c', cap: null }); you.g.rotation.order = 'YXZ';
const dizzy = new THREE.Group(); scene.add(dizzy); for (let i = 0; i < 4; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.09), mat('#ffd21a', { e: '#ffd21a', ei: 1 })); s.position.set(Math.cos(i * 1.57) * 0.35, 0, Math.sin(i * 1.57) * 0.35); dizzy.add(s); }

// ---------- the brass band ----------
const band = []; for (let i = 0; i < 8; i++) {
  const p = person({ shirt: '#c0262f', pants: '#1a1a1a', cap: '#1a1a1a', stache: i % 3 === 0 ? '#3a2a1c' : null, glasses: i % 4 === 1 }); p.g.rotation.order = 'YXZ';
  const inst = new THREE.Group(); p.g.add(inst);
  if (i % 3 === 0) { const t = new THREE.Mesh(new THREE.TorusGeometry(0.22, 0.06, 8, 20), GOLD); t.position.set(0, 1.15, 0.25); inst.add(t); const bell = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.35, 16, 1, true), GOLD); bell.position.set(0.1, 1.55, 0.25); inst.add(bell); }
  else { const tr = cyl(0.03, 0.03, 0.5, GOLD, 0, 1.52, 0.45, inst, 8); tr.rotation.x = Math.PI / 2; const bell = new THREE.Mesh(new THREE.ConeGeometry(0.09, 0.16, 12, 1, true), GOLD); bell.rotation.x = -Math.PI / 2; bell.position.set(0, 1.52, 0.75); inst.add(bell); }
  band.push({ p, inst, ph: rnd(i), tuba: i % 3 === 0 });
}
// cartoon fight cloud
const cloud = new THREE.Group(); scene.add(cloud);
for (let i = 0; i < 16; i++) { const b = new THREE.Mesh(new THREE.IcosahedronGeometry(0.6 + rnd(i) * 0.5, 1), mat('#e9e3d6', { flat: true })); b.position.set((rnd(i * 3) - 0.5) * 2.6, 0.8 + rnd(i * 5) * 1.6, (rnd(i * 7) - 0.5) * 1.6); cloud.add(b); }
const pokes = []; for (let i = 0; i < 8; i++) { const g2 = new THREE.Group(); cloud.add(g2); if (i % 3 === 0) { const bell = new THREE.Mesh(new THREE.ConeGeometry(0.2, 0.3, 12, 1, true), GOLD); bell.rotation.z = Math.PI / 2; g2.add(bell); } else if (i % 3 === 1) { cyl(0.07, 0.07, 0.6, mat('#c0262f'), 0, 0, 0, g2, 8).rotation.z = Math.PI / 2; } else { box(0.3, 0.12, 0.12, mat('#111'), 0, 0, 0, g2); } pokes.push(g2); }
const starsC = []; for (let i = 0; i < 6; i++) { const s = new THREE.Mesh(new THREE.OctahedronGeometry(0.14), mat('#ffd21a', { e: '#ffd21a', ei: 1.2 })); cloud.add(s); starsC.push(s); }

const BX = 3.0; // where the bike stops
function bikeX(t) { return t < POP ? -14 + t * 2.75 : Math.min(BX, -14 + POP * 2.75 + (t - POP) * 2.75 * Math.max(0, 1 - (t - POP) / 1.1)); }

// ================= FRAME =================
function frame(t) {
  setSky('#8fb3d9', '#c4d8ea', '#e8eef4'); hemi.intensity = 1.25; sun.intensity = 2.0; sun.position.set(10, 18, 12);
  const bx = bikeX(t); bike.position.set(bx, 0, 1.2); bike.rotation.set(0, 0, 0);
  wheels.forEach(wl => wl.rotation.z = -bx / 0.36);
  // chain pops off at POP
  if (t < POP) { chain.position.set(-0.3, 0.39, 0.06); chain.rotation.set(0, 0, 0); }
  else if (t < FIX + 0.8) { const k = Math.min(t - POP, 0.6); chain.position.set(-0.3 - k * 0.5, Math.max(0.02, 0.39 + k * 1.2 - k * k * 6), 0.4 + k * 0.4); chain.rotation.set(1.2, 0, k * 3); }
  else { chain.position.set(-0.3, 0.39, 0.06); chain.rotation.set(0, 0, 0); }
  if (t > POP && t < POP + 0.6) bike.rotation.z = Math.sin((t - POP) * 30) * 0.05;
  // you
  dizzy.visible = false;
  if (t < OFF) { sit(you, bx - 0.2, 1.62, 1.2, Math.PI / 2); you.arms[0].rotation.set(-1.2, 0, 0); you.arms[1].rotation.set(-1.2, 0, 0); you.legs.rotation.x = -1.0 + Math.sin(bx * 3) * 0.3; }
  else if (t < FIGHT) { stand(you, BX - 0.2, 2.1, 0.3); you.head.rotation.x = 0.6; you.arms[0].rotation.set(-0.5, 0, 0); }
  else { sit(you, BX - 0.4, 0.95, 2.4, 0.4); you.legs.rotation.x = -1.45; you.head.rotation.z = Math.sin(t * 3) * 0.12; dizzy.visible = t > FIX - 0.2; dizzy.position.set(BX - 0.4, 2.05, 2.4); dizzy.rotation.y = t * 4; }
  you.g.visible = !(t > FIGHT && t < FIX - 0.2);
  // band
  band.forEach((b, i) => {
    const p = b.p; let x, z, ry = Math.PI / 2, walking = false;
    const col = i % 4, row = Math.floor(i / 4);
    if (t < ARRIVE - 0.7) { x = -30; z = 0; }
    else if (t < FIGHT) { const k = clamp((t - ARRIVE + 0.7) / (FIGHT - ARRIVE + 0.7)); x = lerp(-9 - col * 1.2, BX - 2.6 - col * 0.9, k); z = 0.6 + row * 1.0; walking = true; }
    else if (t < FIX - 0.2) { x = -40; z = 0; } // hidden inside the cloud
    else if (t < MARCH) { const a = i / 8 * Math.PI * 2; x = BX + Math.cos(a) * 1.7; z = 1.2 + Math.sin(a) * 1.4; ry = Math.atan2(BX - x, 1.2 - z); } // kneel around the bike
    else { const k = t - MARCH; x = BX + 2 + col * 1.1 + k * 2.2; z = 0.4 + row * 1.0; walking = true; }
    stand(p, x, z, ry); p.arms.forEach(a => a.rotation.set(0, 0, 0)); b.inst.visible = true;
    if (walking) { walk(p, t + b.ph); p.arms[0].rotation.set(-1.3, 0, 0); p.arms[1].rotation.set(-1.3, 0, 0); }
    if (t >= FIX - 0.2 && t < MARCH) { p.g.position.y = -0.35; p.arms[0].rotation.set(-1.0 + Math.sin(t * 9 + i) * 0.3, 0, 0); p.arms[1].rotation.set(-1.0, 0, 0); b.inst.visible = false; }
    if (t >= MARCH) b.inst.position.y = Math.abs(Math.sin(t * 6 + i)) * 0.05;
  });
  // fight cloud
  cloud.visible = t >= FIGHT && t < FIX - 0.2;
  if (cloud.visible) { const k = t - FIGHT; cloud.position.set(BX - 0.6 + Math.sin(t * 13) * 0.15, Math.abs(Math.sin(t * 11)) * 0.12, 1.6); cloud.scale.setScalar(Math.min(1, k * 5) * (1 + Math.sin(t * 17) * 0.04)); cloud.children.forEach((c, i) => { if (c.geometry && c.geometry.type === 'IcosahedronGeometry') c.rotation.set(t * 2 + i, t * 3, 0); });
    pokes.forEach((g2, i) => { const a = i / 8 * Math.PI * 2 + Math.floor(t * 6) * 1.3; g2.position.set(Math.cos(a) * 1.6, 1.4 + Math.sin(a * 2) * 0.8, Math.sin(a) * 0.9); g2.rotation.set(0, a, Math.sin(t * 20 + i)); g2.visible = (Math.floor(t * 8) + i) % 3 !== 0; });
    starsC.forEach((s, i) => { const a = t * 5 + i; s.position.set(Math.cos(a) * 1.9, 2.6 + Math.sin(a * 2) * 0.4, Math.sin(a) * 0.8); }); }
  // camera
  if (t < POP - 0.3) shot(t, [[0, [bx + 3.5, 2.2, 9.5], [bx + 0.6, 1.3, 1.2], 44], [POP - 0.3, [bx + 3.5, 2.2, 9.5], [bx + 0.6, 1.3, 1.2], 44]]);
  else if (t < OFF) shot(t, [[POP - 0.3, [bx + 1.2, 0.9, 3.6], [bx - 0.3, 0.45, 1.2], 38], [OFF, [BX + 1.0, 1.0, 3.4], [BX - 0.3, 0.5, 1.2], 36]]);
  else if (t < FIGHT) shot(t, [[OFF, [BX + 2, 2.6, 11], [BX - 4, 1.2, 1.2], 54], [FIGHT, [BX + 2, 2.8, 11.5], [BX - 2, 1.2, 1.4], 52]]);
  else if (t < FIX - 0.2) shot(t, [[FIGHT, [BX + 1.5, 2.8, 11], [BX - 0.6, 1.5, 1.6], 50], [FIX - 0.2, [BX + 1.0, 2.6, 10.5], [BX - 0.6, 1.5, 1.6], 48]]);
  else if (t < MARCH) shot(t, [[FIX - 0.2, [BX + 1, 5.0, 10.5], [BX, 0.7, 1.6], 50], [MARCH, [BX + 1, 4.8, 10.2], [BX, 0.7, 1.6], 48]]);
  else if (t < FIN) shot(t, [[MARCH, [BX - 2.5, 1.6, 7.5], [BX + 3, 1.0, 1.2], 48], [FIN, [BX - 2.6, 1.6, 7.6], [BX + 5, 1.0, 1.0], 48]]);
  else shot(t, [[FIN, [BX - 0.2, 1.7, 7.4], [BX - 0.4, 1.3, 2.4], 34], [TOT, [BX - 0.2, 1.65, 6.6], [BX - 0.4, 1.35, 2.4], 30]]);
  if (t >= FIGHT && t < FIX - 0.2) camShake(t, FIGHT, 0.05);
  ov(t); renderer.render(scene, camera);
}

// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  if (t >= POP && t < OFF + 0.4) o.h.push(`<div class="tag" style="left:330px;top:900px;font-size:36px;transform:scale(${eob((t - POP) / 0.25)})">KLACK ⛓️</div>`);
  if (t >= ARRIVE && t < FIGHT) o.h.push(`<div class="tag" style="left:40px;top:560px;font-size:32px;background:#c0262f;color:#fff">🎺 MUSIKVEREIN 1887 e.V.</div>`);
  if (t >= FIGHT && t < FIX - 0.2) { const words = ['BONK!', 'TÖRÖÖ!', 'PAFF!', 'BUMM-TSCHAK!', 'ZONK!']; const i = Math.floor((t - FIGHT) * 4) % words.length; o.h.push(`<div class="tag" style="left:${50 + (i * 97) % 230}px;top:${430 + (i * 61) % 200}px;font-size:46px;background:#ffd21a">${words[i]}</div>`); }
  if (t >= w(4, 5) && t < MARCH) o.h.push(`<div class="tag" style="left:150px;top:560px;font-size:32px;background:#2f9a4a;color:#fff">Kette: ✅ wieder drauf</div>`);
  if (t >= FIN + 0.6) o.h.push(`<div class="pillx" style="top:1060px;transform:scale(${eob((t - FIN - 0.6) / 0.3)})">Was ist DIR schon mal Absurdes passiert? 👇</div>`);
  finishOverlay(t, o, [POP - 0.3, OFF, FIGHT, FIX - 0.2, MARCH, FIN], [FIGHT]);
}

window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
