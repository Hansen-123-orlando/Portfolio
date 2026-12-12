import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { profile, projects } from '../data.js';
import { prefersReducedMotion } from '../lib/utils.js';
import SectionHead from './SectionHead.jsx';
import Cover from './Covers.jsx';
import { ArrowUpRight, Github, Globe } from './Icons.jsx';

function tilt(e) {
  const card = e.currentTarget;
  const r = card.getBoundingClientRect();
  const x = (e.clientX - r.left) / r.width - 0.5;
  const y = (e.clientY - r.top) / r.height - 0.5;
  card.style.setProperty('--rx', `${-y * 6}deg`);
  card.style.setProperty('--ry', `${x * 8}deg`);
  card.style.setProperty('--mx', `${(x + 0.5) * 100}%`);
  card.style.setProperty('--my', `${(y + 0.5) * 100}%`);
}

function untilt(e) {
  const card = e.currentTarget;
  card.style.setProperty('--rx', '0deg');
  card.style.setProperty('--ry', '0deg');
}

export default function Projects() {
  const root = useRef(null);
  const track = useRef(null);
  const bar = useRef(null);
  const counter = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const mm = gsap.matchMedia();

    mm.add('(min-width: 900px)', () => {
      const distance = () => track.current.scrollWidth - window.innerWidth;
      gsap.to(track.current, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: root.current,
          start: 'top top',
          end: () => `+=${distance()}`,
          pin: true,
          scrub: 1,
          invalidateOnRefresh: true,
          onUpdate: (self) => {
            bar.current.style.transform = `scaleX(${self.progress})`;
            const idx = Math.min(projects.length, Math.floor(self.progress * projects.length) + 1);
            counter.current.textContent = String(idx).padStart(2, '0');
          },
        },
      });
    });

    mm.add('(max-width: 899px)', () => {
      gsap.utils.toArray('.project', root.current).forEach((card) => {
        gsap.from(card, {
          y: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: card, start: 'top 85%' },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return (
    <section className="section work" id="work" ref={root}>
      <div className="work-head">
        <SectionHead index="03" label="Selected work" title="Featured projects" />
        <div className="work-progress mono">
          <span ref={counter}>01</span> / {String(projects.length).padStart(2, '0')}
          <span className="work-bar">
            <span ref={bar} />
          </span>
        </div>
      </div>

      <div className="work-track" ref={track}>
        {projects.map((p, i) => (
          <article className="project" key={p.id} onPointerMove={tilt} onPointerLeave={untilt} data-hover>
            <div className="project-inner">
              <div className="project-top mono">
                <span className="green">{String(i + 1).padStart(2, '0')}</span>
                <span>{p.date}</span>
              </div>
              <Cover id={p.id} />
              <div className="project-body">
                <h3>{p.title}</h3>
                <p className="project-role mono">{p.role}</p>
                <p className="project-desc">{p.desc}</p>
                <ul className="project-points">
                  {p.points.map((pt) => (
                    <li key={pt}>{pt}</li>
                  ))}
                </ul>
                <div className="tags">
                  {p.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
              </div>
              <div className="project-links">
                <a href={p.github} target="_blank" rel="noreferrer">
                  <Github /> Code <ArrowUpRight width={14} height={14} />
                </a>
                {p.demo && (
                  <a href={p.demo} target="_blank" rel="noreferrer">
                    <Globe /> Live demo <ArrowUpRight width={14} height={14} />
                  </a>
                )}
              </div>
            </div>
          </article>
        ))}

        <a className="project project-more" href={profile.github} target="_blank" rel="noreferrer">
          <span className="mono green">github.com/Hansen-123-orlando</span>
          <span className="project-more-title">
            More on
            <br />
            GitHub
          </span>
          <ArrowUpRight width={48} height={48} />
        </a>
      </div>
    </section>
  );
}
