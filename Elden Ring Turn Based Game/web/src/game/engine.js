// The whole game as one reducer.
//
// The reducer is pure: anything random arrives in the action as `rolls`,
// an array of numbers in [0, 1) made by `makeRolls()` when the action is sent.
// This keeps React's StrictMode (which runs reducers twice) from rolling twice.
//
// Flow, mirroring the Python story_loop():
//   title -> create -> prologue steps -> area 0 steps -> area 1 steps -> ... -> ending
// An area's steps are: story intro, 1-2 minion battles, boss intro, boss battle,
// then a rest (with Tamsin's shop) or, in the last area, the ending choice.

import { CLASSES, makeArmor, makeWeapon } from "../data/classes.js";
import { ENEMIES, spawnEnemy } from "../data/enemies.js";
import { AREAS, ENDING, PROLOGUE } from "../data/areas.js";
import { MAX_VIALS, VIAL_COST } from "../data/shop.js";

const START_CINDERS = 100;
const START_VIALS = 6;
const VIAL_HEAL = 50;
const HEAL_COOLDOWN = 2;
const SPECIAL_COOLDOWN = 2;
const ENEMY_SPECIAL_CHANCE = 0.25; // 1 in 4, as in the Python game
export const BOSS_GROWTH = 15; // max HP gained for each boss felled

export const makeRolls = (n = 8) => Array.from({ length: n }, () => Math.random());

const randInt = (roll, min, max) => min + Math.floor(roll * (max - min + 1));

export const initialState = {
  screen: "title", // title | create | step | death | ending
  hero: null,
  areaIndex: -1, // -1 is the prologue
  steps: [],
  stepIndex: 0,
  battle: null,
  ending: null,
  saveOp: null, // { kind: "write" | "clear", data } — App writes it to localStorage
  nextId: 1,
};

// ---------------------------------------------------------------------------
// Hero helpers
// ---------------------------------------------------------------------------

export function createHero(name, classId) {
  const cls = CLASSES.find((c) => c.id === classId);
  return {
    name,
    classId,
    hp: cls.hp,
    maxHp: cls.hp,
    defense: cls.defense,
    speed: cls.speed,
    cinders: START_CINDERS,
    weapons: [makeWeapon(cls.weapon)],
    wielded: 0,
    armors: [makeArmor(cls.armor)],
    worn: 0,
    vials: START_VIALS,
    vialHeal: VIAL_HEAL + (cls.perk?.healBonus ?? 0),
    healCooldown: cls.perk?.healCooldown ?? HEAL_COOLDOWN,
  };
}

export const weaponOf = (hero) => hero.weapons[hero.wielded];
export const armorOf = (hero) => hero.armors[hero.worn];
export const totalDefense = (hero) => hero.defense + armorOf(hero).defense;
export const totalSpeed = (hero) => hero.speed + armorOf(hero).speed;
export const critChance = (hero) => weaponOf(hero).crit + armorOf(hero).crit;
export const critMultiplier = (hero) => Math.max(weaponOf(hero).critDamage, armorOf(hero).critDamage);

// Why an action is unavailable, or null if it can be used right now.
export function healBlocker(hero, battle) {
  if (battle.cooldowns.heal > 0) return `Recovering — ${battle.cooldowns.heal} turn${battle.cooldowns.heal > 1 ? "s" : ""}`;
  if (hero.vials <= 0) return "No vials left";
  if (hero.hp >= hero.maxHp) return "Already at full health";
  return null;
}

export function specialBlocker(battle) {
  const cd = battle.cooldowns.special;
  return cd > 0 ? `Gathering strength — ${cd} turn${cd > 1 ? "s" : ""}` : null;
}

// ---------------------------------------------------------------------------
// Steps
// ---------------------------------------------------------------------------

function prologueSteps() {
  return [{ type: "story", kicker: "Prologue", title: "The Bell-Crypt", text: PROLOGUE.intro, choices: PROLOGUE.choices }];
}

function areaSteps(areaIndex, rolls) {
  const area = AREAS[areaIndex];
  const steps = [{ type: "story", kicker: `Region ${areaIndex + 1} of ${AREAS.length}`, title: area.name, text: area.intro }];

  if (area.enemies.length) {
    // 1-2 minions, sampled without repeats (random.sample in the Python game).
    const count = randInt(rolls[0], 1, Math.min(2, area.enemies.length));
    const pool = [...area.enemies];
    for (let i = 0; i < count; i++) {
      const [name] = pool.splice(Math.floor(rolls[i + 1] * pool.length), 1);
      steps.push({ type: "battle", enemy: name, boss: false });
    }
  }

  steps.push({ type: "story", kicker: area.name, title: ENEMIES[area.boss].title || area.boss, text: area.bossIntro, ominous: true });
  steps.push({ type: "battle", enemy: area.boss, boss: true });
  steps.push(area.ending ? { type: "ending-choice" } : { type: "rest", finalStretch: !!area.finalStretch });
  return steps;
}

