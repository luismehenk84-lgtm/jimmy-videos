// ================= EPISODE 084: Das Guckloch (§ 23 Abs. 1 StVO, Sicht nicht beeinträchtigt; Guckloch 10 €) =================
RED = new Set(['guckloch', '10', 'euro', 'kampfjet', 'freigemacht', '12', 'grad', 'schneeberg', '23', 'alle', 'scheiben', 'frei', 'ausverkauft', 'kleinanzeigen', '80', 'vb', 'nachbrenner', '03', '0,3', 'lack', 'toupet', 'polen', 'dorfteich', 'verdampft', 'schallmauer', 'fenster', 'landkreis', 'mond', 'kein', 'keine', 'scheibe', 'wieder', 'buchstaben']);
const HOOK = L[1], JIM0 = 4.04, KJH = 5.46, MORN = 9.42, BERG = 14.3, P23 = 15.76, ALLE = 17.62, NUR = 20.0, EUR10 = 21.26,
  EIS = 22.72, KLEIN = 25.28, KJ = 26.94, EUR80 = 27.48, NACH = 30.08, FREI = 32.9, LACK = 35.72, HEINZ = 37.38, POLEN = 38.54,
  TEICH = 40.92, VERD = 41.9, SCHALL = 45.04, FENST = 46.78, FREI2 = 48.28, MOND = 52.22, KONT = 53.68, KALT = 55.24, KEIN = 57.18,
  GAR = 59.14, MORGEN = 61.7, BERG2 = 65.1;
const QA = [71.58, 73.44, 75.84, 78.1];
const GX = 0, GZ = -1.7; // Golf parked along the road, front +x
const LAND = KJ + 1.3;    // jet touches down

// ================= SET: Unterwamberg im Schnee =================
iss.visible = false; lane.visible = false;
const HS = [[-22, -11, '#efe6d8', '#a33b2b', Math.PI], [-6, -11, '#e4ecef', '#45505e', Math.PI], [10, -11, '#f2e3c8', '#6a4033', Math.PI], [26, -11, '#efe6e0', '#a33b2b', Math.PI],
  [-12, 11, '#e9e4d8', '#6a4033', 0], [4, 11, '#f2e3c8', '#a33b2b', 0], [18, 11, '#efe6e0', '#45505e', 0]];
const winMats = [], winPts = [];
HS.forEach(([x, z, w, r, ry]) => { const g = house(x, z, w, r, ry, 7, 6, 3.6); [2, 3].forEach(i => { const m = g.children[i].material.clone(); g.children[i].material = m; winMats.push(m); });
  for (const wx of [-7 / 3, 7 / 3]) winPts.push(V(x + (ry ? -wx : wx), 2.2, z > 0 ? z - 3.1 : z + 3.1));
  // snow on the roof ridge
  const s = box(7.6, 0.35, 1.4, mat('#f4f8ff', { r: 1 }), 0, 5.75, 0, g); });
[[-30, -16], [30, -15], [-24, 16], [28, 17], [-2, 16]].forEach(([x, z], i) => tree(x, z, 0.9 + rnd(i) * 0.4));
trees.forEach(tr => { const c = new THREE.Mesh(new THREE.IcosahedronGeometry(1.2, 0), mat('#f4f8ff', { flat: true })); c.position.y = 3.6; c.scale.y = 0.5; tr.add(c); });
const shards = makeShards(winPts, 9);
// Dorfteich (frozen-ish blue) with steam
const PX = -9, PZ = 5.9;
const pond = cyl(3.0, 3.0, 0.06, mat('#5c9fd6', { r: 0.15, m: 0.2 }), PX, 0.04, PZ, village, 28); pond.scale.z = 0.55;
const pondBed = cyl(3.0, 3.0, 0.03, mat('#6a5a44', { r: 1 }), PX, 0.02, PZ, village, 28); pondBed.scale.z = 0.55;
const fish = new THREE.Group(); village.add(fish); fish.position.set(PX + 0.6, 0.12, PZ);
{ const b = new THREE.Mesh(new THREE.SphereGeometry(0.22, 10, 8), mat('#e88a2a', { r: 0.4 })); b.scale.set(1.4, 0.6, 0.35); fish.add(b); const tl = new THREE.Mesh(new THREE.ConeGeometry(0.14, 0.22, 4), mat('#e88a2a')); tl.rotation.z = Math.PI / 2; tl.position.x = -0.38; fish.add(tl); }
const steam = makePuffs(16, '#ffffff'), blastPuffs = makePuffs(14, '#ffffff'), smoke = makePuffs(10, '#555555');
const B1 = makeBoom(), B2 = makeBoom(), B3 = makeBoom(), B4 = makeBoom();

