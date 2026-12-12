import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { profile, stats } from '../data.js';
import { prefersReducedMotion } from '../lib/utils.js';
import SectionHead from './SectionHead.jsx';

export default function About() {
  const root = useRef(null);

  useLayoutEffect(() => {
    const reduced = prefersReducedMotion();
    const ctx = gsap.context(() => {
      root.current.querySelectorAll('.stat-num').forEach((el) => {
        const target = Number(el.dataset.value);
        const decimals = Number(el.dataset.decimals || 0);
        const obj = { v: reduced ? target : 0 };
        el.textContent = obj.v.toFixed(decimals);
        if (reduced) return;
        gsap.to(obj, {
          v: target,
          duration: 1.8,
          ease: 'power3.out',
          scrollTrigger: { trigger: el, start: 'top 85%', once: true },
          onUpdate: () => {
            el.textContent = obj.v.toFixed(decimals);
          },
        });
      });

      if (reduced) return;

      gsap.fromTo(
        '.statement .word',
        { opacity: 0.12 },
        {
          opacity: 1,
          ease: 'none',
          stagger: 0.1,
          scrollTrigger: { trigger: '.statement', start: 'top 80%', end: 'bottom 45%', scrub: true },
        }
      );

      gsap.from('.about-copy, .stat', {
        y: 40,
        opacity: 0,
        duration: 1,
        ease: 'power3.out',
        stagger: 0.08,
        scrollTrigger: { trigger: '.about-grid', start: 'top 80%' },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section about" id="about" ref={root}>
      <SectionHead index="01" label="About" />
      <p className="statement">
        {profile.statement.split(' ').map((w, i) => (
          <span className="word" key={i}>
            {w}{' '}
          </span>
        ))}
      </p>

      <div className="about-grid">
        <p className="about-copy">{profile.summary}</p>
        <div className="stats">
          {stats.map((s) => (
            <div className="stat" key={s.label} data-hover>
              <div className="stat-value">
                <span className="stat-num" data-value={s.value} data-decimals={s.decimals || 0}>
                  0
                </span>
                <span className="green">{s.suffix}</span>
              </div>
              <div className="stat-label">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
