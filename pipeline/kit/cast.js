// ---------- KIT: recurring cast ----------
function makeJimmy() { return person({ shirt: '#c41f2c', pants: '#8b8e95', slides: true, buzz: '#5a4128', goatee: '#5a4128', brows: true, bag: true, stripes: true }); }
function makeHeinz(o = {}) { return person(Object.assign({ shirt: '#b9cde8', vest: '#c8b38a', pants: '#6b5540', ring: '#cfcfcf', glasses: true, stache: '#cfcfcf', belly: 0.12, shoes: '#3b2a1a' }, o)); }
function makeCop(stache) { return person({ shirt: '#22356b', pants: '#1a2440', cap: '#22356b', shoes: '#111', stache: stache ? '#3a2a1c' : undefined }); }
function makeMama() {
  const m = person({ shirt: '#e8609e', pants: '#5a4a6a', shoes: '#efe6e0', glasses: true, belly: 0.1 });
  const apron = canvasTex(128, 128, (g) => { g.fillStyle = '#fff4fa'; g.fillRect(0, 0, 128, 128); g.fillStyle = '#e8609e'; for (let y = 8; y < 128; y += 22) for (let x = (y / 22) % 2 ? 6 : 17; x < 128; x += 22) { g.beginPath(); g.arc(x, y, 5, 0, 7); g.fill(); } });
  const ap = new THREE.Mesh(new THREE.PlaneGeometry(0.5, 0.6), new THREE.MeshStandardMaterial({ map: apron, roughness: 0.8 })); ap.position.set(0, 0.3, 0.23); m.torso.add(ap);
  const hair = new THREE.Mesh(new THREE.SphereGeometry(0.275, 18, 10, 0, Math.PI * 2, 0, Math.PI * 0.55), mat('#b9a7c9', { r: 1 })); hair.position.y = 0.02; hair.rotation.x = -0.2; m.head.add(hair);
  const cm = mat('#ff8ac4', { r: 0.5 });
  for (let i = 0; i < 9; i++) { const a = i / 9 * Math.PI * 1.6 - 0.8 + Math.PI; const c = cyl(0.045, 0.045, 0.16, cm, Math.sin(a) * 0.2, 0.2 + (i % 2) * 0.05, Math.cos(a) * 0.2, m.head, 8); c.rotation.z = Math.PI / 2; c.rotation.y = a; }
  return m;
}