// ================= GOLF (removable glass, bare metal option) =================
function makeGolf() {
  const g = new THREE.Group(); scene.add(g);
  const bodyM = mat('#1d1f24', { r: 0.3, m: 0.6 }), gl = mat('#7fa6c8', { r: 0.05, m: 0.4 }), gold = mat('#d8b24a', { r: 0.3, m: 0.85 }), pil = bodyM;
  box(4.2, 0.55, 1.8, bodyM, 0, 0.5, 0, g); box(1.0, 0.12, 1.78, bodyM, 1.6, 0.82, 0, g);
  const glass = box(2.1, 0.48, 1.6, gl, -0.35, 1.0, 0, g); box(2.2, 0.08, 1.64, bodyM, -0.35, 1.26, 0, g);
  for (const x of [-1.38, 0.68]) for (const z of [-0.76, 0.76]) box(0.08, 0.5, 0.08, pil, x, 1.0, z, g);
  // interior seats (visible once glass is gone)
  for (const z of [-0.4, 0.4]) { box(0.5, 0.15, 0.5, mat('#3a2a2a'), 0.05, 0.85, z, g); box(0.12, 0.55, 0.5, mat('#3a2a2a'), -0.25, 1.05, z, g); }
  const wheel = new THREE.Mesh(new THREE.TorusGeometry(0.15, 0.03, 6, 16), mat('#111')); wheel.position.set(0.45, 1.0, 0.4); wheel.rotation.y = Math.PI / 2; g.add(wheel);
  box(0.4, 0.05, 2.0, mat('#c41f2c', { r: 0.4 }), -2.0, 1.14, 0, g);
  for (const z of [-0.6, 0.6]) { box(0.05, 0.12, 0.35, mat('#ffffee', { e: '#ffffcc', ei: 0.4 }), 2.11, 0.6, z, g); box(0.05, 0.12, 0.35, mat('#d41a1a', { e: '#a00', ei: 0.4 }), -2.11, 0.6, z, g); }
  const plate = canvasTex(260, 60, (c) => { c.fillStyle = '#fff'; c.fillRect(0, 0, 260, 60); c.fillStyle = '#1d3f9a'; c.fillRect(0, 0, 24, 60); c.fillStyle = '#111'; c.font = '900 40px IN'; c.textAlign = 'center'; c.fillText('UW-JM 1', 142, 45); });
  plane(0.55, 0.13, plate, 2.115, 0.42, 0, Math.PI / 2, g);
  const stripe = box(4.22, 0.08, 0.3, mat('#f2f2f2'), 0, 0.79, 0, g);
  for (const x of [-1.35, 1.35]) for (const z of [-0.88, 0.88]) { const w = cyl(0.32, 0.32, 0.24, mat('#111'), x, 0.32, z, g, 16); w.rotation.x = Math.PI / 2; const r = cyl(0.2, 0.2, 0.25, gold, x, 0.32, z, g, 10); r.rotation.x = Math.PI / 2; }
  const paint = (k) => { bodyM.color.set(lc('#1d1f24', '#9a9ea4', k)); bodyM.metalness = lerp(0.6, 0.9, k); stripe.visible = k < 0.5; };
  const glow = (k) => { bodyM.emissive.set('#ff5a10'); bodyM.emissiveIntensity = k * 1.2; };
  return { g, glass, paint, glow, bodyM };
}
const golf = makeGolf();
const mound = makeSnowMound(); const jetMound = makeSnowMound();
const gucki = new THREE.Mesh(new THREE.CircleGeometry(0.28, 20), new THREE.MeshBasicMaterial({ color: '#253a52' })); scene.add(gucki); gucki.rotation.y = Math.PI / 2;
const setMound = (k) => { mound.visible = k > 0.01; mound.position.set(GX, 0, GZ); mound.scale.set(3.0 * k + 0.001, 2.4 * k + 0.001, 1.9 * k + 0.001); gucki.visible = false; gucki.scale.setScalar(1); };

// ================= JET =================
const jet = makeJet('#8a96a2');
const jetL = new THREE.PointLight('#ff9a3a', 0, 14, 1.5); jet.add(jetL); jetL.position.set(-6, 0, 0);
{ const kt = canvasTex(300, 90, (c) => { c.fillStyle = '#ffd21a'; c.fillRect(0, 0, 300, 90); c.fillStyle = '#111'; c.font = '900 44px IN'; c.textAlign = 'center'; c.fillText('80 € VB', 150, 62); });
  plane(1.6, 0.48, kt, -1.0, 0.25, 0.62, 0, jet); }
function burn(t, len = 1, on = true) { jet.afterburner(t, on); const f = jet.userData.flame; f.scale.y = len; f.position.x = -4.7 - (len - 1) * 1.2; jetL.intensity = on ? 3 + len * 2 : 0; }
const vapor = new THREE.Mesh(new THREE.ConeGeometry(2.2, 4.5, 24, 1, true), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, side: THREE.DoubleSide, depthWrite: false })); vapor.rotation.z = Math.PI / 2; vapor.position.x = 0.5; jet.add(vapor);

