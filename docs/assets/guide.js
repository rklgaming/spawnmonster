/* RKL Spawn Monster guide: install checklist, monster catalog, arena helpers, commands / settings tables, fixes, search. */
(function () {
  'use strict';

  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  const en = (v) => (v && typeof v === 'object' ? (v.en || '') : String(v == null ? '' : v));
  const store = {
    get(k, d) { try { const v = localStorage.getItem('rklsmguide.' + k); return v == null ? d : JSON.parse(v); } catch (e) { return d; } },
    set(k, v) { try { localStorage.setItem('rklsmguide.' + k, JSON.stringify(v)); } catch (e) { /* private mode */ } },
  };
  const R = window.ROSTER || { rows: [], groups: [] };

  // ------------------------------------------------------------------ reference data
  const TIER = { beast: 'Normal', elite: 'Elite', miniboss: 'Mini boss', boss: 'Boss', worldboss: 'World boss', minion: 'Minion' };
  const KIND = { melee: 'hit', ring: 'circle around it', cone: 'cone in front', line: 'line', circle: 'circle on the ground', buff: 'power-up',
    summon: 'calls helpers', dash: 'charge', leap: 'leap', projectile: 'thrown', aura: 'aura', heal: 'heals', multi: 'many hits' };
  const GROUP_TEXT = {
    goblin_patrol: 'A few goblins walking together. Good for roads and camps.',
    goblin_warband: 'The Greedy Goblin with his goblins around him: a small boss fight.',
  };
  const COMMANDS = [
    ['/spawnmenu', 'admin + players', 'Admins: the admin menu. Players: their own pages (Records, and the Bestiary if you turn it on).'],
    ['/spawnmob <name> [count]', 'admin', 'Spawns monsters at your feet, e.g. /spawnmob goblin_shaman 2. In the console: spawnmob <name> <count> <x> <y> <z>.'],
    ['/spawnboss trolllord here', 'admin', 'Spawns the Troll Lord next to you.'],
    ['/bossmenu', 'admin', 'Opens the menu on the Bosses page.'],
    ['/arena open <name> [radius]', 'admin', 'Opens a simple arena ring around you with that boss (mini bosses and bosses).'],
    ['/arena start [id]  /arena stop [id]', 'admin', 'Starts or stops an arena round.'],
    ['/arena list', 'admin', 'Lists the arenas that are open.'],
    ['/arenaedit [id]', 'admin', 'The in-game arena map editor: you stand inside the map and build it there. A new id = a new map.'],
    ['/arenajoin [id]', 'players', 'Joins the nearest open arena ring (portals: walk to the gate and press E instead).'],
    ['/arenaleave', 'players', 'Leaves your arena round. From a portal arena you come back out of the portal.'],
    ['/arenastats', 'players', 'Shows the best arena times.'],
    ['/smreset', 'admin + console', 'Clears every monster and starts the system again without a server restart. Spots fill again by themselves.'],
  ];
  const CONFIG = [
    ['Config.Arena.Enabled', 'true', 'The arena on or off (the Arena tab, rings and portals).'],
    ['Config.Arena.AdminOnlyStart', 'true', 'true = an admin presses Start. false = a round starts by itself LobbyMs after the first player joined.'],
    ['Config.Arena.LobbyMs', '20000', 'With AdminOnlyStart = false: how long to wait for more players (in ms; 20000 = 20 seconds).'],
    ['Config.Arena.CountdownS', '10', 'The countdown before the boss appears (seconds).'],
    ['Config.Arena.TimeLimitMs', '600000', 'How long a round may last (ms; 600000 = 10 minutes). The boss gets angrier near the end.'],
    ['Config.Arena.NonLethal', 'true', 'Players in the arena are knocked out instead of killed.'],
    ['Config.Arena.HpScalePerPlayer', '0.6', 'More players = a tougher boss: +60 % health for each extra player.'],
    ['Config.Arena.Map.Center', 'over the sea', 'Where the arena map floats (x, y, z). Change it only if something of yours is already there.'],
    ['Config.Arena.Map.ReturnMs', '6000', 'How long after the round players come back out of the portal (ms).'],
    ['Config.Arena.Map.FallM', '15', 'Fall this far under the floor and you are put back on the start point.'],
    ['Config.Arena.Map.Default', "'colosseum'", 'The map a portal uses when you pick none.'],
    ['Config.Arena.Map.MaxProps', '48', 'How many props one arena map may have.'],
    ['Config.Arena.Map.Props', "'brazier', 'torch', ... (24)", 'The props the editors offer. Remove an id to hide that prop; a saved map then drops it.'],
    ['Config.Arena.Map.PropGroups', 'fire, stone, arms, hazard, camp', 'The headings of the props panel and which props sit under each.'],
    ['Config.Arena.Map.Editor.Enabled', 'true', 'false = the in-game arena editor (Build in world, /arenaedit) is off. The plan in the menu still works.'],
    ['Config.Commands.MenuKey', 'none', 'Put a key here to open /spawnmenu with a key (players can change it in their FiveM key settings).'],
    ['Config.Admin.Groups', 'admin, superadmin, owner ...', 'Framework groups that count as admin when you have no add_ace line.'],
    ['Config.Editor.AddonPeds.Enabled', 'true', 'Leave on: it lets the editor use models from your other resources.'],
    ['Config.World.Announce.Style', "'card'", "'card' = the world boss announcement is a small card at the top left. 'splash' = the big banner across the screen."],
    ['Config.Combat.Variety.Enabled', 'true', 'true = bosses do not use the same attack twice in a row, and attacks they have not used for a while come more often.'],
    ['Config.Combat.Exec.Chase.SlowDownM', '0.5', 'A chasing monster runs at full speed until it is this close to where it stops (metres). Bigger = it slows down sooner.'],
    ['Config.Combat.Exec.Chase.ReachPadM', '0.3', 'A monster that stands and turns to face you steps in again this much before you leave the reach of its shortest hit (metres).'],
    ['Config.Sync.HealthParts', '4', 'The server checks its monsters in this many slices each second instead of all at once (smoother on a big server). 1 = all at once.'],
    ['Config.Ui.BossHud.Chip.Enabled', 'false', 'true = a small world boss line at the top left with its health and distance (e.g. Troll Lord 63 % 1.2 km).'],
    ['Config.Sound.Admin.Enabled', 'true', 'false = sounds can only be changed in config.lua (Settings -> Sounds shows a note).'],
    ['Config.Sound.Admin.MaxCustom', '32', 'How many own sounds Settings -> Sounds may add.'],
    ['Config.Sound.Cues.<name>.volume', '1.0', 'A sound\'s volume in the file (0 - 2). The game\'s Settings -> Sounds changes it too.'],
  ];
  const FAQ = [
    ['A monster card says its model is missing', 'The ped pack is not started. Check that <code>ensure [peds]</code> (or the pack\'s folder) is in server.cfg, then restart the whole server. A monster whose model is missing simply waits; it never breaks anything.'],
    ['/spawnmenu says I have no permission', 'Add <code>add_ace group.admin rklspawnmonster.admin allow</code> to server.cfg and make sure you are in group.admin, or be in one of your framework\'s admin groups. Restart after.'],
    ['After an update players see old things or freeze at join', 'Restart the <b>whole server</b> and let everyone rejoin. Never restart only the resource while players are online.'],
    ['My spawn spot stays empty', 'Open <b>Monsters &rarr; Spots</b> and read the <b>Why not spawning</b> column. Common reasons: nobody is within the wake range, the spot only works at certain hours, or the spot is switched off.'],
    ['The Troll Lord never comes by himself', 'The world boss timetable starts <b>off</b>. Give him at least one spawn point (World Boss &rarr; Spawn points &rarr; Use my position) and switch the schedule on (World Boss &rarr; Schedule &rarr; Save).'],
    ['The portal says "the fight has started"', 'That round is already running; you can only walk in while the arena is open. Wait for it to end, then open a new portal.'],
    ['The mouse does nothing in the arena editor', 'Another window (the chat, a phone, another script\'s menu) holds the mouse, so the editor flies without the cursor. Close that window, or press <kbd>Left Alt</kbd> to switch back to the cursor.'],
    ['I fell off the arena map', 'You are put back on the start point by yourself. If your game closed while you were up there, you are put back where you came from when you join again.'],
    ['Can players start the arena rounds themselves?', 'Yes: set <code>Config.Arena.AdminOnlyStart = false</code> in config.lua. A round then starts 20 seconds after the first player joined.'],
    ['My new sound file does not play', 'Restart the whole server once after you put a file in <code>html/sounds/</code>: players only get files that were there when the resource started. Check the name: letters, numbers, <code>_</code> or <code>-</code>, ending <code>.ogg</code>, <code>.mp3</code> or <code>.wav</code>. Settings &rarr; Sounds tells you when the file is not found.'],
    ['Where are my changes saved? Will an update delete them?', 'In the <code>data</code> folder inside rklspawnmonster. Updates never overwrite it; keep it when you copy a new version.'],
    ['How do I undo my edits on a monster?', 'Open its editor and press <b>Revert</b>: it goes back to the values in the files.'],
    ['Can I use my own ped models?', 'Yes. Start your ped pack, then <b>Roster &rarr; + New</b>: it shows under <b>Addon peds</b> in the Model step. See <a href="#make">Make your own monster</a> and <a href="#how-ownped">Use a ped from my own pack</a>.'],
    ['My new monster just stands there', 'Open it and look at the <b>Review</b> step: the warnings say why (no attack up close, it stops too far away, an animation made for another body ...). <b>Fix it</b> solves most of them. The test report after <b>Save + Test spawn</b> also tells you what it is doing now.'],
    ['Which spells can my monster use?', 'Any of the 91 in the <a href="#spells">Spell library</a>. In the Attacks step only the ones that fit its body are shown; a spell with no animation for a body still works: the monster stands, the warning shows and the hit lands.'],
    ['Can my monster have the Troll Lord\'s attacks?', 'Make it with <b>Start from</b> the Troll Lord (Bosses &rarr; + New boss) or from a goblin (Roster &rarr; + New &rarr; Expert view): everything is copied, attacks included. See <a href="#how-copy">how</a>.'],
    ['A monster stands next to me and turns, but does not attack', 'Update to 4.28.0 or newer: a monster now steps in again before you leave the reach of its shortest hit, and runs all the way in instead of walking the last 2 metres (<code>Config.Combat.Exec.Chase.ReachPadM</code> and <code>SlowDownM</code>). If one of <b>your own</b> monsters still does it, open it and read the <b>Review</b> step (it stops too far away, or it has no attack up close).'],
    ['The lists in the menu (Any tier, element ...) open white and I cannot read them', 'Fixed in 4.28.0: the lists open dark, with the picked line in gold. Update the resource and restart the whole server.'],
    ['Lots of monsters: is it heavy?', 'Spots far from players cost nothing (wake range), monsters far away sleep, and the fights are counted on the server. It is built and tested for 200 players.'],
  ];

  // ------------------------------------------------------------------ copy buttons
  function addCopy(pre) {
    if (pre.querySelector('.copy')) return;
    const b = document.createElement('button');
    b.className = 'copy'; b.type = 'button'; b.textContent = 'Copy';
    b.addEventListener('click', () => {
      const text = pre.querySelector('code') ? pre.querySelector('code').innerText : pre.innerText;
      const done = () => { b.textContent = 'Copied'; b.classList.add('done'); setTimeout(() => { b.textContent = 'Copy'; b.classList.remove('done'); }, 1400); };
      if (navigator.clipboard) navigator.clipboard.writeText(text).then(done, () => fallback(text, done)); else fallback(text, done);
    });
    pre.appendChild(b);
  }
  function fallback(text, done) {
    const t = document.createElement('textarea'); t.value = text; document.body.appendChild(t); t.select();
    try { document.execCommand('copy'); done(); } catch (e) { /* ignore */ }
    t.remove();
  }

  // ------------------------------------------------------------------ theme + nav + tabs
  function initTheme() {
    const saved = store.get('theme', null);
    if (saved) document.documentElement.dataset.theme = saved;
    $('#themeBtn').addEventListener('click', () => {
      const cur = document.documentElement.dataset.theme || (matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light');
      const next = cur === 'dark' ? 'light' : 'dark';
      document.documentElement.dataset.theme = next;
      store.set('theme', next);
    });
  }
  function initNav() {
    const side = $('.side');
    $('#menuBtn').addEventListener('click', () => side.classList.toggle('open'));
    $$('.side a').forEach((a) => a.addEventListener('click', () => side.classList.remove('open')));
    const links = new Map($$('.side a[href^="#"]').map((a) => [a.getAttribute('href').slice(1), a]));
    const obs = new IntersectionObserver((entries) => {
      entries.forEach((e) => {
        if (e.isIntersecting) {
          links.forEach((a) => a.classList.remove('on'));
          const a = links.get(e.target.id);
          if (a) a.classList.add('on');
        }
      });
    }, { rootMargin: '-30% 0px -65% 0px' });
    $$('main section[id]').forEach((s) => obs.observe(s));
  }
  function initTabs() {
    $$('.tabs').forEach((tabs) => {
      const group = tabs.dataset.group;
      $$('button', tabs).forEach((b) => b.addEventListener('click', () => {
        $$('button', tabs).forEach((x) => x.classList.toggle('on', x === b));
        $$('.tabpane[data-group="' + group + '"]').forEach((p) => p.classList.toggle('on', p.dataset.tab === b.dataset.tab));
      }));
    });
  }

  // ------------------------------------------------------------------ install checklist
  function initInstall() {
    const steps = $$('#installSteps > li');
    const done = store.get('install', {});
    const bar = $('#installBar div');
    const label = $('#installCount');
    const update = () => {
      const n = steps.filter((li) => li.classList.contains('done')).length;
      bar.style.width = (100 * n / steps.length) + '%';
      label.textContent = n + ' of ' + steps.length + ' done';
    };
    steps.forEach((li, i) => {
      const box = $('input[type=checkbox]', li);
      if (!box) return;
      box.checked = !!done[i];
      li.classList.toggle('done', box.checked);
      box.addEventListener('change', () => { done[i] = box.checked; store.set('install', done); li.classList.toggle('done', box.checked); update(); });
    });
    $('#installReset').addEventListener('click', () => {
      store.set('install', {});
      steps.forEach((li) => { li.classList.remove('done'); const b = $('input[type=checkbox]', li); if (b) b.checked = false; });
      update();
    });
    update();
  }


  // ------------------------------------------------------------------ the game's icons (assets/icons.js)
  const IC = window.ICONS || { crest: {}, kind: {}, glyph: {}, ui: {}, el: {} };
  const elCol = (e) => IC.el[e] || IC.el.physical || '#c4b49a';
  const gi = (svg, color, cls) => (svg ? '<span class="gi' + (cls ? ' ' + cls : '') + '"' + (color ? ' style="--c:' + color + '"' : '') + '>' + svg + '</span>' : '');
  const kindIc = (k, el) => gi(IC.kind[k] || IC.kind.self, el ? elCol(el) : null);
  const uiIc = (id, cls) => gi(IC.ui[id], null, cls);
  const elChip = (e, label) => '<span class="elc" style="--c:' + elCol(e) + '">' + gi(IC.ui.diamond) + esc(label || e) + '</span>';
  const crestOf = (r) => '<span class="crest" style="--c:' + elCol(r.element) + '">' + (r.key === 'trolllord' ? '<img src="img/trolllord_card.webp" alt="">' : (IC.crest.human || '')) + '</span>';
  function initIcons() {
    const NAV = { overview: 'diamond', install: 'plus', players: 'star', monsters: 'claw', troll: 'crown', menu: 'gear', arena: 'gate', make: 'edit', spells: 'book',
      newboss: 'crown', howto: 'info', commands: 'play', config: 'gear', faq: 'warn', glossary: 'book' };
    $$('.side a[href^="#"]').forEach((a) => {
      const id = NAV[a.getAttribute('href').slice(1)];
      const num = $('.num', a);
      if (id && IC.ui[id] && num) num.insertAdjacentHTML('afterend', uiIc(id));
    });
    const TAB = { roster: 'claw', spots: 'pin', more: 'loot', bosses: 'globe', plates: 'eye' };
    $$('.tabs[data-group="menu"] button').forEach((b) => { const id = TAB[b.dataset.tab]; if (id) b.insertAdjacentHTML('afterbegin', uiIc(id)); });
    const P = [['stun', 'Stunned', 'You cannot act for a moment.'], ['root', 'Rooted', 'You cannot move, but you can still fight.'],
      ['slow', 'Slowed', 'You move slower for a while.'], ['blind', 'Blinded', 'Your view is covered for a moment.']];
    const pf = $('#fxPlayer');
    if (pf) pf.innerHTML = P.map((p) => '<div>' + gi(IC.glyph[p[0]], '#e8915a') + '<span><b>' + esc(p[1]) + '</b><br>' + esc(p[2]) + '</span></div>').join('');
    const M = [['burning', 'Burning', 'fire'], ['chilled', 'Chilled', 'ice'], ['wet', 'Wet', 'water'], ['rooted', 'Rooted', 'nature'], ['hexed', 'Hexed', 'hex'],
      ['bleeding', 'Bleeding', 'blood'], ['blessed', 'Blessed', 'holy'], ['miasma', 'Miasma', 'nature']];
    const mf = $('#fxMarks');
    if (mf) mf.innerHTML = M.map((m) => '<div>' + gi(IC.glyph[m[0]], elCol(m[2])) + '<span><b>' + esc(m[1]) + '</b></span></div>').join('');
  }

  // ------------------------------------------------------------------ the monsters
  const fmt = (n) => (n == null ? '-' : Number(n).toLocaleString('en-US'));
  function abilityList(r) {
    const byPhase = {};
    r.abilities.forEach((a) => { const p = a.phase || 1; (byPhase[p] = byPhase[p] || []).push(a); });
    return Object.keys(byPhase).sort().map((p) => (r.phases > 1 ? '<h4>' + (p === '1' ? 'From the start' : 'Phase ' + p) + '</h4>' : '') +
      '<ul class="ab">' + byPhase[p].map((a) => '<li>' + kindIc(a.kind, r.element) + esc(en(a)) + (a.kind && KIND[a.kind] ? ' <span class="count">(' + esc(KIND[a.kind]) + ')</span>' : '') + '</li>').join('') + '</ul>').join('');
  }
  function openMonster(key) {
    const r = R.rows.find((x) => x.key === key);
    if (!r) return;
    const img = key === 'trolllord' ? '<img src="img/trolllord_card.webp" alt="">' : crestOf(r).replace('class="crest"', 'class="crest" style="width:84px;height:84px;--c:' + elCol(r.element) + '"');
    $('#monBody').innerHTML = '<div class="dlg-head">' + img + '<div><b style="font-family:Cinzel,serif;font-size:20px">' + esc(en(r.name)) + '</b>' +
      '<div class="count">' + esc(en(r.title)) + '</div><div class="meta" style="display:flex;gap:6px;margin-top:6px"><span class="tierchip ' + esc(r.tier) + '">' + esc(TIER[r.tier] || r.tier) +
      '</span><span class="tag">Level ' + esc(r.level) + '</span><span class="tag">' + fmt(r.hp) + ' HP</span>' + elChip(r.element) + '</div></div>' +
      '<button type="button" class="iconbtn" id="monClose" aria-label="Close" style="margin-left:auto">&times;</button></div>' +
      '<div class="dlg-body"><p class="count">Spawn it: <code>/spawnmob ' + esc(key) + '</code>' + (key === 'trolllord' ? ' &middot; <code>/spawnboss trolllord here</code>' : '') +
      '. These are the starting values; change them in its editor.</p><h4>Attacks (' + r.abilities.length + ')</h4>' + abilityList(r) + '</div>';
    $('#monClose').addEventListener('click', () => $('#monDlg').close());
    const d = $('#monDlg');
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  }
  function initMonsters() {
    const grid = $('#monsterGrid');
    let tier = 'all';
    const gob = R.rows.filter((r) => r.key !== 'trolllord');
    const draw = () => {
      grid.innerHTML = gob.filter((r) => tier === 'all' || r.tier === tier).map((r) =>
        '<button type="button" class="mcard" data-k="' + esc(r.key) + '"><div class="mrow">' + crestOf(r) + '<div><div class="mh"><b>' + esc(en(r.name)) + '</b><span class="lv">Lv ' + esc(r.level) + '</span></div>' +
        '<div class="tt">' + esc(en(r.title)) + '</div></div></div><div class="meta"><span class="tierchip ' + esc(r.tier) + '">' + esc(TIER[r.tier] || r.tier) + '</span>' + elChip(r.element) +
        '<span class="tag">' + fmt(r.hp) + ' HP</span><span class="tag">' + r.abilities.length + ' attacks</span></div></button>').join('');
    };
    draw();
    grid.addEventListener('click', (e) => { const c = e.target.closest('.mcard'); if (c) openMonster(c.dataset.k); });
    $('#tierChips').addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      tier = b.dataset.t;
      $$('.chip', $('#tierChips')).forEach((c) => c.classList.toggle('on', c === b));
      draw();
    });
    $('#monDlg').addEventListener('click', (e) => { if (e.target.id === 'monDlg') e.target.close(); });
    const rowOf = (k) => R.rows.find((x) => x.key === k);
    $('#groupTbl tbody').innerHTML = (R.groups || []).map((g) => {
      const l = g.leader && rowOf(g.leader);
      return '<tr><td><b>' + esc(en(g.name)) + '</b></td><td>' + (l ? esc(en(l.name)) : 'none (a pack)') + '</td><td>' + esc(GROUP_TEXT[g.key] || '') + '</td></tr>';
    }).join('');
    const troll = rowOf('trolllord');
    if (troll) $('#trollAbilities').innerHTML = abilityList(troll) + '<p class="count"><a href="#" id="trollOpen">Open his card</a></p>';
    const to = $('#trollOpen');
    if (to) to.addEventListener('click', (e) => { e.preventDefault(); openMonster('trolllord'); });
  }

  // ------------------------------------------------------------------ arena helpers
  function initSolo() {
    const steps = $$('#soloSteps > li');
    let done = store.get('solo', 0);
    const draw = () => steps.forEach((li, i) => { li.classList.toggle('done', i < done); li.classList.toggle('now', i === done); });
    steps.forEach((li, i) => li.addEventListener('click', () => { done = i < done ? i : i + 1; store.set('solo', done); draw(); }));
    draw();
  }
  function initRing() {
    const svg = $('#ringSvg');
    const box = $('#ringSizes');
    if (!svg || !box) return;
    const SIZES = [{ id: 's', name: 'Small', r: 16, n: 12 }, { id: 'm', name: 'Medium', r: 22, n: 16 }, { id: 'l', name: 'Large', r: 30, n: 20 }];
    const PIECES = ['gate', 'arches', 'banner', 'arches', 'plain', 'arches', 'banner', 'arches'];
    const COL = { arches: '#c9a46a', plain: '#9a9184', banner: '#b8323a', gate: '#7a5230' };
    const draw = (s) => {
      const k = 44 / 30;
      const R0 = s.r * k, R1 = (s.r + 2.6) * k;
      let out = '<circle r="' + R0 + '" fill="#b49b74" stroke="#6d5c45"/><circle r="' + (0.3 * R0) + '" fill="none" stroke="#ffb347" stroke-width="1"/>';
      for (let i = 0; i < s.n; i++) {
        const d = 2 * Math.PI / s.n, a0 = i * d - d / 2 + 0.02, a1 = i * d + d / 2 - 0.02;
        const p = (r, a) => (r * Math.cos(a)).toFixed(2) + ',' + (-r * Math.sin(a)).toFixed(2);
        out += '<path d="M' + p(R1, a0) + ' A' + R1 + ',' + R1 + ' 0 0 0 ' + p(R1, a1) + ' L' + p(R0, a1) + ' A' + R0 + ',' + R0 + ' 0 0 1 ' + p(R0, a0) + 'Z" fill="' + COL[PIECES[i % PIECES.length]] + '" stroke="#2a2520" stroke-width=".4"/>';
      }
      out += '<polygon points="' + (R0 - 6) + ',0 ' + (R0 - 1) + ',-3 ' + (R0 - 1) + ',3" fill="#4fc3ff"/>';
      svg.innerHTML = out;
      $('#ringText').innerHTML = '<b>' + s.name + '</b>: a floor of ' + (s.r * 2) + ' m across and a ring of <b>' + s.n + ' wall slots</b>. ' +
        (s.id === 's' ? 'Tight and fast: good for one boss and a few players.' : s.id === 'm' ? 'The Colosseum\'s size: room for a boss and its helpers.' : 'Big fights with many players.');
      $$('button', box).forEach((b) => b.classList.toggle('primary', b.dataset.s === s.id));
    };
    box.innerHTML = SIZES.map((s) => '<button type="button" class="btn" data-s="' + s.id + '">' + s.name + ' (' + s.r + ' m)</button>').join('');
    box.addEventListener('click', (e) => { const b = e.target.closest('button'); if (b) draw(SIZES.find((s) => s.id === b.dataset.s)); });
    draw(SIZES[1]);
  }


  // ------------------------------------------------------------------ the spell library
  const SP = window.SPELLS || { spells: [], schools: {}, groups: {}, roles: {}, schoolOrder: [], roleOrder: [] };
  const BODY = { human: 'People', cougar: 'Four-legged', deer: 'Deer', dog: 'Dog', spider: 'Spider' };
  const NEEDS = { dash: 'It charges at the player.', aid: 'It helps its allies (monsters of its own spot or group).', hpBelow: 'It is used only when its health is low.',
    summonKey: 'It calls helpers: pick which monster on its attack card.' };
  const STATUS = { stun: 'Stuns', root: 'Roots (cannot move)', blind: 'Blinds' };
  const secs = (ms) => (ms == null ? '-' : (Math.round(ms / 100) / 10) + ' s');
  const SCHOOL_EL = { earth: 'physical', poison: 'nature' };
  const schoolEl = (k) => SCHOOL_EL[k] || k;
  const range = (s) => (s.max == null ? '-' : (s.min || 0) + ' - ' + s.max + ' m');
  const dmg = (d) => (Array.isArray(d) ? d[0] + ' - ' + d[1] : (d == null ? '-' : d));
  function openSpell(key) {
    const s = SP.spells.find((x) => x.key === key);
    if (!s) return;
    const bodies = s.noClip ? 'Any body (a body with no animation for it stands and casts; the hit still lands)' : s.bodies.map((b) => BODY[b] || b).join(', ');
    const facts = [['Element', SP.schools[s.school] || s.school], ['Shape', SP.groups[s.group] || s.group], ['Damage', dmg(s.dmg) + (s.band ? ' (' + s.band + ')' : '')],
      ['Reach', range(s)], ['Cooldown', secs(s.cd)], ['Warning time', secs(s.warn)], ['Effect', s.status ? (STATUS[s.status] || s.status) + ' ' + secs(s.statusMs) : '-'],
      ['Bodies', bodies], ['Roles', s.roles.map((r) => SP.roles[r] || r).join(', ') || '-']];
    $('#spellBody').innerHTML = '<div class="dlg-head"><img class="spic big" src="img/spells/' + esc(s.key) + '.webp" alt="" width="96" height="96"><div><b style="font-family:Cinzel,serif;font-size:20px">' + esc(s.name) + '</b><div class="count">' + esc(s.tl || '') + '</div></div>' +
      '<button type="button" class="iconbtn" id="spellClose" aria-label="Close" style="margin-left:auto">&times;</button></div><div class="dlg-body"><p>' + esc(s.desc || '') + '</p>' +
      '<div class="tbl-wrap"><table class="tbl"><tbody>' + facts.map((f) => '<tr><td style="width:9rem"><b>' + esc(f[0]) + '</b></td><td>' + esc(f[1]) + '</td></tr>').join('') + '</tbody></table></div>' +
      (s.needs.length ? '<p class="count">' + s.needs.map((n) => esc(NEEDS[n] || n)).join(' ') + '</p>' : '') +
      '<p class="count">These are its starting numbers: after you add it you can change how often it is used and its reach on its card; the Expert view has every number.</p></div>';
    $('#spellClose').addEventListener('click', () => $('#spellDlg').close());
    const d = $('#spellDlg');
    if (typeof d.showModal === 'function') d.showModal(); else d.setAttribute('open', '');
  }
  function initSpellLib() {
    const grid = $('#spellGrid');
    if (!grid) return;
    let school = 'all';
    const shapeSel = $('#spellShape'), roleSel = $('#spellRole'), bodySel = $('#spellBodyType'), q = $('#spellSearch');
    const groups = Object.keys(SP.groups).filter((g) => SP.spells.some((s) => s.group === g));
    shapeSel.innerHTML = '<option value="">Any shape</option>' + groups.map((g) => '<option value="' + esc(g) + '">' + esc(SP.groups[g]) + '</option>').join('');
    roleSel.innerHTML = '<option value="">Any role</option>' + SP.roleOrder.map((r) => '<option value="' + esc(r) + '">' + esc(SP.roles[r]) + '</option>').join('');
    $('#spellSchool').innerHTML = '<button type="button" class="chip on" data-s="all">All</button>' + SP.schoolOrder.map((k) => '<button type="button" class="chip" data-s="' + esc(k) + '">' + gi(IC.ui.diamond, elCol(schoolEl(k))) + esc(SP.schools[k]) + '</button>').join('');
    const draw = () => {
      const t = q.value.trim().toLowerCase();
      const list = SP.spells.filter((s) => (school === 'all' || s.school === school) && (!shapeSel.value || s.group === shapeSel.value) &&
        (!roleSel.value || s.roles.includes(roleSel.value)) && (!bodySel.value || s.noClip || s.bodies.includes(bodySel.value)) &&
        (!t || (s.name + ' ' + (s.desc || '') + ' ' + (SP.groups[s.group] || '') + ' ' + (s.status || '')).toLowerCase().includes(t)));
      $('#spellCount').textContent = list.length + ' of ' + SP.spells.length + ' spells';
      grid.innerHTML = list.map((s) => '<button type="button" class="mcard" data-k="' + esc(s.key) + '"><div class="mrow"><img class="spic" src="img/spells/' + esc(s.key) + '.webp" alt="" loading="lazy" width="64" height="64">' +
        '<div><div class="mh"><b>' + esc(s.name) + '</b>' + elChip(schoolEl(s.school), SP.schools[s.school] || s.school) + '</div>' +
        '<div class="tt">' + esc(s.desc || '') + '</div></div></div><div class="meta"><span class="tag">' + kindIc(s.kind, schoolEl(s.school)) + ' ' + esc(SP.groups[s.group] || s.group) + '</span><span class="tag">' + esc(range(s)) + '</span>' +
        '<span class="tag">every ' + esc(secs(s.cd)) + '</span>' + (s.status ? '<span class="tierchip miniboss">' + gi(IC.glyph[s.status]) + ' ' + esc(STATUS[s.status] || s.status) + '</span>' : '') + '</div></button>').join('') ||
        '<p class="count">No spell matches. Clear a filter.</p>';
    };
    [shapeSel, roleSel, bodySel].forEach((el) => el.addEventListener('change', draw));
    q.addEventListener('input', draw);
    $('#spellSchool').addEventListener('click', (e) => {
      const b = e.target.closest('.chip'); if (!b) return;
      school = b.dataset.s;
      $$('.chip', $('#spellSchool')).forEach((c) => c.classList.toggle('on', c === b));
      draw();
    });
    grid.addEventListener('click', (e) => { const c = e.target.closest('.mcard'); if (c) openSpell(c.dataset.k); });
    $('#spellDlg').addEventListener('click', (e) => { if (e.target.id === 'spellDlg') e.target.close(); });
    draw();
  }

  // ------------------------------------------------------------------ tables + fixes
  function tableFilter(input, rows, draw) {
    input.addEventListener('input', () => { const q = input.value.trim().toLowerCase(); draw(rows.filter((r) => !q || r.join(' ').toLowerCase().includes(q))); });
    draw(rows);
  }
  function initTables() {
    tableFilter($('#cmdSearch'), COMMANDS, (rows) => {
      $('#cmdTbl tbody').innerHTML = rows.map((r) => '<tr><td><code>' + esc(r[0]) + '</code></td><td>' + esc(r[1]) + '</td><td>' + esc(r[2]) + '</td></tr>').join('');
    });
    tableFilter($('#cfgSearch'), CONFIG, (rows) => {
      $('#cfgTbl tbody').innerHTML = rows.map((r) => '<tr><td><code>' + esc(r[0]) + '</code></td><td><code>' + esc(r[1]) + '</code></td><td>' + esc(r[2]) + '</td></tr>').join('');
    });
    $('#faqList').innerHTML = FAQ.map((f, i) => '<details class="recipe" id="faq-' + i + '"><summary><span>' + esc(f[0]) + '</span></summary><div><p>' + f[1] + '</p></div></details>').join('');
  }

  // ------------------------------------------------------------------ global search
  function initSearch() {
    const input = $('#q');
    const box = $('#results');
    let sel = -1;
    const sections = $$('main section[id]').map((s) => ({ id: s.id, title: (($('h2', s) || $('h1', s) || {}).textContent || s.id).trim(), text: s.textContent.toLowerCase() }));
    const run = () => {
      const q = input.value.trim().toLowerCase();
      sel = -1;
      if (q.length < 2) { box.classList.remove('open'); return; }
      const out = [];
      (window.GUIDE_EXTRA || []).filter((x) => (x.title + ' ' + x.sub + ' ' + (x.text || '')).toLowerCase().includes(q)).slice(0, 6)
        .forEach((x) => out.push({ href: x.href, title: x.title, sub: x.sub }));
      R.rows.filter((r) => (en(r.name) + ' ' + en(r.title) + ' ' + r.key).toLowerCase().includes(q)).slice(0, 5)
        .forEach((r) => out.push({ href: r.key === 'trolllord' ? '#troll' : '#monsters', title: en(r.name), sub: 'Monster · ' + (TIER[r.tier] || r.tier) + ' · level ' + r.level, mon: r.key }));
      (SP.spells || []).filter((x) => (x.name + ' ' + (x.desc || '')).toLowerCase().includes(q)).slice(0, 5)
        .forEach((x) => out.push({ href: '#spells', title: x.name, sub: 'Spell · ' + (SP.schools[x.school] || x.school) + ' · ' + (SP.groups[x.group] || x.group), spell: x.key }));
      COMMANDS.filter((r) => (r[0] + ' ' + r[2]).toLowerCase().includes(q)).slice(0, 4).forEach((r) => out.push({ href: '#commands', title: r[0], sub: 'Command · ' + r[2] }));
      CONFIG.filter((r) => (r[0] + ' ' + r[2]).toLowerCase().includes(q)).slice(0, 4).forEach((r) => out.push({ href: '#config', title: r[0], sub: 'Setting · ' + r[2] }));
      FAQ.filter((f) => (f[0] + ' ' + f[1]).toLowerCase().includes(q)).slice(0, 3).forEach((f) => out.push({ href: '#faq-' + FAQ.indexOf(f), title: f[0], sub: 'Problem & fix' }));
      sections.filter((s) => s.text.includes(q)).slice(0, 5).forEach((s) => out.push({ href: '#' + s.id, title: s.title, sub: 'Section' }));
      box.innerHTML = out.map((o, i) => '<a href="' + o.href + '" data-i="' + i + '"' + (o.mon ? ' data-mon="' + esc(o.mon) + '"' : '') + (o.spell ? ' data-spell="' + esc(o.spell) + '"' : '') + '>' + esc(o.title) + '<small>' + esc(o.sub) + '</small></a>').join('') ||
        '<a href="#faq">Nothing found<small>Try Problems &amp; fixes</small></a>';
      box.classList.add('open');
    };
    input.addEventListener('input', run);
    input.addEventListener('focus', run);
    input.addEventListener('keydown', (e) => {
      const items = $$('a', box);
      if (e.key === 'ArrowDown' || e.key === 'ArrowUp') {
        e.preventDefault();
        sel = (sel + (e.key === 'ArrowDown' ? 1 : -1) + items.length) % items.length;
        items.forEach((a, i) => a.classList.toggle('sel', i === sel));
      } else if (e.key === 'Enter' && items.length) {
        (items[sel] || items[0]).click();
      } else if (e.key === 'Escape') { box.classList.remove('open'); input.blur(); }
    });
    box.addEventListener('click', (e) => {
      const a = e.target.closest('a'); if (!a) return;
      box.classList.remove('open');
      if (a.dataset.mon) setTimeout(() => openMonster(a.dataset.mon), 350);
      if (a.dataset.spell) setTimeout(() => openSpell(a.dataset.spell), 350);
      const h = a.getAttribute('href');
      if (h.startsWith('#faq-')) setTimeout(() => { const d = $(h); if (d) d.open = true; }, 50);
    });
    document.addEventListener('click', (e) => { if (!e.target.closest('.search')) box.classList.remove('open'); });
    document.addEventListener('keydown', (e) => {
      if (e.key === '/' && document.activeElement.tagName !== 'INPUT' && document.activeElement.tagName !== 'TEXTAREA') { e.preventDefault(); input.focus(); }
    });
  }

  // ------------------------------------------------------------------ boot
  document.addEventListener('DOMContentLoaded', () => {
    initIcons(); initTheme(); initNav(); initTabs(); initInstall(); initMonsters(); initSolo(); initRing(); initSpellLib(); initTables(); initSearch();
    const bs = $$('#bossSteps > li');
    bs.forEach((li, i) => li.addEventListener('click', () => bs.forEach((x, j) => { x.classList.toggle('done', j < i); x.classList.toggle('now', j === i); })));
    $$('pre').forEach(addCopy);
  });
})();
