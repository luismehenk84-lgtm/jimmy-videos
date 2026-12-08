// ================= EPISODE 076: Jimmy will nur Brötchen holen (Winterreifen) =================
RED = new Set(['brötchen', '40', 'panzer', 'winterreifenpflicht', 'alpine-symbol', 'schneeflocke', '60', 'ketten', 'edding', '280', 'fünf', 'schneemann', 'aus', 'winterreifen', 'buchstaben']);
const HOOK = L[1], JNIMMT = 10.56, SONST = 20.4, MALT = 27.06, EDD = 31.5, ZWEI = 33.74, MAMA_ON = 37.2, STUFE = 40.74, ORD = 45.04, TURN = 46.3, JETZT = 47.7, HALTE = 50.52, AUS = 53.68, LIEFER = 56.1;

// ---- winter village ----
groundM.color.set('#e9eff4');
house(-14, 10, '#f4e1c1', '#8a3a2e'); house(-25, 10.5, '#f1ead8', '#a33b2b'); house(8, 10.5, '#e6eef2', '#45505e');
const bak = house(24, 10, '#f6e7c8', '#7a3324'); house(37, 10.5, '#efe6e0', '#a33b2b');
house(-4, -11, '#ece4d4', '#6a4033', Math.PI); house(14, -11, '#f3efe6', '#a33b2b', Math.PI); house(30, -11, '#e8e0d0', '#45505e', Math.PI);
[[-6, 15], [2, 15], [-20, 16], [18, 16], [-30, -12], [44, -12], [0, -17], [46, 15]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.5));
{ const st = canvasTex(512, 128, (g) => { g.fillStyle = '#6a3a1e'; g.fillRect(0, 0, 512, 128); g.fillStyle = '#ffe2a8'; g.font = '900 78px IN'; g.textAlign = 'center'; g.fillText('BÄCKEREI', 256, 92); });
  plane(3.2, 0.8, st, 24, 3.05, 6.94, Math.PI);
  const ws = canvasTex(256, 160, (g) => { g.fillStyle = '#fff'; g.fillRect(0, 0, 256, 160); g.strokeStyle = '#d42020'; g.lineWidth = 10; g.strokeRect(5, 5, 246, 150); g.fillStyle = '#d42020'; g.font = '900 44px IN'; g.textAlign = 'center'; g.fillText('BRÖTCHEN', 128, 68); g.fillText('AUS', 128, 124); });
  plane(1.0, 0.62, ws, 24 + 2.33, 2.2, 6.93, Math.PI); }
// snow on the road (segments, cleared by tank / blower)
const roadSnow = []; for (let i = 0; i < 120; i++) { const b = box(2.02, 0.35, 6.4, mat('#f4f8fb', { r: 1 }), -120 + i * 2 + 1, 0.17, 0); roadSnow.push(b); }
const drift = box(3.2, 0.5, 2.2, mat('#f4f8fb', { r: 1 }), -14, 0.25, 5.6);
const burst = makePuffs(14, '#ffffff'); const stream = makeStream(80);

// ---- tank ----
const tk = makeTank(); tk.bottles.visible = false; let disp = -1;
box(5.6, 0.18, 2.8, mat('#f7fbff', { r: 1 }), -0.3, 1.64, 0, tk.g); box(2.3, 0.14, 2.0, mat('#f7fbff', { r: 1 }), 0, 0.97, 0, tk.turret);
// snowflake decals on the +z track side
let flakesN = -1; const flakeTex = canvasTex(1024, 128, () => { });
function drawFlakes(n) { const { g } = flakeTex.userData; g.clearRect(0, 0, 1024, 128); g.strokeStyle = '#ffffff'; g.lineWidth = 3; g.lineCap = 'round';
  for (let i = 0; i < n; i++) { const cx = 1012 - (i >> 1) * 20, cy = i % 2 ? 40 : 88; for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3; g.beginPath(); g.moveTo(cx - Math.cos(an) * 8, cy - Math.sin(an) * 8); g.lineTo(cx + Math.cos(an) * 8, cy + Math.sin(an) * 8); g.stroke(); } }
  flakeTex.needsUpdate = true; }
plane(6.4, 0.8, flakeTex, 0, 0.5, 1.87, 0, tk.g);

