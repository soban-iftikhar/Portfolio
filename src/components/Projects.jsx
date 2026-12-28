import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Scene from './Scene.jsx';
import * as scenes from '../lib/scenes.js';
import * as thumbs from '../lib/thumbs.js';
import { calm, useInView } from '../lib/hooks.js';
import { builds, projects } from '../data/index.js';

const short = p => p.name.replace(' LMS', '');
const say = p => `${p.name}: ${p.steps.map(s => s.d).join(' ')}`;

/* The four steps play on their own until someone picks one. */
function useSteps(playing) {
  const [step, setStep] = useState(0), [held, setHeld] = useState(false);
  useEffect(() => {
    if (!playing || held || calm()) return;
    const t = setInterval(() => setStep(s => s % 4 + 1), 3600);
    return () => clearInterval(t);
  }, [playing, held]);
  return [step, n => { setHeld(true); setStep(n); }, playing && !held];
}

/* Panels stack, so one can be on screen yet hidden under the next. Those should not keep moving. */
function useCovered(next) {
  const [covered, set] = useState(false);
  useEffect(() => {
    if (!next) return;
    const io = new IntersectionObserver(([e]) => set(!e.isIntersecting), { rootMargin: '-30% 0px 10000px 0px' });
    io.observe(document.getElementById(next));
    return () => io.disconnect();
  }, [next]);
  return covered;
}

function Steps({ p, step, pick, auto }) {
  return (
    <ol className="steps">
      {p.steps.map((s, i) => (
        <li key={s.t} className={step === i + 1 ? 'on' : ''}>
          <button type="button" onClick={() => pick(i + 1)} aria-pressed={step === i + 1}><b>{s.t}</b><span>{s.d}</span>{auto && step === i + 1 && <i aria-hidden="true" />}</button>
        </li>
      ))}
    </ol>
  );
}

function Panel({ p, n, open, onLive }) {
  const [ref, seen] = useInView('-15% 0px -15% 0px'), covered = useCovered(projects[n + 1]?.k), live = seen && !covered;
  const [step, pick, auto] = useSteps(live);
  useEffect(() => { if (live) onLive(p.k); }, [live, onLive, p.k]);
  return (
    <>
      <span className="stop" id={p.k} />
      <article className="panel spot" ref={ref}>
        <div className="panel-tx">
          <h3>{p.name}</h3>
          <p className="log">{p.log}</p>
          <Steps p={p} step={step} pick={pick} auto={auto} />
          <div className="row">
            <button className="btn main" type="button" onClick={open}>How it's built <Icon n="next" /></button>
            {p.live && <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Open live site <Icon n="out" /></a>}
          </div>
        </div>
        <Scene data={scenes[p.k]} step={step} label={say(p)} live={live} onPick={pick} />
      </article>
    </>
  );
}

function Details({ i, go, close }) {
  const ref = useRef(null), p = projects[i], [step, setStep] = useState(0);
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  useEffect(() => { ref.current.scrollTop = 0; }, [i]);
  const show = n => { setStep(0); go(n); };
  const key = e => { const k = { ArrowRight: 1, ArrowLeft: -1 }[e.key]; if (k) show(n => (n + k + projects.length) % projects.length); };
  return (
    <dialog ref={ref} className="details" aria-labelledby="d-name" onClose={close} onKeyDown={key} onClick={e => { if (e.target === ref.current) close(); }}>
      <div className="details-in">
        <header>
          <nav aria-label="Projects">{projects.map((q, n) => <button key={q.k} type="button" aria-current={n === i ? 'true' : undefined} onClick={() => show(n)}>{short(q)}</button>)}</nav>
          <button className="round" type="button" onClick={close} aria-label="Close"><Icon n="close" /></button>
        </header>
        <div className="story" key={p.k}>
          <h2 id="d-name">{p.name}</h2>
          <p className="sum">{p.sum}</p>
          <dl>{p.points.map(q => <div key={q.t}><dt>{q.t}</dt><dd>{q.d}</dd></div>)}</dl>
          <div className="row">
            {p.live && <a className="btn main" href={p.live} target="_blank" rel="noopener noreferrer">Open live site <Icon n="out" /></a>}
            <a className="btn" href="#contact" onClick={close}>Ask for a walkthrough</a>
          </div>
        </div>
        <div className="stage">
          <Scene key={p.k} data={scenes[p.k]} step={step} label={say(p)} live onPick={setStep} />
          <div className="track" role="group" aria-label="Steps">{p.steps.map((s, k) => <button key={s.t} type="button" aria-pressed={step === k + 1} onClick={() => setStep(step === k + 1 ? 0 : k + 1)}>{s.t}</button>)}</div>
          <p className="now" aria-live="polite">{step ? p.steps[step - 1].d : 'Pick a step, or click any part of the drawing.'}</p>
        </div>
        <footer>{p.note && <p><b>{p.note}</b></p>}<p>{p.tech.join(', ')}</p></footer>
      </div>
    </dialog>
  );
}

function Build({ p }) {
  const to = p.live || p.source, out = { target: '_blank', rel: 'noopener noreferrer' }, art = <Scene data={thumbs[p.k]} label={`Drawing for ${p.name}`} />;
  return (
    <article className="build">
      {to ? <a className="shot spot" href={to} {...out} aria-label={`Open ${p.name}`}>{art}</a> : <div className="shot spot">{art}</div>}
      <div className="build-h">
        <h4>{p.name}</h4>
        {p.live && <a href={p.live} {...out} aria-label={`${p.name}, live site`}>Live <Icon n="out" /></a>}
        {p.source && <a href={p.source} {...out} aria-label={`${p.name}, source code`}>Source <Icon n="out" /></a>}
      </div>
      <p>{p.d}</p>
      <small>{p.tech}</small>
    </article>
  );
}

export default function Projects() {
  const [open, setOpen] = useState(null), [cur, setCur] = useState('');
  return (
    <section id="projects" className="sec">
      <div className="wrap">
        <div className="deck">
          <div className="bar">
            <h2>Projects</h2>
            <nav aria-label="Projects">{projects.map(p => <a key={p.k} href={'#' + p.k} aria-current={cur === p.k ? 'true' : undefined}>{short(p)}</a>)}</nav>
          </div>
          {projects.map((p, i) => <Panel key={p.k} p={p} n={i} onLive={setCur} open={() => setOpen(i)} />)}</div>
        <div className="more">
          <div className="head"><h2>Coursework and smaller builds</h2></div>
          <div className="small">{builds.map(p => <Build key={p.k} p={p} />)}</div>
        </div>
      </div>
      {open !== null && <Details i={open} go={setOpen} close={() => setOpen(null)} />}
    </section>
  );
}
