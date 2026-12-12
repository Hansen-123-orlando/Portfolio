import { marquee } from '../data.js';

function Row({ reverse }) {
  const items = [...marquee, ...marquee];
  return (
    <div className={`marquee-row ${reverse ? 'is-reverse' : ''}`}>
      <div className="marquee-track">
        {items.map((t, i) => (
          <span key={i}>
            {t}
            <i aria-hidden="true">◆</i>
          </span>
        ))}
      </div>
    </div>
  );
}

export default function Marquee() {
  return (
    <div className="marquee" aria-label="Tech stack">
      <Row />
      <Row reverse />
    </div>
  );
}
