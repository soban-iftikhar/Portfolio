import Icon from './Icon.jsx';
import { campus } from '../lib/scenes.js';
import { useInView } from '../lib/hooks.js';

export default function Hero() {
  const [ref, on] = useInView();
  return (
    <section id="top" className="hero" ref={ref} data-live={on ? '' : undefined}>
      <div className="wrap hero-in">
        <div className="hero-tx">
          <h1>I design systems and build them end to end.</h1>
          <p>I'm Muhammad Soban, a full-stack developer in Islamabad. I work mostly in Java with Spring Boot, the MERN stack and Python, from the database to the interface.</p>
          <div className="row">
            <a className="btn main" href="#projects">See the projects <Icon n="next" /></a>
            <a className="btn" href="#contact">Get in touch</a>
          </div>
          <p className="open">Software Engineer at Decimal Solutions. Open to full-time roles and contract work.</p>
        </div>
        <div className="map scene" data-live={on ? '' : undefined} style={{ aspectRatio: campus.ratio }}>
          <svg viewBox={campus.vb} aria-hidden="true">
            <g dangerouslySetInnerHTML={{ __html: campus.roads }} />
            {campus.items.map((q, i) => <a key={q.k} href={'#' + q.k} tabIndex={-1} className="plot nd" style={{ '--i': i * 1.5 }}><g dangerouslySetInnerHTML={{ __html: q.svg }} /></a>)}
          </svg>
          {campus.items.map(q => <a key={q.k} className="tag under" href={'#' + q.k} style={{ left: q.x + '%', top: q.y + '%' }}>{q.name}</a>)}
        </div>
      </div>
    </section>
  );
}
