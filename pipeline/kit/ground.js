// ---------- KIT: ground, road, village group ----------
const groundM = mat('#6aa84f', { r: 1 });
const grass = new THREE.Mesh(new THREE.PlaneGeometry(600, 600), groundM); grass.rotation.x = -Math.PI / 2; grass.receiveShadow = true; scene.add(grass);
const asphM = mat('#56595f', { r: 0.95 }), walkM = mat('#a9a9a4');
const road = new THREE.Group(); scene.add(road);
box(260, 0.04, 6, asphM, 0, 0.02, 0, road).castShadow = false;
box(260, 0.05, 1.6, walkM, 0, 0.025, 3.8, road).castShadow = false; box(260, 0.05, 1.6, walkM, 0, 0.025, -3.8, road).castShadow = false;
for (let i = -32; i < 32; i++) box(1.5, 0.045, 0.12, mat('#eeeeee'), i * 4, 0.025, 0, road).castShadow = false;
const village = new THREE.Group(); scene.add(village);
const glowTex = canvasTex(128, 128, (g) => { const gr = g.createRadialGradient(64, 64, 0, 64, 64, 64); gr.addColorStop(0, 'rgba(255,255,255,1)'); gr.addColorStop(0.3, 'rgba(255,255,240,.7)'); gr.addColorStop(1, 'rgba(255,255,255,0)'); g.fillStyle = gr; g.fillRect(0, 0, 128, 128); });
