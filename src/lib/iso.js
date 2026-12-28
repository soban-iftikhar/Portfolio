/* A small isometric drawing kit. Everything returns SVG strings once, at load.
   x runs down-right, y runs down-left, z runs up. Faces are coloured by CSS:
   .t top, .l left, .r right, so one drawing works in any theme. */
const U = 40, Z = U * 1.13;
const r1 = v => Math.round(v * 10) / 10;

export class Iso {
  constructor() { this.b = [1e9, 1e9, -1e9, -1e9]; }
  p(x, y, z = 0) {
    const a = (x - y) * U, b = (x + y) * U / 2 - z * Z, k = this.b;
    if (a < k[0]) k[0] = a; if (b < k[1]) k[1] = b; if (a > k[2]) k[2] = a; if (b > k[3]) k[3] = b;
    return [r1(a), r1(b)];
  }
  path(pts, close = true) { return 'M' + pts.map(q => this.p(...q).join(' ')).join('L') + (close ? 'Z' : ''); }
  poly(cls, pts) { return `<path class="${cls}" d="${this.path(pts)}"/>`; }
  flat(cls, x, y, w, d, z = 0) { return this.poly(cls, [[x, y, z], [x + w, y, z], [x + w, y + d, z], [x, y + d, z]]); }
  box(x, y, z, w, d, h) {
    const X = x + w, Y = y + d, T = z + h;
    return this.poly('l', [[x, Y, z], [X, Y, z], [X, Y, T], [x, Y, T]]) + this.poly('r', [[X, y, z], [X, Y, z], [X, Y, T], [X, y, T]]) + this.poly('t', [[x, y, T], [X, y, T], [X, Y, T], [x, Y, T]]);
  }
  /* Rectangles painted on the two visible walls. */
  onL(cls, x, Y, z, w, h) { return this.poly(cls, [[x, Y, z], [x + w, Y, z], [x + w, Y, z + h], [x, Y, z + h]]); }
  onR(cls, X, y, z, d, h) { return this.poly(cls, [[X, y, z], [X, y + d, z], [X, y + d, z + h], [X, y, z + h]]); }
  cyl(x, y, z, r, h) {
    const [cx, b] = this.p(x, y, z), t = this.p(x, y, z + h)[1], R = r1(r * U * 1.414), q = r1(R / 2);
    this.p(x - r, y + r, z); this.p(x + r, y - r, z + h); this.p(x + r * .7, y + r * .7, z);
    return `<path class="l" d="M${r1(cx - R)} ${t}V${b}A${R} ${q} 0 0 0 ${r1(cx + R)} ${b}V${t}Z"/><path class="r" d="M${r1(cx + R * .25)} ${t}V${r1(b + q * .968)}A${R} ${q} 0 0 0 ${r1(cx + R)} ${b}V${t}Z"/><ellipse class="t" cx="${cx}" cy="${t}" rx="${R}" ry="${q}"/>`;
  }

  /* ---- things ---- */
  server(x, y, w, d, h, n = 4) {
    let s = this.box(x, y, 0, w, d, h);
    for (let i = 1; i < n; i++) s += `<path class="seam" d="${this.path([[x, y + d, h * i / n], [x + w, y + d, h * i / n], [x + w, y, h * i / n]], false)}"/>`;
    for (let i = 0; i < n; i++) { const [a, b] = this.p(x + .26, y + d, h * (i + .5) / n); s += `<circle class="led" style="--k:${i}" cx="${a}" cy="${b}" r="3.4"/>`; }
    return s;
  }
  store(x, y, r, h) { return [0, 1, 2].map(i => this.cyl(x, y, i * h / 3, r, h / 3 - .08)).join(''); }
  layers(x, y, w, d, h, n) { return Array.from({ length: n }, (_, i) => this.box(x, y, i * h / n, w, d, h / n - .16)).join(''); }
  gate(x, y, w, d, h) { return this.box(x, y, 0, w, d * .28, h) + this.box(x, y + d * .72, 0, w, d * .28, h) + this.box(x, y, h, w, d, .3); }
  phone(x, y, w = 1.5, h = 2.7) { return this.box(x, y, 0, w, .22, h) + this.onL('screen', x + .1, y + .22, .14, w - .2, h - .28); }
  /* A standing sheet: a page, a client, a dashboard. */
  sheet(x, y, w, h, lines = 3) {
    let s = this.box(x, y, 0, w, .16, h) + this.onL('screen', x + .08, y + .16, .1, w - .16, h - .2);
    for (let i = 0; i < lines; i++) s += this.onL(i ? 'rule' : 'rule key', x + .2, y + .16, h - .34 - i * .24, (w - .4) * (i % 2 ? .65 : 1), .08);
    return s;
  }
  block(x, y, cols, depth, floors, mark = () => '') {
    const w = cols * .8, d = depth * .8, h = floors * .8 + .3; let s = this.box(x, y, 0, w, d, h);
    for (let f = 0; f < floors; f++) {
      for (let c = 0; c < cols; c++) s += this.onL('win ' + mark(0, c, f), x + c * .8 + .14, y + d, f * .8 + .3, .52, .44);
      for (let c = 0; c < depth; c++) s += this.onR('win ' + mark(1, c, f), x + w, y + c * .8 + .14, f * .8 + .3, .52, .44);
    }
    return s;
  }
}
