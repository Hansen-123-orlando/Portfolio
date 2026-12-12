import { useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile } from '../data.js';
import { prefersReducedMotion } from '../lib/utils.js';
import { scrollToTarget } from '../lib/scroll.js';
import SectionHead from './SectionHead.jsx';
import { ArrowUp, ArrowUpRight, Check, Copy, Download, Github, Linkedin, Mail } from './Icons.jsx';

function magnet(e) {
  const el = e.currentTarget;
  const r = el.getBoundingClientRect();
  const x = e.clientX - (r.left + r.width / 2);
  const y = e.clientY - (r.top + r.height / 2);
  gsap.to(el, { x: x * 0.25, y: y * 0.35, duration: 0.4, ease: 'power3.out' });
}

function release(e) {
  gsap.to(e.currentTarget, { x: 0, y: 0, duration: 0.7, ease: 'elastic.out(1, 0.4)' });
}

export default function Contact() {
  const root = useRef(null);
  const [copied, setCopied] = useState(false);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      gsap.from('.cta-line .cta-inner', {
        yPercent: 110,
        duration: 1.2,
        ease: 'expo.out',
        stagger: 0.12,
        scrollTrigger: { trigger: '.cta', start: 'top 80%' },
      });
      gsap.from('.contact-actions > *, .contact-sub', {
        y: 30,
        opacity: 0,
        duration: 0.8,
        stagger: 0.07,
        ease: 'power3.out',
        scrollTrigger: { trigger: '.contact-actions', start: 'top 90%' },
      });
      gsap.to('.cta-line-2', {
        xPercent: -8,
        ease: 'none',
        scrollTrigger: { trigger: '.cta', start: 'top bottom', end: 'bottom top', scrub: true },
      });
    }, root);
    return () => ctx.revert();
  }, []);

  const copy = async () => {
    try {
      await navigator.clipboard.writeText(profile.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      window.location.href = `mailto:${profile.email}`;
    }
  };

  return (
    <section className="section contact" id="contact" ref={root}>
      <SectionHead index="05" label="Contact" />
      <h2 className="cta">
        <span className="line-mask cta-line">
          <span className="cta-inner">LET’S WORK</span>
        </span>
        <span className="line-mask cta-line cta-line-2">
          <span className="cta-inner outline">TOGETHER</span>
        </span>
      </h2>
      <p className="contact-sub">
        Open to software engineering roles across full-stack, backend, front-end and blockchain development, and to QA
        roles in manual testing, UAT and quality assurance.
      </p>

      <div className="contact-actions">
        <a className="btn btn-primary" href={`mailto:${profile.email}`} onPointerMove={magnet} onPointerLeave={release}>
          <Mail /> {profile.email}
        </a>
        <button className="btn btn-icon" type="button" onClick={copy} aria-label="Copy email address">
          {copied ? <Check /> : <Copy />}
          <span className="btn-tip mono">{copied ? 'copied' : 'copy'}</span>
        </button>
        <a className="btn" href={profile.linkedin} target="_blank" rel="noreferrer" onPointerMove={magnet} onPointerLeave={release}>
          <Linkedin /> LinkedIn <ArrowUpRight width={14} height={14} />
        </a>
        <a className="btn" href={profile.github} target="_blank" rel="noreferrer" onPointerMove={magnet} onPointerLeave={release}>
          <Github /> GitHub <ArrowUpRight width={14} height={14} />
        </a>
        <a className="btn" href={profile.resume} target="_blank" rel="noreferrer" onPointerMove={magnet} onPointerLeave={release}>
          <Download /> Resume (PDF)
        </a>
      </div>

      <footer className="footer mono">
        <span>© 2026 {profile.name}</span>
        <span className="hide-sm">Built with React, GSAP and Lenis</span>
        <button type="button" onClick={() => scrollToTarget(0)}>
          back to genesis <ArrowUp width={14} height={14} />
        </button>
      </footer>
    </section>
  );
}
