/* Every project as a working system. `at` is the centre of a piece on the ground plane, and wires run
   along the two ground axes. `s` lists the steps a piece takes part in, so a step can light up its own. */
import { Iso } from './iso.js';

function scene({ nodes, flows = [], base, plate = true, pad = [30, 44, 28, 44] }) {
  const g = new Iso(), by = {}, labels = [];
  nodes = nodes.map(q => { const k = { ...q, x: q.at[0] - q.w / 2, y: q.at[1] - q.d / 2 }; by[q.id] = k; return k; });
  let svg = base ? base(g) : '';
  for (const f of flows) {
    const a = by[f.from].at, b = by[f.to].at, d = g.path(f.mid ? [a, [f.mid, a[1]], [f.mid, b[1]], b] : [a, [b[0], a[1]], b], false), s = f.s.map(i => 's' + i).join(' ');
    svg += `<path class="fl ${s}" d="${d}"/><path class="pk ${s}" d="${d}"/>`;
  }
  [...nodes].sort((a, b) => a.at[0] + a.at[1] - b.at[0] - b.at[1]).forEach((q, i) => {
    const foot = plate && !q.bare ? `<g class="c-n">${g.box(q.x - .35, q.y - .35, -.12, q.w + .7, q.d + .7, .12)}</g>` : '';
    svg += `<g class="nd c-${q.c || 's'} ${(q.s || []).map(n => 's' + n).join(' ')}" style="--i:${i}">${foot}${q.draw(g, q)}</g>`;
    if (q.label) { const e = plate && !q.bare ? .35 : 0, [a, b] = q.under ? g.p(q.x + q.w + e, q.y + q.d + e) : [g.p(...q.at)[0], g.p(q.x, q.y, q.h)[1]]; labels.push({ t: q.label, a, b, under: q.under, s: q.s || [] }); }
  });
  const [x0, y0, x1, y1] = g.b, X = x0 - pad[3], Y = y0 - pad[0], W = x1 - x0 + pad[1] + pad[3], H = y1 - y0 + pad[0] + pad[2];
  return { vb: [X, Y, W, H].map(Math.round).join(' '), ratio: W / H, svg, labels: labels.map(l => ({ ...l, x: (l.a - X) / W * 100, y: (l.b - Y) / H * 100 })) };
}

const N = {
  server: (n = 4) => (g, q) => g.server(q.x, q.y, q.w, q.d, q.h, n),
  store: (g, q) => g.store(q.x + q.w / 2, q.y + q.d / 2, q.w / 2, q.h),
  layers: n => (g, q) => g.layers(q.x, q.y, q.w, q.d, q.h, n),
  gate: (g, q) => g.gate(q.x, q.y, q.w, q.d, q.h - .3),
  sheet: n => (g, q) => g.sheet(q.x, q.y, q.w, q.h, n),
  box: (g, q) => g.box(q.x, q.y, 0, q.w, q.d, q.h),
  bars: hs => (g, q) => hs.map((h, i) => `<g class="rank" style="--k:${i}">${g.box(q.x + i * q.w / hs.length, q.y, 0, q.w / hs.length - .16, q.d, h)}</g>`).join(''),
  chat: (g, q) => {
    let s = g.phone(q.x, q.y, q.w, q.h);
    [[.22, 1.95, .8, 0], [.5, 1.5, .8, 1], [.22, 1.05, .62, 0]].forEach(([u, v, w, me], i) => s += `<g class="msg" style="--k:${i}">${g.onL(me ? 'me' : 'you', q.x + u, q.y + .22, v, w, .26)}</g>`);
    return s + g.onL('ok', q.x + .3, q.y + .22, .36, q.w - .6, .28);
  },
  voice: (g, q) => {
    let s = g.phone(q.x, q.y, q.w, q.h); const n = 9, k = (q.w - .6) / n;
    for (let i = 0; i < n; i++) { const h = .25 + Math.abs(Math.sin(i * 1.9 + 1)) * .85; s += `<g class="wave" style="--k:${i}">${g.onL('bar', q.x + .3 + i * k, q.y + .22, q.h * .5 - h / 2, k * .5, h)}</g>`; }
    return s;
  },
};
const chart = (g, q) => g.sheet(q.x, q.y, q.w, q.h, 1) + [.5, .85, .65, 1.15].map((h, i) => `<g class="rank" style="--k:${i}">${g.onL('bar', q.x + .35 + i * .55, q.y + .16, .3, .3, h)}</g>`).join('');

