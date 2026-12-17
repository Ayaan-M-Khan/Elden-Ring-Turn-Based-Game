import { useState } from "react";
import { CLASSES } from "../data/classes.js";

// Scales for the little stat bars on each class card.
const SCALE = { hp: 150, atk: 22, def: 18, spd: 26, crit: 42 };

function StatBar({ label, value, max }) {
  return (
    <div className="statbar">
      <span>{label}</span>
      <div className="statbar-track">
        <div style={{ width: `${Math.min(100, (value / max) * 100)}%` }} />
      </div>
      <b>{value}</b>
    </div>
  );
}

export default function CreateScreen({ dispatch }) {
  const [name, setName] = useState("");
  const [classId, setClassId] = useState(null);
  const [touched, setTouched] = useState(false);

  const trimmed = name.trim();
  const nameError = !trimmed
    ? "You must have a name, Wick."
    : !/^[A-Za-z ]+$/.test(trimmed)
      ? "Letters and spaces only."
      : trimmed.length > 20
        ? "Twenty letters at most."
        : null;

  const begin = (event) => {
    event.preventDefault();
    setTouched(true);
    if (!nameError && classId) dispatch({ type: "NEW_GAME", name: trimmed, classId });
  };

  return (
    <form className="create-screen" onSubmit={begin}>
      <header className="screen-head">
        <p className="kicker">A new Wick awakens</p>
        <h2>Who were you, before the Veil?</h2>
      </header>

      <label className="name-field">
        <span>Name</span>
        <input
          value={name}
          onChange={(e) => setName(e.target.value)}
          onBlur={() => setTouched(true)}
          placeholder="Enter your name"
          maxLength={24}
          autoFocus
          aria-invalid={touched && !!nameError}
        />
        {touched && nameError && <em className="field-error">{nameError}</em>}
      </label>

      <div className="class-grid" role="radiogroup" aria-label="Starting class">
        {CLASSES.map((cls) => {
          const [wName, atk, , , wCrit, , special, specialDmg] = cls.weapon;
          const [aName, aDef, aSpd, aCrit] = cls.armor;
          return (
            <button
              type="button"
              key={cls.id}
              role="radio"
              aria-checked={classId === cls.id}
              className={`class-card ${classId === cls.id ? "is-picked" : ""}`}
              onClick={() => setClassId(cls.id)}
            >
              <h3>{cls.name}</h3>
              <p className="class-blurb">{cls.blurb}</p>
              <StatBar label="HP" value={cls.hp} max={SCALE.hp} />
              <StatBar label="ATK" value={atk} max={SCALE.atk} />
              <StatBar label="DEF" value={cls.defense + aDef} max={SCALE.def} />
              <StatBar label="SPD" value={cls.speed + aSpd} max={SCALE.spd} />
              <StatBar label="CRIT" value={wCrit + aCrit} max={SCALE.crit} />
              <p className="class-gear">
                {wName} · <i>{special}</i> ({specialDmg})
                <br />
                {aName}
              </p>
            </button>
          );
        })}
      </div>

      <div className="create-foot">
        {touched && !classId && <em className="field-error">Choose a class.</em>}
        <button type="button" className="btn btn-ghost" onClick={() => dispatch({ type: "TO_TITLE" })}>
          Back
        </button>
        <button type="submit" className="btn btn-primary">
          Awaken
        </button>
      </div>
    </form>
  );
}
