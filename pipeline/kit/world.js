// ---------- sky helper ----------
function setSky(top, mid, bot) {
  const g = skyG.createLinearGradient(0, 0, 0, 512); g.addColorStop(0, top); g.addColorStop(0.6, mid); g.addColorStop(1, bot);
  skyG.fillStyle = g; skyG.fillRect(0, 0, 4, 512); skyT.needsUpdate = true; scene.fog.color.set(bot);
}
const lc = (a, b, k) => '#' + new THREE.Color(a).lerp(new THREE.Color(b), clamp(k)).getHexString();


function house(x, z, wall, roof, ry = 0, w = 7, d = 6, h = 3.6, parent = village) {
  const g = new THREE.Group(); g.position.set(x, 0, z); g.rotation.y = ry; parent.add(g); box(w, h, d, mat(wall), 0, h / 2, 0, g);
  const sh = new THREE.Shape([new THREE.Vector2(-d / 2 - 0.35, 0), new THREE.Vector2(d / 2 + 0.35, 0), new THREE.Vector2(0, 2.2)]); const r = new THREE.Mesh(new THREE.ExtrudeGeometry(sh, { depth: w + 0.6, bevelEnabled: false }), mat(roof, { flat: true })); r.rotation.y = Math.PI / 2; r.position.set(-w / 2 - 0.3, h, 0); r.castShadow = true; g.add(r);
  for (const wx of [-w / 3, w / 3]) box(1.1, 1.0, 0.06, mat('#2a3550', { r: 0.2 }), wx, 2.2, -d / 2 - 0.02, g);
  box(1.0, 2.0, 0.06, mat('#7a3b22'), 0, 1.0, -d / 2 - 0.02, g); return g;
}

const trees = []; function tree(x, z, s = 1) { const g = new THREE.Group(); g.position.set(x, 0, z); g.scale.setScalar(s); village.add(g); cyl(0.18, 0.24, 1.8, mat('#6b4628'), 0, 0.9, 0, g, 7); const f = new THREE.Mesh(new THREE.IcosahedronGeometry(1.5, 0), mat('#3f7d35', { flat: true })); f.position.y = 2.8; f.castShadow = true; g.add(f); trees.push(g); }

const ortTex = canvasTex(600, 380, (g, w, h) => { g.fillStyle = '#ffd100'; g.fillRect(0, 0, w, h); g.strokeStyle = '#111'; g.lineWidth = 14; g.strokeRect(14, 14, w - 28, h - 28); g.fillStyle = '#111'; g.textAlign = 'center'; g.font = '900 86px IN'; g.fillText('Unterwamberg', w / 2, 175); g.font = '800 44px IN'; g.fillText('Landkreis Hinterland', w / 2, 270); });
{ const g = new THREE.Group(); g.position.set(-16, 0, -3.9); village.add(g); cyl(0.04, 0.04, 2.3, mat('#9aa2ab'), -0.6, 1.15, 0.03, g, 8); cyl(0.04, 0.04, 2.3, mat('#9aa2ab'), 0.6, 1.15, 0.03, g, 8); const p = plane(1.6, 1.0, ortTex, 0, 1.9, -0.01, Math.PI, g); }

// ---------- space ----------
const SP = V(0, 2000, 0);
const space = new THREE.Group(); space.position.copy(SP); scene.add(space);
const earth = new THREE.Mesh(new THREE.IcosahedronGeometry(220, 3), new THREE.MeshStandardMaterial({ vertexColors: true, flatShading: true, roughness: 1 }));
{ const pos = earth.geometry.attributes.position; const col = []; for (let i = 0; i < pos.count; i += 3) { const r = rnd(Math.floor(i / 3) * 1.7); const c = new THREE.Color(r > 0.62 ? '#3f8a3a' : r > 0.56 ? '#c9b25a' : '#2a64c9'); if (rnd(i * 0.3) > 0.93) c.set('#f2f6ff'); for (let k = 0; k < 3; k++) col.push(c.r, c.g, c.b); } earth.geometry.setAttribute('color', new THREE.Float32BufferAttribute(col, 3)); }
earth.position.set(0, -260, -40); space.add(earth);
const NS = 1600; const sG = new THREE.BufferGeometry(); const sBase = new Float32Array(NS * 3);
for (let i = 0; i < NS; i++) { const th = rnd(i) * 6.283, ph = Math.acos(2 * rnd(i + 0.5) - 1); sBase[i * 3] = Math.sin(ph) * Math.cos(th); sBase[i * 3 + 1] = Math.cos(ph); sBase[i * 3 + 2] = Math.sin(ph) * Math.sin(th); }
sG.setAttribute('position', new THREE.BufferAttribute(new Float32Array(NS * 3), 3));
const stars = new THREE.Points(sG, new THREE.PointsMaterial({ color: '#ffffff', size: 1.6, sizeAttenuation: false, transparent: true, fog: false, toneMapped: false })); scene.add(stars);
function placeStars(center, r, alpha) { const p = sG.attributes.position.array; for (let i = 0; i < NS * 3; i += 3) { p[i] = center.x + sBase[i] * r; p[i + 1] = center.y + sBase[i + 1] * r; p[i + 2] = center.z + sBase[i + 2] * r; } sG.attributes.position.needsUpdate = true; stars.material.opacity = alpha; stars.visible = alpha > 0; }
// lane in space
const lane = new THREE.Group(); space.add(lane); for (let i = -20; i < 40; i++) box(1.5, 0.05, 0.14, mat('#fff', { e: '#fff', ei: 0.6 }), i * 4, -1.0, 0, lane).castShadow = false;
// ISS
const iss = new THREE.Group(); space.add(iss);
{ const wm = mat('#e8e8e8', { r: 0.5, m: 0.3 }), pm = mat('#1d3f8f', { r: 0.3, m: 0.4 });
  box(7, 0.25, 0.25, mat('#bbb', { m: 0.5 }), 0, 0, 0, iss);
  for (const x of [-2.6, -1.6, 1.6, 2.6]) for (const z of [-1, 1]) box(0.8, 0.03, 2.4, pm, x, 0, z * 1.5, iss);
  for (const x of [-0.8, 0, 0.8]) { const c = cyl(0.35, 0.35, 0.9, wm, x, 0, 0, iss, 12); c.rotation.z = Math.PI / 2; c.position.y = -0.4; }
  const c2 = cyl(0.3, 0.3, 1.2, wm, 0, -0.4, 0.7, iss, 12); c2.rotation.x = Math.PI / 2; }
const hupRings = []; for (let i = 0; i < 3; i++) { const r = new THREE.Mesh(new THREE.TorusGeometry(1, 0.05, 6, 40), new THREE.MeshBasicMaterial({ color: '#ffffff', transparent: true, opacity: 0, toneMapped: false })); space.add(r); hupRings.push(r); }