// Side effects of arriving at a step (starting a battle, resting at a shrine).
function enterStep(state) {
  const step = state.steps[state.stepIndex];
  if (step.type === "battle") {
    const enemy = spawnEnemy(step.enemy);
    const heroFirst = totalSpeed(state.hero) >= enemy.speed;
    const opener = step.boss ? `${enemy.name} bars the way.` : `A ${enemy.name} blocks your path!`;
    return {
      ...state,
      battle: {
        enemy,
        boss: step.boss,
        turn: heroFirst ? "hero" : "enemy",
        cooldowns: { heal: 0, special: 0 },
        log: [
          { id: state.nextId, text: opener, tone: "info" },
          { id: state.nextId + 1, text: heroFirst ? "You are faster. You strike first." : `${enemy.name} is faster and moves first.`, tone: "muted" },
        ],
        events: [],
        result: null,
        reward: 0,
      },
      nextId: state.nextId + 2,
    };
  }
  if (step.type === "rest") {
    const hero = { ...state.hero, hp: state.hero.maxHp };
    if (step.finalStretch) hero.vials = MAX_VIALS;
    return { ...state, hero, battle: null };
  }
  return { ...state, battle: null };
}

function goToArea(state, areaIndex, rolls) {
  return enterStep({ ...state, screen: "step", areaIndex, steps: areaSteps(areaIndex, rolls), stepIndex: 0 });
}

function advance(state, rolls) {
  if (state.stepIndex + 1 < state.steps.length) {
    return enterStep({ ...state, stepIndex: state.stepIndex + 1 });
  }
  return goToArea(state, state.areaIndex + 1, rolls);
}

// ---------------------------------------------------------------------------
// Combat
// ---------------------------------------------------------------------------

function pushLog(state, battle, entries) {
  let id = state.nextId;
  const log = [...battle.log, ...entries.map((entry) => ({ ...entry, id: id++ }))].slice(-40);
  return { battle: { ...battle, log }, nextId: id };
}

function floatEvent(state, battle, target, text, kind) {
  const event = { id: state.nextId, target, text, kind };
  return { battle: { ...battle, events: [...battle.events, event].slice(-6) }, nextId: state.nextId + 1 };
}

// Applies one damage/heal outcome: log lines + floating number, in one go.
function record(state, battle, { log, target, float, kind }) {
  let next = floatEvent(state, battle, target, float, kind);
  next = pushLog({ nextId: next.nextId }, next.battle, log);
  return next;
}

function finishHeroAction(state, hero, battle, nextId, rolls) {
  if (battle.enemy.hp <= 0) {
    const [min, max] = battle.enemy.reward;
    const reward = randInt(rolls[7], min, max);
    const grown = battle.boss
      ? { ...hero, maxHp: hero.maxHp + BOSS_GROWTH, hp: hero.hp + BOSS_GROWTH, cinders: hero.cinders + reward }
      : { ...hero, cinders: hero.cinders + reward };
    const lines = [{ text: `${battle.enemy.name} has fallen. +${reward.toLocaleString()} cinders.`, tone: "victory" }];
    if (battle.boss) lines.push({ text: `Your spark grows. Max HP +${BOSS_GROWTH}.`, tone: "heal" });
    const logged = pushLog({ nextId }, battle, lines);
    return { ...state, hero: grown, battle: { ...logged.battle, result: "won", turn: "over", reward }, nextId: logged.nextId };
  }
  return { ...state, hero, battle: { ...battle, turn: "enemy" }, nextId };
}