// ---- giant tire with alpine symbol ----
const tire = new THREE.Group(); scene.add(tire); tire.position.set(-6, 0.95, 3.4);
{ const c = cyl(0.9, 0.9, 0.45, mat('#1b1b1d', { r: 0.9 }), 0, 0, 0, tire, 28); c.rotation.x = Math.PI / 2;
  const tt = canvasTex(256, 256, (g) => { g.fillStyle = '#1b1b1d'; g.beginPath(); g.arc(128, 128, 127, 0, 7); g.fill(); g.fillStyle = '#9aa2ab'; g.beginPath(); g.arc(128, 128, 62, 0, 7); g.fill();
    g.fillStyle = '#e8e8e8'; g.beginPath(); g.moveTo(14, 118); g.lineTo(40, 40); g.lineTo(62, 84); g.lineTo(76, 22); g.lineTo(110, 118); g.closePath(); g.fill();
    g.strokeStyle = '#1b1b1d'; g.lineWidth = 6; g.lineCap = 'round'; for (let a = 0; a < 3; a++) { const an = a * Math.PI / 3; g.beginPath(); g.moveTo(62 - Math.cos(an) * 20, 92 - Math.sin(an) * 20); g.lineTo(62 + Math.cos(an) * 20, 92 + Math.sin(an) * 20); g.stroke(); } });
  plane(1.8, 1.8, tt, 0, 0, 0.235, 0, tire); }

// ---- delivery van stuck in snow ----
const van = new THREE.Group(); scene.add(van); van.position.set(34, 0, -1.2); van.rotation.set(0, 0.35, 0.12);
{ box(3.6, 2.0, 1.9, mat('#f2f2f2'), -0.4, 1.35, 0, van); box(1.2, 1.4, 1.9, mat('#f2f2f2'), 1.95, 1.05, 0, van); box(0.05, 0.6, 1.6, mat('#2a3550', { r: 0.2 }), 2.56, 1.4, 0, van);
  const vt = canvasTex(512, 160, (g) => { g.fillStyle = '#f2f2f2'; g.fillRect(0, 0, 512, 160); g.fillStyle = '#6a3a1e'; g.font = '900 64px IN'; g.textAlign = 'center'; g.fillText('BACKWAREN', 256, 100); });
  plane(3.2, 1.0, vt, -0.4, 1.4, -0.96, Math.PI, van); plane(3.2, 1.0, vt, -0.4, 1.4, 0.96, 0, van);
  for (const x of [-1.6, 1.6]) for (const z of [-0.95, 0.95]) { const w = cyl(0.38, 0.38, 0.26, mat('#151515'), x, 0.38, z, van, 14); w.rotation.x = Math.PI / 2; } }
const vanDrift = box(5.5, 0.9, 3.4, mat('#f4f8fb', { r: 1 }), 34.5, 0.3, -1.0); vanDrift.rotation.y = 0.35;

// ---- cast ----
const jimmy = makeJimmy(), mama = makeMama(), heinz = makeHeinz(); const shovel = makeShovel(heinz.arms[1]);
const marker = box(0.05, 0.05, 0.22, mat('#111'), 0, -0.74, 0.12, jimmy.arms[1]);
const sm = makeSnowman(1); const smSign = new THREE.Group(); sm.g.add(smSign); smSign.position.set(0.55, 1.6, 0); hvSign(smSign); smSign.rotation.z = -0.15;
for (const x of [-0.13, 0.13]) { const gl = new THREE.Mesh(new THREE.TorusGeometry(0.08, 0.016, 6, 16), mat('#222')); gl.position.set(x, 2.42, 0.38); sm.g.add(gl); }
box(0.28, 0.06, 0.05, mat('#cfcfcf'), 0, 2.2, 0.4, sm.g);
const HP = V(6, 0, 4.7);
const nozzle = () => { tk.g.updateMatrixWorld(true); return tk.barrel.localToWorld(V(3.6, 0, 0)); };
const aimDir = () => { const a = nozzle(); const b = tk.barrel.localToWorld(V(2.0, 0, 0)); return a.sub(b).normalize(); };

