import React from 'react';
import Scene from './Scenes.jsx';

/* Projects section. `v` is the view model built in App.renderVals(). */
export default function Projects({ v }) {
  const { dragEnd, dragMove, dragStart, onTrackScroll, pjKey, pjNext, pjNum, pjPrev, projects, setPj, setTrack } = v;
  return (
    <>
      <section id="projects" className="sec" ref={setPj} style={{ backgroundColor: "var(--bg2)" }}>
        <div className="wrap">
          <div className="sec-head rv rv-shift">
            <div>
              <p className="label"><svg className="px pi" viewBox="0 0 8 8" aria-hidden="true"><path fill="currentColor" d="M0 0h8v6h-8zM3 6h2v1h-2zM2 7h4v1h-4z"></path><path fill="var(--bg)" d="M1 1h6v4h-6z"></path><path className="blink" fill="currentColor" d="M2 2h1v2h-1z"></path><path fill="var(--acc2)" d="M4 2h2v1h-2zM4 3h1v1h-1z"></path></svg>Projects</p>
              <h2 className="h2">Things I've <em>built.</em></h2>
            </div>
            <div>
              <p className="sub">AI platforms, real-time apps and a few games. Swipe or drag the row, use the arrows, or open a card for details.</p>
              <div className="pj-ctrl" style={{ marginTop: "22px" }}>
                <button className="icon-btn lg" type="button" onClick={pjPrev} aria-label="Previous project">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M19 12H5M11 6l-6 6 6 6"></path></svg>
                </button>
                <p className="pj-count" aria-live="polite"><b>{pjNum}</b>/ 09</p>
                <button className="icon-btn lg" type="button" onClick={pjNext} aria-label="Next project">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M5 12h14M13 6l6 6-6 6"></path></svg>
                </button>
              </div>
            </div>
          </div>
        </div>

        <div className="pj-zone rv rv-shift" onKeyDown={pjKey}>
          <div className="track" ref={setTrack} onScroll={onTrackScroll} onPointerDown={dragStart} onPointerMove={dragMove} onPointerUp={dragEnd} onPointerCancel={dragEnd} aria-label="Projects, scroll horizontally">
            {(projects).map((p, i_p) => (
    <React.Fragment key={i_p}>
              <article className={p.now ? 'pcard now' : 'pcard'}>
                <button className="pc-frame" type="button" onClick={p.open} aria-label={`Open ${p.name} details`}>
                  <span className="chrome" aria-hidden="true"><i></i><i></i><i></i><span>{p.url}</span></span>
                  <span className="view" style={{ display: "block" }}>
                    <Scene k={p.k} play={p.play} img={p.img} alt={p.alt} />
                  </span>
                  <span className="pc-open" aria-hidden="true">View details<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M7 17L17 7M8 7h9v9"></path></svg></span>
                </button>
                <div className="pc-body">
                  <div>
                  <p className="pc-meta"><b>{p.num}</b><span>{p.genre}</span></p>
                  <h3 className="pc-title">{p.name}</h3>
                  <p className="pc-log">{p.log}</p>
                  </div>
                  <div>
                  <div className="chips">
                    {(p.top).map((t, i_t) => (
    <React.Fragment key={i_t}><span className="chip">{t}</span></React.Fragment>
    ))}
                  </div>
                  <div className="pc-links">
                    {(p.live) ? (<>
                      <a href={p.live} target="_blank" rel="noopener noreferrer">Live demo<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
                    </>) : null}
                    {(p.github) ? (<>
                      <a href={p.github} target="_blank" rel="noopener noreferrer">Source<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M7 17L17 7M8 7h9v9"></path></svg></a>
                    </>) : null}
                  </div>
                  </div>
                </div>
              </article>
            </React.Fragment>
    ))}
          </div>
          <div className="wrap">
            <div className="pj-idx" role="group" aria-label="Jump to a project">
              {projects.map((p) => (
                <button key={p.num} type="button" className={p.now ? 'on' : ''} aria-current={p.now ? 'true' : undefined} onClick={p.go}><b>{p.num}</b><span>{p.name}</span></button>
              ))}
            </div>
            <div className="pj-foot">
              <span><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M8 9l-4 3 4 3M16 9l4 3-4 3M4 12h16"></path></svg>Drag, swipe or use ← →</span>
              <span>Some previews are UI mockups</span>
            </div>
          </div>
        </div>
      </section>

  
    </>
  );
}
