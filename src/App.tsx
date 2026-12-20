import Fibers from './Fibers';
import { useEffect, useRef, useState } from 'react';
import Magnet from './Magnet';
import { IconSprite } from './components/common/IconSprite';
import { Icon } from './components/common/Icon';
import {
  profile,
  socialLinks,
  mailLink,
  waLink,
  waMessages,
} from './data/site';
import { projects } from './data/projects';
import { skillGroups } from './data/skills';
import { processSteps } from './data/process';
import { faqEntries } from './data/faq';
import { useReducedMotion } from './hooks/useMediaQuery';
import './studio.css';

function Hero({ paused, toggle }: { paused: boolean; toggle: () => void }) {
  const reduce = useReducedMotion();
  const halo = useRef<HTMLDivElement>(null);
  return (
    <header
      className="hero"
      aria-label="Introduction"
      id="home"
      onPointerMove={(e) => {
        if (!reduce && e.pointerType === 'mouse' && halo.current) {
          const rect = e.currentTarget.getBoundingClientRect();
          halo.current.style.transform =
            'translate3d(' +
            (e.clientX - rect.left) +
            'px,' +
            (e.clientY - rect.top) +
            'px,0)';
          halo.current.style.opacity = '1';
        }
      }}
      onPointerLeave={() => {
        if (halo.current) halo.current.style.opacity = '0';
      }}
    >
      <Fibers paused={paused} />
      <div className="topbar">
        <a className="logo" href="#home">
          HM<sup>®</sup>
        </a>
        <nav>
          <a href="#projects">Work</a>
          <a href="#about">About</a>
          <a href="#contact">Contact</a>
        </nav>
        <a className="github" href={profile.github} aria-label="GitHub">
          <span>GitHub</span>
          <Icon name="github" />
          <Icon name="arrow-ur" />
        </a>
      </div>
      <h1 aria-label="Hammad Minhas">
        <span>Hammad</span> <span>Minhas</span>
      </h1>
      {!reduce && (
        <button
          className="playback"
          onClick={toggle}
          aria-label={paused ? 'Play animation' : 'Pause animation'}
        >
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path
              fill="currentColor"
              d={paused ? 'M3 2L14 8L3 14Z' : 'M3 2h3v12H3zM10 2h3v12h-3z'}
            />
          </svg>
        </button>
      )}
      <div className="halo" ref={halo} />
      <div className="identity">
        <p>
          Front-end Developer
          <br />
          React / TypeScript
        </p>
        <Magnet disabled={reduce} maxOffset={7}>
          <a className="btn" href="#projects">
            Explore work ↓
          </a>
        </Magnet>
      </div>
    </header>
  );
}

