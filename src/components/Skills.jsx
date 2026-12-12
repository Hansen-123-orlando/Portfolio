import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { skills } from '../data.js';
import { prefersReducedMotion } from '../lib/utils.js';
import SectionHead from './SectionHead.jsx';

export default function Skills() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.utils.toArray('.ledger').forEach((col) => {
        gsap.from(col.querySelectorAll('.ledger-head, .chip'), {
          y: 24,
          opacity: 0,
          duration: 0.7,
          stagger: 0.04,
          ease: 'power3.out',
          scrollTrigger: { trigger: col, start: 'top 85%' },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section stack" id="stack" ref={root}>
      <SectionHead index="04" label="Stack" title="Skills & tools" />
      <div className="ledgers">
        {skills.map((s, i) => (
          <div className="ledger" key={s.group}>
            <div className="ledger-head mono">
              <span className="green">tx_0{i + 1}</span>
              <span>{s.group}</span>
              <span className="ledger-count">{s.items.length}</span>
            </div>
            <div className="chips">
              {s.items.map((it) => (
                <span className="chip" key={it} data-hover>
                  {it}
                </span>
              ))}
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