function frame(t) {
  setSky('#8ea6c0', '#c3d0dc', '#eef2f6'); scene.fog.near = 50; scene.fog.far = 200; hemi.intensity = 1.5; sun.intensity = 1.8;
  village.visible = true; road.visible = true; grass.visible = true; earth.visible = false; stars.visible = false;
  [jimmy, mama, heinz].forEach(p => { toScene(p); stand(p, 0, -300, 0, false); });
  tk.g.position.set(-20, 0, 0); tk.g.rotation.set(0, 0, 0); tk.turret.rotation.set(0, 0, 0); tk.barrel.rotation.set(0, 0, 0); tk.g.visible = true;
  sm.g.visible = false; tire.visible = false; drift.visible = false; marker.visible = false;
  burst.forEach(s => s.visible = false);
  letItSnow(t, camera.position.clone().setY(0), 25);
  const D = (n) => { if (n !== disp) { tk.display(n); disp = n; } };
  const fl = t < MALT ? 0 : Math.min(100, Math.floor((t - MALT) / (ZWEI - MALT) * 100)); if (fl !== flakesN) { drawFlakes(fl); flakesN = fl; }
  let clearX = tk.g.position.x + 3.5, blowing = false;
  const heinzShovel = () => { stand(heinz, HP.x, HP.z, Math.PI); heinz.torso.rotation.x = 0.35 + Math.sin(t * 5) * 0.12; heinz.arms[1].rotation.set(-0.7 + Math.sin(t * 5) * 0.3, 0, 0); heinz.arms[0].rotation.set(-0.6, 0, 0); };
  const snowman = () => { sm.g.visible = true; sm.g.position.copy(HP); sm.g.rotation.y = Math.PI; };
  const mamaTank = (x) => { tk.g.position.x = x; inHatch(tk, mama); mama.arms[1].rotation.set(-0.5, 0, 0.2); };

  if (t < HOOK) { // flash-forward: snowman Heinz, blower blasting
    mamaTank(-6); tk.turret.rotation.y = -0.55; D(5); snowman(); blowing = true; clearX = 99;
    shot(t, [[0, [10.5, 3.0, -1.5], [5.5, 2.0, 4.7], 46], [HOOK, [10.0, 3.2, -2.4], [4.5, 2.0, 4.0], 48]]);
  } else if (t < S.snow) { // aerial snowy village
    tk.g.visible = false; clearX = -999; shot(t, [[HOOK, [-30, 24, -28], [0, 0, 4], 44], [S.snow, [-22, 15, -21], [4, 0, 6], 44]]);
  } else if (t < S.legal) {
    if (t < JNIMMT) { // Jimmy in deep snow at the front door
      tk.g.visible = false; clearX = -999; drift.visible = true; stand(jimmy, -14, 6.2, Math.PI); jimmy.g.position.y = -0.3; jimmy.head.rotation.x = 0.1; jimmy.arms[0].rotation.z = -0.3; jimmy.arms[1].rotation.z = 0.3;
      shot(t, [[S.snow, [-13, 1.5, 1.2], [-14, 1.1, 6.2], 46], [JNIMMT, [-13.3, 1.3, 2.4], [-14, 1.1, 6.2], 44]]);
    } else { // tank in the snow, Jimmy in the hatch
      inHatch(tk, jimmy); jimmy.arms[1].rotation.set(-2.6, 0, 0.2); const k = ease((t - JNIMMT) / 2.0); tk.g.position.x = lerp(-24, -20, k); clearX = tk.g.position.x + 3.5;
      shot(t, [[JNIMMT, [-26.5, 3.4, -7], [-20, 1.8, 0], 46], [S.legal, [-27, 3.6, -7.5], [-20, 2.0, 0], 46]]);
    }
  } else if (t < S.tracks) { // legal: giant tire with alpine symbol
    inHatch(tk, jimmy); tire.visible = true; tire.rotation.y = Math.sin(t * 0.6) * 0.15;
    if (t < SONST) shot(t, [[S.legal, [-6.3, 1.4, 9.6], [-6, 0.95, 3.4], 42], [SONST, [-6.2, 1.2, 8.6], [-6, 0.95, 3.4], 42]]);
    else shot(t, [[SONST, [-2, 2.6, 6.5], [-12, 1.2, 0], 46], [S.tracks, [-1.5, 2.8, 6.6], [-13, 1.2, 0], 46]]);
  } else if (t < S.blower) { // tracks close-up with snowflakes painted on
    inHatch(tk, mama); tk.g.position.x = -20; mama.arms[0].rotation.set(0, 0, -0.3);
    if (t >= MALT) { const k = clamp((t - MALT) / (ZWEI - MALT)); stand(jimmy, lerp(-16.8, -22.8, k), 2.3, Math.PI); jimmy.arms[1].rotation.set(-1.2 + Math.sin(t * 14) * 0.15, 0, 0); jimmy.torso.rotation.x = 0.25; marker.visible = true; }
    else { stand(jimmy, -16.6, 2.6, Math.PI - 0.5); }
    if (t < MALT) shot(t, [[S.tracks, [-14, 2.6, 7.5], [-20, 1.0, 0], 46], [MALT, [-15, 2.0, 6.5], [-19.5, 0.8, 0.5], 44]]);
    else { const jx = jimmy.g.position.x; shot(t, [[MALT, [-15.5, 2.2, 6.6], [-20.5, 0.6, 1.6], 50], [ZWEI, [-19.6, 1.8, 7.6], [-20, 0.7, 1.6], 46], [S.blower, [-19.8, 1.9, 7.8], [-20, 0.7, 1.6], 46]]); }
  } else if (t < S.heinz) { // blower on
    const x = lerp(-20, -10, clamp((t - S.blower) / (S.heinz - S.blower))); mamaTank(x); D(t >= STUFE ? 5 : (t >= MAMA_ON ? 2 : 0));
    blowing = t >= MAMA_ON; if (blowing) clearX = x + 5 + clamp((t - MAMA_ON) / 1.5) * 9;
    stand(jimmy, -22, 3.0, Math.PI / 2 + 0.4);
    if (t < STUFE) shot(t, [[S.blower, [x + 9, 3.0, -7.5], [x, 2.2, 0], 46], [STUFE, [x + 8, 2.8, -6.5], [x, 2.4, 0], 46]]);
    else shot(t, [[STUFE, [x + 0.6, 2.7, 3.8], [x - 0.1, 2.3, 1.17], 42], [S.heinz, [x + 0.6, 2.8, 4.0], [x - 0.3, 2.4, 1.0], 42]]);
  } else if (t < S.snowman) { // Heinz shovels; turret turns
    const x = lerp(-10, -3, clamp((t - S.heinz) / (S.snowman - S.heinz))); mamaTank(x); D(5); blowing = true; clearX = x + 14;
    tk.turret.rotation.y = -ease(clamp((t - TURN) / 0.9)) * 1.05; heinzShovel();
    if (t < TURN) shot(t, [[S.heinz, [9.2, 1.9, 0.8], [6, 1.3, 4.7], 44], [TURN, [8.8, 1.8, 1.6], [6, 1.3, 4.7], 42]]);
    else shot(t, [[TURN, [13, 3.2, -3.5], [2, 1.5, 2.5], 46], [S.snowman, [13.5, 3.4, -4], [2, 1.5, 2.5], 46]]);
  } else if (t < S.baker) { // Heinz is a snowman
    mamaTank(-3); tk.turret.rotation.y = -1.05; D(5); blowing = t < JETZT + 0.6; clearX = 99; snowman(); puff(burst, t, JETZT - 0.2, V(HP.x, 1.5, HP.z), 2.5);
    shot(t, [[S.snowman, [6.8, 2.6, -0.8], [6.1, 2.3, 4.7], 46], [HALTE, [7.1, 2.8, -1.8], [6.2, 2.5, 4.7], 46], [S.baker, [7.3, 2.9, -2.4], [6.2, 2.5, 4.7], 46]]);
  } else if (t < S.quiz) { // bakery: sold out; van stuck
    mamaTank(-3); tk.turret.rotation.y = -1.05; clearX = 99; snowman();
    stand(jimmy, 23.4, 5.9, 0.15); jimmy.head.rotation.x = -0.25;
    if (t < LIEFER) { if (t > AUS + 0.3) { jimmy.g.rotation.y = Math.PI - 0.3; jimmy.head.rotation.x = 0; } shot(t, [[S.baker, [20.5, 1.9, -0.2], [24.6, 2.3, 7], 46], [LIEFER, [21.2, 1.8, 1.0], [24.8, 2.2, 7], 44]]); }
    else { van.rotation.z = 0.12 + Math.sin(t * 9) * 0.015; shot(t, [[LIEFER, [25.5, 2.2, -6.2], [34, 1.1, -1.2], 46], [S.quiz, [25, 2.5, -6.8], [34, 1.2, -1.2], 46]]); }
  } else { // quiz: wide shot of the snowy street
    mamaTank(-3); tk.turret.rotation.y = -1.05; clearX = 99; snowman(); stand(jimmy, 23.4, 5.9, Math.PI - 0.3);
    shot(t, [[S.quiz, [-8, 13, -16], [8, 0, 3], 44], [TIM.total, [-6, 14, -18], [8, 0, 3], 44]]);
  }
  roadSnow.forEach(b => b.visible = b.position.x > clearX);
  const nz = nozzle(); blowStream(stream, t, nz, aimDir(), 12, 1.8, blowing);
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'JIMMY WILL NUR', 'BRÖTCHEN HOLEN.', 'PRÜFUNGSFRAGE 076', { top: 280, bSize: 50 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 5.9, JNIMMT, 'NEUSCHNEE', '❄ 40 CM', { cls: 'red', size: 34 });
  o.chip(t, 8.7, JNIMMT, 'BÄCKER', '🥖 300 M', { top: 330 });
  o.chip(t, JNIMMT + 0.6, S.legal, 'FAHRZEUG', '🎀 MAMAS PANZER', { top: 240 });
  o.para(t, S.legal + 0.2, SONST, '§ 2 Abs. 3a StVO (sinngemäß)', 'WINTERREIFENPFLICHT', 'Bei Glatteis, Schneeglätte, Schneematsch: nur Reifen mit Alpine-Symbol (Berg mit Schneeflocke).', { top: 210 });
  o.chip(t, SONST + 0.5, S.tracks, 'SONST', '💶 60 €', { cls: 'red', top: 240, size: 34 });
  o.chip(t, 22.5, S.tracks, '', '+ 1 PUNKT', { cls: 'yel', top: 330 });
  o.chip(t, S.tracks + 1.0, MALT, 'REIFEN', '❌ 0', { top: 240 });
  o.chip(t, 26.8, MALT, 'KETTEN', '✅ 2', { cls: 'yel', top: 330 });
  o.chip(t, EDD, S.blower, 'WERKZEUG', '🖊 EDDING', { top: 240 });
  o.stamp(t, ZWEI, S.blower, '280 STÜCK', { green: true, left: 150 });
  o.chip(t, MAMA_ON, S.heinz, 'LAUBBLÄSER', '🍂 AN', { top: 240 });
  o.stamp(t, STUFE + 0.1, S.heinz, 'STUFE 5', { left: 190 });
  o.chip(t, S.heinz + 0.3, S.snowman, 'GEHWEG', '🧹 HEINZ-DIETER', { top: 240 });
  o.stamp(t, ORD + 0.3, TURN, 'ORDNUNG MUSS SEIN', { blue: true, left: 60, size: 40 });
  o.stamp(t, JETZT + 0.4, S.baker, '⛄ SCHNEEMANN', { blue: true, left: 110 });
  o.chip(t, HALTE, S.baker, 'ZUBEHÖR', '🪧 HALTEVERBOT', { cls: 'yel', top: 240 });
  o.chip(t, AUS, LIEFER, 'BRÖTCHEN', '❌ AUS', { cls: 'red', top: 240, size: 34 });
  o.chip(t, LIEFER + 0.8, S.quiz, 'LIEFERWAGEN', '☀ SOMMERREIFEN', { top: 240 });
  o.quiz(t, S.quiz, 'Welches Symbol muss ein Winterreifen heute tragen?', ['Berg mit Schneeflocke.', 'Nur M+S.', 'Eine Edding-Schneeflocke.', 'Heinz-Dieter als Schneemann.'], [62.22, 64.5, 67.3, 70.1], L[10]);
  finishOverlay(t, o, [HOOK, S.snow, JNIMMT, S.legal, SONST, S.tracks, MALT, S.blower, STUFE, S.heinz, TURN, S.snowman, S.baker, LIEFER, S.quiz]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
