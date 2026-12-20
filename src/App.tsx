import { useEffect, useRef, useState } from 'react';
import Magnet from './Magnet';
import Knot from './Knot';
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
import { facts } from './data/about';
import { useReducedMotion } from './hooks/useMediaQuery';
import './studio.css';

const links = ['Projects', 'About', 'Skills', 'Process', 'FAQ'];
function Header() {
  const [open, toggle] = useState(false);
  const menu = useRef<HTMLButtonElement>(null);
  return (
    <header
      onKeyDown={(e) => {
        if (e.key === 'Escape') {
          toggle(false);
          menu.current?.focus();
        }
      }}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget)) toggle(false);
      }}
    >
      <div className="wrap bar">
        <a
          className="logo"
          aria-label="HM. Hammad Minhas home"
          href="#home"
          onClick={() => toggle(false)}
        >
          HM<span>.</span>
        </a>
        <button
          className="toggle"
          ref={menu}
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? 'Close ×' : 'Menu +'}
        </button>
        <nav id="nav" className={open ? 'open' : ''}>
          {links.map((l) => (
            <a
              key={l}
              href={'#' + l.toLowerCase()}
              onClick={() => toggle(false)}
            >
              {l}
            </a>
          ))}
        </nav>
        <a className="pill" href="#contact" onClick={() => toggle(false)}>
          Let’s talk <Icon name="arrow-ur" />
        </a>
      </div>
    </header>
  );
}
function Socials() {
  return (
    <div className="social">
      {socialLinks.map((l) => (
        <a href={l.href} key={l.label}>
          <Icon name={l.icon} />
          {l.label}
        </a>
      ))}
    </div>
  );
}
function Work() {
  const [list, setList] = useState(false);
  return (
    <section id="projects">
      <div className="bar">
        <h2>
          Selected work<sup>0{projects.length}</sup>
        </h2>
        <button className="pill" onClick={() => setList(!list)}>
          {list ? 'Grid' : 'List'}
        </button>
      </div>
      <div className={list ? 'list' : 'grid'}>
        {projects.map((p) => (
          <article key={p.id}>
            <a className="shot" href={p.links[0]?.href ?? p.image.src}>
              <img {...p.image} loading="lazy" />
            </a>
            <div>
              <small>{p.meta}</small>
              <h3>{p.title}</h3>
              <p>{p.tagline}</p>
              <div className="stack">{p.stack.join('  /  ')}</div>
            </div>
            <div className="actions">
              {!p.links.length && <a href={p.image.src}>View screenshot</a>}
              {p.links.map((l) => (
                <a key={l.href} href={l.href}>
                  {l.label} <Icon name="arrow-ur" />
                </a>
              ))}
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
export default function App() {
  const reduce = useReducedMotion();
  useEffect(() => {
    if (reduce || !('IntersectionObserver' in window)) return;
    const observer = new IntersectionObserver((entries) => {
      for (const e of entries)
        if (e.isIntersecting) {
          e.target.animate(
            [
              { opacity: 0.3, transform: 'translateY(26px)' },
              { opacity: 1, transform: 'none' },
            ],
            { duration: 580, easing: 'cubic-bezier(.2,.7,.2,1)' },
          );
          observer.unobserve(e.target);
        }
    });
    document
      .querySelectorAll('section,article')
      .forEach((el) => observer.observe(el));
    return () => observer.disconnect();
  }, [reduce]);
  return (
    <div id="home">
      <IconSprite />
      <a className="skip" href="#main">
        Skip to content
      </a>
      <Header />
      <main id="main" className="wrap">
        <div className="hero">
          <div className="intro">
            <small>
              <i /> {profile.role}
            </small>
            <h1>
              Hammad
              <br />
              Minhas<span>.</span>
            </h1>
            <p>
              I build React interfaces with TypeScript, from campus tools to
              dashboards for AI voice agents.
            </p>
            <div className="actions">
              <Magnet disabled={reduce} padding={32} maxOffset={7}>
                <a className="pill bright" href="#projects">
                  View work ↓
                </a>
              </Magnet>
              <a className="pill" href={profile.github}>
                <Icon name="github" /> GitHub <Icon name="arrow-ur" />
              </a>
            </div>
          </div>
          <Knot />
        </div>
        <div className="rail bar">
          <small>
            <Icon name="pin" /> {profile.location}
          </small>
          <a href="#about">About me ↓</a>
        </div>
        <Work />
        <section id="about" className="split">
          <h2>About me</h2>
          <div>
            <p>
              I’m Hammad, a software engineering student at Government College
              University Faisalabad. I work on the details people feel when they
              use a site, like how a menu opens on a phone or what happens when
              a title runs to three lines.
            </p>
            <p>
              Building VistechBot taught me to plan component names and CSS
              around the next screen I’ll need to build.
            </p>
            {facts
              .filter((f) => f.key !== 'Focus')
              .map((f) => (
                <div className="line" key={f.key}>
                  <small>{f.key}</small>
                  {f.value}
                  <p>{f.sub}</p>
                </div>
              ))}
          </div>
        </section>
        <section id="skills" className="split">
          <h2>Skills</h2>
          <div>
            {skillGroups.map((g) => (
              <div className="line" key={g.id}>
                <h3>
                  <Icon name={g.icon} />
                  {g.title}
                </h3>
                <p>{g.chips.join(' · ')}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="process" className="split">
          <h2>Process</h2>
          <div>
            {processSteps.map((s) => (
              <div key={s.n} className="line">
                <small>{s.n}</small>
                {s.title}
                <p>{s.body}</p>
              </div>
            ))}
          </div>
        </section>
        <section id="faq" className="split">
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
          <h2>
            Let’s talk<span>.</span>
          </h2>
          <div className="actions">
            <Magnet disabled={reduce} maxOffset={6}>
              <a className="pill bright" href={mailLink}>
                {profile.email} <Icon name="arrow-ur" />
              </a>
            </Magnet>
            <a className="pill" href={waLink(waMessages.project)}>
              Start a WhatsApp chat <Icon name="arrow-ur" />
            </a>
          </div>
        </section>
        <footer className="bar">
          <Socials />
          <a href="#home">Back to top ↑</a>
        </footer>
      </main>
    </div>
  );
}
