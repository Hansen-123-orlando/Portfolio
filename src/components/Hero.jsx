import { useEffect, useLayoutEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { profile } from '../data.js';
import { prefersReducedMotion, randomHex, scramble } from '../lib/utils.js';
import { scrollToTarget } from '../lib/scroll.js';
import { ArrowDown } from './Icons.jsx';

function Chars({ text }) {
  return text.split('').map((c, i) => (
    <span className="char" key={i}>
      {c}
    </span>
  ));
}

function useNetwork(canvasRef, active) {
  useEffect(() => {
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const reduced = prefersReducedMotion();
    let w = 0;
    let h = 0;
    let nodes = [];
    let frame;
    let visible = true;
    const mouse = { x: -9999, y: -9999 };

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      w = canvas.clientWidth;
      h = canvas.clientHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
      const count = Math.min(90, Math.floor((w * h) / 16000));
      nodes = Array.from({ length: count }, () => ({
        x: Math.random() * w,
        y: Math.random() * h,
        vx: (Math.random() - 0.5) * 0.35,
        vy: (Math.random() - 0.5) * 0.35,
        r: Math.random() * 1.6 + 0.6,
      }));
    };

    const draw = () => {
      ctx.clearRect(0, 0, w, h);
      for (let i = 0; i < nodes.length; i++) {
        const a = nodes[i];
        if (!reduced) {
          a.x += a.vx;
          a.y += a.vy;
          if (a.x < 0 || a.x > w) a.vx *= -1;
          if (a.y < 0 || a.y > h) a.vy *= -1;
        }
        for (let j = i + 1; j < nodes.length; j++) {
          const b = nodes[j];
          const d = Math.hypot(a.x - b.x, a.y - b.y);
          if (d < 140) {
            ctx.strokeStyle = `rgba(61, 220, 151, ${0.16 * (1 - d / 140)})`;
            ctx.lineWidth = 1;
            ctx.beginPath();
            ctx.moveTo(a.x, a.y);
            ctx.lineTo(b.x, b.y);
            ctx.stroke();
          }
        }
        const md = Math.hypot(a.x - mouse.x, a.y - mouse.y);
        if (md < 200) {
          ctx.strokeStyle = `rgba(61, 220, 151, ${0.5 * (1 - md / 200)})`;
          ctx.beginPath();
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(mouse.x, mouse.y);
          ctx.stroke();
        }
        ctx.fillStyle = md < 200 ? 'rgba(61, 220, 151, 0.95)' : 'rgba(232, 236, 233, 0.35)';
        ctx.fillRect(a.x - a.r, a.y - a.r, a.r * 2, a.r * 2);
      }
      if (!reduced && visible) frame = requestAnimationFrame(draw);
    };

    const onMove = (e) => {
      const rect = canvas.getBoundingClientRect();
      mouse.x = e.clientX - rect.left;
      mouse.y = e.clientY - rect.top;
      if (reduced) draw();
    };
    const onLeave = () => {
      mouse.x = -9999;
      mouse.y = -9999;
    };

    const io = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      cancelAnimationFrame(frame);
      if (visible) frame = requestAnimationFrame(draw);
    });

    resize();
    draw();
    io.observe(canvas);
    window.addEventListener('resize', resize);
    window.addEventListener('pointermove', onMove);
    document.documentElement.addEventListener('pointerleave', onLeave);
    return () => {
      cancelAnimationFrame(frame);
      io.disconnect();
      window.removeEventListener('resize', resize);
      window.removeEventListener('pointermove', onMove);
      document.documentElement.removeEventListener('pointerleave', onLeave);
    };
  }, [canvasRef, active]);
}

