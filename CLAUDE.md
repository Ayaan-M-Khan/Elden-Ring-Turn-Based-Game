# Elden Ring Turn-Based Game (earlier version)

An early Python terminal RPG. The current version is in the separate Elden-Ring repo, so make improvements there unless this copy is named.

## Commands

Run from the root unless noted. These worked when this file was written, except where it says "not run" or "fails".

| What | Command | Notes |
|---|---|---|
| Run | `python "Elden Ring Turn Based Game/main.py"` | Standard library only. Reached its first question; not played through |

## Where things are

| Path | What it is |
|---|---|
| `Elden Ring Turn Based Game/main.py` | Player, combat, saving and the story loop |
| `Elden Ring Turn Based Game/storyline.py` | Enemies, areas, story text and shop |
| `Elden Ring Turn Based Game/EROldSave.py` | An old version, not used |

## Rules

- The folder name has spaces, so quote it in commands.
- Playing the game rewrites the tracked `save.txt`. Don't commit that by accident.
- There are no automated tests. After a change, run it and try the part you changed.
- The version is in `VERSION`, and the README links to that release. Change both together, and only for a release.
