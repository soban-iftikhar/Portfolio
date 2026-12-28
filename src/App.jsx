import { useEffect } from 'react';
import Cursor from './components/Cursor.jsx';
import Nav from './components/Nav.jsx';
import Hero from './components/Hero.jsx';
import Projects from './components/Projects.jsx';
import { About, Certificates, Contact, Experience, Stack } from './components/Sections.jsx';

export default function App() {
  // The page is drawn after the browser looks for #section, so go there once it exists.
  useEffect(() => { if (location.hash.length > 1) document.getElementById(location.hash.slice(1))?.scrollIntoView({ behavior: 'instant' }); }, []);
  return (
    <>
      <a className="skip" href="#projects">Skip to projects</a>
      <Nav />
      <main><Hero /><Projects /><About /><Experience /><Stack /><Certificates /><Contact /></main>
      <Cursor />
    </>
  );
}
