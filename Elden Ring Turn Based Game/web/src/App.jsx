import { useEffect, useReducer } from "react";
import { initialState, reducer, SAVE_KEY } from "./game/engine.js";
import { AREAS, PROLOGUE } from "./data/areas.js";
import { CLASSES } from "./data/classes.js";
import Embers from "./components/Embers.jsx";
import TitleScreen from "./components/TitleScreen.jsx";
import CreateScreen from "./components/CreateScreen.jsx";
import StoryScreen from "./components/StoryScreen.jsx";
import BattleScreen from "./components/BattleScreen.jsx";
import RestScreen from "./components/RestScreen.jsx";
import { DeathScreen, EndingChoiceScreen, EndingScreen } from "./components/EndScreens.jsx";

export default function App() {
  const [state, dispatch] = useReducer(reducer, initialState);
  const { screen, hero, areaIndex, steps, stepIndex } = state;

  // Persist saves the reducer asks for (it can't touch localStorage itself).
  useEffect(() => {
    if (!state.saveOp) return;
    try {
      if (state.saveOp.kind === "write") localStorage.setItem(SAVE_KEY, JSON.stringify(state.saveOp.data));
      else localStorage.removeItem(SAVE_KEY);
    } catch {
      // Storage can be unavailable (private mode); the game still plays.
    }
  }, [state.saveOp]);

  const area = areaIndex >= 0 ? AREAS[areaIndex] : null;
  const palette = screen === "title" || screen === "create" ? PROLOGUE.palette : (area ?? PROLOGUE).palette;
  const step = screen === "step" ? steps[stepIndex] : null;

  let body;
  if (screen === "title") body = <TitleScreen dispatch={dispatch} />;
  else if (screen === "create") body = <CreateScreen dispatch={dispatch} />;
  else if (screen === "death") body = <DeathScreen dispatch={dispatch} hero={hero} />;
  else if (screen === "ending") body = <EndingScreen dispatch={dispatch} hero={hero} endingId={state.ending} />;
  else if (step.type === "story") body = <StoryScreen key={`${areaIndex}-${stepIndex}`} step={step} dispatch={dispatch} />;
  else if (step.type === "battle") body = <BattleScreen key={`${areaIndex}-${stepIndex}`} state={state} dispatch={dispatch} />;
  else if (step.type === "rest") body = <RestScreen key={`${areaIndex}-${stepIndex}`} state={state} step={step} dispatch={dispatch} />;
  else body = <EndingChoiceScreen dispatch={dispatch} />;

  const inJourney = hero && screen === "step";
  const cls = hero && CLASSES.find((c) => c.id === hero.classId);

  return (
    <div
      className={`app ${step?.ominous || step?.type === "battle" ? "is-tense" : ""}`}
      style={{ "--sky": palette.sky, "--haze": palette.haze, "--accent": palette.accent }}
    >
      <div className="backdrop" aria-hidden="true" />
      <Embers />

      {inJourney && (
        <header className="hud">
          <div className="hud-brand">
            <span className="hud-mark">◈</span> Ashveil
          </div>
          <div className="hud-where">{area ? area.name : "The Bell-Crypt"}</div>
          <div className="hud-hero">
            <span className="hud-name">
              {hero.name} <small>{cls.name}</small>
            </span>
            <span className="hud-cinders" title="Cinders">
              <span className="cinder-icon" aria-hidden="true" />
              {hero.cinders.toLocaleString()}
            </span>
          </div>
        </header>
      )}

      <main className="stage">{body}</main>
    </div>
  );
}
