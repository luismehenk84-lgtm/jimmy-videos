// ================= WISCHMANN 01 =================
RED = new Set(['wischmann', '33', 'gelöst', 'regnet', 'schreit', 'müll', 'lösen']);
const w = (li, wi) => TIM.lines[li].wt[wi][0];
const lastEnd = li => { const a = TIM.lines[li].wt; return a[a.length - 1][1]; };
const G = [lastEnd(1) + 0.15, lastEnd(3) + 0.15, lastEnd(5) + 0.15, lastEnd(7) + 0.15]; // gesture starts
const SOLV = [L[2], L[4], L[6]], PB = [L[1], L[3], L[5], L[7]], FIN = L[8], TOT = TIM.total;
// gesture: 0–0.55 He+thumb, 0.55–1.25 hand up + short whistle, 1.25–1.6 big wipe, 1.6–2.2 poker face, 2.2 poof
const POOF = G.map(g => g + 2.2);
iss.visible = false; lane.visible = false; road.visible = false; space.visible = false; stars.visible = false;
scene.add(sun.target);
const SETS = [0, 40, 80, 120]; // supermarket, street, office, home (x offsets)

// ---------- sets ----------
function room(x0, wall, floor) { const g = new THREE.Group(); g.position.x = x0; scene.add(g); box(16, 0.1, 12, mat(floor), 0, 0.05, 0, g); box(16, 5, 0.2, mat(wall), 0, 2.5, -4, g); box(0.2, 5, 12, mat(wall), -6, 2.5, 0, g); const l = new THREE.PointLight('#fff4e0', 14, 20); l.position.set(0, 4.5, 3); g.add(l); return g; }
const sm = room(SETS[0], '#e8f0f4', '#dfe3e6');
{ box(3, 1.0, 1.0, mat('#8a8f99'), 2.6, 0.5, -1.2, sm); box(3.2, 0.06, 0.9, mat('#333'), 2.6, 1.03, -1.2, sm);
  for (let i = 0; i < 4; i++) { box(1.2, 2.6, 0.5, mat('#c9ccd0'), -4.8 + i * 0, 1.3, -3.4 + i * 0, sm); } for (let s = 0; s < 4; s++) for (let i = 0; i < 6; i++) box(0.3, 0.3, 0.3, mat(['#e3262f', '#ffd21a', '#1d6fd0', '#4f9a4a'][(i + s) % 4]), -5.3 + i * 0.25, 0.4 + s * 0.6, -3.2, sm);
  const sT = canvasTex(512, 96, (g, w, h) => { g.fillStyle = '#e3262f'; g.fillRect(0, 0, w, h); g.fillStyle = '#fff'; g.font = '900 60px IN'; g.textAlign = 'center'; g.fillText('KASSE 1', w / 2, 70); }); plane(3, 0.56, sT, 2.6, 3.4, -3.88, 0, sm); }
const st = new THREE.Group(); st.position.x = SETS[1]; scene.add(st);
{ box(30, 0.04, 6, mat('#4d5057'), 0, 0.02, -3, st); box(30, 0.1, 6, mat('#b8bcc2'), 0, 0.05, 3, st); for (let i = 0; i < 5; i++) box(5, 6 + (i % 2) * 2, 4, mat(['#e8b4a0', '#b8d4a8', '#f2d9b3', '#a8c0dc', '#d8a8c8'][i]), -12 + i * 6, 3.5, -8, st); }
const of = room(SETS[2], '#dfe6ee', '#8a7a6a');
{ box(3.4, 0.9, 1.4, mat('#7a5232'), 1.6, 0.45, -1.4, of); box(1.0, 0.8, 0.1, mat('#222'), 1.6, 1.35, -1.6, of); const cT = canvasTex(256, 96, (g, w, h) => { g.fillStyle = '#fff'; g.fillRect(0, 0, w, h); g.fillStyle = '#e3262f'; g.font = '900 52px IN'; g.textAlign = 'center'; g.fillText('📉 Q4', w / 2, 66); }); plane(1.6, 0.6, cT, -2, 2.6, -3.88, 0, of); }
const hm = room(SETS[3], '#f2e6d4', '#c99a62');
{ box(2.6, 0.9, 0.7, mat('#ffffff'), -3.4, 0.45, -3.3, hm); box(2.6, 0.05, 0.7, mat('#555'), -3.4, 0.92, -3.3, hm); box(2.4, 0.5, 1.0, mat('#5f7a8f'), 3.2, 0.35, -2.8, hm); }

