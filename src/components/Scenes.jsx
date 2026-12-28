import { useEffect, useRef, useState } from 'react';

/*
 * Project scenes. Each one acts out what the product does, one beat at a time.
 * `play` is true only for the card in focus while the section is on screen.
 * When it is false (or motion is reduced) a scene rests on its last beat,
 * which is always a complete picture.
 */
const quiet = () => typeof window === 'undefined' || !window.matchMedia || window.matchMedia('(prefers-reduced-motion: reduce)').matches;

function useBeats(play, beats) {
  const last = beats.length - 1;
  const [beat, setBeat] = useState(last);
  const at = useRef(last);
  useEffect(() => {
    if (!play || quiet()) return undefined;
    let timer;
    const go = (n) => { at.current = n; setBeat(n); timer = setTimeout(next, beats[n]); };
    const next = () => {
      if (document.hidden) { timer = setTimeout(next, 600); return; }
      go(at.current >= last ? 0 : at.current + 1);
    };
    timer = setTimeout(next, 700);
    return () => { clearTimeout(timer); at.current = last; setBeat(last); };
  }, [play, beats, last]);
  return beat;
}

const on = (test, base = 'sx') => base + (test ? ' on' : '');
const LINE = { fill: 'none', stroke: 'currentColor', strokeWidth: 2.4, strokeLinecap: 'round', strokeLinejoin: 'round' };
const Tick = () => <svg className="s-ic" viewBox="0 0 24 24" {...LINE}><path d="M5 12l5 5 9-10" /></svg>;

/* ---------------- LEADS: listings arrive, get scored, get ranked, wait for approval ---------------- */
const LEADS_BEATS = [900, 750, 750, 750, 1300, 1500, 1700, 1500, 3000];
const PORTALS = ['Zameen', 'OLX', 'Graana', 'Ilaan'];
const LISTINGS = [
  { name: 'B-17 · Plot', from: 0, score: 0.41, rank: 3, tag: 'new', label: 'New' },
  { name: 'DHA Phase 2 · 1 kanal', from: 1, score: 0.92, rank: 0, tag: 'hot', label: 'Hot' },
  { name: 'G-13 · 7 marla', from: 2, score: 0.64, rank: 2, tag: 'warm', label: 'Warm' },
  { name: 'Bahria Town · 10 marla', from: 3, score: 0.81, rank: 1, tag: 'hot', label: 'Hot' },
];
function Leads({ play }) {
  const b = useBeats(play, LEADS_BEATS);
  const stage = b < 4 ? 'Scraping 4 platforms' : b < 5 ? 'Scoring leads' : b < 7 ? 'Ranked by score' : b < 8 ? 'Waiting for approval' : 'Approved by a person';
  return (
    <span className="mk s-leads">
      <span className="sl-src">
        <small>Platforms</small>
        {PORTALS.map((p, i) => <span key={p} className={on(b === i, 'sl-p')}><i />{p}</span>)}
      </span>
      <span className="sl-main">
        <span className="sl-top"><b>LEADS</b><span className={on(b < 5, 'sl-live')}>{stage}</span></span>
        <span className="sl-hd"><span>Listing</span><span>Score</span><span>Status</span></span>
        <span className="sl-rows">
          {LISTINGS.map((l, i) => (
            <span key={l.name} className="sl-slot" style={{ transform: `translateY(${(b >= 5 ? l.rank : i) * 100}%)` }}>
              <span className={on(b >= i, 'sl-row') + (b >= 5 && l.rank === 0 ? ' top' : '')}>
                <span className="sl-name">{l.name}<small>{PORTALS[l.from]}</small></span>
                <span className="sl-score"><span className="sl-bar"><i style={{ transform: `scaleX(${b >= 4 ? l.score : 0})` }} /></span><em className={on(b >= 4)}>{l.score.toFixed(2)}</em></span>
                <span className={on(b >= 5, 'sx pill ' + l.tag)}>{l.label}</span>
              </span>
            </span>
          ))}
        </span>
        <span className={on(b >= 6, 'sx sl-out')}>
          <span><b>WhatsApp draft</b><small>To the seller of DHA Phase 2 · 1 kanal</small></span>
          <span className={on(b >= 8, 'sl-ok')}>{b >= 8 ? <><Tick />Approved</> : 'Approve'}</span>
        </span>
      </span>
    </span>
  );
}

