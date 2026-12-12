import { useLayoutEffect, useRef } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion } from '../lib/utils.js';

export default function SectionHead({ index, label, title }) {
  const root = useRef(null);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      const tl = gsap.timeline({ scrollTrigger: { trigger: root.current, start: 'top 85%' } });
      tl.from('.section-rule', { scaleX: 0, duration: 0.8, ease: 'power3.out' }).from(
        '.section-title-inner',
        { yPercent: 110, duration: 1, ease: 'expo.out' },
        '<0.1'
      );
    }, root);
    return () => ctx.revert();
  }, []);

  return (
    <div className="section-head" ref={root}>
      <div className="section-label mono">
        <span className="green">{index}</span>
        <span className="section-rule" />
        {label}
      </div>
      {title && (
        <h2 className="section-title">
          <span className="line-mask">
            <span className="section-title-inner">{title}</span>
          </span>
        </h2>
      )}
    </div>
  );
}