/* ---- the five products ---- */
export const leads = scene({
  nodes: [
    ...[0, 1, 2, 3].map(i => ({ id: 'p' + i, at: [0, i * 1.5], w: 1.5, d: .16, h: 1.3, c: 'w', bare: true, s: [1], draw: N.sheet(3), ...(i === 0 && { label: 'Four portals' }) })),
    { id: 'crawl', at: [4.4, 2.25], w: 1.9, d: 1.9, h: 1.7, s: [1], draw: N.server(), label: 'Crawler' },
    { id: 'db', at: [9, 2.25], w: 1.8, d: 1.8, h: 1.4, c: 't', s: [2, 3], draw: N.store, label: 'Listings' },
    { id: 'score', at: [9, 8.2], w: 2.1, d: 2.1, h: 2.1, c: 'g', s: [3], draw: N.server(5), label: 'Lead scoring' },
    { id: 'wa', at: [13.6, 8.2], w: 1.6, d: .22, h: 2.6, c: 'w', s: [4], draw: N.chat, label: 'WhatsApp', under: true },
    { id: 'rank', at: [4.4, 8.2], w: 2.4, d: .7, h: 1.6, c: 'g', s: [3], draw: N.bars([1.6, 1.2, .85, .45]), label: 'Ranking' },
  ],
  flows: [...[0, 1, 2, 3].map(i => ({ from: 'p' + i, to: 'crawl', mid: 2.4, s: [1] })), { from: 'crawl', to: 'db', s: [2] }, { from: 'db', to: 'score', s: [3] }, { from: 'score', to: 'rank', s: [3] }, { from: 'score', to: 'wa', s: [4] }],
});

export const bol = scene({
  nodes: [
    { id: 'phone', at: [0, 2], w: 1.8, d: .22, h: 2.9, c: 'w', s: [1], draw: N.voice, label: 'Voice note' },
    { id: 'stt', at: [4, 2], w: 1.8, d: 1.8, h: 1.6, s: [2], draw: N.server(), label: 'Whisper' },
    { id: 'parse', at: [8.4, 2], w: 2.1, d: 2.1, h: 1.9, c: 'g', s: [3], draw: N.layers(3), label: 'Command parser' },
    { id: 'db', at: [13, 2], w: 1.8, d: 1.8, h: 1.4, c: 't', s: [4], draw: N.store, label: 'Ledger' },
    { id: 'stock', at: [8.4, 7], w: 2, d: 2, h: .9, c: 't', s: [4], label: 'Stock', draw: (g, q) => [0, 1, 2].flatMap(a => [0, 1, 2].map(b => g.box(q.x + a * .7, q.y + b * .7, 0, .56, .56, .25 + ((a * 2 + b * 5) % 4) * .2))).join('') },
    { id: 'dash', at: [13, 7], w: 2.7, d: .16, h: 1.9, c: 'w', s: [4], draw: chart, label: 'Dashboard', under: true },
  ],
  flows: [{ from: 'phone', to: 'stt', s: [1, 2] }, { from: 'stt', to: 'parse', s: [2, 3] }, { from: 'parse', to: 'db', s: [4] }, { from: 'parse', to: 'stock', s: [4] }, { from: 'db', to: 'dash', s: [4] }, { from: 'stock', to: 'dash', s: [4] }],
});

export const lms = scene({
  nodes: [
    ...[0, 2, 4].map((y, i) => ({ id: 'c' + i, at: [0, y], w: 1.7, d: .16, h: 1.3, c: 'w', bare: true, s: [1], draw: N.sheet(2), ...(i === 0 && { label: 'Three roles' }) })),
    { id: 'jwt', at: [3.7, 2], w: .5, d: 2.2, h: 1.9, c: 'w', s: [1], draw: N.gate, label: 'JWT filter' },
    { id: 'api', at: [8, 2], w: 2.9, d: 2.9, h: 2.4, s: [2], draw: N.layers(3), label: 'Spring Boot' },
    { id: 'db', at: [13.2, 2], w: 1.9, d: 1.9, h: 1.5, c: 't', s: [3], draw: N.store, label: 'PostgreSQL' },
    { id: 'quiz', at: [8, 7.6], w: 1.8, d: .22, h: 2.4, c: 'g', s: [4], label: 'Graded quiz', under: true, draw: (g, q) => g.box(q.x, q.y, 0, q.w, q.d, q.h) + g.onL('screen', q.x + .1, q.y + q.d, .1, q.w - .2, q.h - .2) + [0, 1, 2, 3].map(i => g.onL('rule', q.x + .6, q.y + q.d, 1.88 - i * .46, .9, .1) + `<g class="tick" style="--k:${i}">${g.onL('ok', q.x + .25, q.y + q.d, 1.82 - i * .46, .2, .22)}</g>`).join('') },
  ],
  flows: [...[0, 1, 2].map(i => ({ from: 'c' + i, to: 'jwt', mid: 2.3, s: [1] })), { from: 'jwt', to: 'api', s: [1, 2] }, { from: 'api', to: 'db', s: [3] }, { from: 'api', to: 'quiz', s: [4] }],
});