/* ---------------- BolDukan: a voice note becomes a sale ---------------- */
const BOL_BEATS = [900, 2100, 1500, 1500, 1900, 1300, 3200];
const WAVE = [35, 70, 50, 95, 60, 80, 40, 90, 55, 75, 45, 65, 30];
const DAYS = [40, 65, 52, 80, 58, 74];
function Bol({ play }) {
  const b = useBeats(play, BOL_BEATS), sold = b >= 4;
  return (
    <span className="mk s-bol">
      <span className="sb-phone">
        <span className="sb-head"><i>BD</i><span><b>BolDukan</b><small>{b === 1 || b === 2 ? 'sun raha hai…' : 'online'}</small></span></span>
        <span className="sb-chat">
          <span className={on(b >= 1, 'sx sb-me sb-voice')}>
            <b /><span className={on(b === 1, 'sb-wave')}>{WAVE.map((h, i) => <i key={i} style={{ height: h + '%', animationDelay: i * 70 + 'ms' }} />)}</span><small>0:07</small>
          </span>
          <span className={on(b >= 2, 'sx sb-heard')}>“3 Surf Excel bech diye”</span>
          <span className={on(b >= 3, 'sx sb-bot')}>Theek hai! 3× Surf Excel bech diye, Rs 1,050. Stock baqi: 14</span>
          <span className={on(b >= 5, 'sx sb-me')}>aaj ki sale?</span>
          <span className={on(b >= 6, 'sx sb-bot')}>Aaj ki sale: Rs 18,400</span>
        </span>
      </span>
      <span className="sb-dash">
        <span className="sb-card"><small>Aaj ki sale</small>
          <span className="sb-roll"><b style={{ transform: `translateY(${sold ? -50 : 0}%)` }}><span>Rs 17,350</span><span>Rs 18,400</span></b></span>
          <span className="sb-chart">{DAYS.map((h, i) => <i key={i} style={{ height: h + '%' }} />)}<i className="now" style={{ height: '92%', transform: `scaleY(${sold ? 1 : 0.86})` }} /></span>
        </span>
        <span className="sb-card"><small>Stock</small>
          <span className={on(b === 4, 'sb-low')}><span>Surf Excel 1kg</span><span className="sb-roll"><em style={{ transform: `translateY(${sold ? -50 : 0}%)` }}><span>17</span><span>14</span></em></span></span>
          <span className="sb-low"><span>Tapal Danedar</span><em>6</em></span>
          <span className="sb-low"><span>Dalda 5L</span><em>3</em></span>
        </span>
      </span>
    </span>
  );
}

/* ---------------- Learnova: a timed quiz gets graded ---------------- */
const LMS_BEATS = [1500, 1100, 1100, 1600, 1500, 3000];
const ANSWERS = ['@Entity', '@RestController', '@Bean'];
function Lms({ play }) {
  const b = useBeats(play, LMS_BEATS), graded = b >= 3;
  return (
    <span className="mk s-lms">
      <span className="sm-nav"><b>Learnova</b><span className="sm-role">Student</span></span>
      <span className="sm-body">
        <span className="sm-quiz">
          <span className="sm-qh"><small>Spring Boot APIs · Quiz</small><span className={on(b < 2, 'sm-time')}>{['04:59', '04:56'][b] || '04:54'}</span></span>
          <b>Which annotation marks a REST controller?</b>
          {ANSWERS.map((a, i) => (
            <span key={a} className={'sm-opt' + (i === 1 && b >= 1 ? ' pick' : '') + (i === 1 && graded ? ' right' : '')}><i>{i === 1 && graded ? <Tick /> : null}</i>{a}</span>
          ))}
          <span className={on(b >= 2, 'sm-btn')}>{graded ? 'Graded' : b === 2 ? 'Grading…' : 'Submit'}</span>
        </span>
        <span className="sm-side">
          <span className={on(graded, 'sx sm-card sm-mark')}><small>Automatic grade</small><b>Correct</b></span>
          <span className="sm-card"><small>Course progress</small><b>Lesson {b >= 4 ? 5 : 4} of 9</b><span className="sm-pg"><i style={{ transform: `scaleX(${(b >= 4 ? 5 : 4) / 9})` }} /></span></span>
          <span className={on(b >= 5, 'sx sm-card sm-chat')}><small>Instructor</small>Great work on the quiz!</span>
        </span>
      </span>
    </span>
  );
}

