import { useEffect, useRef, useState } from 'react';
import gsap from 'gsap';
import { prefersReducedMotion, randomHex } from '../lib/utils.js';

export default function Loader({ onReveal, onDone }) {
  const root = useRef(null);
  const callbacks = useRef({ onReveal, onDone });
  callbacks.current = { onReveal, onDone };

  const [nonce, setNonce] = useState(0);
  const [hash, setHash] = useState(randomHex(32));
  const [pct, setPct] = useState(0);
  const [mined, setMined] = useState(false);

  useEffect(() => {
    const reduced = prefersReducedMotion();
    let n = 0;
    let p = 0;
    let tl;

    const finish = () => {
      setMined(true);
      tl = gsap.timeline({ delay: reduced ? 0 : 0.45 });
      tl.to(root.current.querySelectorAll('.loader-inner > *'), {
        y: -16,
        opacity: 0,
        stagger: 0.04,
        duration: 0.35,
        ease: 'power2.in',
      })
        .call(() => callbacks.current.onReveal())
        .to(root.current, { yPercent: -100, duration: reduced ? 0.01 : 1, ease: 'expo.inOut' }, '<0.1')
        .call(() => callbacks.current.onDone());
    };

    const id = setInterval(() => {
      n += Math.floor(Math.random() * 900) + 400;
      p = Math.min(100, p + (reduced ? 50 : Math.random() * 6 + 2.5));
      setNonce(n);
      setPct(Math.floor(p));
      if (p >= 100) {
        clearInterval(id);
        setHash('0000' + randomHex(28));
        finish();
      } else {
        setHash(randomHex(32));
      }
    }, 45);

    return () => {
      clearInterval(id);
      if (tl) tl.kill();
    };
  }, []);

  return (
    <div className="loader" ref={root} role="status" aria-label="Loading portfolio">
      <div className="loader-inner">
        <div className="loader-label mono">
          <span className={mined ? 'dot dot-on' : 'dot'} />
          {mined ? 'BLOCK #0 MINED' : 'MINING GENESIS BLOCK'}
        </div>
        <div className="loader-hash mono">
          <span className="loader-key">hash</span>
          <span className={mined ? 'loader-val is-mined' : 'loader-val'}>
            {mined ? (
              <>
                <b>0000</b>
                {hash.slice(4)}
              </>
            ) : (
              hash
            )}
          </span>
        </div>
        <div className="loader-row mono">
          <span>
            <span className="loader-key">nonce</span> {nonce.toLocaleString('en-US')}
          </span>
          <span>
            <span className="loader-key">difficulty</span> 4
          </span>
        </div>
        <div className="loader-bar">
          <span style={{ transform: `scaleX(${pct / 100})` }} />
        </div>
        <div className="loader-pct">{String(pct).padStart(3, '0')}</div>
      </div>
    </div>
  );
}