export default function Hero({ ready }) {
  const root = useRef(null);
  const canvasRef = useRef(null);
  const hashRef = useRef(null);
  const [time, setTime] = useState('');

  useNetwork(canvasRef, true);

  useEffect(() => {
    const fmt = () =>
      new Date().toLocaleString('en-GB', {
        timeZone: 'Asia/Jakarta',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
      });
    setTime(fmt());
    const id = setInterval(() => setTime(fmt()), 1000);
    return () => clearInterval(id);
  }, []);

  useEffect(() => {
    if (!ready) return undefined;
    let cancel = scramble(hashRef.current, '0000' + randomHex(12), 1.4);
    const id = setInterval(() => {
      cancel();
      cancel = scramble(hashRef.current, '0000' + randomHex(12), 0.9);
    }, 4200);
    return () => {
      cancel();
      clearInterval(id);
    };
  }, [ready]);

  useLayoutEffect(() => {
    if (prefersReducedMotion()) return undefined;
    const ctx = gsap.context(() => {
      if (!ready) {
        gsap.set('.char', { yPercent: 115 });
        gsap.set('.hero-fade', { opacity: 0, y: 24 });
        return;
      }
      const tl = gsap.timeline();
      tl.fromTo(
        '.hero-line-1 .char',
        { yPercent: 115 },
        { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.05 }
      )
        .fromTo(
          '.hero-line-2 .char',
          { yPercent: 115 },
          { yPercent: 0, duration: 1.2, ease: 'expo.out', stagger: 0.05 },
          '<0.15'
        )
        .fromTo(
          '.hero-fade',
          { opacity: 0, y: 24 },
          { opacity: 1, y: 0, duration: 0.9, ease: 'power3.out', stagger: 0.08 },
          '<0.4'
        );

      const scrub = { trigger: root.current, start: 'top top', end: 'bottom top', scrub: true };
      gsap.to('.hero-line-1', { xPercent: -14, ease: 'none', scrollTrigger: scrub });
      gsap.to('.hero-line-2', { xPercent: 10, ease: 'none', scrollTrigger: { ...scrub } });
      gsap.to('.hero-content', { opacity: 0, y: -60, ease: 'none', scrollTrigger: { ...scrub, end: '70% top' } });
    }, root);
    return () => ctx.revert();
  }, [ready]);

  return (
    <section className="hero" id="top" ref={root}>
      <canvas className="hero-canvas" ref={canvasRef} aria-hidden="true" />
      <div className="hero-content">
        <div className="hero-top hero-fade mono">
          <span>BLOCK #000000 · GENESIS</span>
          <span className="hide-sm">PORTFOLIO — 2026</span>
        </div>

        <h1 className="hero-name" aria-label={profile.name}>
          <span className="line-mask hero-line-1" aria-hidden="true">
            <Chars text={profile.first} />
          </span>
          <span className="line-mask hero-line-2 outline" aria-hidden="true">
            <Chars text={profile.last} />
          </span>
        </h1>

        <div className="hero-bottom">
          <div className="hero-intro hero-fade">
            <p className="hero-role">{profile.role}</p>
            <p className="hero-tagline">{profile.tagline}</p>
          </div>

          <div className="block-card hero-fade mono" data-hover>
            <div className="block-card-head">
              <span>latest block</span>
              <span className="block-live">
                <span className="dot dot-on" /> live
              </span>
            </div>
            <dl>
              <div>
                <dt>height</dt>
                <dd>#000000</dd>
              </div>
              <div>
                <dt>miner</dt>
                <dd>hansen.orlando</dd>
              </div>
              <div>
                <dt>location</dt>
                <dd>{profile.location}</dd>
              </div>
              <div>
                <dt>time (WIB)</dt>
                <dd>{time}</dd>
              </div>
              <div>
                <dt>hash</dt>
                <dd className="green" ref={hashRef}>
                  0000000000000000
                </dd>
              </div>
            </dl>
          </div>
        </div>

        <button className="hero-scroll hero-fade mono" type="button" onClick={() => scrollToTarget('#about')}>
          <ArrowDown width={14} height={14} /> scroll to explore
        </button>
      </div>
    </section>
  );
}