// ================= JIMMY + ASSI-REQUISITEN =================
const jimmy = makeJimmy();
{ const ch = new THREE.Mesh(new THREE.TorusGeometry(0.17, 0.028, 6, 20), mat('#e8c040', { r: 0.2, m: 0.95 })); ch.rotation.x = Math.PI / 2 - 0.35; ch.position.set(0, 0.66, 0.06); jimmy.torso.add(ch); }
{ const c = cyl(0.014, 0.014, 0.16, mat('#f4f4f0'), 0.27, 0.06, 0.02, jimmy.head, 6); c.rotation.x = Math.PI / 2; c.rotation.z = 0.2; }
const sg = new THREE.Group(); jimmy.head.add(sg);
for (const x of [-0.09, 0.09]) box(0.13, 0.06, 0.02, mat('#111', { r: 0.1, m: 0.5 }), x, 0, 0, sg); box(0.06, 0.015, 0.015, mat('#111'), 0, 0.01, 0, sg);
const glassesOn = (on) => { if (on) { sg.position.set(0, 0.05, 0.26); sg.rotation.set(0, 0, 0); } else { sg.position.set(0, 0.24, 0.12); sg.rotation.set(-0.5, 0, 0); } };
// Dosenbier (right hand)
const can = new THREE.Group(); jimmy.arms[1].add(can); can.position.set(0, -0.78, 0.1);
cyl(0.05, 0.05, 0.2, mat('#d8d8d8', { r: 0.25, m: 0.9 }), 0, 0, 0, can, 12); cyl(0.051, 0.051, 0.08, mat('#c9a227', { r: 0.3, m: 0.6 }), 0, 0.01, 0, can, 12);
// phone with listing
const phone = new THREE.Group(); jimmy.arms[1].add(phone); phone.position.set(0, -0.8, 0.14);
{ const pt = canvasTex(180, 340, (c) => { c.fillStyle = '#111'; c.fillRect(0, 0, 180, 340); c.fillStyle = '#fff'; c.fillRect(8, 20, 164, 300); c.fillStyle = '#2f8a3a'; c.fillRect(8, 20, 164, 40); c.fillStyle = '#fff'; c.font = '900 18px IN'; c.fillText('INSERAT', 20, 47);
  c.fillStyle = '#8a96a2'; c.beginPath(); c.moveTo(30, 130); c.lineTo(150, 120); c.lineTo(160, 130); c.lineTo(150, 140); c.lineTo(30, 135); c.fill(); c.fillRect(70, 95, 30, 70);
  c.fillStyle = '#111'; c.font = '900 26px IN'; c.textAlign = 'center'; c.fillText('Kampfjet', 90, 205); c.font = '800 16px IN'; c.fillText('Selbstabholung', 90, 232); c.fillStyle = '#e3262f'; c.font = '900 34px IN'; c.fillText('80 € VB', 90, 280); });
  box(0.13, 0.25, 0.015, mat('#111'), 0, 0, 0, phone); const p = plane(0.12, 0.23, pt, 0, 0, 0.009, 0, phone, true); phone.rotation.x = 0.9; }
const props0 = () => { can.visible = true; phone.visible = false; glassesOn(false); };

// ================= HEINZ-DIETER + TOUPET, KALTENBACH =================
const heinz = makeHeinz();
const toupet = box(0.46, 0.09, 0.46, mat('#6b4a2a', { r: 1 }), 0, 0, 0, scene);
const kalt = makeCop(true);
const pad = new THREE.Group(); kalt.arms[1].add(pad); pad.position.set(0, -0.8, 0.1); box(0.25, 0.32, 0.02, mat('#333'), 0, 0, 0, pad);

// ================= SPACE: Mond =================
const SY = SP.y;
const MC = V(40, 30, -220);
const moon = new THREE.Mesh(new THREE.IcosahedronGeometry(24, 2), mat('#b9b6ae', { r: 1, flat: true })); moon.position.copy(MC); space.add(moon);
const frost = new THREE.Mesh(new THREE.IcosahedronGeometry(26.5, 2), new THREE.MeshStandardMaterial({ color: '#eef6ff', roughness: 0.4, transparent: true, flatShading: true })); frost.position.copy(MC); space.add(frost);
const icicles = new THREE.Group(); frost.add(icicles);
for (let i = 0; i < 16; i++) { const c = new THREE.Mesh(new THREE.ConeGeometry(1.2, 6, 5), frost.material); const a = i / 16 * 6.283; c.position.set(Math.cos(a) * 22, -18, Math.sin(a) * 22); c.rotation.x = Math.PI; icicles.add(c); }

