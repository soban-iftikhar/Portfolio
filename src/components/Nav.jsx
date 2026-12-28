import { useState } from 'react';
import { flushSync } from 'react-dom';
import Icon from './Icon.jsx';
import { calm, useSection } from '../lib/hooks.js';

const links = [['projects', 'Projects'], ['about', 'About'], ['experience', 'Experience'], ['stack', 'Stack'], ['certificates', 'Certificates'], ['contact', 'Contact']];
const ids = ['top', ...links.map(l => l[0])];

export default function Nav() {
  const cur = useSection(ids), [open, setOpen] = useState(false);
  const [theme, setTheme] = useState(() => document.documentElement.dataset.theme);
  const flip = () => {
    const next = theme === 'dark' ? 'light' : 'dark';
    const apply = () => { document.documentElement.dataset.theme = next; flushSync(() => setTheme(next)); };
    try { localStorage.setItem('theme', next); } catch { /* storage is blocked */ }
    if (document.startViewTransition && !calm()) document.startViewTransition(apply); else apply();
  };
  return (
    <header className={`nav ${open ? 'open' : ''}`}>
      <div className="wrap nav-in">
        <a className="me" href="#top" onClick={() => setOpen(false)}>Muhammad Soban</a>
        <nav aria-label="Sections" id="menu">
          {links.map(([id, t]) => <a key={id} href={'#' + id} aria-current={cur === id ? 'true' : undefined} onClick={() => setOpen(false)}>{t}</a>)}
        </nav>
        <a className="btn sm" href="/Muhammad-Soban-Resume.pdf" target="_blank" rel="noopener noreferrer">Resume <Icon n="out" /></a>
        <button className="round" type="button" onClick={flip} aria-label={`Switch to ${theme === 'dark' ? 'light' : 'dark'} theme`}><Icon n={theme === 'dark' ? 'sun' : 'moon'} /></button>
        <button className="round burger" type="button" onClick={() => setOpen(!open)} aria-expanded={open} aria-controls="menu" aria-label={open ? 'Close menu' : 'Open menu'}><Icon n={open ? 'close' : 'menu'} /></button>
      </div>
    </header>
  );
}
