// ---------- poses ----------
function stand(p, x, z, ry, vis = true) { p.g.visible = vis; p.g.position.set(x, 0.05, z); p.g.rotation.set(0, ry, 0); p.torso.rotation.set(0, 0, 0); p.legs.rotation.set(0, 0, 0); p.legs.position.y = 0.88; p.head.rotation.set(0, 0, 0); p.arms.forEach(a => a.rotation.set(0, 0, 0)); if (p.vest) p.vest.visible = false; }
function sit(p, x, y, z, ry) { stand(p, x, z, ry); p.g.position.y = y - 0.88; p.legs.rotation.x = -1.45; }
function walk(p, t) { const s = Math.sin(t * 8); p.legs.children.forEach((c, i) => c.position.z = (i % 2 ? 1 : -1) * s * 0.06); p.arms[0].rotation.x = s * 0.45; p.arms[1].rotation.x = -s * 0.45; }

