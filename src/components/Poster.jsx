import Icon from './Icon.jsx';

/* Flat, print-style posters for the smaller builds: one ground colour and one idea each.
   Drawn on a 320 x 180 field. Everything important sits inside the middle 260 x 160. */
const W = '#f7f9fc', N = '#0f2442', G = '#efb945', B = '#1f5fa8', T = '#2f8f83';
const guesses = [['BASIC', 'gggnn'], ['SONAR', 'ttgtn'], ['SOBAN', 'ttttt']];
const tile = { g: G, t: '#35a294', n: '#33496b' };
const homes = [[26, 34], [68, 48], [110, 44], [152, 70], [194, 84], [236, 80], [278, 112]];
const tree = [[160, 32], [90, 88], [230, 88], [50, 146], [130, 146], [190, 146], [270, 146]];

const art = {
  // A vote, drawn as the pipeline that delivers it.
  evote: <><path className="draw" pathLength="1" d="M62 92l66 58L258 24" fill="none" stroke={W} strokeWidth="34" strokeLinejoin="round" strokeLinecap="round" />
    {[[62, 92], [95, 121], [128, 150], [160.5, 118.500], [193, 87], [225.5, 55.5]].map(([x, y]) => <circle key={x} cx={x} cy={y} r="6" fill={B} />)}<circle cx="258" cy="24" r="12" fill={G} /></>,
  // A shell prompt, repeated like threads.
  guard: <>{['#1d416f', '#2b62a3', '#5b9be0', W].map((c, i) => <path key={c} className="slide" style={{ '--d': 3 - i }} d={`M${34 + i * 36} 30l58 60-58 60`} fill="none" stroke={c} strokeWidth="21" />)}<rect className="blink" x="222" y="129" width="68" height="21" fill={G} /></>,
  // The flag, and the keyhole you have to get through.
  ctf: <><rect x="70" y="10" width="13" height="190" fill={N} /><g className="wave-flag"><path d="M83 18h178l-40 52 40 52H83z" fill={N} /><circle cx="146" cy="58" r="16" fill={G} /><path d="M140 62h12l8 36h-28z" fill={G} /></g></>,
  // Homes as bars, and the line fitted through them.
  house: <>{homes.map(([x, h], i) => <path key={x} d={`M${x - 16} 180v${-h}l16-15 16 15v${h}z`} fill={i === 4 ? G : i % 2 ? '#17564f' : '#134740'} />)}<path className="draw" pathLength="1" d="M8 139L312 51" fill="none" stroke={W} strokeWidth="5" />{homes.map(([x, h]) => <circle key={x} cx={x} cy={165 - h} r="5" fill={W} />)}</>,
  // A line-up on the pitch that is also a binary search tree.
  league: <><g fill="none" stroke="#b9c8da" strokeWidth="3"><path d="M14 -4v200M306 -4v200M14 88h292" /><circle cx="160" cy="88" r="42" /></g>
    <path className="draw" pathLength="1" d="M160 32L90 88 50 146M90 88l40 58M160 32l70 56-40 58M230 88l40 58" fill="none" stroke={N} strokeWidth="6" />
    {tree.map(([x, y], i) => <circle key={x} cx={x} cy={y} r={i ? i < 3 ? 17 : 14 : 21} fill={i ? i < 3 ? B : T : G} />)}</>,
  // A cup from straight above.
  brew: <g className="turn"><circle cx="160" cy="92" r="82" fill="#17564f" /><path d="M204 48l24-24" stroke={W} strokeWidth="18" strokeLinecap="round" /><circle cx="160" cy="92" r="63" fill={W} /><circle cx="160" cy="92" r="52" fill={N} /><path d="M160 54a38 38 0 1 1-38 38 27 27 0 1 1 27 27 16 16 0 1 1 16-16" fill="none" stroke={G} strokeWidth="7" strokeLinecap="round" /></g>,
  // A solved game. The answer is the author.
  wordle: <>{guesses.map(([w, c], y) => [...w].map((l, x) => <g key={x + w} className="flip" style={{ '--d': x }}><rect x={35 + x * 51} y={14 + y * 52} width="46" height="46" fill={tile[c[x]]} /><text x={58 + x * 51} y={46.500 + y * 52} textAnchor="middle" fontSize="27" fontWeight="700" fill={c[x] === 'g' ? N : W}>{l}</text></g>))}</>,
  // Two marks, one board.
  ttt: <><path d="M160 -4v200M-4 90h330" stroke="#4c86c8" strokeWidth="5" /><path className="slide" d="M36 38l88 104M124 38L36 142" stroke={W} strokeWidth="27" /><circle className="slide" style={{ '--d': -1 }} cx="240" cy="90" r="48" fill="none" stroke={G} strokeWidth="27" /></>,
};
const ground = { evote: 'blue', guard: 'navy', ctf: 'gold', house: 'teal', league: 'paper', brew: 'teal', wordle: 'navy', ttt: 'blue' };

export default function Poster({ p }) {
  const out = { target: '_blank', rel: 'noopener noreferrer' }, to = p.live || p.source;
  return (
    <article className={`poster ${ground[p.k]} ${to ? 'go' : ''}`}>
      <svg viewBox="0 0 320 180" preserveAspectRatio="xMidYMid slice" aria-hidden="true">{art[p.k]}</svg>
      <div className="poster-tx">
        <h4>{p.name}</h4>
        <p>{p.d}</p>
        <div className="poster-foot">
          <span>{p.tech}</span>
          {p.live && <a href={p.live} {...out} aria-label={`${p.name}, live site`}>Live <Icon n="out" /></a>}
          {p.source && <a href={p.source} {...out} aria-label={`${p.name}, source code`}>Source <Icon n="out" /></a>}
        </div>
      </div>
    </article>
  );
}