// ---------- props ----------
const queue = []; for (let i = 0; i < 10; i++) { const p = person({ shirt: ['#e86a4a', '#6ab0e8', '#8ac06a', '#d8a8c8', '#e6c87a'][i % 5], pants: '#333', comb: ['#3a2a1c', '#111', '#c9a06a'][i % 3], glasses: i % 3 === 0 }); queue.push(p); }
function makePigeon() { const g = new THREE.Group(); scene.add(g); const gm = mat('#8a8f9a'); const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), gm); b.scale.set(1.3, 0.9, 0.9); g.add(b); const h = new THREE.Mesh(new THREE.SphereGeometry(0.11, 10, 8), gm); h.position.set(0.28, 0.16, 0); g.add(h); const wings = [-1, 1].map(s => { const wg = new THREE.Group(); wg.position.set(0, 0.08, 0.12 * s); g.add(wg); box(0.3, 0.03, 0.36, mat('#6d727c'), -0.05, 0, 0.18 * s, wg); return [wg, s]; }); return { g, wings }; }
const pigeons = queue.map(() => makePigeon());
const cloud = new THREE.Group(); scene.add(cloud); const cloudM = mat('#5a6270', { flat: true }); for (let i = 0; i < 7; i++) { const s = new THREE.Mesh(new THREE.IcosahedronGeometry(0.7 + rnd(i) * 0.4, 1), cloudM); s.position.set((i - 3) * 0.6, rnd(i + 2) * 0.4, rnd(i + 4) * 0.4); cloud.add(s); }
const drops = []; for (let i = 0; i < 60; i++) { const d = box(0.03, 0.3, 0.03, mat('#9fd0ee'), 0, 0, 0, scene); drops.push(d); }
const stick = cyl(0.02, 0.02, 0.8, mat('#f4f1ea'), 0, 0, 0, scene, 6);
const gnome = new THREE.Group(); scene.add(gnome); { cyl(0.35, 0.45, 0.8, mat('#1d6fd0'), 0, 0.4, 0, gnome, 12); const hd = new THREE.Mesh(new THREE.SphereGeometry(0.25, 12, 10), mat('#f2c49b')); hd.position.y = 1.0; gnome.add(hd); const hat = new THREE.Mesh(new THREE.ConeGeometry(0.28, 0.7, 12), mat('#e3262f')); hat.position.y = 1.45; gnome.add(hat); const bd = new THREE.Mesh(new THREE.ConeGeometry(0.22, 0.5, 10), mat('#fff')); bd.rotation.x = Math.PI; bd.position.set(0, 0.75, 0.15); gnome.add(bd); }
const bag = new THREE.Mesh(new THREE.SphereGeometry(0.35, 10, 8), mat('#222', { r: 0.4 })); bag.scale.set(1, 1.2, 1); scene.add(bag);
const puffs = makePuffs(12, '#ffffff'); const B = makeBoom(14);
const noteT = canvasTex(64, 64, (g) => { g.fillStyle = '#111'; g.font = '900 54px sans-serif'; g.fillText('♪', 12, 52); }); const notes = [0, 1, 2].map(() => plane(0.3, 0.3, noteT, 0, 0, 0, 0, scene, true));

// ---------- cast ----------
const wm = person({ shirt: '#f4f4f4', vest: '#222', pants: '#2a2a2a', glasses: true, stache: '#2a1d12', comb: '#1a1a1a', shoes: '#111' });
const thumb = box(0.07, 0.16, 0.07, mat('#eab995'), 0.06, -0.74, 0.04, wm.arms[0]); // thumb on right hand
const lips = box(0.08, 0.08, 0.03, mat('#5a1a1a'), 0, -0.12, 0.26, wm.head);
const cashier = person({ shirt: '#e3262f', pants: '#333', comb: '#c9a06a' });
const boss = person({ shirt: '#2a3550', pants: '#2a3550', tie: '#e3262f', comb: '#777', belly: 0.18, stache: '#555' });
const wife = person({ shirt: '#8a3a5a', pants: '#333', comb: '#5a3a20', shoes: '#eee' });
[wm, cashier, boss, wife, ...queue].forEach(p => p.g.rotation.order = 'YXZ');

