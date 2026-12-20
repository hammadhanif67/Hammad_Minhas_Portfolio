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

function Hero() {
  const reduce = useReducedMotion();
  const halo = useRef<HTMLDivElement>(null);
  return (
    <header
      className="hero" aria-label="Introduction"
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
      <div className="strand" />
      <svg
        className="spark"
        aria-hidden="true"
        viewBox="0 0 1585 992"
        preserveAspectRatio="none"
      >
        <path d="M0 466 Q170 300 287 328 C510 380 736 605 912 503 S1230 398 1350 25" />
        <path d="M0 688 Q360 318 746 537 T1295 284" />
        <path d="M460 992 Q703 527 905 620 T1370 0" />
      </svg>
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

const work = [3, 2, 1, 0, 4, 6, 5, 7].map((i) => projects[i]);
function Work() {
  const [list, setList] = useState(false);
  return (
    <section id="projects">
      <div className="heading">
        <h2>
          Selected work<sup>08</sup>
        </h2>
        <button onClick={() => setList(!list)} className="ghost">
          {list ? 'Gallery' : 'List'} <Icon name={list ? 'layers' : 'menu'} />
        </button>
      </div>
      <div className={list ? 'list' : 'gallery'}>
        {work.map((p, i) => (
          <article key={p.id} id={p.id}>
            <a className="screen" href={p.links[0]?.href ?? p.image.src}>
              <img {...p.image} loading="lazy" />
              <span>
                <Icon name="arrow-ur" />
              </span>
            </a>
            <div className="info">
              <small>
                0{i + 1}　/　{p.meta}
              </small>
              <h3>{p.title}</h3>
              <p>{p.tagline}</p>
              <div className="chips">
                {p.stack.map((s) => (
                  <span key={s}>{s}</span>
                ))}
              </div>
            </div>
            <div className="links">
              {p.links.length ? (
                p.links.map((l) => (
                  <a key={l.href} href={l.href}>
                    {l.label} <Icon name="arrow-ur" />
                  </a>
                ))
              ) : (
                <a href={p.image.src}>
                  View screenshot <Icon name="arrow-ur" />
                </a>
              )}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
function Profile() {
  return (
    <>
      <section id="about" className="two">
        <img
          className="monogram"
          src="/hm.webp"
          width="960"
          height="960"
          alt=""
          loading="lazy"
        />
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
            I like following a feature from the first sketch to the last
            interaction. On CampusFind, that meant thinking through how someone
            reports a lost item, proves it’s theirs and gets it back.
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
function Process() {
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
        <div key={step}>
          <Icon name={processSteps[step].icon} />
          <h3>{processSteps[step].title}</h3>
          <p>{processSteps[step].body}</p>
        </div>
      </div>
    </section>
  );
}
function Contact() {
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
      <Hero />
      <main>
        <Work />
        <Profile />
        <Process />
        <Contact />
      </main>
    </>
  );
}
