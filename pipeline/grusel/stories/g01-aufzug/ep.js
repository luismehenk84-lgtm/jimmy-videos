// ===== Gruselstory 1: Der Aufzug =====
RED = new Set(['mitternacht', 'gleichzeitig', 'unten', 'keller', 'name', 'neuen', 'wochen', 'minus']);
const WT = (i, k) => TIM.lines[i].wt ? TIM.lines[i].wt[Math.min(k, TIM.lines[i].wt.length - 1)][0] : L[i];
const GLEICH = WT(1, 21), NACHUNTEN = WT(3, 8), M1 = WT(4, 0), M2 = WT(4, 2), M3 = WT(4, 4), KELLER = WT(4, 6), OPEN = WT(5, 3), CLOSE = WT(7, 6), HOME = WT(7, 14), LAST = WT(9, 9);
grass.visible = false; road.visible = false; village.visible = false;
const NAME = 'K. WEBER';
// ---------- exterior: apartment block ----------
const ext = new THREE.Group(); scene.add(ext); ext.position.set(0, 0, -60);
const extGround = box(80, 0.1, 60, mat('#1b1d22'), 0, 0, 0, ext);
box(18, 21, 10, mat('#5b5f66', { r: 1 }), 0, 10.5, -6, ext);
const wins = []; const winOn = mat('#ffd98a', { e: '#ffcf70', ei: 1.4 }), winOff = mat('#15171c');
for (let fl = 0; fl < 6; fl++) for (let c = 0; c < 6; c++) { const w = box(1.6, 1.8, 0.1, winOn, -6.5 + c * 2.6, 2.2 + fl * 3.3, -0.95, ext); w.userData.on = rnd(fl * 9 + c) > 0.3; wins.push(w); }
box(2.4, 2.8, 0.2, mat('#2a2e36'), 0, 1.4, -0.9, ext); const lamp = box(0.5, 0.2, 0.3, mat('#fff1c4', { e: '#fff1c4', ei: 2 }), 0, 3.0, -0.7, ext);
// ---------- lobby / elevator door (also reused for -7 and home) ----------
const wallpaperT = canvasTex(256, 256, (g) => { g.fillStyle = '#6b6450'; g.fillRect(0, 0, 256, 256); g.strokeStyle = '#5a5442'; g.lineWidth = 6; for (let i = 0; i < 256; i += 32) { g.beginPath(); g.moveTo(i, 0); g.lineTo(i, 256); g.stroke(); } g.fillStyle = '#7d765f'; for (let y = 16; y < 256; y += 64) for (let x = 16; x < 256; x += 64) { g.beginPath(); g.arc(x, y, 7, 0, 7); g.fill(); } });
wallpaperT.wrapS = wallpaperT.wrapT = THREE.RepeatWrapping; wallpaperT.repeat.set(8, 1.2);
const wpM = new THREE.MeshStandardMaterial({ map: wallpaperT, roughness: 0.9 });
const carpetM = mat('#3d2a26', { r: 1 });
const doorT = (name) => canvasTex(200, 60, (g) => { g.fillStyle = '#c9b77a'; g.fillRect(0, 0, 200, 60); g.fillStyle = '#222'; g.font = '900 34px IN'; g.textAlign = 'center'; g.fillText(name, 100, 43); });
function corridor(ox, len, names) {
  const g = new THREE.Group(); g.position.set(ox, 0, 0); scene.add(g);
  box(4, 0.05, len, carpetM, 0, 0.02, -len / 2, g);
  const lw = new THREE.Mesh(new THREE.BoxGeometry(0.1, 3, len), wpM); lw.position.set(-2, 1.5, -len / 2); g.add(lw); const rw = lw.clone(); rw.position.x = 2; g.add(rw);
  box(4, 0.1, len, mat('#2a2622'), 0, 3, -len / 2, g);
  const lights = [];
  for (let z = -3; z > -len; z -= 4) {
    for (const s of [-1, 1]) { box(0.08, 2.1, 1.0, mat('#4a3424'), s * 1.95, 1.05, z, g); plane(0.7, 0.21, doorT(names ? NAME : ['MÜLLER', 'SCHMIDT', 'BECKER', 'HOFFMANN', 'KOCH', 'RICHTER'][Math.abs(Math.round(z)) % 6]), s * 1.89, 1.6, z, s * -Math.PI / 2, g, true); box(0.7, 0.03, 0.5, mat('#7a3b2a'), s * 1.5, 0.04, z, g); }
    const l = box(0.6, 0.05, 0.6, mat('#fff3d0', { e: '#fff3d0', ei: 1.2 }), 0, 2.96, z, g); lights.push(l);
  }
  return { g, lights };
}
const minus7 = corridor(60, 60, true);
const home = corridor(-60, 20, false);
// elevator cabin (camera inside), at x=0,z=0
const cab = new THREE.Group(); scene.add(cab);
const steelM = mat('#8d939b', { m: 0.7, r: 0.35 });
box(2, 0.05, 2, mat('#2b2b2b'), 0, 0.02, 0, cab); box(2, 0.05, 2, mat('#cfd3d8'), 0, 2.6, 0, cab);
box(0.05, 2.6, 2, steelM, -1, 1.3, 0, cab); box(0.05, 2.6, 2, steelM, 1, 1.3, 0, cab); box(2, 2.6, 0.05, steelM, 0, 1.3, 1, cab);
const doorL = box(0.5, 2.2, 0.05, mat('#aab0b7', { m: 0.8, r: 0.3 }), -0.25, 1.1, -1, cab), doorR = box(0.5, 2.2, 0.05, mat('#aab0b7', { m: 0.8, r: 0.3 }), 0.25, 1.1, -1, cab);
box(0.45, 2.2, 0.05, steelM, -0.775, 1.1, -1, cab); box(0.45, 2.2, 0.05, steelM, 0.775, 1.1, -1, cab); box(2, 0.4, 0.05, steelM, 0, 2.4, -1, cab);
const cabLight = box(1.2, 0.04, 0.6, mat('#ffffff', { e: '#ffffff', ei: 1.4 }), 0, 2.57, 0, cab);
const dispT = canvasTex(256, 128, () => { });
function disp(txt, arrow) { const { g } = dispT.userData; g.fillStyle = '#080808'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#ff2a1a'; g.font = '900 92px IN'; g.textAlign = 'center'; g.textBaseline = 'middle'; g.fillText(txt, 150, 68); g.font = '900 60px IN'; g.fillText(arrow || '', 50, 64); dispT.needsUpdate = true; }
const dispP = plane(0.5, 0.25, dispT, 0, 2.4, -0.97, 0, cab, true);
const panel = new THREE.Group(); cab.add(panel); panel.position.set(0.7, 1.25, -0.95); box(0.3, 0.7, 0.02, mat('#6f757c', { m: 0.8 }), 0, 0, 0, panel);
const btns = []; for (let i = 0; i < 6; i++) { const b = cyl(0.035, 0.035, 0.02, mat('#d6d6d6', { m: 0.6 }), (i % 2 ? 0.06 : -0.06), -0.2 + Math.floor(i / 2) * 0.18, 0.015, panel, 14); b.rotation.x = Math.PI / 2; btns.push(b); }
const btnTex = canvasTex(64, 64, (g) => { g.fillStyle = '#111'; g.font = '900 44px IN'; g.textAlign = 'center'; g.fillText('5', 32, 48); });
const b5glow = mat('#ff6a3a', { e: '#ff6a3a', ei: 2 });
// hand pressing
const hand = new THREE.Group(); scene.add(hand); box(0.09, 0.09, 0.5, SKIN, 0, 0, 0.2, hand); box(0.03, 0.03, 0.1, SKIN, 0, 0.02, -0.08, hand); box(0.18, 0.18, 0.35, mat('#2c3440'), 0, -0.02, 0.55, hand);
// the note
const noteWall = box(6, 3, 0.1, mat('#bdb7a6'), -120, 1.5, -2);
const notePaper = plane(0.9, 1.2, canvasTex(300, 400, (g) => { g.fillStyle = '#f3efe4'; g.fillRect(0, 0, 300, 400); g.fillStyle = '#444'; g.font = '900 20px IN'; g.fillText('HAUSVERWALTUNG', 20, 40); g.fillStyle = '#222'; g.font = '700 22px IN'; ['Wir begrüßen herzlich', 'unseren neuen Mieter', 'im 5. OG:', '', NAME, '', 'Eingezogen: gestern'].forEach((l, i) => g.fillText(l, 20, 100 + i * 34)); }), -120, 1.5, -1.94, 0, scene, true);
const tape = box(0.25, 0.06, 0.02, mat('#e8e2c8'), -120, 2.1, -1.93); tape.rotation.z = 0.2;
const man = person({ shirt: '#2c3440', pants: '#1d1f24' });
function flick(t, seed) { return (Math.sin(t * 23 + seed) + Math.sin(t * 7.1 + seed * 2)) > 1.5 ? 0.25 : 1; }

function frame(t) {
  setSky('#05060a', '#0a0c14', '#11131c'); scene.fog.color.set('#07080c'); scene.fog.near = 6; scene.fog.far = 40; hemi.intensity = 0.35; sun.intensity = 0.25;
  stand(man, 0, -300, 0, false); hand.visible = false; disp('5', ''); doorL.position.x = -0.25; doorR.position.x = 0.25;
  cabLight.material.emissiveIntensity = 1.4;
  if (t < S.house) { // HOOK: the -7 display, doors opening onto endless corridor
    disp('-7', ''); const k = ease((t - 0.3) / 2.5); doorL.position.x = -0.25 - k * 0.5; doorR.position.x = 0.25 + k * 0.5; cabLight.material.emissiveIntensity = 1.4 * flick(t, 1);
    cab.position.set(60, 0, 1.0); camera.position.set(60, 1.55, 1.6 - t * 0.12); camera.lookAt(60, 1.45, -10); camera.fov = 58; camera.updateProjectionMatrix();
    minus7.lights.forEach((l, i) => l.material.emissiveIntensity = 1.2 * flick(t, i));
  } else if (t < S.lobby) { // exterior; all windows go dark at once
    cab.position.set(0, -50, 0); const off = t > GLEICH; wins.forEach(w => w.material = (w.userData.on && !off) ? winOn : winOff);
    shot(t, [[S.house, [0, 6, -30], [0, 11, -66], 50], [S.lobby, [0, 5.5, -33], [0, 11, -66], 46]]);
    hemi.intensity = 0.5;
  } else if (t < S.press) { // he walks into the dark hallway to the elevator
    cab.position.set(0, -50, 0); const k = clamp((t - S.lobby) / (S.press - S.lobby)); stand(man, -60, -1 - k * 11, Math.PI); walk(man, t);
    home.lights.forEach((l, i) => l.material.emissiveIntensity = i === 1 ? 1.2 * flick(t, 3) : 0.9);
    camera.position.set(-59.6, 1.9, man.g.position.z + 3.2); camera.lookAt(-60, 1.3, man.g.position.z - 6); camera.fov = 50; camera.updateProjectionMatrix();
  } else if (t < S.open) { // inside the cabin, pressing 5, going DOWN
    cab.position.set(0, 0, 0); const going = t > NACHUNTEN - 0.2;
    let f = '5'; if (going) f = t > M3 ? '-3' : t > M2 ? '-2' : t > M1 ? '-1' : '0'; if (t > KELLER + 0.6) f = ['-4', '-5', '-6'][Math.min(2, Math.floor((t - KELLER - 0.6) / 0.9))];
    disp(f, going ? '▼' : ''); cabLight.material.emissiveIntensity = going ? 1.4 * flick(t, 5) : 1.4;
    btns[4].material = t > S.press + 0.6 ? b5glow : btns[0].material;
    if (t < NACHUNTEN) { hand.visible = t > S.press + 0.2; hand.position.set(0.7 - 0.06, 1.25 + 0.16, -0.95 + 0.06 + (t < S.press + 0.6 ? 0.15 : 0)); hand.rotation.set(0, 0, 0);
      camera.position.set(0.25, 1.5, -0.2); camera.lookAt(0.65, 1.3, -0.95); camera.fov = 40; camera.updateProjectionMatrix(); }
    else { camera.position.set(-0.4, 1.4, 0.75); camera.lookAt(0.05, 2.3, -1); camera.fov = lerp(55, 38, ease((t - NACHUNTEN) / 6)); camera.updateProjectionMatrix(); }
    if (going) { camera.position.x += Math.sin(t * 40) * 0.004; camera.position.y += Math.sin(t * 33) * 0.004; }
  } else if (t < S.back) { // -7 doors open: identical corridor; names
    disp('-7', ''); cab.position.set(60, 0, 1.0); const k = ease((t - OPEN) / 1.8); doorL.position.x = -0.25 - clamp(k) * 0.5; doorR.position.x = 0.25 + clamp(k) * 0.5;
    minus7.lights.forEach((l, i) => l.material.emissiveIntensity = 1.2 * flick(t, i));
    if (t < S.names) { camera.position.set(60, 1.55, 1.5 - clamp((t - OPEN) / 6) * 1.2); camera.lookAt(60, 1.45, -12); camera.fov = 56; camera.updateProjectionMatrix(); }
    else { const k2 = (t - S.names) / LD[6]; camera.position.set(59.4, 1.6, -1.0 - k2 * 5); camera.lookAt(61.6, 1.6, -9.0 - k2 * 5); camera.fov = 34; camera.updateProjectionMatrix(); }
  } else if (t < S.note) { // panic: press 5, doors close, going up, home
    cab.position.set(60, 0, 1.0); const ck = ease((t - CLOSE) / 1.0); doorL.position.x = -0.75 + clamp(ck) * 0.5; doorR.position.x = 0.75 - clamp(ck) * 0.5; if (t < CLOSE) { doorL.position.x = -0.75; doorR.position.x = 0.75; }
    disp(t > CLOSE + 1.2 ? String(Math.min(5, Math.floor((t - CLOSE - 1.2) * 2.5) - 6)) : '-7', t > CLOSE + 1.2 ? '▲' : '');
    if (t > HOME) disp('5', '');
    if (t < CLOSE) { hand.visible = true; hand.position.set(60.64, 1.41 + 0.0, 1.0 - 0.95 + 0.06 + (Math.floor(t * 6) % 2 ? 0.12 : 0)); camera.position.set(60.25, 1.5, 0.8); camera.lookAt(60.65, 1.3, 0.05); camera.fov = 40; camera.updateProjectionMatrix(); }
    else { camera.position.set(60, 1.55, 1.7); camera.lookAt(60, 1.6, -5); camera.fov = 56; camera.updateProjectionMatrix(); }
  } else { // the note
    cab.position.set(0, -50, 0); hemi.intensity = 0.6; sun.intensity = 0.5; setSky('#10131a', '#171b24', '#1d222c');
    if (t < LAST) shot(t, [[S.note, [-120, 1.5, 1.5], [-120, 1.5, -2], 50], [LAST, [-120, 1.5, -0.6], [-120, 1.5, -2], 46]]);
    else shot(t, [[LAST, [-120, 1.5, -0.6], [-120, 1.5, -2], 46], [TIM.total, [-120, 1.45, -1.1], [-120, 1.4, -2], 40]]);
  }
  ov(t); renderer.render(scene, camera);
}
function ov(t) {
  const o = makeOverlay();
  o.add(t, 0.2, S.house - 0.1, `<div class="ttl" style="STY">Nach Mitternacht nimmt<br>niemand den <b>Aufzug</b>.</div>`);
  o.add(t, LAST + 1.6, TIM.total + 2, `<div class="ttl" style="STY;top:1120px;font-size:30px">Würdest du einsteigen? 👇</div>`);
  finishOverlay(t, o, [S.house, S.lobby, S.press, NACHUNTEN, S.open, S.names, S.back, CLOSE, S.note], [OPEN, LAST]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