function heroAttack(state, special, rolls) {
  const { hero, battle } = state;
  if (battle?.turn !== "hero") return state;
  if (special && specialBlocker(battle)) return state;

  const weapon = weaponOf(hero);
  let enemy = battle.enemy;
  let outcome;

  if (special) {
    const dmg = weapon.specialDamage;
    enemy = { ...enemy, hp: Math.max(0, enemy.hp - dmg) };
    outcome = {
      log: [{ text: `You unleash ${weapon.special}! ${dmg} damage.`, tone: "special" }],
      target: "enemy", float: `-${dmg}`, kind: "special",
    };
  } else if (rolls[0] * 100 >= weapon.accuracy) {
    outcome = { log: [{ text: `Your ${weapon.name} swings wide. Miss!`, tone: "muted" }], target: "enemy", float: "MISS", kind: "miss" };
  } else {
    const crit = rolls[1] * 100 < critChance(hero);
    const dmg = crit ? Math.round(weapon.attack * critMultiplier(hero)) : weapon.attack;
    enemy = { ...enemy, hp: Math.max(0, enemy.hp - dmg) };
    outcome = {
      log: [{ text: crit ? `Critical strike with your ${weapon.name}! ${dmg} damage.` : `You strike with your ${weapon.name} for ${dmg} damage.`, tone: crit ? "crit" : "hit" }],
      target: "enemy", float: `-${dmg}`, kind: crit ? "crit" : "hit",
    };
  }

  const cooldowns = special ? { ...battle.cooldowns, special: SPECIAL_COOLDOWN } : battle.cooldowns;
  const next = record(state, { ...battle, enemy, cooldowns }, outcome);
  return finishHeroAction(state, hero, next.battle, next.nextId, rolls);
}

function heroHeal(state, rolls) {
  const { hero, battle } = state;
  if (battle?.turn !== "hero" || healBlocker(hero, battle)) return state;
  const hp = Math.min(hero.maxHp, hero.hp + hero.vialHeal);
  const healed = hp - hero.hp;
  const next = record(state, { ...battle, cooldowns: { ...battle.cooldowns, heal: hero.healCooldown } }, {
    log: [{ text: `You drink a Sunwell Vial and recover ${healed} HP. (${hero.vials - 1} left)`, tone: "heal" }],
    target: "hero", float: `+${healed}`, kind: "heal",
  });
  return finishHeroAction(state, { ...hero, hp, vials: hero.vials - 1 }, next.battle, next.nextId, rolls);
}

function enemyTurn(state, rolls) {
  const { hero, battle } = state;
  if (battle?.turn !== "enemy") return state;
  const enemy = battle.enemy;
  const def = totalDefense(hero);
  let dmg = 0;
  let outcome;

  if (rolls[0] < ENEMY_SPECIAL_CHANCE) {
    dmg = Math.max(1, enemy.specialDamage - def);
    outcome = { log: [{ text: `${enemy.name} uses ${enemy.special}! You take ${dmg} damage.`, tone: "danger" }], kind: "special" };
  } else if (rolls[1] * 100 >= enemy.accuracy) {
    outcome = { log: [{ text: `${enemy.name}'s attack misses.`, tone: "muted" }], kind: "miss" };
  } else {
    const crit = rolls[2] * 100 < enemy.crit;
    dmg = Math.max(1, Math.floor(enemy.attack * (crit ? enemy.critDamage : 1)) - def);
    outcome = {
      log: [{ text: crit ? `${enemy.name} lands a critical hit! You take ${dmg} damage.` : `${enemy.name} hits you for ${dmg} damage.`, tone: crit ? "danger" : "hurt" }],
      kind: crit ? "crit" : "hit",
    };
  }

  const heroAfter = { ...hero, hp: Math.max(0, hero.hp - dmg) };
  const next = record(state, battle, { ...outcome, target: "hero", float: dmg ? `-${dmg}` : "MISS" });

  if (heroAfter.hp <= 0) {
    const logged = pushLog({ nextId: next.nextId }, next.battle, [{ text: "Your flame gutters out.", tone: "danger" }]);
    return { ...state, hero: heroAfter, battle: { ...logged.battle, result: "lost", turn: "over" }, nextId: logged.nextId };
  }

  // Back to the hero: cooldowns tick down at the start of each of your turns.
  const cooldowns = {
    heal: Math.max(0, battle.cooldowns.heal - 1),
    special: Math.max(0, battle.cooldowns.special - 1),
  };
  return { ...state, hero: heroAfter, battle: { ...next.battle, turn: "hero", cooldowns }, nextId: next.nextId };
}

// ---------------------------------------------------------------------------
// Saving
// ---------------------------------------------------------------------------

export const SAVE_KEY = "ashveil-save-v1";

export function readSave() {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    const data = raw && JSON.parse(raw);
    const valid =
      data &&
      data.hero &&
      CLASSES.some((c) => c.id === data.hero.classId) &&
      Number.isInteger(data.areaIndex) &&
      data.areaIndex >= 0 &&
      data.areaIndex < AREAS.length;
    return valid ? data : null;
  } catch {
    return null;
  }
}

// ---------------------------------------------------------------------------
// Reducer
// ---------------------------------------------------------------------------

