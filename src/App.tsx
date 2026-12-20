import Glass from './Glass';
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
import { facts } from './data/about';
import { useReducedMotion } from './hooks/useMediaQuery';
import './studio.css';

const links = ['Projects', 'About', 'Skills', 'Process', 'FAQ', 'Contact'];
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
          aria-label="Hammad Minhas home"
          href="#home"
          onClick={() => toggle(false)}
        >
          <span className="mark" aria-hidden="true" />
          Hammad Minhas
        </a>
        <button
          className="toggle"
          ref={menu}
          aria-controls="nav"
          aria-expanded={open}
          onClick={() => toggle(!open)}
        >
          {open ? 'Close ×' : 'Menu'}
          <span className="bars" />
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
function Selected() {
  const row = useRef<HTMLDivElement>(null);
  const [first, setFirst] = useState(0);
  function step(dir: number) {
    const el = row.current!;
    const end = el.scrollWidth - el.clientWidth;
    const next =
      el.scrollLeft +
      dir *
        (el.children[1].getBoundingClientRect().left -
          el.children[0].getBoundingClientRect().left);
    el.scrollTo({
      left:
        dir > 0 && el.scrollLeft >= end - 2
          ? 0
          : dir < 0 && el.scrollLeft < 2
            ? end
            : next,
    });
  }
  return (
    <aside className="selected" aria-label="Selected work">
      <div>
        <strong>Selected work</strong>
        <div aria-live="polite">0{first + 1} / 08</div>
        <div className="switches">
          {[-1, 1].map((d) => (
            <button
              key={d}
              aria-label={d > 0 ? 'Next project' : 'Previous project'}
              onClick={() => step(d)}
            >
              <Icon name={d > 0 ? 'right' : 'left'} />
            </button>
          ))}
        </div>
      </div>
      <div
        className="strip"
        ref={row}
        onScroll={(e) => {
          const el = e.currentTarget;
          setFirst(
            Math.round(
              el.scrollLeft /
                (el.children[1].getBoundingClientRect().left -
                  el.children[0].getBoundingClientRect().left),
            ),
          );
        }}
      >
        {projects.map((p) => (
          <a key={p.id} href={'#' + p.id}>
            <img {...p.image} alt="" />
            {p.title}
          </a>
        ))}
      </div>
    </aside>
  );
}
function Work() {
  const [list, setList] = useState(false);
  return (
    <section id="projects">
      <div className="bar">
        <h2>
          Project index<sup>0{projects.length}</sup>
        </h2>
        <button className="pill" onClick={() => setList(!list)}>
          {list ? 'Grid' : 'List'}
        </button>
      </div>
      <div className={list ? 'list' : 'grid'}>
        {projects.map((p) => (
          <article id={p.id} key={p.id}>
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
            <h1>
              Front-end
              <br />
              Developer.
            </h1>
            <p>
              I’m Hammad Minhas. I build interfaces with React and TypeScript.
            </p>
            <Magnet disabled={reduce} maxOffset={6}>
              <a className="pill bright" href="#projects">
                View projects <Icon name="arrow-ur" />
              </a>
            </Magnet>
          </div>
          <Glass />
        </div>

        <Selected />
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