/* ---------------- Swaari: drivers bid, the rider accepts, the ride starts ---------------- */
const SW_BEATS = [1300, 1000, 1000, 1700, 1300, 3800, 2200];
const BIDS = [
  { name: 'Rickshaw', fare: 'Rs 320', eta: 4, hue: '#F59E0B' },
  { name: 'Mini', fare: 'Rs 380', eta: 6, hue: '#38BDF8' },
  { name: 'Sedan', fare: 'Rs 450', eta: 3, hue: '#A3A3A3' },
];
function Swaari({ play }) {
  const b = useBeats(play, SW_BEATS), riding = b >= 5;
  return (
    <span className="mk s-sw">
      <svg className="sw-map" viewBox="0 0 320 200" preserveAspectRatio="xMidYMid slice">
        <rect width="320" height="200" fill="#EFEDE6" />
        <path d="M0 0h86v40H0zM192 96h44v62h-44z" fill="#D3E3CB" />
        <path d="M-5 158H325M-5 96H325M-5 40H325M20 0V200M86 0V200M140 0V200M192 0V200M236 0V200M300 0V200" stroke="#fff" strokeWidth="10" fill="none" />
        <path d="M-5 128H325M52 0V200M268 0V200" stroke="#fff" strokeWidth="4" fill="none" />
        <path className={on(riding, 'sw-route')} d="M86 158H140V96H192V40H236" pathLength="1" />
        <circle className={on(b < 4, 'sw-ping')} cx="86" cy="158" r="9" />
        <circle cx="86" cy="158" r="6" fill="#17171C" /><circle cx="86" cy="158" r="2.4" fill="#fff" />
        <path d="M236 40c-7-9-9-12-9-16a9 9 0 0 1 18 0c0 4-2 7-9 16z" fill="#DC2626" /><circle cx="236" cy="24" r="3.4" fill="#fff" />
        <g className={'sw-car' + (b === 5 ? ' go' : '') + (b === 6 ? ' end' : '')}><rect x="-9" y="-7" width="18" height="14" rx="4" fill="#F59E0B" stroke="#17171C" strokeWidth="2" /><path d="M-3-4h6v8h-6z" fill="#17171C" /></g>
      </svg>
      <span className="sw-chip"><i />{b < 1 ? 'Finding drivers nearby' : b < 4 ? 'Live offers: ' + Math.min(b, 3) : b === 4 ? 'Offer accepted' : b === 5 ? 'On the way' : 'Arrived'}</span>
      <span className={on(!riding, 'sw-bids')}>
        {BIDS.map((d, i) => (
          <span key={d.name} className={on(b > i, 'sx sw-bid') + (b === 4 ? (i === 0 ? ' won' : ' lost') : '')}>
            <i style={{ backgroundColor: d.hue }} /><span><b>{d.name}</b><small>{d.eta} min away</small></span><em>{d.fare}</em>
            <span className="sw-go">{b === 4 && i === 0 ? <Tick /> : 'Accept'}</span>
          </span>
        ))}
      </span>
      <span className={on(riding, 'sx sw-trip')}><i style={{ backgroundColor: BIDS[0].hue }} /><span><b>Rickshaw</b><small>Fare agreed: Rs 320</small></span><em>{b >= 6 ? 'Completed' : 'Live tracking'}</em></span>
    </span>
  );
}

