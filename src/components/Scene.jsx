import { memo } from 'react';
import { calm, useInView } from '../lib/hooks.js';

/* Draws one system. It assembles the first time it is seen, and only moves while it is on screen.
   With `onPick` its pieces can be clicked, which jumps to the step they belong to. */
const Drawing = memo(({ svg }) => <g dangerouslySetInnerHTML={{ __html: svg }} />);
Drawing.displayName = 'Drawing';

const tilt = e => {
  if (e.pointerType !== 'mouse' || calm()) return;
  const r = e.currentTarget.getBoundingClientRect(), s = e.currentTarget.style;
  s.setProperty('--ry', ((e.clientX - r.left) / r.width - .5) * 9 + 'deg');
  s.setProperty('--rx', (.5 - (e.clientY - r.top) / r.height) * 7 + 'deg');
};
const rest = e => { e.currentTarget.style.setProperty('--ry', '0deg'); e.currentTarget.style.setProperty('--rx', '0deg'); };

export default function Scene({ data, step = 0, label, live, onPick }) {
  const [ref, seen] = useInView('0px');
  const on = live ?? seen;
  const pick = onPick && (e => { const n = e.target.closest('[data-s]'); if (n) onPick(+n.dataset.s); });
  return (
    <div className={`scene ${onPick ? 'pick' : ''}`} ref={ref} data-step={step || undefined} data-live={on ? '' : undefined} style={{ aspectRatio: data.ratio, '--ratio': data.ratio }} role="img" aria-label={label} onClick={pick} onPointerMove={onPick && tilt} onPointerLeave={onPick && rest}>
      <div className="tilt">
        <svg viewBox={data.vb} aria-hidden="true"><Drawing svg={data.svg} /></svg>
        {data.labels.map(l => (
          <span key={l.t} className={`tag ${l.under ? 'under' : ''} ${l.s.map(n => 's' + n).join(' ')}`} style={{ left: l.x + '%', top: l.y + '%' }} aria-hidden="true">{l.t}</span>
        ))}
      </div>
    </div>
  );
}
