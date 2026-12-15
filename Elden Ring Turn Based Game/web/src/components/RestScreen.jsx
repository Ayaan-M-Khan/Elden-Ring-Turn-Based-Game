import { useState } from "react";
import { makeRolls } from "../game/engine.js";
import { AREAS } from "../data/areas.js";
import { MAX_VIALS, SHOP_TIERS, VIAL_COST } from "../data/shop.js";

const signed = (n) => (n > 0 ? `+${n}` : `${n}`);

function Price({ cost, cinders }) {
  return (
    <span className={`price ${cinders < cost ? "is-short" : ""}`}>
      <span className="cinder-icon" aria-hidden="true" />
      {cost.toLocaleString()}
    </span>
  );
}

function Shop({ hero, areaIndex, dispatch }) {
  const [tab, setTab] = useState("weapons");
  const cleared = areaIndex + 1;
  const owned = new Set([...hero.weapons, ...hero.armors].map((i) => i.name));

  return (
    <div className="shop">
      <header className="shop-head">
        <div>
          <p className="kicker">Tamsin the Lampwright</p>
          <h3>"Cinders first, questions never."</h3>
        </div>
        <div className="tabs" role="tablist">
          {["weapons", "armor", "vials"].map((t) => (
            <button key={t} role="tab" aria-selected={tab === t} className={`tab ${tab === t ? "is-on" : ""}`} onClick={() => setTab(t)}>
              {t}
            </button>
          ))}
        </div>
      </header>

      {tab === "vials" ? (
        <div className="vial-shop">
          <div className="vials vials-big">
            {Array.from({ length: MAX_VIALS }, (_, i) => (
              <span key={i} className={i < hero.vials ? "vial" : "vial vial-empty"} />
            ))}
          </div>
          <p>
            Sunwell Vials: <b>{hero.vials}</b> / {MAX_VIALS}. Each restores {hero.vialHeal} HP.
          </p>
          <button
            className="btn btn-primary"
            disabled={hero.vials >= MAX_VIALS || hero.cinders < VIAL_COST}
            onClick={() => dispatch({ type: "BUY_VIAL" })}
          >
            {hero.vials >= MAX_VIALS ? "Vials are full" : "Refill one vial"} <Price cost={VIAL_COST} cinders={hero.cinders} />
          </button>
        </div>
      ) : (
        <div className="wares">
          {SHOP_TIERS.map((tier, t) => {
            const locked = cleared < tier.unlockAfter;
            const items = tab === "weapons" ? tier.weapons : tier.armor;
            return (
              <div key={t} className={`tier ${locked ? "is-locked" : ""}`}>
                <p className="tier-label">
                  {locked ? `Sealed until you clear ${AREAS[tier.unlockAfter - 1].name}` : `Tier ${["I", "II", "III", "IV"][t]}`}
                </p>
                {!locked &&
                  items.map((item) => {
                    const have = owned.has(item.name);
                    return (
                      <div key={item.name} className="ware">
                        <div className="ware-main">
                          <b>{item.name}</b>
                          {tab === "weapons" ? (
                            <small>
                              ATK {item.attack} · HIT {item.accuracy}% · CRIT {item.crit}% ×{item.critDamage} · <i>{item.special}</i> {item.specialDamage}
                            </small>
                          ) : (
                            <small>
                              DEF {item.defense} · SPD {signed(item.speed)} · CRIT {signed(item.crit)}% ×{item.critDamage}
                            </small>
                          )}
                        </div>
                        {have ? (
                          <span className="owned">Owned</span>
                        ) : (
                          <button
                            className="btn btn-small"
                            disabled={hero.cinders < item.cost}
                            onClick={() => dispatch({ type: tab === "weapons" ? "BUY_WEAPON" : "BUY_ARMOR", item })}
                          >
                            Buy <Price cost={item.cost} cinders={hero.cinders} />
                          </button>
                        )}
                      </div>
                    );
                  })}
              </div>
            );
          })}
        </div>
      )}
    </div>
  );
}

export default function RestScreen({ state, step, dispatch }) {
  const { hero, areaIndex } = state;
  const area = AREAS[areaIndex];

  return (
    <section className={`rest ${step.finalStretch ? "rest-final" : ""}`}>
      <div className="shrine">
        <div className="lamp" aria-hidden="true">
          <span className="lamp-flame" />
        </div>
        <p className="kicker">Lantern Shrine · {area.name}</p>
        <h2>Rest by the flame</h2>
        <div className="story-body">
          {area.restText.split("\n\n").map((p, i) => (
            <p key={i} style={{ animationDelay: `${0.1 + i * 0.3}s` }}>
              {p}
            </p>
          ))}
        </div>
        <p className="restored">
          HP fully restored · {hero.hp} / {hero.maxHp}
          {step.finalStretch && ` · Vials refilled to ${MAX_VIALS}`}
        </p>

        <div className="loadout">
          <h4>Weapon in hand</h4>
          <div className="wield">
            {hero.weapons.map((w, i) => (
              <button key={w.name} className={`chip ${hero.wielded === i ? "is-on" : ""}`} onClick={() => dispatch({ type: "WIELD", index: i })}>
                {w.name} <small>{w.attack}</small>
              </button>
            ))}
          </div>
          <h4>Armor worn</h4>
          <div className="wield">
            {hero.armors.map((a, i) => (
              <button key={a.name} className={`chip ${hero.worn === i ? "is-on" : ""}`} onClick={() => dispatch({ type: "WEAR", index: i })}>
                {a.name} <small>{a.defense}</small>
              </button>
            ))}
          </div>
        </div>

        <button className="btn btn-primary set-out" onClick={() => dispatch({ type: "SET_OUT", rolls: makeRolls() })}>
          Set out for {AREAS[areaIndex + 1].name}
          <small>Your progress is saved when you leave</small>
        </button>
      </div>

      {!step.finalStretch && <Shop hero={hero} areaIndex={areaIndex} dispatch={dispatch} />}
    </section>
  );
}