export const sw = (() => {
  // A street plan as a massing model. Buildings stay behind or away from the route.
  const bl = (id, x, y, w, d, h, c = 'w') => ({ id, at: [x + w / 2, y + d / 2], w, d, h, c, draw: N.box });
  const stop = (id, x, y, c, s, label) => ({ id, at: [x, y], w: .5, d: .5, h: label === 'Pickup' ? 1.2 : .16, c, s, label, under: label !== 'Pickup', draw: (g, q) => { const [a, b] = g.p(x, y, 0); return `<ellipse class="ring" cx="${a}" cy="${b}" rx="24" ry="12"/>` + g.box(q.x, q.y, 0, .5, .5, .16) + g.box(x - .07, y - .07, .16, .14, .14, 1.1); } });
  const car = (id, x, y, s, label) => ({ id, at: [x, y], w: .7, d: .42, h: .3, s, label, draw: N.box });
  const route = [[1.2, 3.35], [7.35, 3.35], [7.35, 6.6], [10.4, 6.6]];
  const s = scene({
    plate: false,
    base: g => `<g class="c-n">${g.box(0, 0, -.3, 12, 8, .3)}</g>` + [[0, 3, 12, .7], [0, 6.25, 12, .7], [3, 0, .7, 8], [7, 0, .7, 8]].map(r => g.flat('road', ...r)).join('') + `<path class="route" d="${g.path(route, false)}"/>`,
    nodes: [
      bl('a', .4, .5, 1, 1, 1.5), bl('b', 1.7, .4, .9, 1.1, .9), bl('c', .5, 1.9, 1.9, .7, .5), bl('d', 4.1, .5, 1.1, 1, 2.2), bl('e', 5.5, .4, 1.1, 1.2, 1.3), bl('f', 4.2, 1.9, 2.3, .7, .6), bl('g', 8.1, .5, 1.4, 1.1, 1.8), bl('h', 9.9, .4, 1.5, 1, 1.1), bl('i', 8.1, 2, 1.2, .6, .7), bl('j', 9.8, 1.8, 1.6, .8, 1.4),
      bl('k', 4.2, 4.4, .9, 1.1, .2), bl('l', 5.5, 4.4, 1, 1.1, .2), bl('m', .5, 4.5, 1.9, 1.1, .2), bl('n', 8.2, 4.5, 3.2, 1, .25),
      stop('from', 1.2, 3.35, 'g', [1], 'Pickup'), stop('to', 10.4, 6.6, 't', [4], 'Drop-off'),
      car('d1', 3.35, 5.6, [2, 3], 'Driver'), car('d2', 7.35, 1.3, [2]), car('d3', 5.4, 6.6, [2]),
    ],
  });
  const g = new Iso(), p = route.map(q => g.p(...q)), len = p.slice(1).map((q, i) => Math.hypot(q[0] - p[i][0], q[1] - p[i][1])), sum = len.reduce((a, b) => a + b), to = q => `transform:translate(${q[0]}px,${q[1]}px)`; let run = 0;
  const kf = p.map((q, i) => { if (i) run += len[i - 1]; return `${(8 + run / sum * 78).toFixed(1)}%{${to(q)}}`; }).join('');
  s.svg += `<style>@keyframes ride{0%{${to(p[0])}}${kf}100%{${to(p[3])}}}</style><g class="rider s3 s4"><circle r="7"/></g>`;
  return s;
})();

export const hm = scene({
  nodes: [
    { id: 'house', at: [5, -.4], w: 5.6, d: 3.2, h: 3.5, c: 'w', s: [1, 2, 3, 4], label: 'Hostel block', draw: (g, q) => g.block(q.x, q.y, 7, 4, 4, (side, c, f) => !side && c === 1 && f === 2 ? 'ask' : side && c === 2 && f === 1 ? 'help' : '') },
    ...['Pending', 'In progress', 'Verifying', 'Completed'].map((t, i) => ({ id: 'st' + i, at: [i * 3.1 - .6, 5.4], w: 1.5, d: 1.5, h: .4 + i * .45, c: i === 3 ? 'g' : 't', s: [i + 1], label: t, draw: N.box })),
  ],
  flows: [0, 1, 2].map(i => ({ from: 'st' + i, to: 'st' + (i + 1), s: [i + 1, i + 2] })),
});

