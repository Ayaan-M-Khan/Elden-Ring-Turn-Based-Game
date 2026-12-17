import { useState } from "react";
import { makeRolls, readSave } from "../game/engine.js";
import { AREAS, ENDING } from "../data/areas.js";

export function EndingChoiceScreen({ dispatch }) {
  return (
    <article className="story story-ending">
      <p className="kicker">The top of the world</p>
      <h2 className="story-title">The Last Note</h2>
      <div className="story-rule" aria-hidden="true" />
      <div className="story-body">
        {ENDING.prompt.split("\n\n").map((p, i) => (
          <p key={i} style={{ animationDelay: `${0.15 + i * 0.4}s` }}>
            {p}
          </p>
        ))}
      </div>
      <div className="story-actions ending-choices" style={{ animationDelay: "1s" }}>
        {ENDING.choices.map((c) => (
          <button key={c.id} className={`btn btn-choice choice-${c.id}`} onClick={() => dispatch({ type: "CHOOSE_ENDING", id: c.id })}>
            {c.label}
            <small>{c.hint}</small>
          </button>
        ))}
      </div>
    </article>
  );
}

export function EndingScreen({ hero, endingId, dispatch }) {
  const ending = ENDING.choices.find((c) => c.id === endingId);
  return (
    <article className={`story ending ending-${endingId}`}>
      <p className="kicker">Ending</p>
      <h2 className="story-title">{ending.title}</h2>
      <div className="story-rule" aria-hidden="true" />
      <div className="story-body">
        {ending.text(hero.name, hero.cinders)
          .split("\n\n")
          .map((p, i) => (
            <p key={i} style={{ animationDelay: `${0.3 + i * 0.6}s` }}>
              {p}
            </p>
          ))}
      </div>
      <div className="story-actions" style={{ animationDelay: "3s" }}>
        <p className="thanks">Thank you for playing.</p>
        <button className="btn btn-primary" onClick={() => dispatch({ type: "TO_TITLE" })}>
          Return to title
        </button>
      </div>
    </article>
  );
}

export function DeathScreen({ hero, dispatch }) {
  const [save] = useState(readSave);
  return (
    <article className="story death">
      <p className="kicker">Your flame gutters out</p>
      <h2 className="story-title">Extinguished</h2>
      <div className="story-rule" aria-hidden="true" />
      <div className="story-body">
        <p>
          The Veil settles over {hero.name} like snow. Somewhere far below, a shrine lamp flickers, waiting to be lit
          again.
        </p>
      </div>
      <div className="story-actions">
        {save && (
          <button className="btn btn-primary" onClick={() => dispatch({ type: "LOAD_GAME", save, rolls: makeRolls() })}>
            Rekindle at the last shrine
            <small>Return to the start of {AREAS[save.areaIndex].name}</small>
          </button>
        )}
        <button className={`btn ${save ? "btn-ghost" : "btn-primary"}`} onClick={() => dispatch({ type: "OPEN_CREATE" })}>
          Begin a new journey
        </button>
        <button className="btn btn-ghost" onClick={() => dispatch({ type: "TO_TITLE" })}>
          Title screen
        </button>
      </div>
    </article>
  );
}