// gesture: k = time since gesture start
function gesture(t, g0) {
  const k = t - g0; lips.visible = false; thumb.visible = false; notes.forEach(n => n.visible = false);
  if (k < 0) return 'pre';
  // 0–0.55: "He" – thumb out to his right, glance right
  if (k < 0.55) { thumb.visible = true; const e = ease(k / 0.2); wm.arms[0].rotation.set(0, 0, -1.25 * e); wm.head.rotation.y = -0.35 * e; return 'he'; }
  // 0.55–1.25: hand swings up over the head, lips pursed, one short whistle
  if (k < 1.25) { const e = ease((k - 0.55) / 0.35); wm.head.rotation.y = -0.35 * (1 - e); lips.visible = true; wm.arms[0].rotation.set(lerp(0, -2.55, e), 0, lerp(-1.25, -0.15, e)); return 'whistle'; }
  // 1.25–1.6: big diagonal wipe from above-right down across the face
  if (k < 1.6) { const u = (k - 1.25) / 0.35; lips.visible = u < 0.5; if (u < 0.45) { const e = ease(u / 0.45); wm.arms[0].rotation.set(lerp(-2.55, -2.2, e), 0, lerp(-0.15, 0.65, e)); } else { const e = ease((u - 0.45) / 0.55); wm.arms[0].rotation.set(lerp(-2.2, -0.9, e), 0, lerp(0.65, 0.6, e)); } return 'wipe'; }
  // 1.6–2.2: poker face, arm drops
  const e = ease(Math.min(1, (k - 1.6) / 0.3)); wm.arms[0].rotation.set(lerp(-0.9, 0, e), 0, lerp(0.55, 0, e)); wm.head.rotation.set(0, 0, 0); return k < 2.2 ? 'poker' : 'done';
}

