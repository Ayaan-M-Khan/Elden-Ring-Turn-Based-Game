# Ashveil

A turn-based dark fantasy RPG that runs in the browser, built with React and Vite.

Ashveil is the browser version of the Python terminal game in the folder above. It keeps the Python game's systems: 8 starting classes, turn-based combat with cooldowns, healing vials, the area → minions → boss → rest-and-shop loop, saving, and a choice between two endings. The world, story, characters, enemies and gear are all new.

## The story

Long ago the Sun-Bell rang each dawn from the top of the world, and its note kept the day alive. Then the Bell cracked, and a grey Veil fell across the land. You are a Wick, one of the few who still carry a spark of the old fire. Climb from the Bell-Crypt of Low Varrow to the top of the Rime Spire and decide what the Bell's last note will be.

## Running it

You need [Node.js](https://nodejs.org) 18 or later.

```sh
npm install
npm run dev       # play at the address Vite prints, usually http://localhost:5173
npm run build     # production build into dist/
npm run preview   # serve the production build
```

## How to play

- **Create your Wick.** Pick a name and one of 8 classes. Each class has its own health, defense, speed and starting gear.
- **Fight.** The faster fighter moves first. On your turn you can:
  - **Strike** (key `1`): your weapon's normal attack. It can miss or land a critical hit.
  - **Special** (key `2`): your weapon's special move. It always hits, but you must wait a turn before using it again.
  - **Sunwell Vial** (key `3`): restores health. You have a limited number, and you must wait a turn between drinks.
- **Rest.** After each boss you rest at a Lantern Shrine. Your health is fully restored, and you can trade cinders with Tamsin for weapons, armor and vial refills. Stronger gear unlocks as you go further.
- **Grow.** Each boss you defeat raises your maximum health by 15.
- **Save.** The game saves to your browser when you leave a shrine. If you fall, you can rekindle at the last shrine.

## Project layout

```
src/
  App.jsx              screen switcher, HUD, area colour theme
  styles.css           all styling (each area tints the page through CSS variables)
  game/engine.js       the whole game as one pure reducer: story steps, combat, shop, saving
  data/                classes, enemies, areas and story text, shop stock
  components/          Title, Create, Story, Battle, Rest (shop), End screens,
                       plus HealthBar, Sigil (generated enemy emblems) and Embers
```

The game logic never calls `Math.random()` inside the reducer. Each action carries its own dice rolls, which keeps the reducer pure and safe under React's StrictMode.
