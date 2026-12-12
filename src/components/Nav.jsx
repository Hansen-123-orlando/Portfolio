import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { scrollToTarget } from '../lib/scroll.js';
import { profile } from '../data.js';

const links = [
  { id: '#about', label: 'About' },
  { id: '#experience', label: 'Experience' },
  { id: '#work', label: 'Work' },
  { id: '#stack', label: 'Stack' },
  { id: '#contact', label: 'Contact' },
];

export default function Nav() {
  const bar = useRef(null);
  const [open, setOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const tween = gsap.to(bar.current, {
      scaleX: 1,
      ease: 'none',
      scrollTrigger: { start: 0, end: 'max', scrub: 0.3 },
    });
    const st = ScrollTrigger.create({
      start: 80,
      end: 'max',
      onToggle: (self) => setScrolled(self.isActive),
    });
    return () => {
      tween.scrollTrigger.kill();
      tween.kill();
      st.kill();
    };
  }, []);

  const go = (e, id) => {
    e.preventDefault();
    setOpen(false);
    scrollToTarget(id);
  };

  return (
    <header className={`nav ${scrolled ? 'is-scrolled' : ''} ${open ? 'is-open' : ''}`}>
      <div className="nav-progress" ref={bar} />
      <a href="#top" className="nav-logo" onClick={(e) => go(e, 0)} aria-label={`${profile.name}, back to top`}>
        <img src={profile.photo} alt="" width="44" height="44" />
      </a>
      <nav className="nav-links" aria-label="Main">
        {links.map((l, i) => (
          <a key={l.id} href={l.id} onClick={(e) => go(e, l.id)}>
            <span className="mono">0{i + 1}</span>
            {l.label}
          </a>
        ))}
      </nav>
      <a className="nav-cta" href={profile.resume} target="_blank" rel="noreferrer">
        Resume
      </a>
      <button
        className="nav-burger"
        type="button"
        aria-label={open ? 'Close menu' : 'Open menu'}
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
      >
        <span />
        <span />
      </button>
    </header>
  );
}