// ================= FRAME =================
const tmp = V(0, 0, 0);
function frame(t) {
  setSky('#9db4cf', '#c9d6e4', '#e6ecf2'); hemi.intensity = 1.15; sun.intensity = 1.4; scene.fog.near = 60; scene.fog.far = 200; grass.visible = false;
  [wm, cashier, boss, wife, ...queue].forEach(p => { p.g.visible = false; p.g.scale.setScalar(1); p.g.rotation.set(0, 0, 0); p.arms.forEach(a => a.rotation.set(0, 0, 0)); p.head.rotation.set(0, 0, 0); });
  pigeons.forEach(p => p.g.visible = false); cloud.visible = false; drops.forEach(d => d.visible = false); stick.visible = false; gnome.visible = false; bag.visible = false; notes.forEach(n => n.visible = false);
  puff(puffs, t, -99, tmp); boom(B, t, -99, tmp);
  let shakeT = -99, shakeA = 0.1, seg = t < PB[1] ? 0 : t < PB[2] ? 1 : t < PB[3] ? 2 : 3;
  const X = SETS[seg]; sun.target.position.set(X, 0, 0); sun.position.set(X + 8, 16, 10);
  const gs = gesture(t, G[seg]);
  const poofed = t >= POOF[seg];
  const poofAt = (p) => { if (t >= POOF[seg] && t < POOF[seg] + 1.6) { puff(puffs, t, POOF[seg], p, 2.5); if (seg < 3) boom(B, t, POOF[seg], p, 1.6); shakeT = POOF[seg]; shakeA = 0.12; } };
  const gestureCam = (k0, base) => { // slow push-in on Wischmann during the gesture
    const k = clamp((t - G[seg]) / 2.0); const wp = wm.g.position;
    wm.g.rotation.y = 0;
    shot(t, [[G[seg] - 0.01, base[0], base[1], base[2]], [G[seg], [wp.x - 0.2, 1.75, wp.z + 4.4], [wp.x - 0.3, 1.45, wp.z], 38], [G[seg] + 2.2, [wp.x - 0.2, 1.75, wp.z + 3.7], [wp.x - 0.3, 1.5, wp.z], 36]]); };
  if (seg === 0) { // checkout queue
    stand(cashier, X + 2.6, -2.2, 0); stand(wm, X - 4.6, 4.0, 2.4);
    if (!poofed) queue.forEach((p, i) => stand(p, X + 1.0 - i * 0.55, -0.2 + i * 0.38, -Math.PI / 2 + 0.3));
    else pigeons.forEach((pg, i) => { const k = t - POOF[0]; pg.g.visible = true; pg.g.position.set(X + 1.0 - i * 0.55 + k * 2 * (rnd(i) - 0.3), 1.2 + k * (2 + rnd(i) * 3), -0.2 + i * 0.38 - k * 2); pg.g.rotation.y = rnd(i) * 3; pg.wings.forEach(([wg, s]) => wg.rotation.x = s * Math.sin(t * 30 + i) * 0.9); });
    poofAt(V(X - 1.5, 1.2, 1.6));
    if (t < G[0]) shot(t, [[0, [X + 6, 4.5, 9], [X - 1, 1.2, 0.5], 42], [G[0], [X + 4, 3.6, 8], [X - 1.4, 1.2, 1.0], 40]]);
    else if (gs !== 'done') gestureCam(0, [[X + 4, 3.6, 8], [X - 1.4, 1.2, 1.0], 40]);
    else shot(t, [[POOF[0] - 0.06, [X + 5, 4.0, 9], [X - 1, 1.6, 0.5], 44], [PB[1], [X + 5.5, 4.6, 10], [X - 1, 2.6, 0.3], 46]]);
  } else if (seg === 1) { // rain cloud → cotton candy
    stand(wm, X, 2.2, 0.15);
    wm.head.getWorldPosition(tmp); cloud.visible = !poofed || true; cloud.position.set(X, tmp.y + 2.4, 2.2);
    const pink = poofed; cloud.children.forEach(c => c.material = pink ? mat('#ff9ec8', { flat: true }) : cloudM);
    if (!pink) drops.forEach((d, i) => { const k = ((t * 1.6 + rnd(i)) % 1); d.visible = true; d.position.set(X + (rnd(i + 1) - 0.5) * 3.6, tmp.y + 2.0 - k * 3.6, 2.2 + (rnd(i + 2) - 0.5) * 1.6); });
    else { const k = clamp((t - POOF[1] - 0.3) / 1.0); cloud.scale.setScalar(lerp(1, 0.35, k)); wm.arms[1].rotation.set(-1.6 * k, 0, 0); wm.arms[1].getWorldPosition(tmp); if (k > 0) { const hand = V(0, -0.7, 0); wm.arms[1].localToWorld(hand); cloud.position.lerp(V(hand.x, hand.y + 0.7, hand.z), k); stick.visible = k > 0.5; stick.position.set(hand.x, hand.y + 0.3, hand.z); } }
    poofAt(V(X, 4.2, 2.2));
    if (t < G[1]) shot(t, [[PB[1], [X + 3, 2.8, 8], [X, 2.4, 2], 40], [G[1], [X + 2.4, 2.5, 7], [X, 2.4, 2], 38]]);
    else if (gs !== 'done') gestureCam(1, [[X + 2.4, 2.5, 7], [X, 2.4, 2], 38]);
    else shot(t, [[POOF[1] - 0.06, [X + 2.6, 2.6, 7], [X, 2.6, 2], 40], [PB[2], [X + 2.2, 2.4, 6.2], [X, 2.4, 2], 38]]);
  } else if (seg === 2) { // shouting boss → garden gnome
    stand(wm, X - 1.6, 1.4, 0.6);
    if (!poofed) { stand(boss, X + 1.2, 0.4, -0.9); boss.arms[0].rotation.set(-1.4 + Math.sin(t * 14) * 0.4, 0, 0); boss.arms[1].rotation.set(0, 0, -2.4 + Math.sin(t * 12) * 0.3); boss.head.rotation.x = -0.2; }
    else { gnome.visible = true; gnome.position.set(X + 1.2, 0, 0.4); gnome.rotation.y = -0.9; }
    poofAt(V(X + 1.2, 1.0, 0.4));
    if (t < G[2]) shot(t, [[PB[2], [X + 1.2, 2.6, 7], [X, 1.4, 0.6], 42], [G[2], [X + 0.8, 2.4, 6.2], [X, 1.4, 0.6], 40]]);
    else if (gs !== 'done') gestureCam(2, [[X + 0.8, 2.4, 6.2], [X, 1.4, 0.6], 40]);
    else shot(t, [[POOF[2] - 0.06, [X + 1.8, 1.6, 4.2], [X + 1.0, 0.7, 0.4], 38], [PB[3], [X + 1.6, 1.4, 3.6], [X + 1.0, 0.6, 0.4], 34]]);
  } else { // the wife and the trash – nothing happens
    stand(wife, X + 1.4, 0.2, -0.8); stand(wm, X - 1.4, 1.4, 0.7);
    bag.visible = true; const wh = V(0, -0.75, 0.1); wife.arms[1].rotation.set(-1.2, 0, 0);
    if (t > POOF[3] + 0.4) { wife.arms[0].rotation.set(-1.4, 0, 0.9); wife.arms[1].rotation.set(-1.4, 0, -0.9); }
    if (t < FIN) { wife.arms[1].localToWorld(wh); bag.position.copy(wh); bag.position.y -= 0.25; }
    if (t > POOF[3]) { // fizzle: tiny sad puff, then he takes the bag and walks off
      if (t < POOF[3] + 0.6) puff(puffs, t, POOF[3], V(X - 1.0, 1.7, 1.8), 0.5);
      if (t > FIN) { const k = clamp((t - FIN) / 3); stand(wm, lerp(X - 1.4, X - 5, k), lerp(1.4, 3, k), -1.4, true); walk(wm, t); wm.head.rotation.x = 0.4; const hh = V(0, -0.75, 0.1); wm.arms[1].localToWorld(hh); bag.position.copy(hh); bag.position.y -= 0.3; }
    }
    if (t < G[3]) shot(t, [[PB[3], [X + 0.5, 2.6, 7.2], [X, 1.4, 0.6], 42], [G[3], [X + 0.2, 2.4, 6.4], [X, 1.4, 0.6], 40]]);
    else if (gs !== 'done') gestureCam(3, [[X + 0.2, 2.4, 6.4], [X, 1.4, 0.6], 40]);
    else shot(t, [[POOF[3] - 0.06, [X + 0.2, 2.2, 5.8], [X, 1.5, 0.8], 40], [TOT, [X - 0.6, 2.6, 7.6], [X - 2, 1.4, 1.2], 44]]);
  }
  if (t >= G[seg] && t < POOF[seg] + 0.6) { gesture(t, G[seg]); wm.g.rotation.y = 0; }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}
