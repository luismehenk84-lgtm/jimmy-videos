// ---------- KIT: captions, overlay helpers, camera ----------
const dyn = document.getElementById('dyn'), capEl = document.getElementById('cap'), flash = document.getElementById('flash');
let RED = new Set();
const chunks = [];
TIM.lines.forEach((l) => {
  const words = l.cap.split(/\s+/).filter(Boolean);
  const wt = words.map(w => w.replace(/[^\p{L}\p{N}]/gu, '').length + 2.2 + (/[.,:?]$/.test(w) ? 2 : 0));
  const tot = wt.reduce((a, b) => a + b, 0); let acc = 0; const ts = wt.map(x => { const s = l.start + l.dur * acc / tot; acc += x; return s; });
  // real per-word times from the voice (timing.py) when available, else estimated
  const real = l.wt && l.wt.length === words.length;
  let cur = []; words.forEach((w, i) => { cur.push({ w, t: real ? l.wt[i][0] - 0.04 : ts[i], end: real ? l.wt[i][1] : ts[i] + 0.4 }); if (cur.length >= 3 || /[.:?!]$/.test(w) || i === words.length - 1 || w.length > 16) { chunks.push(cur); cur = []; } });
});
chunks.forEach((c, i) => { c.s = c[0].t; const hold = c[c.length - 1].end + 0.45; c.e = i + 1 < chunks.length ? Math.min(chunks[i + 1][0].t, hold) : hold + 1.0; });
function caption(t) {
  const c = chunks.find(c => t >= c.s && t < c.e); if (!c) { capEl.innerHTML = ''; return; }
  capEl.innerHTML = c.filter(x => x.t <= t + 0.02).map(x => { const k = x.w.toLowerCase().replace(/[^\p{L}\p{N}-]/gu, ''); return RED.has(k) || RED.has(k.replace(/-/g, '')) ? `<span class="r">${x.w}</span>` : x.w; }).join(' ');
  capEl.style.fontSize = c.some(x => x.w.length > 16) ? '34px' : ''; capEl.style.transform = `scale(${0.92 + 0.08 * clamp((t - c.s) / 0.09)})`;
}
function pop(t, a, b = 1e9) { if (t < a || t > b) return null; const k = eob((t - a) / 0.28); return `opacity:${clamp((b - t) / 0.2)};transform:scale(${0.5 + 0.5 * k})`; }
// chip(t, a, b, small, big, {cls, left, top, right, size})
function makeOverlay() { const h = []; return {
  h, add(t, a, b, html) { const p = pop(t, a, b); if (p) h.push(html.replace('STY', p)); },
  chip(t, a, b, small, big, o = {}) { const pos = o.right != null ? `right:${o.right}px` : `left:${o.left ?? 40}px`; this.add(t, a, b, `<div class="chip ${o.cls || ''}" style="${pos};top:${o.top ?? 320}px;STY${o.size ? ';font-size:' + o.size + 'px' : ''}">${small ? `<small>${small}</small>` : ''}${big}</div>`); },
  stamp(t, a, b, text, o = {}) { const col = o.green ? 'color:#1f8a4c;border-color:#1f8a4c;' : (o.blue ? 'color:#1d3f8f;border-color:#1d3f8f;' : ''); this.add(t, a, b, `<div class="stamp" style="left:${o.left ?? 140}px;top:${o.top ?? 530}px;STY;rotate:${o.rot ?? -9}deg;${col}${o.size ? 'font-size:' + o.size + 'px' : ''}">${text}</div>`); },
  title(t, a, b, top1, big, sub, o = {}) { this.add(t, a, b, `<div class="title" style="STY;translate:-50% 0;top:${o.top ?? 330}px;${o.blue ? 'border-color:#1d3f8f' : ''}"><div class="a" style="${o.blue ? 'color:#1d3f8f;' : ''}${o.aSize ? 'font-size:' + o.aSize + 'px' : ''}">${top1}</div><div class="b" style="font-size:${o.bSize ?? 52}px;line-height:1.1">${big}</div>${sub ? `<div class="c">${sub}</div>` : ''}</div>`); },
  para(t, a, b, src, head, text, o = {}) { this.add(t, a, b, `<div class="para" style="STY;top:${o.top ?? 330}px"><div class="s">${src}</div><div class="h">${head}</div><div class="t">${text}</div></div>`); },
  quiz(t, from, q, opts, showAt, pillAt) { if (t < from) return; const k = eob((t - from) / 0.3); h.push(`<div class="quiz" style="top:800px;transform:scale(${0.6 + 0.4 * k});opacity:${clamp((t - from) / 0.15)}"><div class="qq">${q}</div>${opts.map((x, i) => `<div class="o" style="font-size:24px;line-height:1.35;opacity:${t >= showAt[i] ? 1 : 0.18}"><b>${'ABCD'[i]}</b>${x}</div>`).join('')}${t >= pillAt ? '<div class="pill">Nur den Buchstaben in die Kommentare 👇</div>' : ''}</div>`); },
}; }
function finishOverlay(t, o, cuts, extraFlashes = []) {
  dyn.innerHTML = o.h.join(''); caption(t);
  const d = Math.min(...cuts.map(c => t - c).filter(x => x >= 0), 9); let fo = d < 0.12 ? 0.35 * (1 - d / 0.12) : 0;
  for (const ft of extraFlashes) { const dd = t - ft; if (dd >= 0 && dd < 0.25) fo = Math.max(fo, 0.85 * (1 - dd / 0.25)); }
  flash.style.opacity = fo;
}
function shot(t, keys) { camera.up.set(0, 1, 0); let i = 0; while (i < keys.length - 1 && t > keys[i + 1][0]) i++; const a = keys[i], b = keys[Math.min(i + 1, keys.length - 1)]; const k = b === a ? 0 : ease((t - a[0]) / (b[0] - a[0]));
  camera.position.set(...a[1].map((v, j) => lerp(v, b[1][j], k))); camera.lookAt(...a[2].map((v, j) => lerp(v, b[2][j], k))); camera.fov = lerp(a[3] || 40, b[3] || 40, k); camera.updateProjectionMatrix(); }
const P = (v, x, y, z) => [v.x + x, v.y + y, v.z + z];
