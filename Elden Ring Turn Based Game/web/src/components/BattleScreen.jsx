import { useEffect, useRef } from "react";
import {
  BOSS_GROWTH,
  critChance,
  healBlocker,
  makeRolls,
  specialBlocker,
  totalDefense,
  totalSpeed,
  weaponOf,
} from "../game/engine.js";
import { CLASSES } from "../data/classes.js";
import { MAX_VIALS } from "../data/shop.js";
import HealthBar from "./HealthBar.jsx";
import Sigil from "./Sigil.jsx";

const ENEMY_DELAY = 1100; // ms the foe "thinks" before acting

function Floaters({ events, target }) {
  return (
    <div className="floaters" aria-hidden="true">
      {events
        .filter((e) => e.target === target)
        .map((e) => (
          <span key={e.id} className={`floater floater-${e.kind}`}>
            {e.text}
          </span>
        ))}
    </div>
  );
}

export default function BattleScreen({ state, dispatch }) {
  const { hero, battle } = state;
  const { enemy, turn, result } = battle;
  const weapon = weaponOf(hero);
  const cls = CLASSES.find((c) => c.id === hero.classId);
  const logRef = useRef(null);
  const heroPanelRef = useRef(null);

  const lastEnemyHit = [...battle.events].reverse().find((e) => e.target === "enemy");
  const lastHeroHit = [...battle.events].reverse().find((e) => e.target === "hero" && e.kind !== "heal");

  // The foe acts on its own after a short pause.
  useEffect(() => {
    if (turn !== "enemy") return undefined;
    const timer = setTimeout(() => dispatch({ type: "ENEMY_TURN", rolls: makeRolls() }), ENEMY_DELAY);
    return () => clearTimeout(timer);
  }, [turn, dispatch]);

  // Replay the "hurt" shake on every hit. (Re-keying the panel would remount it,
  // which reset the health bar's damage trail and dropped keyboard focus.)
  const heroHurtId = lastHeroHit && lastHeroHit.kind !== "miss" ? lastHeroHit.id : null;
  useEffect(() => {
    if (heroHurtId === null) return;
    heroPanelRef.current?.getAnimations?.().forEach((a) => {
      a.cancel();
      a.play();
    });
  }, [heroHurtId]);

  useEffect(() => {
    logRef.current?.scrollTo({ top: logRef.current.scrollHeight, behavior: "smooth" });
  }, [battle.log.length]);

  const heroTurn = turn === "hero";
  const healWhy = healBlocker(hero, battle);
  const specialWhy = specialBlocker(battle);
  const act = (type) => dispatch({ type, rolls: makeRolls() });

  // Keyboard: 1 strike, 2 special, 3 vial; Enter to continue after a fight.
  useEffect(() => {
    const onKey = (e) => {
      if (e.target.tagName === "INPUT" || e.repeat) return;
      // A focused button already handles Enter itself (the result card's
      // Continue is auto-focused), so only step in when focus is elsewhere.
      if (result && e.key === "Enter" && !e.target.closest?.("button")) return dispatch({ type: "BATTLE_DONE", rolls: makeRolls() });
      if (!heroTurn) return;
      if (e.key === "1") dispatch({ type: "HERO_ATTACK", rolls: makeRolls() });
      if (e.key === "2" && !specialWhy) dispatch({ type: "HERO_SPECIAL", rolls: makeRolls() });
      if (e.key === "3" && !healWhy) dispatch({ type: "HERO_HEAL", rolls: makeRolls() });
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [heroTurn, specialWhy, healWhy, result, dispatch]);

  const lowHp = hero.hp / hero.maxHp < 0.3;

  return (
    <section className={`battle ${battle.boss ? "battle-boss" : ""} ${lowHp ? "is-low" : ""}`}>
      {/* ---------------- Foe ---------------- */}
      <div className="foe">
        <div className="foe-art">
          <div
            key={lastEnemyHit?.id ?? "idle"}
            className={`foe-sigil ${lastEnemyHit && lastEnemyHit.kind !== "miss" ? `took-${lastEnemyHit.kind}` : ""} ${enemy.hp <= 0 ? "is-dead" : ""}`}
          >
            <Sigil name={enemy.name} boss={battle.boss} />
          </div>
          <div key={`lunge-${lastHeroHit?.id ?? 0}`} className={`foe-lunge ${lastHeroHit ? "lunging" : ""}`} />
          <Floaters events={battle.events} target="enemy" />
        </div>
        <div className="foe-info">
          {battle.boss && <p className="kicker">{enemy.title}</p>}
          <h2 className="foe-name">{enemy.name}</h2>
          <HealthBar hp={enemy.hp} maxHp={enemy.maxHp} label={battle.boss ? "Boss" : "Foe"} />
          <p className="foe-stats">
            ATK {enemy.attack} · SPD {enemy.speed} · <i>{enemy.special}</i>
          </p>
        </div>
      </div>

      {/* ---------------- Log ---------------- */}
      <div className="turn-banner" aria-live="polite">
        {result ? "" : heroTurn ? "Your turn" : `${enemy.name} is moving…`}
      </div>
      <ol className="battle-log" ref={logRef} aria-label="Battle log">
        {battle.log.map((line) => (
          <li key={line.id} className={`log-${line.tone}`}>
            {line.text}
          </li>
        ))}
      </ol>

      {/* ---------------- Hero ---------------- */}
      <div ref={heroPanelRef} className={`hero-panel ${heroHurtId !== null ? "took-hit" : ""}`}>
        <Floaters events={battle.events} target="hero" />
        <div className="hero-top">
          <div className="hero-id">
            <Sigil name={cls.name} hero className="hero-sigil" />
            <div>
              <h3>{hero.name}</h3>
              <p>
                {cls.name} · DEF {totalDefense(hero)} · SPD {totalSpeed(hero)} · CRIT {critChance(hero)}%
              </p>
            </div>
          </div>
          <div className="vials" title={`${hero.vials} of ${MAX_VIALS} Sunwell Vials`}>
            {Array.from({ length: Math.max(hero.vials, 1) }, (_, i) => (
              <span key={i} className={i < hero.vials ? "vial" : "vial vial-empty"} />
            ))}
          </div>
        </div>
        <HealthBar hp={hero.hp} maxHp={hero.maxHp} tone="hero" label="Health" />

        {hero.weapons.length > 1 && (
          <div className="wield" role="radiogroup" aria-label="Wielded weapon">
            {hero.weapons.map((w, i) => (
              <button
                key={w.name}
                role="radio"
                aria-checked={hero.wielded === i}
                className={`chip ${hero.wielded === i ? "is-on" : ""}`}
                onClick={() => dispatch({ type: "WIELD", index: i })}
                disabled={!!result}
              >
                {w.name}
              </button>
            ))}
          </div>
        )}

        <div className="actions">
          <button className="action action-strike" disabled={!heroTurn} onClick={() => act("HERO_ATTACK")}>
            <span className="action-key">1</span>
            <b>Strike</b>
            <small>
              {weapon.attack} dmg · {weapon.accuracy}% hit
            </small>
          </button>
          <button
            className="action action-special"
            disabled={!heroTurn || !!specialWhy}
            onClick={() => act("HERO_SPECIAL")}
            title={specialWhy ?? undefined}
          >
            <span className="action-key">2</span>
            <b>{weapon.special}</b>
            <small>{specialWhy ?? `${weapon.specialDamage} dmg · never misses`}</small>
          </button>
          <button
            className="action action-heal"
            disabled={!heroTurn || !!healWhy}
            onClick={() => act("HERO_HEAL")}
            title={healWhy ?? undefined}
          >
            <span className="action-key">3</span>
            <b>Sunwell Vial</b>
            <small>{healWhy ?? `+${hero.vialHeal} HP · ${hero.vials} left`}</small>
          </button>
        </div>
      </div>

      {/* ---------------- Result ---------------- */}
      {result && (
        <div className={`result result-${result}`} role="dialog" aria-label={result === "won" ? "Victory" : "Defeat"}>
          <div className="result-card">
            <p className="result-word">{result === "won" ? (battle.boss ? "Vanquished" : "Victory") : "Extinguished"}</p>
            {result === "won" ? (
              <p className="result-sub">
                <span className="cinder-icon" aria-hidden="true" /> +{battle.reward.toLocaleString()} cinders
                {battle.boss && <span className="result-grow"> · Max HP +{BOSS_GROWTH}</span>}
              </p>
            ) : (
              <p className="result-sub">{enemy.name} stands over your ashes.</p>
            )}
            <button className="btn btn-primary" autoFocus onClick={() => act("BATTLE_DONE")}>
              Continue
            </button>
          </div>
        </div>
      )}
    </section>
  );
}