/* ---------------- HostelMate: a favour moves through its states and karma is paid ---------------- */
const HM_BEATS = [1600, 1700, 1700, 1500, 3200];
const STATES = ['Pending', 'In progress', 'Verifying', 'Completed'];
function Hostel({ play }) {
  const b = useBeats(play, HM_BEATS), at = Math.min(b, 3), paid = b >= 4;
  return (
    <span className="mk s-hm">
      <span className="sh-top"><b>HostelMate</b><span className={on(!paid, 'sx sh-held')}>15 karma held</span></span>
      <span className="sh-req">
        <span className="sh-l"><small>Request</small><b>Need a laptop charger</b><small>Room 214</small></span><em>+15</em>
      </span>
      <span className="sh-track">
        <span className="sh-rail"><i style={{ transform: `scaleX(${at / 3})` }} /></span>
        {STATES.map((s, i) => <span key={s} className={'sh-st' + (i < at || paid ? ' done' : '') + (i === at && !paid ? ' now' : '')}><i>{i < at || paid ? <Tick /> : null}</i>{s}</span>)}
      </span>
      <span className="sh-ppl">
        <span className="sh-p"><i style={{ backgroundColor: '#F472B6' }}>H</i><span><b>Hamza</b><small>{b < 2 ? 'asked for help' : b === 2 ? 'checking it' : 'confirmed'}</small></span></span>
        <span className={on(paid, 'sh-coin')}>+15</span>
        <span className={on(b >= 1, 'sh-p sh-q')}><i style={{ backgroundColor: '#34D399' }}>U</i><span><b>Usman</b><small>{b < 1 ? 'nearby' : b < 2 ? 'accepted' : paid ? 'karma received' : 'delivered it'}</small></span></span>
      </span>
    </span>
  );
}