// ================= FRAME =================
const shotS = (t, keys) => shot(t, keys.map(k => [k[0], [k[1][0], k[1][1] + SY, k[1][2]], [k[2][0], k[2][1] + SY, k[2][2]], k[3]]));
const WINTER = () => { setSky('#8fa9c8', '#c9d6e4', '#e8eef5'); hemi.intensity = 1.5; sun.intensity = 1.6; groundM.color.set('#eef3f8'); };
const seat = jet.userData.seat;
const inJet = () => { seat.add(jimmy.g); sit(jimmy, 0, 0.45, 0, Math.PI / 2); jimmy.g.visible = true; jimmy.arms[1].rotation.set(-2.2, 0, 0); jimmy.arms[0].rotation.set(-1.2, 0, 0); glassesOn(true); };
const jetAt = (x, y, z, rz = 0, ry = 0) => { jet.visible = true; jet.position.set(x, y, z); jet.rotation.set(0, ry, rz); };
const JB = () => jetAt(GX + 7.6, 1.15, GZ); // blasting position, tail toward the Golf
function frame(t) {
  grass.visible = true; road.visible = true; village.visible = true; space.visible = false; stars.visible = false; earth.visible = true;
  WINTER(); scene.fog.near = 40; scene.fog.far = 140;
  toScene(jimmy); stand(jimmy, GX + 1.0, -3.6, 0); props0();
  heinz.g.visible = false; kalt.g.visible = false; toupet.visible = false; fish.visible = false;
  golf.g.visible = true; golf.g.position.set(GX, 0, GZ); golf.g.rotation.set(0, 0, 0); golf.glass.visible = t < SCHALL || t > MORGEN; golf.paint(t > LACK && t < MORGEN ? 1 : 0); golf.glow(0);
  setMound(0); jetMound.visible = false; jet.visible = false; burn(t, 1, false); vapor.material.opacity = 0;
  pond.visible = !(t > VERD + 0.4 && t < MORGEN); pond.scale.set(1, 1, 0.55); winMats.forEach(m => m.color.set(t > FENST && t < MORGEN ? '#0a0a0a' : '#2a3550'));
  [B1, B2, B3, B4].forEach(b => boom(b, t, -99, V(0, 0, 0))); puff(steam, t, -99, V(0, 0, 0)); puff(blastPuffs, t, -99, V(0, 0, 0)); puff(smoke, t, -99, V(0, 0, 0)); shatter(shards, t, -99, V(0, 0, 1));
  snow.visible = false;
  const swig = () => { jimmy.arms[1].rotation.set(Math.sin(t * 1.1) > 0.8 ? -2.4 : -1.1, 0, -0.15); };
  const spaceSet = () => { grass.visible = false; road.visible = false; village.visible = false; space.visible = true; golf.g.visible = false;
    setSky('#02030a', '#060818', '#0b0d22'); scene.fog.near = 3000; scene.fog.far = 8000; hemi.intensity = 0.8; sun.intensity = 3.0; earth.position.set(0, -260, -40); };
  const G = V(GX, 1.0, GZ);
  let shakeT = -99, shakeA = 0.3;

  if (t < HOOK) { // flash-forward: jet afterburner blasts the snow mountain off the Golf
    JB(); inJet(); burn(t, 2.6);
    const k = clamp((t - 0.4) / 1.6); setMound(1 - ease(k)); boom(B1, t, 1.2, V(GX + 1.5, 0.8, GZ), 3.5); puff(blastPuffs, t, 0.5, V(GX, 1.5, GZ), 5); puff(steam, t, 1.6, V(GX - 1, 2, GZ), 6);
    golf.glow(clamp((t - 1.2) / 1) * (1 - clamp((t - 3) / 1)) ); shakeT = 1.2;
    if (t < JIM0) shot(t, [[0, [GX + 4, 4.2, GZ + 17], [GX + 4, 1.4, GZ], 50], [JIM0, [GX + 5, 3.6, GZ + 15], [GX + 4.5, 1.4, GZ], 46]]);
    else { boom(B2, t, KJH - 0.2, V(GX - 4, 1, GZ - 3), 4); shakeT = KJH - 0.2; puff(blastPuffs, t, JIM0, V(GX, 1.5, GZ), 5);
      shot(t, [[JIM0, [GX + 13.5, 2.7, GZ + 1.6], [GX + 9.7, 2.1, GZ], 42], [HOOK, [GX + 13.0, 2.6, GZ + 1.3], [GX + 9.7, 2.15, GZ], 38]]); }
  } else if (t < P23) { // snowy village; Golf buried under a snow mountain
    snow.visible = true; letItSnow(t, V(GX, 0, GZ), 22); setMound(1);
    stand(jimmy, GX + 3.6, -4.0, -0.9); swig();
    if (t < MORN) shot(t, [[HOOK, [-14, 6, 6], [GX, 1.5, GZ], 50], [MORN, [-10, 4.5, 6], [GX, 1.5, GZ], 46]]);
    else if (t < BERG) shot(t, [[MORN, [GX + 5.6, 0.9, -1.2], [GX + 3.6, 0.5, -4.0], 40], [BERG, [GX + 5.9, 1.2, -0.9], [GX + 3.6, 0.7, -4.0], 42]]); // Badelatschen im Schnee
    else shot(t, [[BERG, [GX + 9, 1.2, GZ + 7], [GX, 2.0, GZ], 44], [P23, [GX + 10, 1.1, GZ + 7.5], [GX, 2.4, GZ], 50]]);
  } else if (t < EIS) { // § 23 – Guckloch
    snow.visible = true; letItSnow(t, V(GX, 0, GZ), 22); setMound(1); gucki.visible = t > NUR; gucki.position.set(GX + 2.75, 1.0, GZ + 0.3);
    stand(jimmy, GX + 3.5, -3.7, -Math.PI / 2 + 0.5); if (t > NUR - 0.6) jimmy.arms[0].rotation.set(-1.5, 0, 0); swig();
    shot(t, [[P23, [GX + 7.5, 1.6, GZ + 3.5], [GX + 2.5, 1.0, GZ], 40], [EIS, [GX + 6.5, 1.4, GZ + 2.8], [GX + 2.7, 1.0, GZ + 0.2], 32]]);
  } else if (t < NACH) { // Eiskratzer ausverkauft → Kleinanzeigen-Kampfjet lands on the village road
    snow.visible = true; letItSnow(t, V(GX, 0, GZ), 22); setMound(1); gucki.visible = true; gucki.position.set(GX + 2.75, 1.0, GZ + 0.3);
    if (t < KJ - 0.4) { stand(jimmy, GX + 3.4, -4.2, -0.3); jimmy.head.rotation.x = 0.4;
      if (t < KLEIN) { jimmy.arms[0].rotation.set(0, 0, 0.6); jimmy.arms[1].rotation.set(0, 0, -0.6); can.visible = false; jimmy.head.rotation.set(0, Math.sin(t * 6) * 0.3, 0); // shrug
        shot(t, [[EIS, [GX + 3.4, 1.7, -0.9], [GX + 3.4, 1.4, -4.2], 40], [KLEIN, [GX + 3.4, 1.7, -1.3], [GX + 3.4, 1.45, -4.2], 36]]); }
      else { phone.visible = true; can.visible = false; jimmy.arms[1].rotation.set(-1.35, 0, -0.25);
        shot(t, [[KLEIN, [GX + 4.9, 2.3, -1.3], [GX + 3.5, 1.4, -3.9], 38], [KJ - 0.4, [GX + 4.7, 2.2, -1.5], [GX + 3.5, 1.4, -3.9], 34]]); }
    } else { // jet swoops in and slams onto the road
      const k = clamp((t - (KJ - 0.4)) / (LAND - KJ + 0.4)); jetAt(lerp(-70, 22, k), lerp(28, 1.15, Math.pow(k, 0.7)), 0, lerp(-0.25, 0, k)); burn(t, 1.6);
      if (t > LAND) { jetAt(22 + clamp((t - LAND) / 1.5) * 4, 1.15, 0); burn(t, 1, false); }
      boom(B1, t, LAND, V(22, 0.5, 0), 4); puff(blastPuffs, t, LAND, V(22, 0.6, 0), 4); shakeT = LAND; shakeA = 0.45;
      stand(jimmy, GX + 3.4, -4.2, 0.6); props0(); jimmy.head.rotation.x = -0.15; if (t > EUR80) { phone.visible = true; can.visible = false; jimmy.arms[1].rotation.set(-2.6, 0, 0.2); }
      { const kc = clamp((t - (KJ - 0.4)) / (NACH - KJ + 0.4)); camera.up.set(0, 1, 0); camera.position.set(lerp(GX - 3, GX + 5, kc), 1.6, 7.4); camera.lookAt(jet.position.x, jet.position.y * 0.8 + 0.5, jet.position.z); camera.fov = 52; camera.updateProjectionMatrix(); }
    }
  } else if (t < HEINZ) { // afterburner: window free in 0.3 s – the paint too
    JB(); inJet(); burn(t, t > NACH + 0.6 ? 3 : 1.2);
    const k = clamp((t - (FREI - 0.6)) / 0.4); setMound(1 - k); if (k < 1) { gucki.visible = true; gucki.position.set(GX + 2.75, 1.0, GZ + 0.3); gucki.scale.setScalar(1 + k * 6); }
    boom(B1, t, FREI - 0.3, V(GX + 1, 1, GZ), 4); puff(steam, t, FREI - 0.2, V(GX, 1.6, GZ), 7); shakeT = FREI - 0.3; shakeA = 0.4;
    golf.glow(clamp((t - FREI) / 0.6) * (1 - clamp((t - LACK + 0.5) / 0.5))); golf.paint(t > LACK ? 1 : 0);
    if (t < FREI - 0.7) shot(t, [[NACH, [GX + 5, 2.6, GZ + 11.5], [GX + 4.5, 1.3, GZ], 46], [FREI - 0.7, [GX + 5, 2.8, GZ + 9.5], [GX + 3.5, 1.2, GZ], 46]]);
    else if (t < LACK - 0.3) shot(t, [[FREI - 0.7, [GX + 2, 2.4, GZ + 8], [GX + 1, 1.0, GZ], 44], [LACK - 0.3, [GX + 1.5, 2.0, GZ + 6.5], [GX + 0.5, 1.0, GZ], 40]]);
    else { stand(jimmy, GX - 1.5, -4.2, 0.4); props0(); glassesOn(true); swig(); toScene(jimmy); stand(jimmy, GX - 1.4, -4.3, 0.5); glassesOn(true); swig();
      shot(t, [[LACK - 0.3, [GX + 3.5, 1.8, GZ + 4.5], [GX, 0.9, GZ], 38], [HEINZ, [GX + 3.0, 1.7, GZ + 4.0], [GX, 0.9, GZ], 34]]); }
  } else if (t < S.schall) { // Heinz-Dieter's toupet flies to Poland; the village pond evaporates
    JB(); inJet(); burn(t, 3); golf.paint(1); jet.rotation.y = 0.35; // nozzle swings toward the village
    const HX = -4.5, HZ = 4.4; heinz.g.visible = true; stand(heinz, HX, HZ, Math.PI / 2 + 0.2); heinz.head.rotation.x = -0.1;
    toupet.visible = true; const kt = clamp((t - POLEN) / 2.2);
    if (t < POLEN) toupet.position.set(HX, 2.18 + Math.sin(t * 30) * 0.02, HZ); else toupet.position.set(HX - kt * 40, 2.18 + kt * 18 + Math.sin(kt * 20) * 0.6, HZ + kt * 6);
    toupet.rotation.set(kt * 20, kt * 13, 0);
    if (t > POLEN) { heinz.arms[0].rotation.set(-2.8, 0, 0); heinz.arms[1].rotation.set(-2.8, 0, 0); }
    const kp = clamp((t - TEICH) / (VERD - TEICH + 0.4)); pond.scale.y = 1; pond.visible = kp < 1; pond.scale.x = pond.scale.z = 1 - kp * 0.95; pond.scale.z *= 0.55;
    fish.visible = kp > 0.4; fish.rotation.z = Math.sin(t * 14) * 0.5; puff(steam, t, TEICH, V(PX, 0.5, PZ), 6); puff(blastPuffs, t, TEICH + 0.5, V(PX, 1.5, PZ), 8);
    if (t < TEICH - 0.3) shot(t, [[HEINZ, [HX + 3.2, 2.0, HZ - 1.2], [HX, 1.9, HZ], 36], [POLEN + 0.5, [HX + 3.0, 2.1, HZ - 1.0], [HX, 2.0, HZ], 34], [TEICH - 0.3, [HX + 4, 2.6, HZ - 2], [HX - 10, 5, HZ + 1.5], 48]]);
    else shot(t, [[TEICH - 0.3, [PX + 7, 3.5, PZ - 4], [PX, 0.5, PZ], 44], [S.schall, [PX + 8, 6, PZ - 5], [PX, 2.5, PZ], 50]]);
  } else if (t < S.moon) { // sonic boom over the village; every window in the district: free
    const k = (t - S.schall) / (FENST - S.schall); jetAt(lerp(-60, 40, clamp(k * 0.8)), 6.5, 0, 0); burn(t, 3); inJet();
    vapor.material.opacity = t > SCHALL - 0.2 && t < SCHALL + 1.0 ? 0.55 * (1 - clamp((t - SCHALL) / 1.0)) : 0; vapor.scale.setScalar(1 + clamp((t - SCHALL + 0.2) / 1) * 0.6);
    boom(B3, t, SCHALL, V(lerp(-60, 40, clamp((SCHALL - S.schall) / (FENST - S.schall) * 0.8)), 6.5, 0), 6); shakeT = SCHALL; shakeA = 0.6;
    shatter(shards, t, FENST - 0.2, V(0, 0, 1)); // direction flipped per side below
    shards.forEach(s => { if (s.userData.p.z > 0 && s.visible) s.position.z = s.userData.p.z - (s.position.z - s.userData.p.z); });
    if (t > FENST) { shakeT = FENST - 0.2; shakeA = 0.35; }
    if (t < SCHALL + 1.2) { camera.up.set(0, 1, 0); camera.position.set(2, 2.0, 7.5); camera.lookAt(jet.position.x + 3, jet.position.y - 1, 0); camera.fov = 56; camera.updateProjectionMatrix(); }
    else if (t < FREI2 - 0.2) shot(t, [[SCHALL + 1.2, [GX + 2, 1.8, 6.5], [GX + 2, 2.2, -9], 54], [FREI2 - 0.2, [GX + 3, 2.4, 6.3], [GX + 3, 2.2, -9], 56]]);
    else { jet.visible = false; shot(t, [[FREI2 - 0.2, [GX + 3.5, 1.6, GZ + 3.6], [GX - 0.3, 1.0, GZ], 38], [S.moon, [GX + 3.0, 1.5, GZ + 3.2], [GX - 0.3, 1.0, GZ], 34]]); }
  } else if (t < KONT) { // de-icing the Moon
    spaceSet(); const k = clamp((t - S.moon) / (KONT - S.moon)); jet.visible = true; jet.position.set(lerp(-60, 10, k) + SP.x, 20 + SY + k * 8, -170 + k * -20); jet.rotation.set(0, -0.25, 0.1); burn(t, 4); inJet();
    const f = clamp((t - MOND + 0.3) / 0.9); frost.material.opacity = 1 - f; frost.visible = f < 1; moon.material.emissive.set('#ff5a10'); moon.material.emissiveIntensity = f * (1 - clamp((t - MOND - 0.8) / 0.8)) * 0.9;
    boom(B4, t, MOND - 0.2, V(MC.x - 20, MC.y + SY, MC.z + 10), 12); shakeT = MOND - 0.2;
    shotS(t, [[S.moon, [-90, 30, -100], [20, 25, -210], 46], [KONT, [-70, 36, -110], [30, 28, -215], 42]]); placeStars(camera.position, 1000, 1);
  } else if (t < MORGEN) { // Kaltenbach: no Guckloch. No glass at all.
    golf.paint(1); jetAt(GX + 9.5, 1.15, GZ - 0.3, 0, 0.15); puff(smoke, t, Math.floor((t - KONT) / 1.6) * 1.6 + KONT, V(GX + 4.5, 1.2, GZ), 2.5);
    kalt.g.visible = true; stand(kalt, GX + 0.2, GZ + 1.45, Math.PI); kalt.torso.rotation.x = t > KEIN - 0.6 ? 0.45 : 0.1; kalt.arms[1].rotation.set(-1.1, 0, 0); kalt.head.rotation.x = 0.2;
    stand(jimmy, GX - 2.9, GZ + 1.5, 1.2); glassesOn(true); swig();
    if (t < KEIN - 0.6) shot(t, [[KONT, [GX + 5, 2.0, GZ + 7], [GX, 1.1, GZ], 42], [KEIN - 0.6, [GX + 4.5, 1.9, GZ + 6.4], [GX, 1.1, GZ], 38]]);
    else if (t < GAR) shot(t, [[KEIN - 0.6, [GX + 2.6, 1.6, GZ + 3.4], [GX + 0.2, 1.2, GZ + 0.6], 38], [GAR, [GX + 2.4, 1.6, GZ + 3.1], [GX + 0.2, 1.2, GZ + 0.6], 34]]);
    else shot(t, [[GAR, [GX + 4.4, 1.8, GZ + 1.6], [GX - 0.3, 1.0, GZ], 40], [MORGEN, [GX + 4.0, 1.75, GZ + 1.4], [GX - 0.3, 1.0, GZ], 36]]);
  } else if (t < S.quiz) { // next morning: −12 °C, snow mountain again
    const kd = clamp((t - MORGEN) / 2.5); setSky(lc('#0b1230', '#8fa9c8', kd), lc('#1c2a5a', '#c9d6e4', kd), lc('#3a3f66', '#e8eef5', kd)); hemi.intensity = lerp(0.5, 1.5, kd); sun.intensity = lerp(0.2, 1.6, kd);
    snow.visible = true; letItSnow(t, V(GX, 0, GZ), 22); const km = clamp((t - MORGEN) / (BERG2 - MORGEN)); setMound(ease(km));
    jetAt(GX + 9.5, 1.15, GZ - 0.3, 0, 0.15); jetMound.visible = true; jetMound.position.set(GX + 9.5, 0, GZ - 0.3); jetMound.scale.set(6 * ease(km) + 0.01, 3.0 * ease(km) + 0.01, 4.5 * ease(km) + 0.01);
    stand(jimmy, GX + 3.6, -4.2, -0.6); swig(); jimmy.head.rotation.x = -0.1;
    if (t < BERG2) shot(t, [[MORGEN, [GX + 6, 2.2, GZ + 7], [GX + 3, 1.2, GZ], 44], [BERG2, [GX + 6.5, 2.0, GZ + 7.5], [GX + 3, 1.4, GZ], 44]]);
    else shot(t, [[BERG2, [GX + 4.6, 0.6, -2.4], [GX + 3.6, 0.2, -4.2], 40], [S.quiz, [GX + 4.8, 0.8, -2.1], [GX + 3.6, 0.3, -4.2], 40]]);
  } else { // quiz: wide shot of the buried Golf and the buried jet
    snow.visible = true; letItSnow(t, V(GX, 0, GZ), 22); setMound(1); jetAt(GX + 9.5, 1.15, GZ - 0.3, 0, 0.15); jetMound.visible = true; jetMound.position.set(GX + 9.5, 0, GZ - 0.3); jetMound.scale.set(6, 3, 4.5);
    stand(jimmy, GX + 3.6, -4.2, -0.6); swig();
    shot(t, [[S.quiz, [GX + 4, 5, GZ + 13], [GX + 4, 1.5, GZ], 50], [TIM.total, [GX + 5, 6, GZ + 15], [GX + 4, 1.5, GZ], 50]]);
  }
  camShake(t, shakeT, shakeA);
  ov(t); renderer.render(scene, camera);
}

