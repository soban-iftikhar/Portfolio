/* Drawings for the smaller builds. All share one base plate, one camera and one frame,
   so they read as a set. `up` pieces rise when the card is hovered. */
import { Iso } from './iso.js';

const W = 400, H = 256, B = 4.6;
const of = (c, body, up = 0) => `<g class="c-${c}${up ? ' up' : ''}"${up > 1 ? ` style="--u:${up}"` : ''}>${body}</g>`;

function thumb(draw) {
  const g = new Iso(), svg = of('n', g.box(0, 0, -.16, B, B, .16)) + draw(g), [cx, cy] = g.p(B / 2, B / 2, .45);
  return { vb: `${cx - W / 2} ${cy - H / 2} ${W} ${H}`, ratio: W / H, svg, labels: [] };
}
const wire = (g, ...pts) => `<path class="lnk" d="${g.path(pts, false)}"/>`;

export const evote = thumb(g => {
  const xs = [.35, 1.2, 2.05, 2.9, 3.75];
  return wire(g, [.6, 1, 0], [4, 1, 0], [4, 3.2, 0], [2.9, 3.2, 0])
    + xs.map((x, i) => of(i === 4 ? 'g' : 's', g.box(x, .75, 0, .5, .5, .5 + i * .16), 1 + i)).join('')
    + of('n', g.box(.5, 2.25, 0, 2.4, 1.9, .12)) + [0, 1, 2].flatMap(a => [0, 1].map(b => of('t', g.box(.7 + a * .74, 2.45 + b * .82, .12, .54, .6, .55), 2))).join('');
});

export const guard = thumb(g => [[.55, .55, 's', 1.5], [2.55, .55, 's', 1.1], [.55, 2.55, 's', .8], [2.55, 2.55, 'g', 1.2]]
  .map(([x, y, c, h], i) => of(c, g.server(x, y, 1.45, 1.45, h, i === 2 ? 2 : 3), 1 + i)).join(''));

export const ctf = thumb(g => [.4, 1.2, 2, 2.8, 3.6].map((x, i) => of(i === 2 ? 't' : 'w', g.box(x, 3.65, 0, .6, .5, .14), 1)).join('')
  + of('w', g.box(1.35, 1.5, 1.35, .3, .34, .75) + g.box(2.85, 1.5, 1.35, .3, .34, .75) + g.box(1.35, 1.5, 2.1, 1.8, .34, .3), 3)
  + of('s', g.box(1, 1.25, 0, 2.5, .9, 1.45) + g.onL('screen', 2.1, 2.15, .4, .3, .62)));

export const house = thumb(g => {
  const h = [[.5, .7, .6, 1], [.7, .9, 1.3, 1.1], [.4, 1.2, 1.7, .9], [.3, .6, 1, .7]];
  return h.flatMap((r, a) => r.map((v, b) => of(v === 1.7 ? 'g' : v > .95 ? 's' : 'w', g.box(.4 + a * 1, .4 + b * 1, 0, .8, .8, v), 1 + (v > .95)))).join('');
});

export const league = thumb(g => {
  const n = [[.9, .9], [2.45, .95], [.95, 2.45], [3.75, .85], [2.75, 2.2], [2.2, 2.75], [.85, 3.75]], e = [[0, 1], [0, 2], [1, 3], [1, 4], [2, 5], [2, 6]], hot = [0, 1, 4];
  return e.map(([a, b]) => wire(g, [...n[a], 0], [...n[b], 0])).join('')
    + [0, 1, 2, 3, 4, 5, 6].sort((a, b) => n[a][0] + n[a][1] - n[b][0] - n[b][1]).map(i => of(hot.includes(i) ? 'g' : 't', g.box(n[i][0] - .3, n[i][1] - .3, 0, .6, .6, i ? i < 3 ? .7 : .45 : 1), hot.includes(i) ? 3 : 1)).join('');
});

export const brew = thumb(g => {
  const [cx, t] = g.p(2, 2, 1.45);
  return of('w', g.cyl(2, 2, 0, 1.5, .1)) + `<g class="up"><path class="handle" d="M${cx + 46} ${t + 12}h16a16 16 0 0 1 0 32h-18"/>` + of('w', g.cyl(2, 2, .1, .95, 1.35)) + `<ellipse class="brewed" cx="${cx}" cy="${t}" rx="44" ry="22"/></g>`
    + of('g', g.box(3.3, 3.1, 0, .9, .9, .16), 1) + of('s', g.box(3.55, 2.1, 0, .6, .6, .16), 1);
});

export const wordle = thumb(g => ['wtwgw', 'twwtg', 'ttttt', 'nnnnn', 'nnnnn'].flatMap((r, y) => [...r].map((c, x) =>
  of(c, g.box(.35 + x * .79, .35 + y * .79, 0, .69, .69, c === 'n' ? .06 : .24), c === 'n' ? 0 : 1 + (y === 2) * 2))).join(''));

export const ttt = thumb(g => {
  const board = ['xo ', ' xo', 'o x'];
  return board.flatMap((r, y) => [...r].map((m, x) => {
    const X = .35 + x * 1.32, Y = .35 + y * 1.32, z = .2, win = x === y, [cx, cy] = g.p(X + .63, Y + .63, z);
    return of(win ? 's' : 'w', g.box(X, Y, 0, 1.26, 1.26, z) + (m === 'x' ? `<path class="mark" d="${g.path([[X + .3, Y + .3, z], [X + .96, Y + .96, z]], false)}${g.path([[X + .96, Y + .3, z], [X + .3, Y + .96, z]], false)}"/>` : m === 'o' ? `<ellipse class="mark o" cx="${cx}" cy="${cy}" rx="21" ry="10.500"/>` : ''), win ? 2 : 1);
  })).join('');
});