/* ---------------- NewsBuzz: articles load, a filter is applied, one is saved ---------------- */
const NB_BEATS = [1300, 1600, 1300, 1400, 3000];
const CATS = ['Top', 'Tech', 'Business', 'Sports'];
const TOP = ['#FCA5A5', '#FDE68A', '#86EFAC'], TECH = ['#93C5FD', '#A5B4FC', '#67E8F9'];
function News({ play }) {
  const b = useBeats(play, NB_BEATS), tech = b >= 2, saved = b >= 4;
  return (
    <span className="mk s-nb">
      <span className="sn-nav"><b>News<em>Buzz</em></b><span className={on(saved, 'sn-fav')}><svg viewBox="0 0 24 24" fill={saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M6 3h12v18l-6-4-6 4z" /></svg>Favorites {saved ? 1 : 0}</span></span>
      <span className="sn-tabs"><i style={{ transform: `translateX(${tech ? 100 : 0}%)` }} />{CATS.map((c, i) => <span key={c} className={i === (tech ? 1 : 0) ? 'on' : ''}>{c}</span>)}</span>
      <span className={on(b !== 0 && b !== 2, 'sn-list')}>
        {[0, 1, 2].map((i) => (
          <span key={i} className="sn-item" style={{ transitionDelay: i * 110 + 'ms' }}>
            <i style={{ backgroundColor: (tech ? TECH : TOP)[i] }} />
            <span><small>{tech ? 'TECH' : 'TOP STORY'}</small><span className="sn-ln" style={{ width: [92, 78, 86][i] + '%' }} /><span className="sn-ln" style={{ width: [64, 52, 38][i] + '%' }} /></span>
            <svg className={i === 0 && saved ? 'on' : ''} viewBox="0 0 24 24" fill={i === 0 && saved ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth="2"><path d="M6 3h12v18l-6-4-6 4z" /></svg>
          </span>
        ))}
      </span>
      <span className="sn-foot">{b === 0 ? 'Fetching from News API…' : b === 2 ? 'Filtering…' : saved ? 'Saved to your feed' : 'Live articles'}</span>
    </span>
  );
}

/* ---------------- Screenshot scenes. Overlays use the picture's own pixels, so they stay aligned at any size. ---------------- */
const px = (W, H) => (x, y, w, h) => ({ left: x / W * 100 + '%', top: y / H * 100 + '%', width: w / W * 100 + '%', height: h / H * 100 + '%' });

const BREW_BEATS = [2200, 1500, 1500, 1500, 3200];
function Brew({ play, src, alt }) {
  const b = useBeats(play, BREW_BEATS), n = b >= 2 ? 2 : 1;
  return (
    <span className="shot">
      <img className={on(play, 'sr-pan')} src={src} alt={alt} draggable="false" />
      <span className={on(b >= 1, 'sx mk sr-cart')}>
        <span className="sr-h"><b>Your cart</b><i key={n}>{n}</i></span>
        <span className="sr-l"><i />Iced coffee</span>
        <span className={on(b >= 2, 'sx sr-l')}><i />Something sweet</span>
        <span className={on(b >= 3, 'sr-wa')}>{b >= 4 ? <><Tick />Sent on WhatsApp</> : 'Order on WhatsApp'}</span>
      </span>
    </span>
  );
}

const WD_BEATS = [1300, 220, 220, 220, 220, 700, 1900, 220, 220, 220, 220, 700, 3600];
const ANSWER = 'DEBUT', G3 = 'TENOR';
const mark = (g, i) => (g[i] === ANSWER[i] ? 'g' : ANSWER.includes(g[i]) ? 'y' : 'x');
const WX = [547, 605.5, 664, 723, 782];
const KEYS = { T: [648, 467], N: [786, 575.5], O: [846, 467], R: [598, 467], D: [569, 521.5], U: [747, 467], B: [734.5, 575.5] };
function Wordle({ play, src, alt }) {
  const b = useBeats(play, WD_BEATS), p = px(1400, 677);
  const rows = [{ g: G3, y: 208, typed: b, shown: b >= 6 }, { g: ANSWER, y: 267, typed: b - 6, shown: b >= 12 }];
  const keys = {};
  rows.forEach((r) => { if (r.shown) [...r.g].forEach((c, i) => { if (KEYS[c] && keys[c] !== 'g') keys[c] = mark(r.g, i); }); });
  return (
    <span className="shot"><span className="fit" style={{ aspectRatio: '1400 / 677' }}>
      <img src={src} alt={alt} draggable="false" />
      {rows.map((r) => [...r.g].map((c, i) => (
        <span key={r.y + c + i} className={'wd' + (r.typed > i ? ' in' : '') + (r.shown ? ' ' + mark(r.g, i) : '')} style={{ ...p(WX[i], r.y, 53.5, 53), transitionDelay: r.shown ? i * 130 + 'ms' : '0ms' }}>{c}</span>
      )))}
      {Object.entries(KEYS).map(([c, [x, y]]) => <span key={c} className={'wk ' + (keys[c] || '')} style={p(x, y, 43, 45)}>{c}</span>)}
    </span></span>
  );
}

const TT_BEATS = [1400, 1300, 1300, 1500, 1200, 3200];
const TRIES = [[525, 395, '−10', 'lose'], [687, 557, '0', 'draw'], [849, 395, '+10', 'win']];
function Tic({ play, src, alt }) {
  const b = useBeats(play, TT_BEATS), p = px(1400, 702);
  return (
    <span className="shot"><span className="fit" style={{ aspectRatio: '1400 / 702' }}>
      <img src={src} alt={alt} draggable="false" />
      {TRIES.map(([x, y, s, kind], i) => (
        <span key={s} className={'tt ' + kind + (b > i && !(b >= 4 && i === 2) ? ' on' : '') + (b >= 4 ? ' dim' : '')} style={p(x - 76, y - 76, 152, 152)}><b>{s}</b><small>{kind}</small></span>
      ))}
      <svg className="tt-svg" viewBox="0 0 1400 702">
        <path className={on(b >= 4, 'tt-x')} d="M813 359L885 431M885 359L813 431" />
        <path className={on(b >= 5, 'tt-w')} d="M849 176V614" pathLength="1" />
      </svg>
      <span className="tt-cap" style={p(955, 330, 290, 130)}>{b < 1 ? 'Three moves left.' : b < 4 ? 'Minimax plays out every move…' : '…and takes the highest score.'}</span>
    </span></span>
  );
}

const SCENES = { leads: Leads, bol: Bol, lms: Lms, sw: Swaari, hm: Hostel, nb: News, brew: Brew, wordle: Wordle, ttt: Tic };
export default function Scene({ k, play, img, alt }) {
  const S = SCENES[k];
  return <S play={play} src={img} alt={alt} />;
}
