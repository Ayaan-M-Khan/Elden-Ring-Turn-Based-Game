import { useState } from "react";
import { makeRolls, readSave } from "../game/engine.js";
import { AREAS } from "../data/areas.js";
import { CLASSES } from "../data/classes.js";

export default function TitleScreen({ dispatch }) {
  const [save] = useState(readSave);
  const [confirming, setConfirming] = useState(false);

  const startNew = () => (save && !confirming ? setConfirming(true) : dispatch({ type: "OPEN_CREATE" }));

  return (
    <section className="title-screen">
      <p className="title-kicker">A turn-based tale of the last light</p>
      <h1 className="wordmark">
        Ash<span>veil</span>
      </h1>
      <p className="title-lede">
        The Sun-Bell has cracked, and a grey Veil smothers the world. Climb to the top of the Rime Spire,
        and decide what the Bell's last note will be.
      </p>

      <div className="title-actions">
        {save && (
          <button className="btn btn-primary" onClick={() => dispatch({ type: "LOAD_GAME", save, rolls: makeRolls() })}>
            Continue
            <small>
              {save.hero.name}, {CLASSES.find((c) => c.id === save.hero.classId)?.name} · {AREAS[save.areaIndex].name}
            </small>
          </button>
        )}
        <button className={`btn ${save ? "btn-ghost" : "btn-primary"}`} onClick={startNew}>
          {confirming ? "Abandon your saved journey?" : "New Journey"}
          {confirming && <small>Click again to start over</small>}
        </button>
      </div>
    </section>
  );
}
