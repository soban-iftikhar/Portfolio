import { memo } from 'react';
import { useInView } from '../lib/hooks.js';

/* Draws one system. It assembles the first time it is seen, and only moves while it is on screen. */
const Drawing = memo(({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />);
Drawing.displayName = 'Drawing';

export default function Scene({ data, step = 0, label, live }) {
  const [ref, seen] = useInView('0px');
  const on = live ?? seen;
  return (
    <div className="scene" ref={ref} data-step={step || undefined} data-live={on ? '' : undefined} style={{ aspectRatio: data.ratio, '--ratio': data.ratio }} role="img" aria-label={label}>
      <svg viewBox={data.vb} aria-hidden="true"><Drawing svg={data.svg} /></svg>
      {data.labels.map(l => (
        <span key={l.t} className={`tag ${l.under ? 'under' : ''} ${l.s.map(n => 's' + n).join(' ')}`} style={{ left: l.x + '%', top: l.y + '%' }} aria-hidden="true">{l.t}</span>
      ))}
    </div>
  );
}
