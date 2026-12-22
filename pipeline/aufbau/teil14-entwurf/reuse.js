function bulb(x, y, s, t, on = 1) { // the new sun: a 25 W light bulb on a cable
  let o = `<path d="M0 -700 V-120" stroke="${INK}" stroke-width="7"/>`;
  if (on > 0) o += `<circle r="${170 + Math.sin(t * 7) * 8}" fill="#ffe680" opacity="${0.35 * on}"/>` + [...Array(12)].map((_, i) => `<path d="M0 0 L${Math.cos(i / 12 * 6.283) * 190} ${Math.sin(i / 12 * 6.283) * 190}" stroke="#ffd21a" stroke-width="8" opacity="${on}" stroke-linecap="round" stroke-dasharray="0 120 70"/>`).join('');
  o += `<rect x="-36" y="-128" width="72" height="58" rx="6" fill="#9aa1ad" stroke="${INK}" stroke-width="6"/><path d="M-36 -110 H36 M-36 -92 H36" stroke="${INK}" stroke-width="4"/><path d="M-30 -72 Q-90 -40 -90 10 A90 90 0 0 0 90 10 Q90 -40 30 -72Z" fill="${on > 0.5 ? '#fff6b8' : '#e8e8e8'}" stroke="${INK}" stroke-width="7"/><path d="M-16 -70 V-20 L-26 0 L-14 10 L-2 0 L10 10 L22 0 L16 -20 V-70" fill="none" stroke="${on > 0.5 ? '#ff8a1a' : '#888'}" stroke-width="5" stroke-linejoin="round"/><text x="0" y="62" text-anchor="middle" font-family="AB" font-size="26" fill="${INK}">25 W</text>`;
  return g(`translate(${x} ${y}) rotate(${Math.sin(t * 2.4) * 6} 0 -700) scale(${s})`, o);
}
function uniInside(t, wd, h) { // the universe stuffed into the wardrobe body
  let o = `<rect x="${-wd / 2}" y="${-h}" width="${wd}" height="${h}" fill="#10143a"/>`;
  for (let i = 0; i < 30; i++) o += `<circle cx="${-wd / 2 + 10 + rnd(i * 3 + 5) * (wd - 20)}" cy="${-h + 10 + rnd(i * 7 + 5) * (h - 20)}" r="${1.5 + rnd(i) * 3}" fill="#fff" opacity="${0.6 + 0.4 * Math.sin(t * 5 + i)}"/>`;
  o += g(`translate(${wd * 0.18} ${-h * 0.62}) scale(.32)`, bulb(0, 0, 1, t, 1)) + wPlanet(-wd * 0.22, -h * 0.72, 0.36, t) + wPlanet(wd * 0.2, -h * 0.22, 0.3, t, '#ff4fd8', 14) + moon(-wd * 0.25, -h * 0.25, 26, t);
  return o;
}
function uniWardrobe(x, y, h, open, t, o = {}) { // open 0 = closed, 1 = doors wide open; doors swing past edge-on at 0.5
  const wd = h * 0.55; let s = `<rect x="${-wd / 2 - 8}" y="${-h - 8}" width="${wd + 16}" height="${h + 8}" fill="#fff" stroke="${INK}" stroke-width="8"/>`;
  s += uniInside(t, wd, h);
  if (o.seams) s += `<path d="M0 ${-h} V0" stroke="#ffd21a" stroke-width="${8 + Math.sin(t * 9) * 3}"/>`;
  const door = side => { const pw = (wd / 2) * Math.cos(open * Math.PI), hx = side * wd / 2, fx = hx - side * pw, sk = 26 * Math.sin(open * Math.PI);
    return `<path d="M${hx} ${-h} L${fx} ${-h - sk} V${sk} L${hx} 0Z" fill="${Math.abs(pw) < 4 ? INK : '#f6f0e0'}" stroke="${INK}" stroke-width="7" stroke-linejoin="round"/>` + (open < 0.5 ? `<circle cx="${fx + side * 16}" cy="${-h / 2}" r="8" fill="${INK}"/>` : ''); };
  s += door(-1) + door(1);
  if (open < 0.02) s += `<path d="M0 ${-h} V0" stroke="${o.seams ? '#ffd21a' : INK}" stroke-width="${o.seams ? 9 : 5}"/><circle cx="18" cy="${-h / 2 + 40}" r="9" fill="${o.seams ? '#ffd21a' : INK}"/>`;
  s += `<rect x="${-wd / 2 - 16}" y="${-h - 30}" width="${wd + 32}" height="26" fill="#fff" stroke="${INK}" stroke-width="7"/>`;
  return g(`translate(${x} ${y}) rotate(${o.rot || 0} 0 0)`, s);
}