function Work() {
  const [index, select] = useState(0);
  const modal = useRef<HTMLDialogElement>(null);
  const origin = useRef<number | null>(null);
  const p = projects[index];
  const change = (dir: number) =>
    select((i) => (i + dir + projects.length) % projects.length);
  const amount = (n: number) => String(n).padStart(2, '0');
  return (
    <section
      id="projects"
      aria-label="Selected work"
      onKeyDown={(e) => {
        if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
          e.preventDefault();
          change(e.key === 'ArrowRight' ? 1 : -1);
        }
      }}
    >
      <div className="heading">
        <h2>Selected work</h2>
        <div className="paging">
          <span>
            {amount(index + 1)} / {amount(projects.length)}
          </span>
          <button aria-label="Previous project" onClick={() => change(-1)}>
            <Icon name="left" />
          </button>
          <button aria-label="Next project" onClick={() => change(1)}>
            <Icon name="right" />
          </button>
        </div>
      </div>
      <div className="exhibit" data-project={p.id}>
        <div className="index" aria-label="Choose a project" role="group">
          {projects.map((item, i) => (
            <button
              key={item.id}
              aria-pressed={index === i}
              onClick={() => select(i)}
            >
              <span>{amount(i + 1)}</span>
              <img
                src={item.image.src}
                alt=""
                width="1440"
                height="850"
                loading="lazy"
              />
              <strong>{item.title}</strong>
              <Icon name="right" />
            </button>
          ))}
        </div>
        <div className="feature">
          <button
            className="preview"
            aria-label={'Enlarge ' + new URL(p.links[0].href).hostname}
            onClick={() => modal.current?.showModal()}
            onTouchStart={(e) => (origin.current = e.touches[0].clientX)}
            onTouchCancel={() => (origin.current = null)}
            onTouchEnd={(e) => {
              const dx =
                e.changedTouches[0].clientX -
                (origin.current ?? e.changedTouches[0].clientX);
              origin.current = null;
              if (Math.abs(dx) > 45) change(dx < 0 ? 1 : -1);
            }}
          >
            <span className="frame">
              <span className="address">
                <i />
                {new URL(p.links[0].href).hostname}
                <Icon name="external" />
              </span>
              <img key={p.id} {...p.image} loading="lazy" draggable={false} />
            </span>
          </button>
          <div className="description" aria-live="polite">
            <div key={p.id}>
              <small>{p.meta}</small>
              <h3>{p.title}</h3>
              <p>{p.tagline}</p>
            </div>
            <a
              href={p.links[0].href}
              className="btn"
              aria-label={'Visit site for ' + p.title}
            >
              Visit site <Icon name="arrow-ur" />
            </a>
          </div>
        </div>
      </div>
      <dialog
        ref={modal}
        aria-label={p.title + ' preview'}
        onClick={(e) => {
          if (e.target === e.currentTarget) modal.current?.close();
        }}
      >
        <div>
          <strong>{p.title}</strong>
          <button
            aria-label="Close preview"
            onClick={() => modal.current?.close()}
          >
            <Icon name="x" />
          </button>
        </div>
        <img {...p.image} loading="lazy" />
      </dialog>
    </section>
  );
}
function Profile({ paused }: { paused: boolean }) {
  return (
    <>
      <section id="about" className="two">
        <div
          className="monogram"
          style={{ animationPlayState: paused ? 'paused' : 'running' }}
          aria-hidden="true"
        >
          HM
        </div>
        <div>
          <small>About me</small>
          <h2>
            Hammad
            <br />
            Minhas
          </h2>
          <p className="lead">
            I’m a front-end developer in Faisalabad, Pakistan, studying software
            engineering at Government College University Faisalabad (2024–2028).
          </p>
          <p>
            I built Opframe to make assembly language easier to follow. As you
            step through an instruction, you can watch the registers, memory and
            stack change together.
          </p>
          <div className="links">
            <a href={profile.linkedin}>
              LinkedIn <Icon name="arrow-ur" />
            </a>
            <a href="#skills">Explore skills ↓</a>
          </div>
        </div>
      </section>
      <section id="skills">
        <h2>Skills & tools</h2>
        <div className="skills">
          {skillGroups.map((g) => (
            <div key={g.id}>
              <Icon name={g.icon} />
              <h3>{g.title}</h3>
              <p>{g.chips.join('  ·  ')}</p>
            </div>
          ))}
        </div>
      </section>
    </>
  );
}
function Process({ paused }: { paused: boolean }) {
  const [step, select] = useState(0);
  return (
    <section id="process" className="two">
      <div>
        <h2>How I work</h2>
        <div className="steps">
          {processSteps.map((s, i) => (
            <button
              key={s.n}
              aria-pressed={i === step}
              onClick={() => select(i)}
              aria-controls="stage"
            >
              <small>{s.n}</small>
              {s.title}
              <Icon name="right" />
            </button>
          ))}
        </div>
      </div>
      <div id="stage" aria-live="polite">
        <Fibers paused={paused} variant={step + 1} />
        <div key={step}>
          <Icon name={processSteps[step].icon} />
          <h3>{processSteps[step].title}</h3>
          <p>{processSteps[step].body}</p>
        </div>
      </div>
    </section>
  );
}
function Contact({ paused }: { paused: boolean }) {
  const reduce = useReducedMotion();
  return (
    <>
      <section className="two" id="faq">
        <h2>FAQ</h2>
        <div>
          {faqEntries.map((f) => (
            <details key={f.id}>
              <summary>{f.question}</summary>
              <p>{f.answer}</p>
            </details>
          ))}
        </div>
      </section>
      <section id="contact">
        <Fibers paused={paused} variant={5} />
        <small>Contact</small>
        <h2>Let’s talk</h2>
        <div className="actions">
          <Magnet disabled={reduce} maxOffset={5}>
            <a className="btn" href={mailLink}>
              {profile.email} <Icon name="arrow-ur" />
            </a>
          </Magnet>
          <a className="ghost" href={waLink(waMessages.project)}>
            WhatsApp <Icon name="chat" />
          </a>
        </div>
      </section>
      <footer>
        <div className="links">
          {socialLinks.map((l) => (
            <a key={l.label} href={l.href}>
              <Icon name={l.icon} />
              {l.label}
            </a>
          ))}
        </div>
        <a href="#home">Back to top ↑</a>
      </footer>
    </>
  );
}
export default function App() {
  const [paused, setPaused] = useState(false);
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((items) =>
      items.forEach((item) => {
        if (item.isIntersecting) {
          item.target.animate(
            [
              { opacity: 0.35, transform: 'translateY(26px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 620, easing: 'cubic-bezier(.2,.8,.2,1)' },
          );
          observer.unobserve(item.target);
        }
      }),
    );
    document
      .querySelectorAll('article,section h2,.skills>div,.monogram')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduce]);
  return (
    <>
      <IconSprite />
      <a className="skip" href="#projects">
        Skip to work
      </a>
      <Hero paused={paused} toggle={() => setPaused(!paused)} />
      <main>
        <Work />
        <Profile paused={paused} />
        <Process paused={paused} />
        <Contact paused={paused} />
      </main>
    </>
  );
}
