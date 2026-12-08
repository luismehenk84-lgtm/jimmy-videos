// ---------- people ----------
const SKIN = mat('#eab995', { r: 0.7 });
function person(o) {
  const skin = o.skinMat || SKIN;
  const g = new THREE.Group(); scene.add(g);
  const legs = new THREE.Group(); legs.position.y = 0.88; g.add(legs);
  for (const x of [-0.13, 0.13]) {
    box(0.22, 0.8, 0.24, mat(o.pants), x, -0.42, 0, legs);
    if (o.slides) { box(0.2, 0.1, 0.26, mat('#fafafa'), x, -0.83, 0.03, legs); box(0.24, 0.04, 0.36, mat('#1d3f9a'), x, -0.88, 0.05, legs); box(0.25, 0.05, 0.12, mat('#1d3f9a'), x, -0.83, 0.07, legs); box(0.04, 0.051, 0.12, mat('#fff'), x - 0.06, -0.825, 0.07, legs); box(0.04, 0.051, 0.12, mat('#fff'), x + 0.06, -0.825, 0.07, legs); }
    else box(0.24, 0.12, 0.34, mat(o.shoes || '#3a2a1e'), x, -0.82, 0.05, legs);
  }
  const torso = new THREE.Group(); torso.position.y = 0.88; g.add(torso);
  box(0.6 + (o.belly || 0), 0.68, 0.32 + (o.belly || 0), mat(o.shirt), 0, 0.34, (o.belly || 0) / 2, torso);
  if (o.vest) { box(0.25, 0.62, 0.36 + (o.belly || 0), mat(o.vest), -0.19, 0.34, (o.belly || 0) / 2, torso); box(0.25, 0.62, 0.36 + (o.belly || 0), mat(o.vest), 0.19, 0.34, (o.belly || 0) / 2, torso); }
  if (o.stripes) { box(0.02, 0.6, 0.02, mat('#eee'), 0, 0.34, 0.17, torso); }
  const arms = [];
  for (const x of [-0.39 - (o.belly || 0) / 2, 0.39 + (o.belly || 0) / 2]) {
    const a = new THREE.Group(); a.position.set(x, 0.62, 0); torso.add(a);
    box(0.16, 0.62, 0.17, mat(o.sleeve || o.shirt), 0, -0.3, 0, a); box(0.15, 0.14, 0.16, skin, 0, -0.66, 0, a);
    if (o.stripes) box(0.03, 0.62, 0.175, mat('#f4f4f4'), x < 0 ? -0.07 : 0.07, -0.3, 0, a);
    arms.push(a);
  }
  box(0.16, 0.1, 0.16, skin, 0, 0.72, 0, torso);
  const head = new THREE.Group(); head.position.y = 0.99; torso.add(head);
  const hm = new THREE.Mesh(new THREE.SphereGeometry(0.26, 20, 16), skin); hm.scale.set(1, 1.08, 0.95); hm.castShadow = true; head.add(hm);
  for (const x of [-0.09, 0.09]) box(0.05, 0.07, 0.03, mat('#111'), x, 0.04, 0.245, head);
  const mouth = box(0.12, 0.03, 0.03, mat('#5a2a22'), 0, -0.12, 0.245, head);
  if (o.comb) { for (let i = 0; i < 5; i++) box(0.4, 0.02, 0.05, mat(o.comb), 0, 0.25, -0.1 + i * 0.06, head).rotation.z = 0.08; }
  if (o.tie) { box(0.07, 0.4, 0.02, mat(o.tie), 0, 0.42, 0.17, torso); box(0.2, 0.1, 0.02, mat('#f4f4f4'), 0, 0.64, 0.165, torso); }
  if (o.brows) for (const x of [-0.09, 0.09]) box(0.09, 0.025, 0.03, mat('#3a2a1c'), x, 0.11, 0.24, head).rotation.z = x < 0 ? -0.25 : 0.25;
  if (o.buzz) { const b = new THREE.Mesh(new THREE.SphereGeometry(0.268, 20, 10, 0, Math.PI * 2, 0, Math.PI * 0.42), mat(o.buzz, { r: 1 })); b.scale.set(1, 1.08, 0.95); b.rotation.x = -0.25; head.add(b); }
  if (o.goatee) { box(0.08, 0.1, 0.04, mat(o.goatee), 0, -0.2, 0.22, head); box(0.16, 0.03, 0.03, mat(o.goatee), 0, -0.1, 0.245, head); }
  if (o.stache) box(0.2, 0.05, 0.04, mat(o.stache), 0, -0.07, 0.25, head);
  if (o.ring) { const hm2 = mat(o.ring, { r: 1 }); box(0.06, 0.16, 0.26, hm2, -0.255, 0.0, -0.04, head); box(0.06, 0.16, 0.26, hm2, 0.255, 0.0, -0.04, head); box(0.4, 0.16, 0.08, hm2, 0, 0.0, -0.23, head); }
  if (o.glasses) { for (const x of [-0.09, 0.09]) { const gl = new THREE.Mesh(new THREE.TorusGeometry(0.06, 0.012, 6, 16), mat('#222')); gl.position.set(x, 0.04, 0.255); head.add(gl); } box(0.06, 0.012, 0.012, mat('#222'), 0, 0.05, 0.26, head); }
  if (o.cap) { box(0.56, 0.12, 0.56, mat(o.cap), 0, 0.27, 0, head); box(0.5, 0.03, 0.2, mat('#111'), 0, 0.22, 0.32, head); }
  if (o.bag) { const s = box(0.04, 0.85, 0.03, mat('#111'), 0, 0.36, 0.17, torso); s.rotation.z = 0.75; box(0.36, 0.16, 0.12, mat('#151515', { r: 0.5 }), 0.06, 0.3, 0.2, torso).rotation.z = 0.12; box(0.3, 0.015, 0.01, mat('#bbb', { m: 1 }), 0.06, 0.34, 0.262, torso).rotation.z = 0.12; }
  let vest = null;
  if (o.hivis) { vest = new THREE.Group(); torso.add(vest); const vt = canvasTex(256, 128, (g) => { g.fillStyle = '#d7ff1e'; g.fillRect(0, 0, 256, 128); g.fillStyle = '#c8c8c8'; g.fillRect(0, 84, 256, 16); g.fillStyle = '#111'; g.font = '900 46px IN'; g.textAlign = 'center'; g.fillText('BEHÖRDE', 128, 62); });
    box(0.64, 0.66, 0.35, mat('#d7ff1e', { r: 0.6 }), 0, 0.34, 0, vest); plane(0.6, 0.3, vt, 0, 0.42, 0.18, 0, vest); const bp = plane(0.6, 0.3, vt, 0, 0.42, -0.18, Math.PI, vest); }
  return { g, legs, torso, arms, head, vest, mouth, skin };
}
// bun (Fleischkäsebrötchen)
function makeBun() { const g = new THREE.Group(); const b = new THREE.Mesh(new THREE.SphereGeometry(0.09, 14, 10), mat('#c98a3e', { r: 0.7 })); b.scale.set(1, 0.38, 1); b.position.y = 0.045; g.add(b); const b2 = b.clone(); b2.position.y = -0.01; g.add(b2); const f = cyl(0.095, 0.095, 0.025, mat('#e59a8a'), 0, 0.018, 0, g, 16); return g; }

