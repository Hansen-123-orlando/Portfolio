function MedTrust() {
  return (
    <svg viewBox="0 0 400 240" className="cover-svg" aria-hidden="true">
      <g className="cover-grid">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={`v${i}`} x1={i * 50} y1="0" x2={i * 50} y2="240" />
        ))}
        {Array.from({ length: 6 }, (_, i) => (
          <line key={`h${i}`} x1="0" y1={i * 48} x2="400" y2={i * 48} />
        ))}
      </g>
      <path
        className="ecg"
        d="M0 130 H90 L105 130 L118 70 L132 190 L146 105 L158 130 H230 L244 130 L256 60 L270 200 L284 110 L296 130 H400"
      />
      {[0, 1, 2].map((i) => (
        <g key={i} className="cover-block" style={{ animationDelay: `${i * 0.6}s` }}>
          <rect x={40 + i * 120} y="196" width="92" height="26" rx="4" />
          <text x={86 + i * 120} y="213">
            0000{['a3f1', '7c2e', 'e91b'][i]}
          </text>
        </g>
      ))}
      <text x="22" y="34" className="cover-label">
        SHA-256 · PoW
      </text>
    </svg>
  );
}

function EVoting() {
  const bars = [62, 118, 84, 146];
  return (
    <svg viewBox="0 0 400 240" className="cover-svg" aria-hidden="true">
      {bars.map((h, i) => (
        <g key={i}>
          <rect
            className="vote-bar"
            x={64 + i * 76}
            y={200 - h}
            width="44"
            height={h}
            rx="4"
            style={{ animationDelay: `${i * 0.15}s` }}
          />
          <text x={86 + i * 76} y="222" className="cover-small" textAnchor="middle">
            0{i + 1}
          </text>
        </g>
      ))}
      <g className="vote-check">
        <circle cx="332" cy="58" r="22" />
        <path d="M321 58 l8 8 l15 -16" />
      </g>
      <text x="22" y="34" className="cover-label">
        1 wallet = 1 vote
      </text>
    </svg>
  );
}

function Aeterna() {
  return (
    <svg viewBox="0 0 400 240" className="cover-svg" aria-hidden="true">
      <g transform="translate(200 122)">
        <circle r="92" className="ring ring-3" />
        <circle r="68" className="ring ring-2" />
        <circle r="44" className="ring ring-1" />
        <circle r="92" className="ring-progress" />
        <rect x="-15" y="-8" width="30" height="24" rx="4" className="lock-body" />
        <path d="M-9 -8 v-8 a9 9 0 0 1 18 0 v8" className="lock-shackle" />
      </g>
      <text x="22" y="34" className="cover-label">
        ping() · claim()
      </text>
      <text x="378" y="222" className="cover-small" textAnchor="end">
        inactivity 30d
      </text>
    </svg>
  );
}

function Vectura() {
  return (
    <svg viewBox="0 0 400 240" className="cover-svg" aria-hidden="true">
      <g className="cover-grid">
        {Array.from({ length: 9 }, (_, i) => (
          <line key={i} x1={i * 50} y1="0" x2={i * 50} y2="240" />
        ))}
      </g>
      <path className="route-bg" d="M40 196 C 120 196, 110 70, 200 96 S 300 190, 360 52" />
      <path className="route" d="M40 196 C 120 196, 110 70, 200 96 S 300 190, 360 52" />
      <circle cx="40" cy="196" r="8" className="pin" />
      <circle cx="360" cy="52" r="8" className="pin pin-end" />
      <g transform="translate(220 170)">
        <rect x="0" y="0" width="140" height="44" rx="6" className="escrow" />
        <text x="14" y="19" className="cover-small">
          escrow
        </text>
        <text x="14" y="35" className="cover-mono">
          0.05 ETH locked
        </text>
      </g>
      <text x="22" y="34" className="cover-label">
        book → ride → payout
      </text>
    </svg>
  );
}

function OurBill() {
  const rows = [
    ['Dinner', '240,000'],
    ['Taxi', '85,000'],
    ['Snacks', '42,000'],
  ];
  return (
    <svg viewBox="0 0 400 240" className="cover-svg" aria-hidden="true">
      <g className="receipt" transform="translate(120 28)">
        <path d="M0 0 H160 V184 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 l-10 -8 l-10 8 Z" />
        {rows.map(([k, v], i) => (
          <g key={k}>
            <text x="16" y={34 + i * 28} className="cover-small">
              {k}
            </text>
            <text x="144" y={34 + i * 28} className="cover-small" textAnchor="end">
              {v}
            </text>
          </g>
        ))}
        <line x1="16" y1="118" x2="144" y2="118" className="receipt-line" />
        <text x="16" y="142" className="cover-mono">
          ÷ 3 people
        </text>
        <text x="144" y="142" className="cover-mono" textAnchor="end">
          122,333
        </text>
      </g>
      <text x="22" y="34" className="cover-label">
        split the bill
      </text>
    </svg>
  );
}

const map = { medtrust: MedTrust, evoting: EVoting, aeterna: Aeterna, vectura: Vectura, ourbill: OurBill };

export default function Cover({ id }) {
  const Comp = map[id];
  return (
    <div className="cover">
      <Comp />
    </div>
  );
}
