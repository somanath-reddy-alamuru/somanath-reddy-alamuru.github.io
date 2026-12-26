// Playable model of the campus bus tracker.
// Stops come from the project. Road shapes: © OpenStreetMap contributors, tidied for this page.
// The arrival maths follows the app: road distance (including the turn at each end) ÷ 5 m/s.
{
const $ = id => document.getElementById(id);
const trunk = [[75.93344,11.31988],[75.93302,11.31994],[75.93271,11.31995],[75.93272,11.32005],[75.93309,11.32045],[75.93367,11.32114],[75.93408,11.3215],[75.93451,11.32113],[75.93503,11.32167],[75.93523,11.3215],[75.93565,11.32197],[75.93545,11.32212],[75.9356,11.32233],[75.93556,11.32236],[75.93598,11.32281],[75.93626,11.32285],[75.93698,11.32326],[75.93721,11.32319]];
const shared = [['Main Gate',75.932889,11.319973],['Main Building',75.934127,11.321391],['Near PG Block',75.935015,11.321607],['Auditorium',75.935845,11.322646],['Archi Dept',75.936655,11.322945],['Chem Block',75.937217,11.323191]];
const raw = {
  R1: ['Bus 01', ['MBH2',75.937771,11.317143], [[75.93773,11.31711],[75.93753,11.31717],[75.93795,11.31858],[75.93665,11.31883],[75.93629,11.31852],[75.9362,11.31852],[75.9361,11.3186],[75.93611,11.31864],[75.93658,11.31904],[75.93653,11.31921],[75.93651,11.31935],[75.93644,11.31947],[75.93641,11.31961]]],
  R2: ['Bus 04', ['SOMS',75.932231,11.3139], [[75.93217,11.3139],[75.93196,11.31313],[75.93228,11.31312],[75.933,11.31301],[75.93353,11.31307],[75.93411,11.3136],[75.93414,11.31368],[75.93406,11.31445],[75.93394,11.31514],[75.93395,11.31524],[75.93412,11.31528],[75.93503,11.31527],[75.93555,11.31523],[75.93625,11.31536],[75.93647,11.31552],[75.93664,11.3156],[75.93677,11.31557],[75.93715,11.31524],[75.93725,11.31512],[75.93741,11.31506],[75.93761,11.31494],[75.93799,11.3146],[75.93854,11.31424],[75.93857,11.31524],[75.93861,11.31558],[75.93873,11.31608],[75.93912,11.31744],[75.93934,11.31829],[75.93945,11.31862],[75.93845,11.31898],[75.9372,11.31951],[75.93677,11.31958]]]
};
const SPEED = 5, FAST = 14;                       // metres per second, and how much faster the demo runs
const metres = ([lng, lat]) => [(lng - 75.9352) * 109155, (lat - 11.3190) * 110574];
const build = ([bus, first, head]) => {
  const pts = [...head, ...trunk].map(metres), cum = [0];
  for (let i = 1; i < pts.length; i++) cum.push(cum[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
  const stops = [first, ...shared].map(([name, lng, lat]) => {
    const [x, y] = metres([lng, lat]); let near = 1e9, at = 0, px = x, py = y;
    for (let i = 1; i < pts.length; i++) {
      const [ax, ay] = pts[i - 1], dx = pts[i][0] - ax, dy = pts[i][1] - ay;
      const t = Math.max(0, Math.min(1, ((x - ax) * dx + (y - ay) * dy) / (dx * dx + dy * dy))), d = Math.hypot(ax + dx * t - x, ay + dy * t - y);
      if (d < near) { near = d; at = cum[i - 1] + t * (cum[i] - cum[i - 1]); px = ax + dx * t; py = ay + dy * t; }
    }
    return { name, at, x: px, y: py };
  });
  return { bus, pts, cum, stops, len: cum[cum.length - 1] };
};
const routes = { R1: build(raw.R1), R2: build(raw.R2) };
const wrap = (r, p) => ((p % (2 * r.len)) + 2 * r.len) % (2 * r.len);
const place = (r, phase) => {
  const p = wrap(r, phase), out = p <= r.len, d = out ? p : 2 * r.len - p;
  let i = 1; while (i < r.cum.length - 1 && r.cum[i] < d) i++;
  const [ax, ay] = r.pts[i - 1], [bx, by] = r.pts[i], t = (d - r.cum[i - 1]) / (r.cum[i] - r.cum[i - 1]);
  return { x: ax + (bx - ax) * t, y: ay + (by - ay) * t, a: Math.atan2(by - ay, bx - ax) + (out ? 0 : Math.PI), out, d };
};
const ahead = (r, phase, at) => {                 // road metres left before the bus reaches a stop
  const { out, d } = place(r, phase);
  return out ? (at >= d ? at - d : 2 * r.len - d - at) : (at <= d ? d - at : d + at);
};
const mins = m => Math.max(1, Math.round(m / SPEED / 60));

const box = $('sim'), cv = $('campus'), g = cv.getContext('2d'), slide = $('drive');
const calm = matchMedia('(prefers-reduced-motion: reduce)').matches;
let key = 'R1', r = routes.R1, phase = 260, mine = 3, warn = 2, fired = false, playing = !calm, seen = false, drag = false;
let W = 0, H = 0, yaw = 0, k = 1, mx = 0, my = 0, look = 0, lookY = 0, turn = 0, last = 0, face = place(r, phase).a;
const TILT = .92, DEPTH = 2600;

const spot = (x, y, z = 0) => {
  const a = yaw + look, X = (x - mx) * Math.cos(a) + (y - my) * Math.sin(a), Y = -(x - mx) * Math.sin(a) + (y - my) * Math.cos(a);
  const t = TILT + lookY, p = DEPTH / (DEPTH + Y * Math.sin(t));
  return [W / 2 + X * k * p, H * .55 - (Y * Math.cos(t) + z * Math.sin(t)) * k * p, Y];
};
const fit = () => {
  const b = cv.getBoundingClientRect(), d = Math.min(devicePixelRatio || 1, 2);
  if (!b.width) return;
  W = b.width; H = b.height; cv.width = W * d; cv.height = H * d; g.setTransform(d, 0, 0, d, 0, 0);
  look = lookY = 0; let best = 0, keep;
  for (let deg = -80; deg <= 80; deg += 8) {      // turn the map to whichever angle fills the panel best
    yaw = deg * Math.PI / 180; k = 1; mx = my = 0;
    for (let n = 0; n < 2; n++) {
      const q = r.pts.map(p => spot(...p)), xs = q.map(p => p[0]), ys = q.map(p => p[1]);
      const cx = (Math.min(...xs) + Math.max(...xs)) / 2 - W / 2, cy = -((Math.min(...ys) + Math.max(...ys)) / 2 - H * .55) / Math.cos(TILT);
      if (!n) { mx += cx * Math.cos(yaw) - cy * Math.sin(yaw); my += cx * Math.sin(yaw) + cy * Math.cos(yaw); continue; }
      const s = Math.min((W - 90) / (Math.max(...xs) - Math.min(...xs)), (H - 170) / (Math.max(...ys) - Math.min(...ys)));
      if (s > best) { best = s; keep = [yaw, mx, my]; }
    }
  }
  [yaw, mx, my] = keep; k = best;
};
const trace = (a, b) => {                         // draw the road between two distances
  g.beginPath(); const n = Math.max(2, Math.ceil((b - a) / 14));
  for (let i = 0; i <= n; i++) { const p = place(r, a + (b - a) * i / n), [x, y] = spot(p.x, p.y); i ? g.lineTo(x, y) : g.moveTo(x, y); }
};
const line = (w, c) => { g.lineWidth = w; g.strokeStyle = c; g.stroke(); };
const shape = (pts, c) => { g.beginPath(); pts.forEach(([x, y], i) => i ? g.lineTo(x, y) : g.moveTo(x, y)); g.closePath(); g.fillStyle = c; g.fill(); };
const paint = t => {
  g.clearRect(0, 0, W, H); g.lineCap = g.lineJoin = 'round';
  for (let x = -900; x <= 900; x += 75) for (let y = -900; y <= 900; y += 75) {
    const [a, b] = spot(mx + x, my + y); if (a < 0 || a > W || b < 0 || b > H) continue;
    g.globalAlpha = .34 * Math.max(0, 1 - Math.hypot(x, y) / 900); g.fillStyle = '#9fb4ff'; g.fillRect(a, b, 1.6, 1.6);
  }
  g.globalAlpha = 1;
  const wide = Math.max(7, 15 * k);
  trace(0, r.len); line(wide * 2.3, 'rgb(93 125 255/.13)'); trace(0, r.len); line(wide, '#2b3a6b'); trace(0, r.len); line(1.4, 'rgb(190 206 255/.55)');
  const goal = r.stops[mine], left = ahead(r, phase, goal.at), zone = (warn + .5) * 300;
  trace(phase + Math.max(0, left - zone), phase + left); line(wide * 1.9, 'rgb(255 150 100/.2)');
  trace(phase + Math.max(0, left - zone), phase + left); line(Math.max(3, 5 * k), '#ff9a68');
  const p = place(r, phase), step = Math.atan2(Math.sin(p.a - face), Math.cos(p.a - face)); face += step * (calm || drag ? 1 : .16);
  const c = Math.cos(face), s = Math.sin(face), at = (f, w, z) => spot(p.x + c * f - s * w, p.y + s * f + c * w, z);
  const L = 26 / Math.max(k, .45) * .86, B = L * .46, T = L * .9;
  // headlights
  const n1 = at(L, B * .6), n2 = at(L, -B * .6), f1 = at(L * 6, B * 2.6), f2 = at(L * 6, -B * 2.6), mid = at(L * 6, 0), beam = g.createLinearGradient(n1[0], n1[1], mid[0], mid[1]);
  beam.addColorStop(0, 'rgb(255 232 190/.6)'); beam.addColorStop(1, 'rgb(255 232 190/0)'); shape([n1, f1, f2, n2], beam);
  // stops, far ones first
  const flags = r.stops.map((q, i) => ({ q, i, b: spot(q.x, q.y), rank: i === mine ? 0 : i === 0 || i === 6 ? 1 : 2 })).sort((a, b) => b.b[2] - a.b[2]);
  for (const f of flags) {
    const me = f.i === mine, [x, y] = f.b;
    if (me) { const pulse = calm ? .4 : t / 1600 % 1; g.beginPath(); g.ellipse(x, y, 10 + 26 * pulse, (10 + 26 * pulse) * .6, 0, 0, 7); line(2, `rgb(255 154 104/${.8 * (1 - pulse)})`); }
    g.beginPath(); g.ellipse(x, y, me ? 8 : 5.5, me ? 5.5 : 4, 0, 0, 7); g.fillStyle = me ? '#ff9a68' : '#fff'; g.fill();
  }
  // the bus: a small box, faces drawn back to front
  const v = (f, w, z) => at(f * L, w * B, z * T), lo = .14, faces = [
    [[v(-1,1,lo), v(1,1,lo), v(1,1,1), v(-1,1,1)], '#ffd9b8', 1], [[v(-1,-1,lo), v(1,-1,lo), v(1,-1,1), v(-1,-1,1)], '#ffd9b8', 1],
    [[v(1,-1,lo), v(1,1,lo), v(1,1,1), v(1,-1,1)], '#fff3e2', 2], [[v(-1,-1,lo), v(-1,1,lo), v(-1,1,1), v(-1,-1,1)], '#e58a5c', 0]
  ].sort((a, b) => b[0].reduce((n, q) => n + q[2], 0) - a[0].reduce((n, q) => n + q[2], 0));
  shape([v(-1.15,-1.25,0), v(1.15,-1.25,0), v(1.15,1.25,0), v(-1.15,1.25,0)], 'rgb(4 6 14/.6)');
  const on = (q, a, b, c, d) => { const m = (i, j, t) => [i[0] + (j[0] - i[0]) * t, i[1] + (j[1] - i[1]) * t], e = (x, y) => m(m(q[0], q[1], x), m(q[3], q[2], x), y); return [e(a, c), e(b, c), e(b, d), e(a, d)]; };
  for (const [q, col, kind] of faces) {
    shape(q, col);
    if (kind === 1) for (let i = 0; i < 4; i++) shape(on(q, .07 + i * .225, .24 + i * .225, .48, .84), '#24305c');
    if (kind === 2) shape(on(q, .12, .88, .42, .86), '#24305c');
  }
  shape([v(-1,-1,1), v(1,-1,1), v(1,1,1), v(-1,1,1)], '#ff9a68');
  // name tags, skipping any that would overlap a more important one
  g.font = '500 13px Geist,system-ui,sans-serif'; g.textBaseline = 'middle'; const used = [];
  const bp = at(0, 0, T * 1.25); used.push([bp[0] - 26, bp[1] - 22, bp[0] + 26, bp[1] + 40]);
  for (const f of [...flags].sort((a, b) => a.rank - b.rank)) {
    const text = f.i === mine ? `${f.q.name}, your stop` : f.q.name, w = g.measureText(text).width + 20;
    for (const lift of [34, 60, 86, -30]) {
      const x = Math.max(6, Math.min(W - w - 6, f.b[0] - w / 2)), y = f.b[1] - lift, area = [x, y - 14, x + w, y + 14];
      if (y < 18 || y > H - 16 || used.some(u => area[0] < u[2] + 4 && area[2] > u[0] - 4 && area[1] < u[3] + 3 && area[3] > u[1] - 3)) continue;
      used.push(area); g.beginPath(); g.moveTo(f.b[0], f.b[1] - Math.sign(lift) * 5); g.lineTo(f.b[0], y + Math.sign(lift) * 13); line(1, 'rgb(255 255 255/.35)');
      g.beginPath(); g.roundRect(x, y - 13, w, 26, 13); g.fillStyle = f.i === mine ? '#ff9a68' : 'rgb(20 27 54/.92)'; g.fill();
      g.fillStyle = f.i === mine ? '#1c1310' : '#e8ecff'; g.fillText(text, x + 10, y + .5); break;
    }
  }
};
const tell = () => {
  const goal = r.stops[mine], eta = mins(ahead(r, phase, goal.at)), p = place(r, phase);
  let next = null, m = 1e9; for (const q of r.stops) { const d = ahead(r, phase, q.at); if (d > .5 && d < m) { m = d; next = q; } }
  $('eta').textContent = eta; $('toward').textContent = r.stops[p.out ? 6 : 0].name; $('next').textContent = next.name;
  if (eta <= warn) { if (!fired) { fired = true; $('ping').innerHTML = `<b>${r.bus} is almost here!</b>Arriving at ${goal.name} in about ${eta} min.`; $('ping').classList.add('on'); } }
  else if (eta > warn + 2 || drag) { fired = false; $('ping').classList.remove('on'); }
  if (document.activeElement !== slide || playing) slide.value = wrap(r, phase);
  slide.setAttribute('aria-valuetext', `Heading to ${r.stops[p.out ? 6 : 0].name}, next stop ${next.name}, ${eta} minutes from your stop`);
};
const reset = () => { fired = false; $('ping').classList.remove('on'); };
const refresh = () => { tell(); if (W) paint(performance.now()); };
const pick = () => { $('stop').innerHTML = r.stops.map((q, i) => `<option value="${i}"${i === mine ? ' selected' : ''}>${q.name}</option>`).join(''); slide.max = Math.floor(2 * r.len); };
const loop = t => {
  const dt = Math.min(60, t - last) / 1000; last = t;
  if (playing && !drag) phase = wrap(r, phase + dt * SPEED * FAST);
  look += (turn - look) * .06; tell(); paint(t);
  if (seen && !document.hidden) requestAnimationFrame(loop);
};
const press = (group, b) => { for (const x of group.children) x.setAttribute('aria-pressed', x === b); };
$('from').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; key = b.dataset.r; r = routes[key]; phase = 260; face = place(r, phase).a; press($('from'), b); reset(); pick(); fit(); refresh(); });
$('warn').addEventListener('click', e => { const b = e.target.closest('button'); if (!b) return; warn = +b.dataset.m; press($('warn'), b); reset(); refresh(); });
$('stop').addEventListener('change', e => { mine = +e.target.value; reset(); refresh(); });
const run = on => { playing = on; $('play').textContent = on ? 'Pause' : 'Drive'; };
$('play').addEventListener('click', () => run(!playing));
slide.addEventListener('input', () => { run(false); phase = +slide.value; refresh(); });
const where = e => { const b = cv.getBoundingClientRect(); return [e.clientX - b.left, e.clientY - b.top]; };
const slideTo = ([x, y]) => {                     // nearest bit of road to the pointer, keeping the current direction
  let near = 1e9, d = 0; for (let i = 0; i <= 260; i++) { const m = r.len * i / 260, p = place(r, m), q = spot(p.x, p.y), n = Math.hypot(q[0] - x, q[1] - y); if (n < near) { near = n; d = m; } }
  const now = place(r, phase); if (Math.abs(d - now.d) < 3) return;
  const out = d > now.d; phase = out ? d : 2 * r.len - d;
};
cv.addEventListener('pointerdown', e => {
  const [x, y] = where(e), p = place(r, phase), b = spot(p.x, p.y, 12);
  if (Math.hypot(b[0] - x, b[1] - y) < 46) { drag = true; cv.setPointerCapture(e.pointerId); cv.classList.add('held'); return; }
  let near = 30, hit = -1; r.stops.forEach((q, i) => { const s = spot(q.x, q.y), n = Math.hypot(s[0] - x, s[1] - y); if (n < near) { near = n; hit = i; } });
  if (hit >= 0) { mine = hit; $('stop').value = hit; reset(); refresh(); }
});
cv.addEventListener('pointermove', e => {
  const q = where(e); if (drag) { slideTo(q); refresh(); return; }
  if (!calm && e.pointerType === 'mouse') turn = (q[0] / W - .5) * -.16;
  const p = place(r, phase), b = spot(p.x, p.y, 12); cv.classList.toggle('grab', Math.hypot(b[0] - q[0], b[1] - q[1]) < 46);
});
const drop = () => { drag = false; cv.classList.remove('held'); };
cv.addEventListener('pointerup', drop); cv.addEventListener('pointercancel', drop); cv.addEventListener('pointerleave', () => { turn = 0; });
cv.addEventListener('touchstart', e => { if (drag) e.preventDefault(); }, { passive: false });
pick(); run(playing);
new ResizeObserver(() => { fit(); refresh(); }).observe(cv);
const start = () => { if (seen && !document.hidden && !calm) { last = performance.now(); requestAnimationFrame(loop); } };
new IntersectionObserver(([e]) => { const was = seen; seen = e.isIntersecting; if (!was) start(); }).observe(box);
document.addEventListener('visibilitychange', start);
document.fonts?.ready.then(refresh);
}