/* ---- the map in the hero: one plot per product, all in one material ---- */
const S = 3.4;
export const plots = [
  { k: 'leads', name: 'LEADS', at: [6.1, 1.4], draw: (g, x, y) => `<g class="c-w">${[0, 1, 2].map(i => g.box(x + .35, y + .45 + i * .9, .2, .9, .5, .9 - i * .2)).join('')}</g><g class="c-s">${g.box(x + 1.7, y + 1, .2, 1.3, 1.3, 1.9)}</g>` },
  { k: 'bol', name: 'BolDukan', at: [6.9, -4.85], draw: (g, x, y) => `<g class="c-w">${g.box(x + .4, y + .8, .2, .22, 1.7, 1.9)}</g><g class="c-s">${[0, 1, 2].map(i => g.box(x + 1.25, y + .75, .2 + i * .55, 1.6, 1.7, .4)).join('')}</g>` },
  { k: 'lms', name: 'Learnova', at: [13.15, -5.6], draw: (g, x, y) => `<g class="c-s">${[0, 1, 2].map(i => g.box(x + .5 + i * .22, y + .5 + i * .22, .2 + i * .7, 2.3 - i * .44, 2.3 - i * .44, .56)).join('')}</g>` },
  { k: 'sw', name: 'Swaari', at: [11.6, 3.35], draw: (g, x, y) => g.flat('road', x, y + 1.4, S, .55, .2) + g.flat('road', x + 1.9, y, .55, S, .2) + `<g class="c-w">${g.box(x + .3, y + .3, .2, .6, .8, 1.5)}${g.box(x + 1.15, y + .3, .2, .5, .8, .8)}${g.box(x + 2.65, y + .3, .2, .5, .8, 1.1)}${g.box(x + .3, y + 2.3, .2, 1.3, .7, .25)}</g><g class="c-s">${g.box(x + 2.05, y + 1.55, .2, .26, .26, .9)}</g>` },
  { k: 'hm', name: 'HostelMate', at: [15.1, -.15], draw: (g, x, y) => `<g class="c-w">${g.block(x + .5, y + .7, 3, 2, 2, (s, c, f) => !s && c === 1 && f === 1 ? 'ask' : '')}</g>` },
];
export const campus = (() => {
  const g = new Iso(), hub = [10.2, -1.2];
  let roads = '';
  for (const q of plots) { const d = g.path([hub, [q.at[0], hub[1]], q.at], false); roads += `<path class="fl" d="${d}"/><path class="pk" d="${d}"/>`; }
  const all = plots.map(q => { const x = q.at[0] - S / 2, y = q.at[1] - S / 2, svg = `<g class="c-n">${g.box(x, y, 0, S, S, .2)}</g>${q.draw(g, x, y)}`, [a, b] = g.p(x + S, y + S, 0); return { ...q, svg, a, b, depth: q.at[0] + q.at[1] }; }).sort((p, q) => p.depth - q.depth);
  const [x0, y0, x1, y1] = g.b, X = x0 - 10, Y = y0 - 16, W = x1 - x0 + 20, H = y1 - y0 + 50;
  return { vb: [X, Y, W, H].map(Math.round).join(' '), ratio: W / H, roads: roads + `<g class="c-g">${g.box(hub[0] - .5, hub[1] - .5, 0, 1, 1, .3)}</g>`, items: all.map(q => ({ ...q, x: (q.a - X) / W * 100, y: (q.b - Y) / H * 100 })) };
})();

/* ---- a stack of pages for NewsBuzz ---- */
export const news = scene({
  pad: [16, 24, 16, 24], plate: false,
  nodes: [{ id: 'n', at: [0, 0], w: 4.4, d: 3.2, h: 2, c: 'w', draw: (g, q) => [0, 1, 2, 3].map(i => g.box(q.x, q.y, i * .5, 4.4, 3.2, .1)).join('') + g.flat('ph', q.x + .3, q.y + .3, 1.7, 1.5, 1.6) + [0, 1, 2, 3].map(k => g.flat('rule', q.x + 2.3, q.y + .35 + k * .38, k === 3 ? 1 : 1.75, .14, 1.6)).join('') + [0, 1, 2].map(k => g.flat('rule', q.x + .3, q.y + 2.05 + k * .33, 3.75 - k * .7, .14, 1.6)).join('') }],
});