function ov(t) {
  const o = makeOverlay();
  o.title(t, 0.15, HOOK, 'DAS', 'GUCKLOCH', 'PRÜFUNGSFRAGE 084', { top: 280, bSize: 56 });
  o.chip(t, 1.0, L[2], '', '👀 QUIZ AM ENDE', { cls: 'yel', top: 230 });
  o.chip(t, 1.6, JIM0, 'NUR GUCKLOCH', '🧊 10 €', { cls: 'red', top: 470, size: 32 });
  o.chip(t, KJH, HOOK, 'EISKRATZER', '✈️ KAMPFJET', { cls: 'yel', top: 470, size: 30 });
  o.chip(t, MORN, BERG, 'UNTERWAMBERG', '🌡️ −12 °C · 7:00', { top: 240 });
  o.stamp(t, BERG, P23, 'SCHNEEBERG', { left: 130, size: 56, blue: true });
  o.para(t, P23 + 0.3, NUR, '§ 23 Abs. 1 StVO (sinngemäß)', 'SICHT FREI', 'Wer fährt, muss dafür sorgen, dass die Sicht nicht beeinträchtigt ist – alle Scheiben und Spiegel.', { top: 210 });
  o.chip(t, NUR, EUR10, 'NUR GUCKLOCH', '🕳️ FREIGEKRATZT', { top: 240 });
  o.stamp(t, EUR10, EIS, '10 €', { left: 220, size: 80 });
  o.chip(t, EIS + 0.2, KLEIN, 'EISKRATZER', '🛒 AUSVERKAUFT', { cls: 'red', top: 240 });
  o.chip(t, KLEIN, KJ, 'KLEINANZEIGEN', '📱 KAMPFJET', { top: 240 });
  o.chip(t, EUR80, NACH, 'PREIS', '💶 80 € VB', { cls: 'yel', top: 240 });
  o.chip(t, NACH, FREI, 'NACHBRENNER', '🔥 AN', { cls: 'red', top: 240 });
  o.stamp(t, FREI, LACK, 'FREI IN 0,3 S', { left: 120, size: 54, green: true });
  o.chip(t, LACK, HEINZ, 'LACK', '🚗 AUCH FREI', { top: 240 });
  o.chip(t, HEINZ, TEICH - 0.3, 'HEINZ-DIETERS TOUPET', '🛫 → POLEN', { top: 240 });
  o.chip(t, TEICH - 0.3, S.schall, 'DORFTEICH', '♨️ VERDAMPFT', { cls: 'red', top: 240 });
  o.chip(t, S.schall + 0.2, FENST, 'HECKSCHEIBE', '💥 SCHALLMAUER', { cls: 'yel', top: 240 });
  o.chip(t, FENST, S.moon, 'FENSTER IM LANDKREIS', '🪟 ALLE FREI', { cls: 'red', top: 240 });
  o.chip(t, S.moon + 0.2, KONT, 'ZUR SICHERHEIT', '🌕 MOND ENTEIST', { top: 240 });
  o.chip(t, KONT + 0.2, KEIN, 'KONTROLLE', '👮 HERR KALTENBACH', { top: 240 });
  o.chip(t, KEIN, GAR, 'GUCKLOCH', '❌ KEINS', { top: 240 });
  o.stamp(t, GAR, MORGEN, 'KEINE SCHEIBE', { left: 110, size: 54 });
  o.chip(t, MORGEN + 0.2, BERG2, 'NÄCHSTER MORGEN', '🌡️ −12 °C', { top: 240 });
  o.stamp(t, BERG2, S.quiz, 'SCHNEEBERG', { left: 130, size: 56, blue: true, top: 400 });
  o.quiz(t, S.quiz, 'Ihre Scheiben sind vereist. Was ist Pflicht?', ['Ein Guckloch.', 'Alle Scheiben frei.', 'Ein Kampfjet.', 'Den Mond enteisen.'], QA, L[12]);
  finishOverlay(t, o, [JIM0, HOOK, MORN, BERG, P23, EIS, KLEIN, KJ - 0.4, NACH, FREI - 0.7, LACK - 0.3, HEINZ, TEICH - 0.3, S.schall, SCHALL + 1.2, FREI2 - 0.2, S.moon, KONT, KEIN - 0.6, GAR, MORGEN, BERG2, S.quiz], [1.2, LAND, FREI - 0.3, SCHALL, MOND - 0.2]);
}
window.setT = (t) => { frame(t); return new Promise(r => requestAnimationFrame(() => r(true))); };
window.TOTAL = TIM.total; window.ready = true;
