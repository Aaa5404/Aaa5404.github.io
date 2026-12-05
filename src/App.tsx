import { useEffect, useState } from "react";
import type { PointerEvent } from "react";
import { contact, education, experience, labs, profile, projects, skills } from "./data";
import type { Entry } from "./data";
import ParticleField from "./effects/ParticleField";
import ScrambleText from "./effects/ScrambleText";
import ScrollProgress from "./effects/ScrollProgress";
import { useScrollReveal } from "./effects/useScrollReveal";
import SoundToggle from "./effects/SoundToggle";
import { useClickSounds } from "./effects/sound";
const SECTIONS = ["Experience", "Projects", "Labs", "Skills", "Education", "Contact"];

function Tags({ items }: { items: string[] }) {
  return (
    <>
      {items.map((t) => (
        <span className="tag" key={t}>
          {t}
        </span>
      ))}
    </>
  );
}

function spotlight(e: PointerEvent<HTMLElement>) {
  const r = e.currentTarget.getBoundingClientRect();
  e.currentTarget.style.setProperty("--mx", `${e.clientX - r.left}px`);
  e.currentTarget.style.setProperty("--my", `${e.clientY - r.top}px`);
}

function Card({ entry }: { entry: Entry }) {
  return (
    <article className={entry.wide ? "card wide" : "card"} onPointerMove={spotlight}>
      <div>
        <h3>{entry.title}</h3>
        {entry.subtitle && <p className="sub">{entry.subtitle}</p>}
      </div>
      {entry.metric && (
        <div className="metric">
          <strong>{entry.metric.value}</strong> {entry.metric.label}
        </div>
      )}
      <ul className="points">
        {entry.points.map((p) => (
          <li key={p}>{p}</li>
        ))}
      </ul>
      {entry.link && (
        <a href={entry.link.href} target="_blank" rel="noreferrer">
          {entry.link.label}
        </a>
      )}
      <div className="tags">
        <Tags items={entry.tags} />
      </div>
    </article>
  );
}
function usePerPage() {
  const query = "(max-width: 720px)";
  const [narrow, setNarrow] = useState(() => window.matchMedia(query).matches);
  useEffect(() => {
    const mq = window.matchMedia(query);
    const onChange = () => setNarrow(mq.matches);
    mq.addEventListener("change", onChange);
    return () => mq.removeEventListener("change", onChange);
  }, []);
  return narrow ? 1 : 2; // 2 cards per page on desktop, 1 on phones
}
function NavArrow({ dir }: { dir: "left" | "right" }) {
  return (
    <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true" className="nav-icon">
      <path
        d={dir === "left" ? "M20 12H5M11 5l-7 7 7 7" : "M4 12h15M13 5l7 7-7 7"}
        fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"
      />
    </svg>
  );
}

function Pager({ title, hint, items }: { title: string; hint: string; items: Entry[] }) {
  const perPage = usePerPage();
  const [start, setStart] = useState(0);
  const first = Math.min(start, Math.max(0, items.length - 1));
  const visible = items.slice(first, first + perPage);
  const canPrev = first > 0;
  const canNext = first + perPage < items.length;
  const pages = Math.ceil(items.length / perPage);
  const page = Math.floor(first / perPage);
  const last = Math.min(first + perPage, items.length);
  const label = perPage === 1 ? `${first + 1} of ${items.length}` : `${first + 1}–${last} of ${items.length}`;
  const prev = () => setStart(Math.max(0, first - perPage));
  const next = () => setStart(first + perPage);

  return (
    <>
      <div className="section-head">
        <h2>
          {title} <span className="hint">{hint}</span>
        </h2>
        <div className="pager-meta">
          <span className="pager-count" aria-live="polite">{label}</span>
          <div className="pager-dots">
            {Array.from({ length: pages }, (_, i) => (
              <button
                key={i}
                type="button"
                className={i === page ? "dot on" : "dot"}
                aria-label={`Go to page ${i + 1}`}
                aria-current={i === page}
                onClick={() => setStart(i * perPage)}
              />
            ))}
          </div>
        </div>
      </div>
      <div className="pager-stage">
        <button className="nav-btn prev" type="button" disabled={!canPrev} onClick={prev} aria-label={`Previous ${title.toLowerCase()}`}>
          <NavArrow dir="left" />
        </button>
        <div className="grid pager-grid" key={first}>
          {visible.map((e) => (
            <Card entry={{ ...e, wide: false }} key={e.title} />
          ))}
        </div>
        <button className="nav-btn next" type="button" disabled={!canNext} onClick={next} aria-label={`Next ${title.toLowerCase()}`}>
          <NavArrow dir="right" />
        </button>
      </div>
    </>
  );
}
function DacTrace() {
  return (
    <figure className="trace">
      <svg viewBox="0 0 340 100" role="img" aria-label="Staircase output of a 3-bit digital to analog converter">
        {[10, 40, 70].map((y) => (
          <line key={y} className="gridline" x1="10" y1={y} x2="330" y2={y} />
        ))}
        {[10, 90, 170, 250, 330].map((x) => (
          <line key={x} className="gridline" x1={x} y1="10" x2={x} y2="90" />
        ))}
        <path
          className="wave"
          d="M10 80 H50 V70.7 H90 V61.4 H130 V52.1 H170 V42.9 H210 V33.6 H250 V24.3 H290 V15 H330"
        />
      </svg>
      <figcaption>3-bit DAC output, 0 to 5 V (Electronic Circuit Design Labs)</figcaption>
    </figure>
  );
}



