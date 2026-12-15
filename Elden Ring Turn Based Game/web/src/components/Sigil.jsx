// A sigil drawn from a name: the same name always gives the same emblem.
// Bosses get a second ring and a crown of long rays.

function hash(text) {
  let h = 2166136261;
  for (const ch of text) h = Math.imul(h ^ ch.charCodeAt(0), 16777619);
  return h >>> 0;
}

function seeded(seed) {
  let s = seed || 1;
  return () => {
    s = Math.imul(s ^ (s >>> 15), 2246822507) >>> 0;
    s = Math.imul(s ^ (s >>> 13), 3266489909) >>> 0;
    return ((s ^= s >>> 16) >>> 0) / 4294967296;
  };
}

const polar = (r, angle) => [100 + r * Math.cos(angle), 100 + r * Math.sin(angle)];
const pts = (list) => list.map(([x, y]) => `${x.toFixed(1)},${y.toFixed(1)}`).join(" ");

export default function Sigil({ name, boss = false, hero = false, className = "" }) {
  const rand = seeded(hash(name));
  const spikes = 5 + Math.floor(rand() * 7);
  const twist = rand() * Math.PI;
  const inner = Math.floor(rand() * 4);
  const outer = boss ? 92 : 80;

  // Star of spikes around the core.
  const star = [];
  for (let i = 0; i < spikes * 2; i++) {
    const a = twist + (i * Math.PI) / spikes;
    star.push(polar(i % 2 ? 30 + rand() * 6 : 58 + rand() * 14, a));
  }

  const rays = [];
  if (boss) {
    for (let i = 0; i < spikes * 2; i++) {
      const a = twist + (i * Math.PI) / spikes + Math.PI / (spikes * 2);
      rays.push([polar(74, a), polar(i % 2 ? 86 : 98, a)]);
    }
  }

  const core = [
    <circle key="c" cx="100" cy="100" r="15" />,
    <polygon key="d" points={pts([polar(20, twist), polar(12, twist + Math.PI / 2), polar(20, twist + Math.PI), polar(12, twist + 1.5 * Math.PI)])} />,
    <path key="e" d="M78 100 Q100 80 122 100 Q100 120 78 100 Z M100 93 a7 7 0 1 0 0.01 0" fillRule="evenodd" />,
    <polygon key="t" points={pts([0, 1, 2].map((k) => polar(19, twist + (k * 2 * Math.PI) / 3)))} />,
  ][hero ? 1 : inner];

  return (
    <svg className={`sigil ${boss ? "sigil-boss" : ""} ${className}`} viewBox="0 0 200 200" aria-hidden="true">
      <defs>
        <radialGradient id={`glow-${hash(name)}`}>
          <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.45" />
          <stop offset="70%" stopColor="var(--accent)" stopOpacity="0" />
        </radialGradient>
      </defs>
      <circle cx="100" cy="100" r="100" fill={`url(#glow-${hash(name)})`} />
      <g className="sigil-spin" fill="none" stroke="var(--accent)" strokeWidth="1.4">
        <circle cx="100" cy="100" r={outer} strokeOpacity="0.55" strokeDasharray={boss ? "2 5" : "none"} />
        {boss && <circle cx="100" cy="100" r="70" strokeOpacity="0.4" />}
        {rays.map(([a, b], i) => (
          <line key={i} x1={a[0]} y1={a[1]} x2={b[0]} y2={b[1]} strokeOpacity="0.7" />
        ))}
      </g>
      <polygon points={pts(star)} fill="var(--accent)" fillOpacity="0.12" stroke="var(--accent)" strokeWidth="1.6" strokeLinejoin="round" />
      <g fill="var(--accent)">{core}</g>
    </svg>
  );
}
