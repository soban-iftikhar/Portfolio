import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { alsoUsed, certificates, education, stack, work } from '../data/index.js';

export function About() {
  return (
    <section id="about" className="sec">
      <div className="wrap about">
        <img src="/profile.webp" width="420" height="525" loading="lazy" decoding="async" alt="Muhammad Soban in a dark suit, arms crossed, outside COMSATS University Islamabad" />
        <div>
          <h2>About</h2>
          <p className="big">I'm a full-stack developer with a strong base in Java and the MERN stack, and hands-on experience with Python for AI and automation.</p>
          <p>I work across the whole product: API design, authentication, real-time features and the React interface on top. Recent work includes lead scoring, language processing on WhatsApp messages and web scraping pipelines.</p>
          <dl>
            <div><dt>Based in</dt><dd>Islamabad, Pakistan</dd></div>
            <div><dt>Studying</dt><dd>BS Software Engineering, COMSATS</dd></div>
            <div><dt>Working at</dt><dd>Decimal Solutions, part-time</dd></div>
            <div><dt>Open to</dt><dd>Full-time roles, contract work</dd></div>
          </dl>
        </div>
      </div>
    </section>
  );
}

/* How far along a course of study is today, for the rail. */
const done = (from, to) => Math.max(0, Math.min(1, (Date.now() - new Date(from)) / (new Date(to) - new Date(from))));

export function Experience() {
  return (
    <section id="experience" className="sec">
      <div className="wrap">
        <div className="head"><h2>Experience</h2></div>
        <ol className="jobs">{work.map(e => (
          <li key={e.role}>
            <div><h3>{e.role}</h3><p className="org">{e.at}</p><p className="when">{e.from} – {e.to}</p></div>
            <ul>{e.points.map(p => <li key={p}>{p}</li>)}</ul>
          </li>
        ))}</ol>
        <h2 className="edu-h">Education</h2>
        <ol className="edu">{[...education].reverse().map(e => (
          <li key={e.role} style={{ '--done': e.now ? done(...e.now) : 1 }}>
            <i aria-hidden="true" />
            <p className="when">{e.from} – {e.to}</p>
            <h3>{e.role}</h3><p className="org">{e.at}</p>
          </li>
        ))}</ol>
      </div>
    </section>
  );
}

const twoTone = ['express', 'next-js', 'mysql', 'pandas'];
export function Stack() {
  return (
    <section id="stack" className="sec">
      <div className="wrap">
        <div className="head"><h2>Stack</h2><p>The tools I use, and where I used them.</p></div>
        <div className="tools">
          {stack.map(g => (
            <div key={g.label}>
              <h3 className="sub">{g.label}</h3>
              <ul>{g.items.map(([name, icon, used]) => (
                <li key={name}>
                  <span className="logo">{twoTone.includes(icon) ? <><img className="on-light" src={`/logos/${icon}.svg`} alt="" loading="lazy" width="28" height="28" /><img className="on-dark" src={`/logos/${icon}-dark.svg`} alt="" loading="lazy" width="28" height="28" /></> : <img src={`/logos/${icon}.svg`} alt="" loading="lazy" width="28" height="28" />}</span>
                  <span><b>{name}</b><small>{used}</small></span>
                </li>
              ))}</ul>
            </div>
          ))}
        </div>
        <p className="also"><b>Also used:</b> {alsoUsed.join(', ')}.</p>
      </div>
    </section>
  );
}

export function Certificates() {
  const [open, setOpen] = useState(null), ref = useRef(null), [top, ...rest] = certificates, c = certificates[open ?? 0];
  useEffect(() => { if (open !== null && !ref.current.open) ref.current.showModal(); }, [open]);
  const close = () => { ref.current.close(); setOpen(null); };
  return (
    <section id="certificates" className="sec">
      <div className="wrap">
        <div className="head"><h2>Certificates</h2><p>Twelve in all. Open one to see it full size.</p></div>
        <div className="certs">
          <button className="finalist" type="button" onClick={() => setOpen(0)}>
            <img src={top.img} alt="" loading="lazy" decoding="async" />
            <span><b>{top.title}</b><small>{top.issuer}, {top.date}</small><span>{top.desc}</span></span>
          </button>
          <ul>{rest.map((x, i) => (
            <li key={x.title}>
              <button type="button" onClick={() => setOpen(i + 1)}><b>{x.title}</b><small>{x.issuer.replace(' · ', ', ')}, {x.date}</small></button>
              {x.verify && <a href={x.verify} target="_blank" rel="noopener noreferrer" aria-label={`Verify ${x.title}`}>Verify <Icon n="out" /></a>}
            </li>
          ))}</ul>
        </div>
      </div>
      <dialog ref={ref} className="viewer" aria-label={c.title} onClose={() => setOpen(null)} onClick={e => { if (e.target === ref.current) close(); }}>
        {open !== null && <figure><img src={c.img} alt={`${c.title} certificate from ${c.issuer}`} /><figcaption><span><b>{c.title}</b>{c.issuer}, {c.date}{c.cid ? `. ID ${c.cid}` : ''}</span><button className="round" type="button" onClick={close} aria-label="Close"><Icon n="close" /></button></figcaption></figure>}
      </dialog>
    </section>
  );
}

const MAIL = 'sobaniftikhar1098@gmail.com';
export function Contact() {
  const [f, setF] = useState({ name: '', mail: '', msg: '' });
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const href = `mailto:${MAIL}?subject=${encodeURIComponent(f.name ? `Message from ${f.name}` : 'Hello Soban')}&body=${encodeURIComponent([f.msg, f.name, f.mail].filter(Boolean).join('\n\n'))}`;
  return (
    <section id="contact" className="sec contact">
      <div className="wrap ct">
        <div>
          <h2>Have something to build?</h2>
          <p>I'm open to full-time roles and contract work. Tell me about it and I'll get back to you.</p>
          <ul className="reach">
            <li><small>Email</small><a href={`mailto:${MAIL}`}>{MAIL}</a></li>
            <li><small>Phone</small><a href="tel:+923194941098">+92 319 4941098</a></li>
            <li><small>LinkedIn</small><a href="https://linkedin.com/in/soban-iftikhar1" target="_blank" rel="noopener noreferrer">soban-iftikhar1 <Icon n="out" /></a></li>
            <li><small>GitHub</small><a href="https://github.com/soban-iftikhar" target="_blank" rel="noopener noreferrer">soban-iftikhar <Icon n="out" /></a></li>
          </ul>
        </div>
        <div className="form">
          <label>Your name<input type="text" autoComplete="name" value={f.name} onChange={set('name')} /></label>
          <label>Your email<input type="email" autoComplete="email" value={f.mail} onChange={set('mail')} /></label>
          <label>What are you building?<textarea rows="4" value={f.msg} onChange={set('msg')} /></label>
          <a className="btn main" href={href}>Write the email <Icon n="next" /></a>
          <small>Opens your email app with the message filled in.</small>
        </div>
      </div>
      <footer className="wrap foot"><span>© 2026 Muhammad Soban</span><a href="#top">Back to top</a></footer>
    </section>
  );
}