export default function App() {
  useScrollReveal(".wrap > section");
  useClickSounds();
  return (
    <div className="wrap">
      <ParticleField />
      <ScrollProgress />
      <nav aria-label="Sections">
        <span className="brand">~/portfolio</span>
        <div className="links">
          {SECTIONS.map((s) => (
            <a key={s} href={`#${s.toLowerCase()}`}>
              {s}
            </a>
          ))}
                    
          <SoundToggle />
        
        </div>
      </nav>

      <header className="hero">
        <div>
          <p className="eyebrow">
            {profile.program} · {profile.school}
          </p>
          <h1>
            <ScrambleText text={profile.name} />
          </h1>
          <p className="lede">{profile.tagline}</p>
          <div className="hero-meta">
            {profile.pills.map((p, i) => (
              <span key={p} className={i === 0 ? "pill on" : "pill"}>
                {p}
              </span>
            ))}
          </div>
        </div>
        <DacTrace />
      </header>

      <section id="experience">
        <h2>Experience</h2>
        <div className="roles">
          {experience.map((r) => (
            <article className="role card" key={r.title + r.dates}>
              <div className="when">{r.dates}</div>
              <div>
                <h3>{r.title}</h3>
                <div className="org">{r.org}</div>
                <ul className="points">
                  {r.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </div>
      </section>

      <section id="projects">
  <Pager title="Projects" hint="personal and team builds" items={projects} />
</section>

      <section id="labs">
        <h2>
          Labs <span className="hint">McMaster University coursework</span>
        </h2>
        <div className="grid">
          {labs.map((l) => (
            <Card entry={l} key={l.title} />
          ))}
        </div>
      </section>

      <section id="skills">
        <h2>Skills</h2>
        <dl className="skills">
          {skills.map((s) => (
            <div className="skill-row card" key={s.group}>
              <dt>{s.group}</dt>
              <dd>
                <Tags items={s.items} />
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <section id="education">
        <h2>Education</h2>
        <div className="card">
        <div className="school">
          <div>
            <h3>{education.school}</h3>
            <p>{education.degree}</p>
            <p>{education.detail}</p>
          </div>
          <div className="gpa">{education.gpa}</div>
        </div>
        <div className="course-list">
          <Tags items={education.courses} />
        </div>
        </div>
      </section>

        <section id="contact">
        <h2>Contact</h2>
        <dl className="contact card">
          {/*
          <dt>Email</dt>
          
          <dd>
            <CopyEmail email={contact.email} />
          </dd>
          */}
          <dt>GitHub</dt>
          <dd>
            <a href={contact.github.href} target="_blank" rel="noreferrer">
              {contact.github.label}
            </a>
          </dd>
          <dt>LinkedIn</dt>
          <dd>
            <a href={contact.linkedin.href} target="_blank" rel="noreferrer">
              {contact.linkedin.label}
            </a>
          </dd>
        </dl>
      </section>
      <footer>Last updated November 2026.</footer>
    </div>
  );
}