// ================= OVERLAY =================
function ov(t) {
  const o = makeOverlay();
  const solved = POOF.slice(0, 3).filter(p => t >= p).length;
  o.h.push(`<div class="prog"><span>✋ PROBLEME GELÖST</span><div class="cells">${[0, 1, 2, 3].map(i => `<i class="${i < solved ? 'on' : ''}${i === 3 && t > POOF[3] + 0.3 ? ' x' : ''}"></i>`).join('')}</div></div>`);
  G.forEach((g, i) => {
    if (t >= g + 0.05 && t < g + 0.6) o.h.push(`<div class="gest" style="transform:translateX(-50%) scale(${eob((t - g - 0.05) / 0.2)})">„HE.“ 👉</div>`);
    if (t >= g + 0.65 && t < g + 1.25) o.h.push(`<div class="gest" style="transform:translateX(-50%)">*pff pff*</div>`);
    if (t >= g + 1.25 && t < g + 1.65) o.h.push(`<div class="gest" style="transform:translateX(-50%)">✋ *wisch*</div>`);
  });
  o.stamp(t, POOF[0] + 0.1, PB[1], 'GELÖST ✅', { left: 150, top: 860, size: 64, green: true });
  o.stamp(t, POOF[1] + 0.1, PB[2], 'GELÖST ✅', { left: 150, top: 860, size: 64, green: true });
  o.stamp(t, POOF[2] + 0.1, PB[3], 'GELÖST ✅', { left: 150, top: 860, size: 64, green: true });
  o.stamp(t, POOF[3] + 0.3, FIN, '…NICHTS.', { left: 170, top: 860, size: 64 });
  if (t >= FIN + 2.2) o.h.push(`<div class="pillx" style="top:400px;transform:scale(${eob((t - FIN - 2.2) / 0.3)})">Zeig uns DEINEN Wischmann 👇</div>`);
  finishOverlay(t, o, [PB[1], PB[2], PB[3], FIN], POOF.slice(0, 3));
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
