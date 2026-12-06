/* RKL Spawn Monster guide: annotated screenshots, plain-word recipes, glossary pop-ups. */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));

  // ------------------------------------------------------------------ annotated screenshots
  // spots: [x %, y %, title, text]
  const SHOTS = {
    roster: {
      img: 'img/roster.webp', w: 1600, h: 414, alt: 'Monsters, Roster: the goblin cards',
      caption: '/spawnmenu → Monsters → Roster.',
      spots: [
        [7, 21.7, 'The parts', 'Monsters, Live (what is happening now, the arena), Settings. Below: the player views (Records).'],
        [22, 21.1, 'The pages', 'Roster (the monsters), Groups, Spots (where they live), Loot (what they drop).'],
        [17, 39.1, 'Families', 'Show one family only, or All.'],
        [45, 31.5, 'Search and filters', 'Find a monster by name, tier (normal, elite, mini boss), element or on / off.'],
        [96, 31.5, '+ New', 'Make a new monster. Start from one that exists: everything is filled in, change only what you want.'],
        [34, 45.7, 'A monster card', 'Name, title, level, tier and element. "Leads 5 x Goblin" = it is the leader of a group.'],
        [35, 84.8, 'Spawn / Aim / Arena', 'Spawn = next to you. Aim = where you look. Arena = open an arena ring with it (mini bosses and bosses). The - 1 + picks how many.'],
        [41.5, 84.8, 'Edit', 'The pencil opens the editor: health, level, attacks, model, look, loot ...'],
        [70, 65.2, 'Switched off', 'A grey card is switched off (it never spawns). Turn it on in its editor.'],
      ],
    },
    spots: {
      img: 'img/spots.webp', w: 1600, h: 594, alt: 'Monsters, Spots: make a spawn spot in five steps',
      caption: '/spawnmenu → Monsters → Spots.',
      spots: [
        [27, 23.5, '1 What', 'A monster or a whole group.'],
        [25, 29.5, '2 Where', 'Stand there and press Use my position, or At my aim for the point you look at.'],
        [50, 41.7, '3 How many and how often', 'Count, how far they spread (radius), the respawn time, and the wake range: they only appear when a player comes this close.'],
        [27, 52.3, '4 When', 'Any time, or only between two hours (night-only goblins, for example).'],
        [88, 58.3, '5 Save', 'Save spot, or Save + spawn now to see them at once.'],
        [30, 91.7, 'Your spots', 'Every spot with its count, respawn, wake range, hours and how many are alive. "Why not spawning" tells you what holds it back.'],
        [93, 91.7, 'On / off / delete', 'Pause a spot without losing it, move it, or delete it.'],
      ],
    },
    arena_tab: {
      img: 'img/arena_tab.webp', w: 1600, h: 765, alt: 'Live, Arena: open an arena portal, start the round, arena maps',
      caption: '/spawnmenu → Live → Arena.',
      spots: [
        [20.6, 18.3, 'The boss', 'Who you will fight: any mini boss or boss.'],
        [40.9, 18.3, 'Open arena here', 'The simple arena: a ring drawn around you, right where you stand.'],
        [20.5, 30, 'The map', 'Which arena map the portal leads to.'],
        [32.5, 30, 'Open arena portal here', 'The gate appears 5 m in front of you. Press E at it to go in.'],
        [17, 44.4, 'Your arena', 'Its state: open (people can join), countdown, live, then it closes.'],
        [92.5, 44.4, 'Start / Stop', 'Start the round once you are in (it works alone). Stop ends it; everyone comes back out.'],
        [24.2, 76.3, 'New map', 'Build a new arena map from pieces.'],
        [31.3, 76.3, 'Leave preview', 'Back from the map editor\'s preview, from anywhere.'],
        [85.5, 90.5, 'Build in world', 'Stand inside this map and build it there with the in-game editor.'],
        [91, 90.5, 'Edit / Delete', 'Change a map on the plan, or delete one you saved (the built-in Colosseum stays).'],
      ],
    },
    arena_world: {
      img: 'img/arena_world.webp?v=2', w: 1360, h: 640, alt: 'The in-game arena editor: the bar at the top of the screen and the side panel with a brazier picked',
      caption: '/arenaedit colosseum (or Build in world): the bar at the top, the panel on the right. Here a brazier is picked.',
      spots: [
        [7.1, 3.8, 'Tools', 'Select (click a piece), Props (put props down), Walls (give the wall slots their pieces).'],
        [21, 3.8, 'Size', 'Small, Medium or Large. The props stay inside the floor.'],
        [30.8, 3.8, 'Snap', 'Click it to step through free, 0.1, 0.25, 0.5 and 1 m.'],
        [37.6, 3.8, 'Undo / Redo', 'Also Ctrl+Z and Ctrl+Y.'],
        [46.5, 3.8, 'Overview / Walk', 'Overview: the whole map from above. Walk: get down and walk it yourself (Left Alt = back to building).'],
        [53.7, 3.8, 'Save / Leave', 'Save keeps the map. Leave takes you back where you were; with unsaved changes, click it twice.'],
        [32.4, 46.9, 'The world', 'You fly here. Hold the right mouse button to look around, WASD to fly, click a piece to select it.'],
        [96.8, 10.5, 'The map', 'Its name, id and size; unsaved until you press Save.'],
        [79.3, 13.9, 'What a click does', 'This line says what your next click will do, or what just happened.'],
        [88.6, 30.6, 'Exact numbers', 'Heading, X and Y step by step (or drag the gizmo in the world).'],
        [83.8, 39.8, 'Duplicate / Copy / Go to / Delete', 'Duplicate puts a copy next to it. Copy, then Ctrl+V, puts it down again. Go to flies the camera to it.'],
        [87, 51.1, 'Keys', 'Opens the list of keys.'],
        [87, 68.8, 'Swap the prop', 'Turn the picked prop into another one. The 24 props are listed under five headings (scroll the panel for the rest).'],
      ],
    },
    arena_editor: {
      img: 'img/arena_editor.webp?v=2', w: 1580, h: 640, alt: 'The arena map editor: a plan of the colosseum with wall slots, props and the start arrow',
      caption: 'The arena map editor (here a stele is picked).',
      spots: [
        [5.7, 5.3, 'Name and id', 'The name players see, and the id it is saved under (a-z, 0-9 and _).'],
        [22.2, 5.3, 'Size', 'Small 16 m (12 wall slots), Medium 22 m (16), Large 30 m (20).'],
        [30.3, 5.3, 'Preview in world', 'Stand on the map alone and watch every change happen.'],
        [37.7, 5.3, 'Build in world', 'Stand inside this map and build it there with the in-game editor.'],
        [42.7, 5.3, 'Save', 'Keep the map. Pick it in the map list when you open a portal.'],
        [6.2, 22.7, 'Wall slots', 'The ring: click a slot to choose its piece (arches, plain, banner, gate).'],
        [13.7, 21.4, 'A prop', 'Drag it to move it. The short line shows where it faces.'],
        [20.7, 40.9, 'Start arrow', 'Where players appear and which way they face. Drag it.'],
        [63.3, 21.6, 'Swap the prop', 'Turn the picked prop into another one.'],
        [45.4, 34.4, 'Turn it', 'Turn 15 degrees left or right, or use the slider.'],
        [41.1, 39.7, 'Copy / Delete', 'A copy appears next to it.'],
        [63.3, 53.1, 'Add a prop', 'Any of the 24 props, from braziers to hay bales. Up to 48 on one map.'],
      ],
    },
    wz_model: {
      img: 'img/wz_model.webp', w: 1600, h: 594, alt: 'The guided editor, step 1: pick the model',
      caption: 'Step 1 of the guided editor (example list).',
      spots: [
        [7, 21.5, 'The 8 steps', 'Model, Role, Strength, Behaviour, Attacks, Weapon, Look, Review. A green dot = done. You can jump to any step.'],
        [22, 26.5, 'Search', 'Type part of a model name.'],
        [33.5, 26.5, 'Show it here', 'The model stands in front of you, so you see it before you pick it.'],
        [42.5, 26.5, 'Check', 'Tells you its body type: a person with hands, or an animal.'],
        [21, 36.5, 'Our monsters', 'Our own models.'],
        [19, 47.5, 'People', 'Person models: they can hold weapons and use the most animations.'],
        [19, 58, 'Four-legged', 'Animals that bite and pounce.'],
        [22, 70, 'Addon peds', 'Peds of your other resources, with the resource’s name ("from rockgolem").'],
        [30, 84, 'What it found', 'Notes about the model you picked (big bodies are measured for you).'],
        [90, 14, 'Expert view', 'Every field on one page (for the Look panel and Start from).'],
      ],
    },
    wz_attacks: {
      img: 'img/wz_attacks.webp', w: 1600, h: 720, alt: 'The guided editor, step 5: attacks and the spell library',
      caption: 'Step 5: its attacks, and the spell library open below.',
      spots: [
        [20, 19, 'One attack', 'Its name, shape (line, ring, cone ...) and strength.'],
        [34, 23.1, 'How often', 'How many seconds between two uses.'],
        [61, 23.1, 'Reach', 'From how far it uses it. The text under it says what fits this attack.'],
        [96.5, 19, 'Remove', 'Take the attack away.'],
        [50, 46.2, '+ Add an attack', 'Opens the spell library below.'],
        [87, 56.9, 'Search attacks', 'Find a spell by name.'],
        [24, 66, 'Filters', 'By element and by role. Only attacks that fit this body are shown.'],
        [22, 80.9, 'Recommended', 'Spells that suit this monster. Press Add.'],
        [30, 88.7, 'All attacks', 'Every spell of the library for this body. All 91 are in the guide’s Spell library.'],
      ],
    },
    bosses: {
      img: 'img/bosses.webp', w: 1600, h: 405, alt: 'Bosses: the Troll Lord card',
      caption: '/spawnmenu → Bosses.',
      spots: [
        [7, 33.3, 'Bosses and World Boss', 'Bosses = the boss editor. World Boss = when he comes by himself.'],
        [30, 21.6, 'The pages', 'Bosses, Abilities (his attacks), Waves (his helpers), Loot, Records.'],
        [34, 45.5, 'The Troll Lord', 'Level, health, armour, number of attacks, phases and waves.'],
        [36, 68.9, 'World schedule', 'He is on the world boss timetable.'],
        [30, 88.2, 'Test spawn here', 'Fight him now, next to you (your test spawns can be removed with one button).'],
        [41.5, 88.2, 'Edit', 'Change his health, level, attacks, phases and loot.'],
        [95, 32.2, '+ New boss', 'Make another boss from a template.'],
      ],
    },
    schedule: {
      img: 'img/schedule.webp', w: 1600, h: 432, alt: 'World Boss, Schedule',
      caption: '/spawnmenu → World Boss → Schedule.',
      spots: [
        [18.5, 31.7, 'Schedule on / off', 'Off = he only comes when you call him (Spawn now or a test spawn).'],
        [32.5, 31.7, 'Save', 'The timetable changes with the next check.'],
        [22, 53.3, 'First spawn after a start', 'How long after a server start he may come the first time.'],
        [45, 53.3, 'World bosses at once', 'How many world bosses may be up at the same time.'],
        [47, 83.3, 'Respawn every', 'How often he comes back.'],
        [63, 83.3, 'Stays for', 'How long he waits for players before he leaves again.'],
        [25, 20.2, 'Spawn points', 'Where he may appear. He needs at least one: stand there and press Use my position.'],
        [33, 20.2, 'Spawn now', 'Call him at once.'],
      ],
    },
  };

  function renderShot(fig) {
    const key = fig.dataset.shot;
    const S = SHOTS[key];
    if (!S) return;
    const dots = S.spots.map((p, i) => '<button type="button" class="dot" data-i="' + i + '" style="left:' + p[0] + '%;top:' + p[1] + '%" aria-label="' + (i + 1) + ': ' + esc(p[2]) + '">' + (i + 1) + '</button>').join('');
    fig.innerHTML =
      '<div class="shot-img" style="aspect-ratio:' + S.w + ' / ' + S.h + '"><img src="' + S.img + '" alt="' + esc(S.alt) + '" loading="lazy" width="' + S.w + '" height="' + S.h + '">' + dots +
      '<div class="bubble" hidden></div><button type="button" class="zoom-btn" aria-label="Show bigger" title="Show bigger">&#10530;</button></div>' +
      '<div class="shot-bar"><button type="button" class="btn tour-prev" aria-label="Previous">&#8249;</button><span class="tour-pos">Click a number, or</span><button type="button" class="btn primary tour-next">Start the tour &#8250;</button></div>' +
      '<ol class="legend">' + S.spots.map((p, i) => '<li data-i="' + i + '"><b>' + esc(p[2]) + '</b> ' + esc(p[3]) + '</li>').join('') + '</ol>' +
      (S.caption ? '<figcaption>' + esc(S.caption) + '</figcaption>' : '');
    let cur = -1;
    const bubble = $('.bubble', fig);
    const set = (i, scroll) => {
      cur = i;
      $$('.dot', fig).forEach((d, j) => d.classList.toggle('on', j === i));
      $$('.legend li', fig).forEach((li, j) => li.classList.toggle('on', j === i));
      const pos = $('.tour-pos', fig);
      if (i < 0) { bubble.hidden = true; pos.textContent = 'Click a number, or'; $('.tour-next', fig).innerHTML = 'Start the tour &#8250;'; return; }
      const p = S.spots[i];
      bubble.innerHTML = '<b>' + (i + 1) + '. ' + esc(p[2]) + '</b>' + esc(p[3]);
      bubble.hidden = false;
      bubble.style.left = p[0] + '%';
      bubble.style.top = p[1] + '%';
      bubble.classList.toggle('left', p[0] > 60);
      bubble.classList.toggle('up', p[1] > 62);
      pos.textContent = (i + 1) + ' of ' + S.spots.length;
      $('.tour-next', fig).innerHTML = i === S.spots.length - 1 ? 'Done' : 'Next &#8250;';
      if (scroll) { const im = $('.shot-img', fig); if (im && im.scrollIntoView) im.scrollIntoView({ block: 'nearest', behavior: 'smooth' }); }
    };
    fig.addEventListener('click', (e) => {
      const d = e.target.closest('.dot');
      if (d) { const i = +d.dataset.i; set(cur === i ? -1 : i); return; }
      const li = e.target.closest('.legend li');
      if (li) { set(+li.dataset.i); return; }
      if (e.target.closest('.tour-next')) { set(cur + 1 >= S.spots.length ? -1 : cur + 1, true); return; }
      if (e.target.closest('.tour-prev')) { set(cur <= 0 ? -1 : cur - 1, true); return; }
      if (e.target.closest('.zoom-btn') || e.target.tagName === 'IMG') openZoom(key, cur);
    });
  }

  // a bigger view of a screenshot (its numbers come along)
  function openZoom(key, cur) {
    let dlg = $('#zoomDlg');
    if (!dlg) {
      dlg = document.createElement('dialog');
      dlg.id = 'zoomDlg';
      dlg.className = 'zoom';
      document.body.appendChild(dlg);
      dlg.addEventListener('click', (e) => { if (e.target === dlg || e.target.closest('.zx')) dlg.close(); });
    }
    dlg.innerHTML = '<button type="button" class="iconbtn zx" aria-label="Close">&times;</button><figure class="shot big" data-shot="' + key + '"></figure>';
    renderShot($('figure', dlg));
    if (cur >= 0) $$('.dot', dlg)[cur].click();
    if (typeof dlg.showModal === 'function') dlg.showModal(); else dlg.setAttribute('open', '');
  }

  // ------------------------------------------------------------------ glossary + pop-ups
  const GLOSSARY = [
    ['Resource', 'One folder of your server that FiveM starts, like rklspawnmonster. It must have an fxmanifest.lua file directly inside.'],
    ['server.cfg', 'Your server\'s main settings file. The ensure lines in it start resources.'],
    ['ensure', 'A line in server.cfg that starts a resource (or every resource in a [group] folder).'],
    ['txAdmin', 'The web panel most FiveM servers use to start, restart and edit the server.'],
    ['ACE', 'FiveM\'s permission system. The add_ace line gives your admin group the right to use the admin menu.'],
    ['OneSync', 'FiveM\'s system for many players and shared entities. It must be on; txAdmin turns it on by default.'],
    ['Gizmo', 'The arrows, square and ring on a picked piece in the arena editor: drag the arrows or the square to move it, the ring to turn it.'],
    ['Routing bucket', 'A separate copy of the world on the same server. People in different buckets cannot see or hit each other. Every arena gets its own.'],
    ['Ped', 'A person or creature model in GTA V. Every monster is a ped.'],
    ['Ped pack', 'A resource that adds new ped models (our goblins, the Troll Lord). It must be started.'],
    ['Tier', 'How strong a monster is meant to be: normal, elite, mini boss, boss, world boss.'],
    ['Mini boss', 'A strong monster with a bigger name plate and a boss bar, often the leader of a group. It can be an arena boss.'],
    ['World boss', 'A boss the whole server is told about. It can come back by itself on a timetable.'],
    ['Phase', 'A stage of a boss fight. Below a certain health a boss enters its next phase and uses stronger attacks.'],
    ['Wave', 'Helpers a boss calls during the fight.'],
    ['Group', 'Several monsters that spawn together, often with a leader that the others follow.'],
    ['Spawn spot', 'A place where monsters live by themselves and come back after they die.'],
    ['Wake range', 'A spot only fills when a player comes this close. Far-away spots cost nothing.'],
    ['Respawn', 'How long after dying a monster comes back at its spot.'],
    ['Element', 'The kind of damage a monster deals and is weak or strong against (physical, hex, nature ...).'],
    ['Armour', 'A second bar under the health bar. It soaks up damage first.'],
    ['Telegraph', 'The shape a big attack draws on the ground before it hits. Step out of it.'],
    ['KO', 'Knocked out: in the arena you are not killed, you are knocked out until the round ends.'],
    ['Name plate', 'The label over a monster: name, level, health, its cast and its effects.'],
    ['Portal', 'The stone gate of the arena. Press E at it to go to the arena map.'],
    ['Arena map', 'Our own colosseum, built from pieces, floating high above the sea. You can build more in the editor.'],
    ['Test spawn', 'A monster or boss you spawned from the menu to try it. "Despawn my test spawns" removes yours.'],
    ['Bestiary', 'A player page that lists the monsters a player has met (if you turn it on).'],
    ['Guided editor', 'The 8-step monster editor that opens with + New: it fills in and checks everything for you.'],
    ['Expert view', 'Every field of a monster on one page. Has the Look panel and Start from.'],
    ['Role', 'A starting kit for a monster (Brute, Caster, Healer ...): behaviour, weapon and the first attacks.'],
    ['Spell library', 'The 91 ready attacks you can give any monster with + Add an attack.'],
    ['Start from', 'Copy an existing monster or boss as the start of a new one.'],
    ['Notice range', 'How close a player must come before an aggressive monster attacks.'],
    ['Chase distance', 'How far a monster follows a player from its spot before it runs home and heals.'],
    ['data folder', 'The folder inside rklspawnmonster where every change you make in game is saved. Keep it when you update.'],
    ['Sound (cue)', 'One named sound of the pack, like world_announce or roar_long. Settings -> Sounds changes its volume and file; your own sounds are new ones.'],
  ];
  const GLOSS = new Map(GLOSSARY.map((g) => [g[0].toLowerCase(), g]));

  function initGlossary() {
    const list = $('#glossList');
    if (list) {
      const draw = (q) => {
        list.innerHTML = GLOSSARY.filter((g) => !q || (g[0] + ' ' + g[1]).toLowerCase().includes(q))
          .map((g) => '<div class="gl" id="g-' + g[0].toLowerCase().replace(/[^a-z0-9]+/g, '-') + '"><dt>' + esc(g[0]) + '</dt><dd>' + esc(g[1]) + '</dd></div>').join('') || '<p class="count">No word matches.</p>';
      };
      draw('');
      $('#glossSearch').addEventListener('input', (e) => draw(e.target.value.trim().toLowerCase()));
    }
    const tip = document.createElement('div');
    tip.className = 'termtip'; tip.hidden = true; tip.setAttribute('role', 'tooltip');
    document.body.appendChild(tip);
    let pinned = null;
    const show = (el) => {
      const g = GLOSS.get((el.dataset.t || el.textContent).toLowerCase());
      if (!g) return;
      tip.innerHTML = '<b>' + esc(g[0]) + '</b>' + esc(g[1]);
      tip.hidden = false;
      const r = el.getBoundingClientRect();
      const w = Math.min(300, window.innerWidth - 24);
      tip.style.width = w + 'px';
      tip.style.left = Math.max(12, Math.min(r.left + r.width / 2 - w / 2, window.innerWidth - w - 12)) + 'px';
      const below = r.bottom + 8 + tip.offsetHeight < window.innerHeight;
      tip.style.top = (below ? r.bottom + 8 : r.top - tip.offsetHeight - 8) + window.scrollY + 'px';
    };
    const hide = () => { if (!pinned) tip.hidden = true; };
    $$('.term').forEach((el) => {
      el.tabIndex = 0;
      el.addEventListener('mouseenter', () => show(el));
      el.addEventListener('mouseleave', hide);
      el.addEventListener('focus', () => show(el));
      el.addEventListener('blur', () => { pinned = null; hide(); });
      el.addEventListener('click', (e) => { e.stopPropagation(); pinned = pinned === el ? null : el; if (pinned) show(el); else tip.hidden = true; });
    });
    document.addEventListener('click', () => { pinned = null; tip.hidden = true; });
    window.addEventListener('scroll', () => { if (!pinned) tip.hidden = true; }, { passive: true });
  }

  // ------------------------------------------------------------------ recipes (no coding)
  const W = { game: 'In game', file: 'Edit a file', console: 'Type a command' };
  const RECIPES = [
    ['admin', 'Give myself (or my staff) the admin menu', ['file'],
      ['Open <b>server.cfg</b> (txAdmin: <b>CFG Editor</b>).',
        'Add <code>add_ace group.admin rklspawnmonster.admin allow</code> and restart the server.',
        'Make sure you are in that group, e.g. <code>add_principal identifier.license:YOURLICENSE group.admin</code> (txAdmin admins usually already are).',
        'No ACE? The admin groups of your framework work too (ESX admin / superadmin / owner, QBCore / Qbox admin).']],
    ['spawn', 'Spawn a goblin to test it', ['game', 'console'],
      ['Type <code>/spawnmenu</code>, open <b>Monsters &rarr; Roster</b>.',
        'On a card pick how many with <b>- 1 +</b>, then <b>Spawn</b> (next to you) or <b>Aim</b> (where you look).',
        'Or type <code>/spawnmob goblin_grunt 3</code>. The names: goblin_grunt, goblin_hood, goblin_archer, goblin_warrior, goblin_shaman, goblin_hoarder.'], 'roster'],
    ['spot', 'Make goblins live somewhere (a spawn spot)', ['game'],
      ['Go to the place. Open <b>/spawnmenu &rarr; Monsters &rarr; Spots</b>.',
        '<b>1 What</b>: Monster or Group (the Goblin Warband is a nice one). <b>2 Where</b>: <b>Use my position</b>.',
        '<b>3</b>: how many, how far they spread, the respawn time, the wake range. <b>4 When</b>: any time or only some hours.',
        'Press <b>Save + spawn now</b>. The spot keeps them there and brings them back after they die.'], 'spots'],
    ['stats', 'Change a monster\'s health, level or damage', ['game'],
      ['<b>Monsters &rarr; Roster</b>, press the pencil on its card.',
        'In <b>Basics</b> change the level, HP and armour; attacks are in <b>Abilities</b>.',
        'Press <b>Save</b>. New spawns use the new values; <b>Save + test spawn</b> spawns one to try it.',
        'Changed your mind? <b>Revert</b> brings back the original values from the files.'], 'roster'],
    ['new', 'Make my own monster', ['game'],
      ['<b>/spawnmenu &rarr; Monsters &rarr; Roster &rarr; + New</b>: the guided editor opens.',
        '<b>Model</b>: pick the body (Show it here / Check). <b>Role</b>: an element and a role fill in the first attacks.',
        '<b>Strength</b>: difficulty and level. <b>Behaviour</b>: aggressive / passive / defensive, notice range, chase distance, speed.',
        '<b>Attacks</b>: + Add an attack from the spell library. <b>Weapon</b> (people only). <b>Look, reward</b>: names, colour, weak spots, loot.',
        '<b>Review</b>: <b>Fix it</b> on the warnings, then <b>Save + Test spawn in front of me</b>. Full walkthrough: <a href="#make">Make your own monster</a>.'], 'wz_model'],
    ['attack', 'Give a monster a new attack (spell)', ['game'],
      ['Open the monster (pencil on its card) and go to step <b>5 Attacks</b>.',
        'Press <b>+ Add an attack</b>. Filter by element or role, or search a name. Only spells that fit this body are shown.',
        'Press <b>Add</b> on the spell, then set <b>How often</b> and <b>Reach</b> on its card.',
        'Save. See every spell first in the <a href="#spells">Spell library</a>.'], 'wz_attacks'],
    ['copy', 'Copy a goblin or the Troll Lord as a start (same attacks)', ['game'],
      ['Monster: <b>Roster &rarr; + New</b>, then <b>Expert view (all fields)</b>. Boss: <b>Bosses &rarr; + New boss</b>.',
        'In <b>Start from</b> pick the one to copy: model, attacks, behaviour and loot are filled in under a new name.',
        'Change only what you want (name, model, numbers, an attack ...) and save. The original stays as it is.']],
    ['ownped', 'Use a ped from my own pack', ['file', 'game'],
      ['Your ped pack is a normal resource: its <code>stream</code> folder with the model files, and in its fxmanifest.lua the line <code>data_file \'PED_METADATA_FILE\' \'peds.meta\'</code> (most ped packs already have it).',
        'Start it in server.cfg (<code>ensure yourpack</code>) and restart the whole server.',
        'In the guided editor’s Model step it shows under <b>Addon peds</b> with your resource’s name. Pick it, press <b>Check</b>.',
        'If it is not in the list, type its name and press <b>Check</b>: it tells you if the game has it. The monster waits while your pack is stopped.']],
    ['boss', 'Make my own boss', ['game'],
      ['<b>/spawnmenu &rarr; Bosses &rarr; + New boss</b>. Pick a template, or <b>Start from</b> the Troll Lord.',
        'Basics (tier Boss or World Boss, level, HP), Model, Phases (at which health), Abilities (or <b>Add from preset</b>), Waves, Rewards.',
        '<b>Save + test spawn</b>. Full steps: <a href="#newboss">Make your own boss</a>.']],
    ['loot', 'Change what a monster drops', ['game'],
      ['<b>Monsters &rarr; Loot</b>, open the table (or press <b>+ New</b>).',
        'Each line: the item, the chance in %, the lowest and highest amount.',
        'Save, then pick the table in the monster\'s editor (<b>Loot</b> part).']],
    ['group', 'Change a goblin group', ['game'],
      ['<b>Monsters &rarr; Groups</b>, press the pencil on the group.',
        'Pick the leader and the followers, and how many of each.',
        'Save. A spot that spawns this group uses the new mix.']],
    ['schedule', 'Let the Troll Lord come by himself', ['game'],
      ['Go where he should appear. <b>/spawnmenu &rarr; World Boss &rarr; Spawn points &rarr; Use my position</b>. Add a few.',
        '<b>World Boss &rarr; Schedule</b>: switch the schedule <b>on</b>.',
        'Set <b>Respawn every</b> (how often) and <b>Stays for</b> (how long he waits for players). Press <b>Save</b>.',
        'The next spawn time shows in the table.'], 'schedule'],
    ['troll', 'Fight the Troll Lord right now', ['game', 'console'],
      ['Type <code>/spawnboss trolllord here</code>, or <b>/spawnmenu &rarr; Bosses &rarr; Test spawn here</b>.',
        'Or <b>World Boss &rarr; Spawn now</b> to send him to a spawn point with a server announcement.',
        '<b>Despawn my test spawns</b> (Bosses tab) removes your test spawns.'], 'bosses'],
    ['arena', 'Test the arena alone', ['game'],
      ['<b>Live &rarr; Arena</b>: pick a boss and a map, press <b>Open arena portal here</b>.',
        'Walk to the gate, press <kbd>E</kbd>.',
        'Open the menu again and press <b>Start</b> on your arena. Fight. You come back out after the round.'], 'arena_tab'],
    ['arenamap', 'Build my own arena map', ['game'],
      ['<b>Live &rarr; Arena &rarr; New map</b> (or <b>Edit</b> on a map).',
        'Pick a size. Click wall slots to choose their piece. Add props and drag them; drag the blue start arrow.',
        '<b>Preview in world</b> to walk around it. <b>Save</b>. Then pick it in the map list when you open a portal.'], 'arena_editor'],
    ['arenaworld', 'Build an arena map in the world', ['game'],
      ['<b>Live &rarr; Arena &rarr; Arena maps</b>: press <b>Build in world</b> on a map, or type <code>/arenaedit</code> and a map id (a new id = a new map).',
        'Hold the right mouse button to look around; fly with <kbd>W</kbd> <kbd>A</kbd> <kbd>S</kbd> <kbd>D</kbd>.',
        '<b>Props</b>: pick one in the panel and click the floor. <b>Walls</b>: pick a piece and click a wall slot. <b>Select</b>: click a piece and drag its arrows.',
        '<b>Walk</b> to try it on foot (<kbd>Left Alt</kbd> = back). <b>Save</b>, then <b>Leave</b>.'], 'arena_world'],
    ['arenaplayers', 'Let rounds start without an admin', ['file'],
      ['Open <code>rklspawnmonster/config.lua</code>, find <code>AdminOnlyStart = true</code> (in Config.Arena).',
        'Change it to <code>AdminOnlyStart = false</code> and restart the server.',
        'A round then starts by itself 20 seconds after the first player joined (<code>LobbyMs</code>).']],
    ['plates', 'Change what the name plates show', ['game'],
      ['<b>/spawnmenu &rarr; Settings &rarr; Nameplates</b>.',
        'Tick what to show (name, level, title, health numbers, armour, effects, a background ...). The preview changes as you click.',
        'Press <b>Save</b>. It works for everyone at once.']],
    ['sound', 'Make a sound louder or quieter', ['game'],
      ['<b>/spawnmenu &rarr; Settings &rarr; Sounds</b>.',
        'Find the sound (the world boss announcement is at the top) and move its <b>volume</b> slider. <b>Test</b> plays it at that volume.',
        'Press <b>Save for everyone</b>. Every player hears the new volume at once. <b>Back to config</b> undoes it.']],
    ['soundfile', 'Swap a sound for my own file', ['game', 'file'],
      ['Put your file in <code>rklspawnmonster/html/sounds/</code>: <code>.ogg</code>, <code>.mp3</code> or <code>.wav</code>, a name with letters, numbers, <code>_</code> or <code>-</code> (e.g. <code>my_roar.mp3</code>). Use sounds you made or may share.',
        'Restart the server once, so the players get the new file.',
        '<b>Settings &rarr; Sounds</b>: on the sound, open its file list and pick <b>Own file...</b>, type <code>my_roar.mp3</code>, <b>Test</b>, then <b>Save for everyone</b>.',
        'GTA game sounds (countdown, win, loot ...) can only change their volume once they play a file of yours.']],
    ['soundnew', 'Add my own sound', ['game'],
      ['Put the file in <code>rklspawnmonster/html/sounds/</code> and restart the server once (see the recipe above).',
        '<b>Settings &rarr; Sounds &rarr; + Add a sound</b> (at the bottom, Your own sounds).',
        'Give it a <b>name</b> (e.g. Dragon roar), pick <b>Own file...</b> and type the file name, set the volume, <b>Test</b>.',
        'Press <b>Save for everyone</b>. Under the name you see what the editors call it (e.g. <code>dragon_roar</code>). Up to 32 own sounds.']],
    ['soundmob', 'Give a monster or boss my own sound', ['game'],
      ['Add the sound first (<b>Add my own sound</b> above).',
        'Open the monster or boss (pencil on its card). In <b>Basics &rarr; Sounds</b> pick it for <b>spawn</b> or <b>death</b>; in an attack pick it as that attack\'s <b>sound</b>.',
        'Save. It plays from then on; the world boss announcement has its own sound in <b>Settings &rarr; Sounds</b>.']],
    ['reset', 'Clear every monster without a restart', ['console'],
      ['Type <code>/smreset</code> (admin) or <code>smreset</code> in the server console.',
        'Every monster goes; spots fill again by themselves. Your settings and spots are kept.']],
    ['arenaoff', 'Turn the arena off', ['file'],
      ['Open <code>config.lua</code>, find <code>Config.Arena = {</code> and set <code>Enabled = false</code> under it.',
        'Restart the server. The Arena tab and portals are gone.']],
  ];

  function initRecipes() {
    const box = $('#recipes');
    if (!box) return;
    let where = 'all';
    let q = '';
    const draw = () => {
      const list = RECIPES.filter((r) => (where === 'all' || r[2].includes(where)) &&
        (!q || (r[1] + ' ' + r[3].join(' ')).toLowerCase().includes(q)));
      box.innerHTML = list.map((r) => '<details class="recipe" id="how-' + r[0] + '"><summary><span>' + esc(r[1]) + '</span><span class="wheres">' +
        r[2].map((w) => '<span class="where ' + w + '">' + W[w] + '</span>').join('') + '</span></summary><div><ol>' +
        r[3].map((s) => '<li>' + s + '</li>').join('') + '</ol>' +
        (r[4] ? '<button type="button" class="btn see-shot" data-shot="' + r[4] + '">See the screen</button>' : '') + '</div></details>').join('') ||
        '<p class="count">Nothing matches. Try other words, or look in <a href="#faq">Problems &amp; fixes</a>.</p>';
    };
    $('#recipeWhere').addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      where = b.dataset.w;
      $$('.chip', $('#recipeWhere')).forEach((c) => c.classList.toggle('on', c === b));
      draw();
    });
    $('#recipeSearch').addEventListener('input', (e) => { q = e.target.value.trim().toLowerCase(); draw(); });
    box.addEventListener('click', (e) => { const b = e.target.closest('.see-shot'); if (b) openZoom(b.dataset.shot, -1); });
    draw();
    const fromHash = () => {
      const h = location.hash;
      if (h.startsWith('#how-')) { const d = $(h); if (d) { d.open = true; setTimeout(() => d.scrollIntoView({ block: 'start' }), 50); } }
    };
    window.addEventListener('hashchange', fromHash);
    fromHash();
  }

  // ------------------------------------------------------------------ search hooks for guide.js
  window.GUIDE_EXTRA = []
    .concat(RECIPES.map((r) => ({ href: '#how-' + r[0], title: r[1], sub: 'How to · ' + r[2].map((w) => W[w]).join(', '),
      text: r[3].join(' ').replace(/<[^>]+>/g, ' ') })))
    .concat(GLOSSARY.map((g) => ({ href: '#glossary', title: g[0], sub: 'Word · ' + g[1] })));
  window.GUIDE_ZOOM = openZoom;

  document.addEventListener('DOMContentLoaded', () => {
    $$('figure.shot[data-shot]').forEach(renderShot);
    initGlossary(); initRecipes();
  });
})();
