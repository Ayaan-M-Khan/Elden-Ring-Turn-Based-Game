import { useEffect, useState } from "react";

// A health bar with a lagging "damage trail" that drains after the real bar,
// so the player can see how big each hit was.
export default function HealthBar({ hp, maxHp, tone = "foe", label }) {
  const pct = Math.max(0, (hp / maxHp) * 100);
  const [trail, setTrail] = useState(pct);

  useEffect(() => {
    if (pct >= trail) {
      setTrail(pct);
      return undefined;
    }
    const timer = setTimeout(() => setTrail(pct), 450);
    return () => clearTimeout(timer);
  }, [pct, trail]);

  return (
    <div className={`hpbar hpbar-${tone}`}>
      <div className="hpbar-head">
        <span>{label}</span>
        <span className="hpbar-num">
          {hp}
          <small> / {maxHp}</small>
        </span>
      </div>
      <div
        className="hpbar-track"
        role="progressbar"
        aria-label={`${label} health`}
        aria-valuemin={0}
        aria-valuemax={maxHp}
        aria-valuenow={hp}
      >
        <div className="hpbar-trail" style={{ width: `${trail}%` }} />
        <div className="hpbar-fill" style={{ width: `${pct}%` }} />
      </div>
    </div>
  );
}
