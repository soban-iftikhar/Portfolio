import React from 'react';

/* Experience section. `v` is the view model built in App.renderVals(). */
export default function Experience({ v }) {
  const {  } = v;
  return (
    <>
      <section id="experience" className="sec">
        <div className="wrap xp">
          <div className="xp-side rv">
            <p className="label"><svg className="px pi pi-bag" viewBox="0 0 8 7" aria-hidden="true"><path fill="currentColor" d="M3 0h2v1h-2zM2 1h1v1h-1zM5 1h1v1h-1zM0 2h8v5h-8z"></path><path fill="var(--bg)" d="M0 4h8v1h-8z"></path><path fill="var(--acc2)" d="M3 4h2v1h-2z"></path></svg>Experience</p>
            <h2 className="h2">Where I've <em>worked</em> &amp; studied.</h2>
            <p className="sub">Full-stack engineering at Decimal Solutions, building MERN, Spring Boot and Next.js products with AI-driven features.</p>
            <div className="xp-now">
              <svg className="px" viewBox="0 0 16 16" aria-hidden="true"><path fill="#17171C" d="M5 0h6v1h-6zM3 1h3v1h-3zM7 1h6v1h-6zM2 2h12v1h-12zM2 3h13v1h-13zM2 4h2v1h-2zM12 4h2v1h-2zM2 5h1v1h-1zM13 5h1v1h-1zM2 6h1v1h-1zM4 6h3v1h-3zM9 6h3v1h-3zM13 6h1v1h-1z"></path><path fill="#C68B66" d="M4 4h8v1h-8zM3 5h10v1h-10zM3 6h1v1h-1zM7 6h2v1h-2zM12 6h1v1h-1zM3 7h1v1h-1zM7 7h2v1h-2zM12 7h1v1h-1zM3 8h4v1h-4zM8 8h5v1h-5zM3 9h4v1h-4zM9 9h4v1h-4zM3 10h1v1h-1zM12 10h1v1h-1z"></path><path fill="#A56E4D" d="M2 7h1v1h-1zM13 7h1v1h-1zM7 8h1v1h-1zM7 9h2v1h-2z"></path><path fill="#F2EFEA" d="M4 7h3v1h-3zM9 7h3v1h-3z"></path><path className="pupil" fill="#111" d="M5 7h1v1h-1zM10 7h1v1h-1z"></path><path className="lid" fill="#C68B66" d="M4 7h3v1h-3zM9 7h3v1h-3z"></path><path fill="#2A1F1C" d="M4 10h8v1h-8zM3 11h3v1h-3zM10 11h3v1h-3zM4 12h8v1h-8z"></path><path fill="#6E2F2A" d="M6 11h4v1h-4z"></path><path fill="#232733" d="M4 13h1v1h-1zM11 13h1v1h-1zM2 14h3v1h-3zM11 14h3v1h-3zM1 15h4v1h-4zM11 15h4v1h-4z"></path><path fill="#E9E7E2" d="M5 13h2v1h-2zM9 13h2v1h-2zM6 14h1v1h-1zM9 14h1v1h-1zM6 15h1v1h-1zM9 15h1v1h-1z"></path><path fill="#7B1E2C" d="M7 13h2v1h-2zM7 14h2v1h-2zM7 15h2v1h-2z"></path></svg>
              <div><small>Currently building</small><b>LEADS, an AI real estate platform</b></div>
            </div>
          </div>

          <div className="tl">
            <span className="tl-fill" aria-hidden="true"></span>
            <div className="tl-item rv">
              <span className="tl-dot" aria-hidden="true"></span>
              <article className="tl-card">
                <div className="tl-top"><span className="tl-type">Work</span><span className="tl-date">Sep 2026 - Present</span></div>
                <h3 className="tl-role">Software Engineer (Part-Time)</h3>
                <p className="tl-co">Decimal Solutions · Islamabad</p>
                <ul className="tl-pts">
                  <li>Build and ship full-stack products across the MERN stack, Java Spring Boot and Next.js.</li>
                  <li>Contribute to products such as DABS and AI-driven real estate platforms, adding machine learning lead scoring, NLP-based buyer intent detection and automated scraping pipelines.</li>
                </ul>
                <div className="chips"><span className="chip">MERN Stack</span><span className="chip">Java · Spring Boot</span><span className="chip">Next.js</span><span className="chip">Python · FastAPI</span></div>
              </article>
            </div>
            <div className="tl-item rv">
              <span className="tl-dot" aria-hidden="true"></span>
              <article className="tl-card">
                <div className="tl-top"><span className="tl-type">Work</span><span className="tl-date">Jul 2025 - Sep 2025</span></div>
                <h3 className="tl-role">Full-Stack Developer Intern</h3>
                <p className="tl-co">Decimal Solutions · Islamabad</p>
                <ul className="tl-pts">
                  <li>Built and deployed full-stack web applications using the MERN stack, focusing on scalable system architecture and clean code.</li>
                  <li>Designed RESTful APIs and integrated them with responsive React frontends to ensure smooth data flow and system performance.</li>
                  <li>Ran real-time debugging and managed professional version control workflows under senior mentorship to deliver reliable software.</li>
                  <li>Worked on end-to-end development tasks, prioritizing long-term maintainability and performance optimization.</li>
                </ul>
                <div className="chips"><span className="chip">MERN Stack</span><span className="chip">REST APIs</span><span className="chip">Git</span></div>
              </article>
            </div>
            <div className="tl-item rv">
              <span className="tl-dot edu" aria-hidden="true"></span>
              <article className="tl-card">
                <div className="tl-top"><span className="tl-type edu">Education</span><span className="tl-date">Sep 2023 - Jun 2027</span></div>
                <h3 className="tl-role">BS Software Engineering</h3>
                <p className="tl-co">COMSATS University Islamabad</p>
              </article>
            </div>
            <div className="tl-item rv">
              <span className="tl-dot edu" aria-hidden="true"></span>
              <div className="tl-mini">
                <article className="tl-card">
                  <div className="tl-top"><span className="tl-type edu">Education</span><span className="tl-date">2021 - 2023</span></div>
                  <h3 className="tl-role" style={{ fontSize: "22px" }}>FSc Pre-Engineering</h3>
                  <p className="tl-co">Iman College, Sohal, Faisalabad</p>
                </article>
                <article className="tl-card">
                  <div className="tl-top"><span className="tl-type edu">Education</span><span className="tl-date">2019 - 2021</span></div>
                  <h3 className="tl-role" style={{ fontSize: "22px" }}>Matriculation</h3>
                  <p className="tl-co">Iman Public Higher Secondary School, Faisalabad</p>
                </article>
              </div>
            </div>
          </div>
        </div>
      </section>

  
    </>
  );
}
