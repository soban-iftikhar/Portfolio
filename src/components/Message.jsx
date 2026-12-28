import { useEffect, useRef, useState } from 'react';
import Icon from './Icon.jsx';
import { MAIL } from '../data/index.js';

/* The message form. It has no server: it fills in an email for the visitor to send. */
export function MessageForm({ subject, start = '', ask = 'What are you building?' }) {
  const [f, setF] = useState({ name: '', mail: '', msg: start });
  const set = k => e => setF({ ...f, [k]: e.target.value });
  const title = subject || (f.name ? `Message from ${f.name}` : 'Hello Soban');
  const href = `mailto:${MAIL}?subject=${encodeURIComponent(title)}&body=${encodeURIComponent([f.msg, f.name, f.mail].filter(Boolean).join('\n\n'))}`;
  return (
    <div className="form">
      <label>Your name<input type="text" autoComplete="name" value={f.name} onChange={set('name')} /></label>
      <label>Your email<input type="email" autoComplete="email" value={f.mail} onChange={set('mail')} /></label>
      <label>{ask}<textarea rows="4" value={f.msg} onChange={set('msg')} /></label>
      <a className="btn main" href={href}>Write the email <Icon n="next" /></a>
      <small>Opens your email app with the message filled in.</small>
    </div>
  );
}

/* Asks about one project on top of its details, so closing it returns to the same place. */
export function Walkthrough({ name, close }) {
  const ref = useRef(null);
  useEffect(() => { const d = ref.current; d.showModal(); return () => d.close(); }, []);
  return (
    <dialog ref={ref} className="walk" aria-labelledby="ask-h" onClose={close} onClick={e => { if (e.target === ref.current) close(); }}>
      <div className="walk-in">
        <header><h2 id="ask-h">See {name} in action</h2><button className="round" type="button" onClick={close} aria-label="Close"><Icon n="close" /></button></header>
        <p>I'll walk you through how it works. You can also write to <a href={`mailto:${MAIL}`}>{MAIL}</a>.</p>
        <MessageForm subject={`Walkthrough of ${name}`} start={`Hi Soban, I'd like a walkthrough of ${name}.`} ask="Your message" />
      </div>
    </dialog>
  );
}