// The step the player is on right now, or null off the journey screens.
const currentStep = (state) => (state.screen === "step" ? state.steps[state.stepIndex] : null);

// Actions that only make sense on one kind of step. A stray second click or key
// press (e.g. double-clicking Continue) must not skip a battle or the shrine.
const STEP_FOR = {
  CHOOSE_PATH: (step) => step.type === "story" && !!step.choices,
  ADVANCE: (step) => step.type === "story" && !step.choices,
  BATTLE_DONE: (step, state) => step.type === "battle" && !!state.battle?.result,
  BUY_WEAPON: (step) => step.type === "rest" && !step.finalStretch,
  BUY_ARMOR: (step) => step.type === "rest" && !step.finalStretch,
  BUY_VIAL: (step) => step.type === "rest" && !step.finalStretch,
  SET_OUT: (step) => step.type === "rest",
  CHOOSE_ENDING: (step) => step.type === "ending-choice",
};

export function reducer(state, action) {
  const allowed = STEP_FOR[action.type];
  if (allowed) {
    const step = currentStep(state);
    if (!step || !allowed(step, state)) return state;
  }

  switch (action.type) {
    case "OPEN_CREATE":
      return { ...initialState, screen: "create" };

    case "NEW_GAME":
      return enterStep({
        ...initialState,
        screen: "step",
        hero: createHero(action.name, action.classId),
        areaIndex: -1,
        steps: prologueSteps(),
        stepIndex: 0,
        saveOp: { kind: "clear" },
      });

    case "LOAD_GAME":
      return goToArea({ ...initialState, hero: action.save.hero }, action.save.areaIndex, action.rolls);

    case "CHOOSE_PATH": {
      const choice = PROLOGUE.choices.find((c) => c.id === action.id);
      if (!choice) return state;
      const steps = [
        ...state.steps,
        { type: "story", kicker: "Prologue", title: choice.label, text: choice.result, ominous: true },
        { type: "battle", enemy: PROLOGUE.enemy, boss: false },
        { type: "story", kicker: "Prologue", title: "Into Ashveil", text: PROLOGUE.aftermath },
      ];
      return enterStep({ ...state, steps, stepIndex: state.stepIndex + 1 });
    }

    case "ADVANCE":
      return advance(state, action.rolls);

    case "HERO_ATTACK":
      return heroAttack(state, false, action.rolls);
    case "HERO_SPECIAL":
      return heroAttack(state, true, action.rolls);
    case "HERO_HEAL":
      return heroHeal(state, action.rolls);
    case "ENEMY_TURN":
      return enemyTurn(state, action.rolls);

    case "BATTLE_DONE":
      if (state.battle?.result === "lost") return { ...state, screen: "death" };
      return advance(state, action.rolls);

    case "WIELD":
      if (!state.hero?.weapons[action.index] || state.battle?.result) return state;
      return { ...state, hero: { ...state.hero, wielded: action.index } };
    case "WEAR":
      if (!state.hero?.armors[action.index] || state.battle) return state;
      return { ...state, hero: { ...state.hero, worn: action.index } };

    case "BUY_WEAPON": {
      const { hero } = state;
      if (hero.cinders < action.item.cost || hero.weapons.some((w) => w.name === action.item.name)) return state;
      return { ...state, hero: { ...hero, cinders: hero.cinders - action.item.cost, weapons: [...hero.weapons, action.item] } };
    }
    case "BUY_ARMOR": {
      const { hero } = state;
      if (hero.cinders < action.item.cost || hero.armors.some((a) => a.name === action.item.name)) return state;
      const armors = [...hero.armors, action.item];
      return { ...state, hero: { ...hero, cinders: hero.cinders - action.item.cost, armors, worn: armors.length - 1 } };
    }
    case "BUY_VIAL": {
      const { hero } = state;
      if (hero.cinders < VIAL_COST || hero.vials >= MAX_VIALS) return state;
      return { ...state, hero: { ...hero, cinders: hero.cinders - VIAL_COST, vials: hero.vials + 1 } };
    }

    // Leaving a shrine saves at the start of the next area (save_game in Python).
    case "SET_OUT": {
      const saveOp = { kind: "write", data: { hero: state.hero, areaIndex: state.areaIndex + 1, savedAt: Date.now() } };
      return advance({ ...state, saveOp }, action.rolls);
    }

    case "CHOOSE_ENDING":
      if (!ENDING.choices.some((c) => c.id === action.id)) return state;
      return { ...state, screen: "ending", ending: action.id, saveOp: { kind: "clear" } };

    case "TO_TITLE":
      return { ...initialState };

    default:
      return state;
  }
}
