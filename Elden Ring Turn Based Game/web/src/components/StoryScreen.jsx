import { useEffect } from "react";
import { makeRolls } from "../game/engine.js";

export default function StoryScreen({ step, dispatch }) {
  const paragraphs = step.text.split("\n\n");
  const next = () => dispatch({ type: "ADVANCE", rolls: makeRolls() });

  // Enter or Space continues when there is nothing to choose.
  useEffect(() => {
    if (step.choices) return undefined;
    const onKey = (e) => {
      if ((e.key === "Enter" || e.key === " ") && e.target === document.body) {
        e.preventDefault();
        dispatch({ type: "ADVANCE", rolls: makeRolls() });
      }
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [step, dispatch]);

  return (
    <article className={`story ${step.ominous ? "story-ominous" : ""}`}>
      <p className="kicker">{step.kicker}</p>
      <h2 className="story-title">{step.title}</h2>
      <div className="story-rule" aria-hidden="true" />
      <div className="story-body">
        {paragraphs.map((p, i) => (
          <p key={i} style={{ animationDelay: `${0.15 + i * 0.35}s` }} className={p.startsWith('"') ? "speech" : ""}>
            {p}
          </p>
        ))}
      </div>

      <div className="story-actions" style={{ animationDelay: `${0.3 + paragraphs.length * 0.35}s` }}>
        {step.choices ? (
          step.choices.map((c) => (
            <button key={c.id} className="btn btn-choice" onClick={() => dispatch({ type: "CHOOSE_PATH", id: c.id })}>
              {c.label}
              <small>{c.hint}</small>
            </button>
          ))
        ) : (
          <button className="btn btn-primary" onClick={next} autoFocus>
            {step.ominous ? "Draw your weapon" : "Continue"}
          </button>
        )}
      </div>
    </article>
  );
}
