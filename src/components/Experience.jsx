import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { experience } from '../data.js';
import { hashOf, prefersReducedMotion } from '../lib/utils.js';
import SectionHead from './SectionHead.jsx';
import { Lock } from './Icons.jsx';

const chain = [...experience]
  .sort((a, b) => a.block - b.block)
  .reduce((acc, item) => {
    const prev = acc.length ? acc[acc.length - 1].hash : '0000000000000000';
    acc.push({ ...item, prev, hash: hashOf(item.org + item.title + prev) });
    return acc;
  }, [])
  .reverse();

export default function Experience() {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.fromTo(
        '.chain-fill',
        { scaleY: 0 },
        {
          scaleY: 1,
          ease: 'none',
          scrollTrigger: { trigger: '.chain', start: 'top 70%', end: 'bottom 70%', scrub: true },
        }
      );
      gsap.utils.toArray('.chain-item').forEach((item) => {
        gsap.from(item.querySelector('.block'), {
          x: 60,
          opacity: 0,
          duration: 1,
          ease: 'power3.out',
          scrollTrigger: { trigger: item, start: 'top 80%' },
        });
        gsap.from(item.querySelector('.chain-node'), {
          scale: 0,
          duration: 0.6,
          ease: 'back.out(3)',
          scrollTrigger: { trigger: item, start: 'top 72%' },
        });
        gsap.from(item.querySelectorAll('.block-points li'), {
          y: 16,
          opacity: 0,
          duration: 0.6,
          stagger: 0.06,
          ease: 'power2.out',
          scrollTrigger: { trigger: item, start: 'top 70%' },
        });
      });
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <section className="section experience" id="experience" ref={root}>
      <SectionHead index="02" label="Experience" title="The chain so far" />
      <div className="chain">
        <span className="chain-line" aria-hidden="true">
          <span className="chain-fill" />
        </span>
        <ol className="chain-list">
          {chain.map((item, i) => (
            <li className="chain-item" key={item.org}>
              <span className="chain-node" aria-hidden="true" />
              <article className="block" data-hover>
                <header className="block-meta mono">
                  <span className="green">BLOCK #{String(item.block).padStart(2, '0')}</span>
                  {i === 0 && <span className="tag-latest">latest</span>}
                  <span className="block-hash">
                    hash <b>{item.hash}</b>
                  </span>
                  <span className="block-hash hide-sm">prev {item.prev}</span>
                </header>
                <div className="block-head">
                  <div>
                    <h3>{item.title}</h3>
                    <p className="block-org">
                      {item.org} <span>· {item.place}</span>
                    </p>
                  </div>
                  <span className="block-date mono">{item.date}</span>
                </div>
                <p className="block-note">{item.note}</p>
                <ul className="block-points">
                  {item.points.map((p) => (
                    <li key={p}>{p}</li>
                  ))}
                </ul>
                <div className="tags">
                  {item.tags.map((t) => (
                    <span className="tag" key={t}>
                      {t}
                    </span>
                  ))}
                </div>
                {item.confidential && (
                  <p className="block-confidential">
                    <Lock width={16} height={16} />
                    {item.confidential}
                  </p>
                )}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
