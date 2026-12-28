import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import Scene from './Scene.jsx';
import * as scenes from '../lib/scenes.js';
import { calm, useInView } from '../lib/hooks.js';
import { projects } from '../data/index.js';

const major = projects.filter(p => p.major), minor = projects.filter(p => !p.major);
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
  const [ref, seen] = useInView('-15% 0px -15% 0px'), covered = useCovered(major[n + 1]?.k), live = seen && !covered;
  const [step, pick, auto] = useSteps(live);
  useEffect(() => { if (live) onLive(p.k); }, [live, onLive, p.k]);
  return (
    <>
      <span className="stop" id={p.k} />
      <article className="panel" ref={ref}>
        <div className="panel-tx">
          <h3>{p.name}</h3>
          <p className="log">{p.log}</p>
          <Steps p={p} step={step} pick={pick} auto={auto} />
          <div className="row">
            <button className="btn main" type="button" onClick={open}>How it's built <Icon n="next" /></button>
            {p.live && <a className="btn" href={p.live} target="_blank" rel="noopener noreferrer">Open live site <Icon n="out" /></a>}
          </div>
        </div>
        <Scene data={scenes[p.k]} step={step} label={say(p)} live={live} />
      </article>
    </>
  );
}

function Details({ i, go, close }) {
  const ref = useRef(null), p = major[i];
  const [step, setStep] = useState(0);
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  useEffect(() => { ref.current.scrollTop = 0; }, [i]);
  const move = k => { setStep(0); go(n => (n + k + major.length) % major.length); };
  const key = e => { if (e.key === 'ArrowRight') move(1); if (e.key === 'ArrowLeft') move(-1); };
  return (
    <dialog ref={ref} className="details" aria-labelledby="d-name" onClose={close} onKeyDown={key} onClick={e => { if (e.target === ref.current) close(); }}>
      <div>
        <div className="details-top">
          <div className="details-bar">
            <button className="round" type="button" onClick={() => move(-1)} aria-label="Previous project"><Icon n="prev" /></button>
            <button className="round" type="button" onClick={() => move(1)} aria-label="Next project"><Icon n="next" /></button>
            <button className="round" type="button" onClick={close} aria-label="Close"><Icon n="close" /></button>
          </div>
          <Scene key={p.k} data={scenes[p.k]} step={step} label={say(p)} live />
          <div className="chips" role="group" aria-label="Steps">{p.steps.map((s, k) => <button key={s.t} type="button" aria-pressed={step === k + 1} onClick={() => setStep(step === k + 1 ? 0 : k + 1)}>{s.t}</button>)}</div>
          <p className="tech"><b>Built with</b> {p.tech.join(', ')}</p>
        </div>
        <div className="details-tx">
          <div>
            <h2 id="d-name">{p.name}</h2>
            <p>{p.desc}</p>
            <div className="row">{p.live && <a className="btn main" href={p.live} target="_blank" rel="noopener noreferrer">Open live site <Icon n="out" /></a>}<a className="btn" href="#contact" onClick={close}>Ask for a walkthrough</a></div>
          </div>
          <div>
            <h4>What went into it</h4>
            <ul>{p.feats.map(f => <li key={f}>{f}</li>)}</ul>
          </div>
        </div>
      </div>
    </dialog>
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
            <nav aria-label="Projects">{major.map(p => <a key={p.k} href={'#' + p.k} aria-current={cur === p.k ? 'true' : undefined}>{p.name.replace(' LMS', '')}</a>)}</nav>
          </div>
          {major.map((p, i) => <Panel key={p.k} p={p} n={i} onLive={setCur} open={() => setOpen(i)} />)}</div>
        <div className="more"><h3 className="sub">Smaller builds</h3>
        <div className="small">
          {minor.map(p => (
            <article key={p.k}>
              <a className="shot" href={p.live || p.github} target="_blank" rel="noopener noreferrer" aria-label={`Open ${p.name}`}>{p.img ? <img src={p.img} alt={p.alt} loading="lazy" decoding="async" /> : <Scene data={scenes.news} label="A stack of news pages" />}</a>
              <h4>{p.name}</h4>
              <p>{p.log}</p>
              <p className="links">{p.live && <a href={p.live} target="_blank" rel="noopener noreferrer">Live <Icon n="out" /></a>}{p.github && <a href={p.github} target="_blank" rel="noopener noreferrer">Source <Icon n="out" /></a>}</p>
            </article>
          ))}
        </div></div>
      </div>
      {open !== null && <Details i={open} go={setOpen} close={() => setOpen(null)} />}
    </section>
  );
}
