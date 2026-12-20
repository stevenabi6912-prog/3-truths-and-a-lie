/* Operator screen: owns the game state and sends it to the presentation screen. */
(() => {
  const $ = s => document.querySelector(s);
  const esc = TTL.esc;
  const D = TTL.defaultState();
  let S = TTL.get(TTL.K.state, null) || D;
  S.settings = { ...D.settings, ...(S.settings || {}) };
  if (!S.fx) S.fx = { id: 0, name: '' };
  const hist = [];
  let lastPing = 0;

  /* ── state plumbing ── */
  function push() { TTL.set(TTL.K.state, S); TTL.chan.postMessage({ type: 'state', state: S }); }
  function commit(fn, undoable) {
    if (undoable !== false) { hist.push(JSON.stringify(S)); if (hist.length > 60) hist.shift(); }
    fn(); S.seq++; push(); render();
  }
  function fx(n) { S.fx = { id: S.fx.id + 1, name: n }; }
  function shuffle(a) {
    a = a.slice();
    for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function playable() { return TTL.bank().filter(r => !r.off); }

  /* Games are fixed, numbered sets of rounds that are the same on every computer:
     game N always plays the same rounds, so playing the games in order never
     repeats one. Ten rounds are held back for tiebreakers and substitutes. */
  const RESERVE = 10;
  function seeded(n) {
    let s = 20261220;
    const a = Array.from({ length: n }, (_, i) => i + 1);
    const rnd = () => {
      s = (s + 0x6D2B79F5) | 0;
      let t = Math.imul(s ^ (s >>> 15), 1 | s);
      t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
      return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
    };
    for (let i = n - 1; i > 0; i--) { const j = Math.floor(rnd() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; }
    return a;
  }
  function deck() {
    const order = seeded((window.TTL_ROUNDS || []).length), b = TTL.bankStore();
    return { reserve: order.slice(0, RESERVE), main: order.slice(RESERVE).concat(b.custom.map(r => r.id)), off: b.off };
  }
  function gameCount() { return Math.max(1, Math.ceil(deck().main.length / S.settings.rounds)); }
  function nextGame() { return Math.min(gameCount(), Math.max(1, +TTL.get(TTL.K.next, 1) || 1)); }
  function spare(num, k, taken) {
    const d = deck(), ok = id => !d.off.includes(id) && !taken.includes(id);
    let pool = d.reserve.filter(ok);
    if (!pool.length) pool = d.main.filter(ok);
    return pool.length ? pool[(num - 1 + k) % pool.length] : null;
  }
  function takeSpare() { const g = S.game, k = g.spares || 0; g.spares = k + 1; return spare(g.num || 1, k, g.ids); }
  function gameIds(num) {
    const d = deck(), n = S.settings.rounds;
    const ids = d.main.slice((num - 1) * n, num * n).filter(id => !d.off.includes(id));
    for (let k = 0; ids.length < n; k++) { const id = spare(num, k, ids); if (id == null) break; ids.push(id); }
    return shuffle(ids);
  }

  function loadRound() {
    const g = S.game;
    let r = TTL.bank().find(x => x.id === g.ids[g.idx]);
    if (!r) { g.ids[g.idx] = takeSpare(); r = TTL.bank().find(x => x.id === g.ids[g.idx]); }
    const items = shuffle([
      ...r.truths.map(t => ({ text: t.text, ref: t.ref, lie: false })),
      { text: r.lie.text, note: r.lie.note, lie: true }
    ]);
    const isFinal = !g.tiebreak && g.idx === g.total - 1;
    S.round = {
      id: r.id, items, value: (S.settings.doubleFinal && isFinal && g.total > 1) ? 200 : 100,
      eliminated: [], active: null, first: null, timerEnds: null, timerLen: 0, winner: null
    };
    S.phase = 'ready';
  }
  function setTimer(sec) {
    S.round.timerLen = sec;
    S.round.timerEnds = sec > 0 ? Date.now() + sec * 1000 : null;
  }
  function miss() {
    const r = S.round;
    if (S.phase === 'answering') { S.phase = 'steal'; r.active = 1 - r.first; setTimer(S.settings.stealTimer); }
    else { S.phase = 'result'; r.active = null; r.timerEnds = null; }
    fx('wrong');
  }

  /* ── actions ── */
  const A = {
    start() {
      if (!['idle', 'final'].includes(S.phase) && !confirm('Start a new game? The current game will end.')) return;
      if (playable().length < 1) { alert('The round bank is empty.'); return; }
      commit(() => {
        S.teams.forEach(t => { t.score = 0; });
        const box = $('#gnum');
        const num = Math.min(gameCount(), Math.max(1, +(box ? box.value : nextGame()) || 1));
        const ids = gameIds(num);
        S.game = { num, ids, idx: 0, total: ids.length, tiebreak: false, spares: 0 };
        loadRound(); fx('start');
      });
    },
    reveal() {
      if (S.phase !== 'ready') return;
      commit(() => {
        S.phase = 'open'; fx('reveal');
        if (S.game.idx === 0 && S.game.num) TTL.set(TTL.K.next, S.game.num % gameCount() + 1);
      });
    },
    buzz(t) {
      if (S.phase !== 'open') return;
      commit(() => { S.phase = 'answering'; S.round.active = t; S.round.first = t; setTimer(S.settings.timer); fx('buzz' + t); });
    },
    pick(i) {
      if (!['answering', 'steal'].includes(S.phase) || S.round.eliminated.includes(i)) return;
      commit(() => {
        const r = S.round, t = r.active;
        if (r.items[i].lie) {
          S.teams[t].score += r.value; r.winner = t; r.active = null; r.timerEnds = null;
          S.phase = 'result'; fx('correct');
        } else {
          S.teams[t].score -= r.value; r.eliminated.push(i); miss();
        }
      });
    },
    noanswer() {
      if (!['answering', 'steal'].includes(S.phase)) return;
      commit(() => { S.teams[S.round.active].score -= S.round.value; miss(); });
    },
    pass() {
      if (S.phase !== 'steal') return;
      commit(() => { S.round.active = null; S.round.timerEnds = null; S.phase = 'result'; fx('lie'); });
    },
    skip() {
      if (S.phase !== 'open') return;
      commit(() => { S.phase = 'result'; fx('lie'); });
    },
    next() {
      if (S.phase !== 'result') return;
      commit(() => {
        const g = S.game, tied = S.teams[0].score === S.teams[1].score;
        if (g.idx + 1 < g.ids.length) { g.idx++; loadRound(); fx('next'); }
        else if (S.settings.tiebreak && tied) {
          g.tiebreak = true; g.ids.push(takeSpare()); g.idx++; loadRound(); fx('next');
        } else { S.phase = 'final'; S.round = null; fx('win'); }
      });
    },
    undo() {
      if (!hist.length) return;
      const id = S.fx.id, seq = S.seq;
      S = JSON.parse(hist.pop());
      S.fx = { id: id + 1, name: '' }; S.seq = seq + 1;
      push(); render();
    },
    adj(t, d) { commit(() => { S.teams[t].score += d; }); },
    end() {
      if (S.phase === 'idle' || !confirm('End this game and return to the title screen?')) return;
      commit(() => { S.phase = 'idle'; S.round = null; S.game = null; S.teams.forEach(t => { t.score = 0; }); });
    },
    display() { window.open('display.html', 'ttl_display', 'width=1280,height=720'); },
    settings() { fillSettings(); $('#settingsDlg').showModal(); },
    closeSettings() { $('#settingsDlg').close(); },
    bank() { bankSel = null; bankRender(); $('#bankDlg').showModal(); },
    closeBank() { $('#bankDlg').close(); render(); },
    bnew() { bankSel = 'new'; bankRender(); },
    bexport() {
      const blob = new Blob([JSON.stringify({ bank: TTL.bankStore(), nextGame: nextGame() }, null, 2)], { type: 'application/json' });
      const a = document.createElement('a');
      a.href = URL.createObjectURL(blob); a.download = '3-truths-round-bank.json'; a.click();
    },
    bimport() { $('#bfile').click(); },
    primary() { if (S.phase === 'ready') A.reveal(); else if (S.phase === 'result') A.next(); }
  };

  function startCtl(text) {
    return `<label style="display:flex;align-items:center;gap:8px">Game number
      <input id="gnum" type="number" min="1" max="${gameCount()}" value="${nextGame()}" style="width:80px;font:inherit;padding:8px;border-radius:8px;border:1px solid #36405f;background:#0f1424;color:inherit"></label>
      <button class="btn big primary" data-act="start">${text}</button>`;
  }

  /* ── main render ── */
  function render() {
    const r = S.round, g = S.game, p = S.phase;
    $('#scores').innerHTML = S.teams.map((t, i) => `
      <div class="tcard${r && r.active === i ? ' on' : ''}" style="--c:${esc(t.color)}">
        <div class="tname">${esc(t.name)} <kbd>${i + 1}</kbd></div>
        <div class="tscore">${t.score}</div>
        <div class="tadj"><button class="btn" data-act="adj" data-t="${i}" data-d="100">+100</button>
        <button class="btn" data-act="adj" data-t="${i}" data-d="-100">−100</button></div>
      </div>`).join('');

    let label = 'No game in progress', msg = '', ctl = '';
    if (g && r) {
      label = (g.num ? `Game ${g.num} · ` : '') + (g.tiebreak ? `Sudden-death tiebreaker · ±${r.value}` :
        `Round ${g.idx + 1} of ${g.total} · ±${r.value}${r.value > 100 ? ' (double points)' : ''}`);
    }
    const nm = i => `<span style="color:${esc(S.teams[i].color)}">${esc(S.teams[i].name)}</span>`;
    if (p === 'idle') {
      msg = `Game ${nextGame()} of ${gameCount()} is up next.`;
      ctl = startCtl('Start game') + `<span style="flex-basis:100%;font-size:13px;opacity:.7">Each game number is a fixed set of rounds, the same on every computer. Play the games in order and no round repeats. On a new computer, type the number you are up to.</span>`;
    } else if (p === 'ready') {
      msg = 'The four statements are hidden. Reveal them when the teams are ready.';
      ctl = `<button class="btn big primary" data-act="reveal">Reveal <kbd>Space</kbd></button>`;
    } else if (p === 'open') {
      msg = 'Buzzers are live — waiting for 1 or 2…';
      ctl = `<button class="btn" data-act="buzz" data-t="0">${esc(S.teams[0].name)} buzzed <kbd>1</kbd></button>
        <button class="btn" data-act="buzz" data-t="1">${esc(S.teams[1].name)} buzzed <kbd>2</kbd></button>
        <button class="btn" data-act="skip">Nobody buzzes — show the lie</button>`;
    } else if (p === 'answering') {
      msg = `${nm(r.active)} buzzed first. Click the statement they choose. <span id="optimer"></span>`;
      ctl = `<button class="btn" data-act="noanswer">No answer / out of time (−${r.value}) <kbd>X</kbd></button>`;
    } else if (p === 'steal') {
      msg = `${nm(r.first)} was wrong. ${nm(r.active)} may steal — click their choice. <span id="optimer"></span>`;
      ctl = `<button class="btn" data-act="pass">They pass (no penalty) <kbd>P</kbd></button>
        <button class="btn" data-act="noanswer">No answer (−${r.value}) <kbd>X</kbd></button>`;
    } else if (p === 'result') {
      const last = g.idx + 1 >= g.ids.length, tied = S.teams[0].score === S.teams[1].score;
      msg = r.winner != null ? `${nm(r.winner)} found the lie (+${r.value}).` : 'Nobody found the lie. It is showing on the screen.';
      const what = !last ? 'Next round' : (S.settings.tiebreak && tied ? 'Tied — go to tiebreaker' : 'Finish game');
      ctl = `<button class="btn big primary" data-act="next">${what} <kbd>Space</kbd></button>`;
    } else if (p === 'final') {
      const [a, b] = S.teams;
      msg = a.score === b.score ? 'Game over — it is a tie.' : `Game over — ${nm(a.score > b.score ? 0 : 1)} wins!`;
      ctl = startCtl('New game');
    }
    $('#rlabel').textContent = label;
    $('#msg').innerHTML = msg;
    $('#ctl').innerHTML = ctl;

    const canPick = p === 'answering' || p === 'steal';
    $('#items').innerHTML = !r ? '' : r.items.map((it, i) => {
      const el = r.eliminated.includes(i);
      const meta = it.lie ? `THE LIE — ${esc(it.note || '')}` : `True — ${esc(it.ref || '')}`;
      return `<button class="it${it.lie ? ' lie' : ''}${el ? ' elim' : ''}${canPick && !el ? ' pick' : ''}" data-act="pick" data-i="${i}" ${canPick && !el ? '' : 'disabled'}>
        <span class="l">${'ABCD'[i]}</span><span class="t">${esc(it.text)}<span class="m">${meta}</span></span></button>`;
    }).join('');
    tick();
  }

  function tick() {
    const el = $('#optimer'), r = S.round;
    if (el) {
      if (!r || !r.timerEnds) el.textContent = '';
      else {
        const left = Math.ceil((r.timerEnds - Date.now()) / 1000);
        el.textContent = left > 0 ? left + 's' : 'TIME UP';
        el.className = left > 0 ? '' : 'up';
      }
    }
    const ok = Date.now() - lastPing < 4000, c = $('#conn');
    c.textContent = ok ? 'Presentation screen connected' : 'Presentation screen not open';
    c.className = ok ? 'ok' : '';
  }
  setInterval(tick, 200);

  /* ── settings ── */
  const setMap = {
    t0name: [() => S.teams[0].name, v => { S.teams[0].name = v || 'Team 1'; }],
    t1name: [() => S.teams[1].name, v => { S.teams[1].name = v || 'Team 2'; }],
    t0color: [() => S.teams[0].color, v => { S.teams[0].color = v; }],
    t1color: [() => S.teams[1].color, v => { S.teams[1].color = v; }],
    rounds: [() => S.settings.rounds, v => { S.settings.rounds = Math.max(1, Math.min(50, +v || 10)); }],
    timer: [() => S.settings.timer, v => { S.settings.timer = Math.max(0, +v || 0); }],
    stealTimer: [() => S.settings.stealTimer, v => { S.settings.stealTimer = Math.max(0, +v || 0); }],
    doubleFinal: [() => S.settings.doubleFinal, v => { S.settings.doubleFinal = v; }],
    tiebreak: [() => S.settings.tiebreak, v => { S.settings.tiebreak = v; }],
    sound: [() => S.settings.sound, v => { S.settings.sound = v; }]
  };
  function fillSettings() {
    document.querySelectorAll('[data-set]').forEach(el => {
      const v = setMap[el.dataset.set][0]();
      if (el.type === 'checkbox') el.checked = !!v; else el.value = v;
    });
  }
  $('#setForm').addEventListener('change', e => {
    const el = e.target, k = el.dataset && el.dataset.set;
    if (!k) return;
    commit(() => setMap[k][1](el.type === 'checkbox' ? el.checked : el.value.trim()), false);
  });

  /* ── round bank editor ── */
  let bankSel = null;
  function bankRender() {
    const q = $('#bq').value.trim().toLowerCase(), all = TTL.bank();
    const hit = r => !q || [r.lie.text, r.lie.note, ...r.truths.map(t => t.text + ' ' + t.ref)].join(' ').toLowerCase().includes(q);
    $('#blist').innerHTML = all.filter(hit).map(r => `
      <button class="brow${String(r.id) === String(bankSel) ? ' sel' : ''}" data-act="bsel" data-id="${esc(r.id)}">
        <b>${r.custom ? 'Custom' : '#' + r.id}</b>${r.edited ? '<span class="tag">edited</span>' : ''}${r.off ? '<span class="tag">off</span>' : ''}
        <br>${esc(r.lie.text)}</button>`).join('') || '<div style="padding:12px;opacity:.6">No rounds match.</div>';
    const r = bankSel === 'new' ? { id: 'new', truths: [{}, {}, {}], lie: {} } : all.find(x => String(x.id) === String(bankSel));
    if (!r) { $('#bform').innerHTML = '<p style="opacity:.7">Pick a round on the left to reword it, or add your own. Your changes are saved in this browser — use Export to back them up or move them to another computer.</p>'; return; }
    const v = s => esc(s || '');
    $('#bform').innerHTML = `
      <strong>${r.id === 'new' ? 'New round' : (r.custom ? 'Custom round' : 'Round #' + r.id)}</strong>
      ${[0, 1, 2].map(i => `<div class="tr"><label>Truth ${i + 1}<textarea data-f="t${i}">${v(r.truths[i].text)}</textarea></label>
        <label>KJV reference<input type="text" data-f="r${i}" value="${v(r.truths[i].ref)}"></label></div>`).join('')}
      <label>The lie<textarea data-f="lie">${v(r.lie.text)}</textarea></label>
      <label>Why it is the lie (shown after the reveal)<textarea data-f="note">${v(r.lie.note)}</textarea></label>
      <div class="row">
        <button class="btn primary" data-act="bsave">Save</button>
        ${r.edited ? '<button class="btn" data-act="brevert">Restore original wording</button>' : ''}
        ${r.id !== 'new' && !r.custom ? `<button class="btn" data-act="btoggle">${r.off ? 'Put back in the game' : 'Leave out of the game'}</button>` : ''}
        ${r.custom ? '<button class="btn danger" data-act="bdelete">Delete</button>' : ''}
      </div>`;
  }
  function bankWrite(fn) { const b = TTL.bankStore(); fn(b); TTL.set(TTL.K.bank, b); bankRender(); }
  const realId = () => (/^\d+$/.test(String(bankSel)) ? +bankSel : bankSel);
  const B = {
    bsel(el) { bankSel = el.dataset.id; bankRender(); },
    bsave() {
      const f = k => $(`#bform [data-f="${k}"]`).value.trim();
      const r = { truths: [0, 1, 2].map(i => ({ text: f('t' + i), ref: f('r' + i) })), lie: { text: f('lie'), note: f('note') } };
      if (r.truths.some(t => !t.text) || !r.lie.text) { alert('Fill in all three truths and the lie.'); return; }
      bankWrite(b => {
        if (bankSel === 'new') { const id = 'c' + Date.now(); b.custom.push({ id, ...r }); bankSel = id; }
        else if (typeof realId() === 'string') { const i = b.custom.findIndex(x => x.id === bankSel); if (i >= 0) b.custom[i] = { id: bankSel, ...r }; }
        else b.edits[realId()] = r;
      });
    },
    brevert() { bankWrite(b => { delete b.edits[realId()]; }); },
    btoggle() { bankWrite(b => { const id = realId(), i = b.off.indexOf(id); if (i >= 0) b.off.splice(i, 1); else b.off.push(id); }); },
    bdelete() { if (confirm('Delete this custom round?')) bankWrite(b => { b.custom = b.custom.filter(x => x.id !== bankSel); bankSel = null; }); }
  };
  $('#bq').addEventListener('input', bankRender);
  $('#bfile').addEventListener('change', e => {
    const file = e.target.files[0];
    if (!file) return;
    file.text().then(txt => {
      try {
        const d = JSON.parse(txt);
        if (!d.bank) throw new Error('missing');
        TTL.set(TTL.K.bank, d.bank);
        if (+d.nextGame > 0) TTL.set(TTL.K.next, +d.nextGame);
        bankRender();
      } catch (err) { alert('That file is not a round-bank export.'); }
      e.target.value = '';
    });
  });

  /* ── input ── */
  document.addEventListener('click', e => {
    const el = e.target.closest('[data-act]');
    if (!el) return;
    const a = el.dataset.act;
    el.blur();
    if (B[a]) return B[a](el);
    if (a === 'adj') return A.adj(+el.dataset.t, +el.dataset.d);
    if (a === 'buzz') return A.buzz(+el.dataset.t);
    if (a === 'pick') return A.pick(+el.dataset.i);
    if (A[a]) A[a]();
  });
  function key(k) {
    if (k === '1') A.buzz(0);
    else if (k === '2') A.buzz(1);
    else if (k === ' ') A.primary();
    else if ('abcd'.includes(k) && k.length === 1) A.pick('abcd'.indexOf(k));
    else if (k === 'x') A.noanswer();
    else if (k === 'p') A.pass();
    else if (k === 'z') A.undo();
  }
  document.addEventListener('keydown', e => {
    if (document.querySelector('dialog[open]') || e.metaKey || e.ctrlKey || e.altKey) return;
    if (/^(INPUT|TEXTAREA|SELECT)$/.test(e.target.tagName)) return;
    const k = e.key.toLowerCase();
    if (k === ' ') e.preventDefault();
    if (e.repeat) return;
    key(k);
  });
  document.addEventListener('keyup', e => { if (e.key === ' ' && e.target.tagName === 'BUTTON') e.preventDefault(); });

  TTL.chan.onmessage = e => {
    const m = e.data || {};
    if (m.type === 'hello') { lastPing = Date.now(); push(); }
    else if (m.type === 'ping') lastPing = Date.now();
    else if (m.type === 'buzz') A.buzz(m.team);
    else if (m.type === 'key' && !document.querySelector('dialog[open]')) key(m.key);
  };

  push();
  render();
})();
