# RKL Spawn Monster (free pack)

MMO-style monsters for your FiveM server: levels, health bars, attacks you can see coming, groups with a leader, a world boss with
phases, and an arena portal to our own arena map. You place, change and test everything from one in-game menu, **without coding**.

This free pack comes with **the goblins** and **the Troll Lord** world boss.

**[Open the interactive guide](https://rklgaming.github.io/spawnmonster/)**: install checklist, the monsters, a clickable tour of the
menu, the arena, how-tos in plain words and fixes.

![The Troll Lord](docs/img/trolllord_splash.webp)

## What you get

| | |
|---|---|
| **6 goblins** | Goblin (Lv 5), Hooded Goblin (Lv 7), Goblin Archer (Lv 16), Goblin Warrior (Lv 19), Goblin Shaman (Lv 20) and the Greedy Goblin (Lv 23, a mini boss who leads the Goblin Warband). Each with its own attacks. |
| **The Troll Lord** | A level 65 world boss: 80,000 health, 8 attacks in three phases, plus a stone skin, a heal, a frenzy and a warband he calls in. He mixes his attacks and does not use the same one twice in a row. He can come back by himself on a timetable. |
| **The admin menu** | `/spawnmenu`: change any monster, spawn spots, groups, loot tables, the world boss times, the name plates, the sounds. Saved on the server, works at once. |
| **The arena portal** | Open a portal anywhere; players walk in and fight a boss on our colosseum in the sky (its own routing bucket), then walk back out. Works with one player. |
| **Arena maps** | Build your own arena maps from pieces: 3 sizes, 4 wall pieces, 24 props (fire and light, stone and ruins, arms and banners, obstacles, supplies). Build them on a plan in the menu, or stand inside the map and build it there (`/arenaedit`). |
| **Make your own monsters** | Any ped (GTA, ours, or your own ped pack) in 8 guided steps: model, role, strength, behaviour, attacks, weapon, look, review. [Step-by-step guide](https://rklgaming.github.io/spawnmonster/#make). |
| **91 ready spells** | Fire, ice, lightning, earth, nature, poison, water, wind, shadow, holy, arcane and physical attacks to give any monster. [See them all](https://rklgaming.github.io/spawnmonster/#spells). |
| **Make your own bosses** | Phases, waves of helpers, any spell of the library, its own loot, and the world boss timetable. [How](https://rklgaming.github.io/spawnmonster/#newboss). |
| **Look** | See a model with its parts, skins and colourways before you save it. |
| **Sounds** | Every sound's volume and file in game (Settings -> Sounds), your own `.ogg` / `.mp3` / `.wav` files, and new sounds of your own for your monsters and bosses. The world boss is announced with a small card at the top left. |

![The admin menu](docs/img/roster.webp)

## Install (short version)

1. Download the pack from our **Tebex** store and copy `rklspawnmonster` and the `[peds]` folder into your server's `resources`.
2. Add to `server.cfg`:
   ```
   ensure [peds]
   ensure rklspawnmonster
   add_ace group.admin rklspawnmonster.admin allow
   ```
3. Restart the **whole server**. In game type `/spawnmenu` and press **Spawn** on a goblin.

Needs a FiveM server with OneSync on (txAdmin's default). No database. Works with ESX, QBCore, Qbox or no framework.
After every update: restart the whole server (not just the resource) and keep the `data` folder: your changes live there.

The full step-by-step, with pictures: **[the guide](https://rklgaming.github.io/spawnmonster/#install)**.

## Pictures

| | |
|---|---|
| ![Arena portal](docs/img/arena_portal.webp) | ![Inside the colosseum](docs/img/arena_inside.webp) |
| The arena portal | Inside the colosseum |
| ![Arena map editor](docs/img/arena_editor.webp) | ![Look panel](docs/img/look_panel.webp) |
| The arena map editor | The Look panel |

---
RKL Spawn Monster is made by RKL Gaming. This repository holds the guide only; the pack is downloaded from our Tebex store.
