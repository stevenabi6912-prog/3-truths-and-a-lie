/* Presentation screen: shows whatever the operator screen tells it to. */
(() => {
  const app = document.getElementById('app');
  const gate = document.getElementById('gate');
  const esc = TTL.esc;
  let S = null, lastFx = null, timeFired = null, lastTick = null;

  const teams = () => TTL.playing(S);
  const shownScore = [];
  function teamBox(i) {
    const t = S.teams[i], on = S.round && S.round.active === i, g = S.game;
    const out = S.phase !== 'final' && g && g.tiebreak && g.tb && !g.tb.includes(i);
    const top = Math.max(...teams().map(x => x.score));
    const lead = S.phase !== 'idle' && t.score > 0 && t.score === top;   /* the crown */
    return `<div class="team t${i}${on ? ' on' : ''}${out ? ' out' : ''}${lead ? ' lead' : ''}" style="--c:${esc(t.color)}">
      <div class="tn">${esc(t.name)}</div><div class="ts" data-i="${i}" data-v="${t.score}">${t.score}</div></div>`;
  }

  /* Scores count up or down to their new value when they change. */
  function countUp() {
    app.querySelectorAll('.ts[data-i]').forEach(el => {
      const i = +el.dataset.i, to = +el.dataset.v, from = shownScore[i] == null ? to : shownScore[i];
      shownScore[i] = to;
      if (from === to) return;
      el.classList.add('bump');
      const t0 = performance.now();
      const step = now => {
        const k = Math.min(1, (now - t0) / 700);
        el.textContent = Math.round(from + (to - from) * k);
        if (k < 1) requestAnimationFrame(step);
      };
      requestAnimationFrame(step);
    });
  }

  function roundLabel() {
    const g = S.game, r = S.round;
    if (!g || !r) return ['', ''];
    if (g.tiebreak) return ['Sudden-death tiebreaker', 'hot'];
    if (r.value > 100) return [`Final round · double points · ±${r.value}`, 'hot'];
    return [`Round ${g.idx + 1} of ${g.total}`, ''];
  }

  function statusBar() {
    const r = S.round, p = S.phase;
    const tm = i => `class="status tm" style="--c:${esc(S.teams[i].color)}"`;
    if (p === 'ready') return `<footer class="status">Get ready…</footer>`;
    if (p === 'open') return `<footer class="status live">Which one is the lie? Buzz in!</footer>`;
    if (p === 'reopen') return `<footer class="status live">${esc(S.teams[r.first].name)} was wrong — buzz in to steal!</footer>`;
    const nxt = r && r.queue && r.queue.length ? ` <small>Next in line: ${r.queue.map(i => esc(S.teams[i].name)).join(', ')}</small>` : '';
    if (p === 'answering') return `<footer ${tm(r.active)}><span>${esc(S.teams[r.active].name)} — which is the lie?${nxt}</span><span id="timer"></span></footer>`;
    if (p === 'steal') return `<footer ${tm(r.active)}><span>${esc(S.teams[r.active].name)} — your chance to steal!${nxt}</span><span id="timer"></span></footer>`;
    if (p === 'result') {
      if (r.winner != null) return `<footer ${tm(r.winner)}>${esc(S.teams[r.winner].name)} found the lie! +${r.value}</footer>`;
      return `<footer class="status">Nobody found the lie.</footer>`;
    }
    return '';
  }

  function cards() {
    const r = S.round, p = S.phase;
    return r.items.map((it, i) => {
      const L = 'ABCD'[i];
      if (p === 'ready') return `<div class="card hid"><div class="badge">${L}</div><div class="ctext"><span>?</span></div></div>`;
      let cls = '', foot = '';
      if (p === 'result') {
        cls = it.lie ? ' lie' : ' truth';
        foot = it.lie ? `★ <b>THE LIE</b> — ${esc(it.note || 'Never recorded in Scripture.')}` : `✔ <b>TRUE</b> — ${esc(it.ref || '')}`;
      } else if (r.eliminated.includes(i)) cls = ' elim';
      return `<div class="card${cls}"><div class="badge">${L}</div><div class="ctext"><span>${esc(it.text)}</span></div>${foot ? `<div class="cfoot">${foot}</div>` : ''}</div>`;
    }).join('');
  }

  function confetti() {
    const cols = ['#f6c85a', '#2f6fed', '#e0352b', '#2e9e5b', '#ffffff'];
    let h = '';
    for (let i = 0; i < 70; i++) {
      h += `<i style="left:${Math.random() * 100}vw;background:${cols[i % 5]};animation-duration:${3 + Math.random() * 4}s;animation-delay:${-Math.random() * 6}s"></i>`;
    }
    return `<div class="confetti">${h}</div>`;
  }

  function render(fxName) {
    document.body.className = 'display th-' + ((S && S.settings.theme) || 'navy');
    if (!S || S.phase === 'idle') {
      const brand = S && S.settings.brand;
      app.innerHTML = `<section class="splash">${brand ? `<p class="brand">${esc(brand)}</p>` : ''}<h1>3 Truths <i>and a</i> Lie</h1>
        <p>Three things Jesus said or did. One that Scripture never records. Can you find the lie?</p></section>`;
      return;
    }
    const T = teams(), n = T.length;
    const mid = (label, cls) => `<div class="mid"><div class="logo">3 Truths <i>and a</i> Lie</div><div class="rlabel ${cls}">${esc(label)}</div></div>`;
    /* Two teams sit either side of the title; three or more go in a row beneath it. */
    const head = (label, cls) => n === 2 ? `<header class="bar">${teamBox(0)}${mid(label, cls)}${teamBox(1)}</header>` :
      `<header class="bar many" style="--n:${n}">${mid(label, cls)}<div class="strip">${T.map((t, i) => teamBox(i)).join('')}</div></header>`;
    if (S.phase === 'final') {
      const L = TTL.leaders(S), w = L.length === 1 ? T[L[0]] : null;
      const tie = n === 2 ? 'Well played!' : L.map(i => T[i].name).join(' & ');
      const rank = T.slice().sort((a, b) => b.score - a.score);
      app.innerHTML = head('Final score', '') + `<section class="final${w ? '' : ' tie'}" style="--c:${esc(w ? w.color : '#f6c85a')};--n:${n};--cols:${n > 5 ? Math.ceil(n / 2) : n}">
        <h2>${w ? 'Winner' : 'It is a tie'}</h2><h1>${esc(w ? w.name : tie)}</h1>
        <div class="fs">${rank.map(t => `<div>${esc(t.name)}<b>${t.score}</b></div>`).join('')}</div></section>` + confetti();
      return;
    }
    const [label, cls] = roundLabel();
    const fxCls = fxName === 'reveal' ? ' fx-reveal' : (S.phase === 'result' && fxName ? ' fx-result' : '');
    app.innerHTML = head(label, cls) + `<main class="board${fxCls}">${cards()}</main>` + statusBar();
    fit();
    tickTimer();
  }

  /* Shrink any card whose text does not fit, so long verses never get cut off. */
  function fit() {
    app.querySelectorAll('.card:not(.hid) .ctext').forEach(box => {
      const span = box.firstElementChild;
      box.style.fontSize = '';
      let px = parseFloat(getComputedStyle(box).fontSize);
      while (span.offsetHeight > box.clientHeight && px > 12) { px -= 1; box.style.fontSize = px + 'px'; }
    });
  }

  function tickTimer() {
    const el = document.getElementById('timer');
    const r = S && S.round;
    if (!el || !r || !r.timerEnds) { if (el) el.textContent = ''; return; }
    const left = Math.ceil((r.timerEnds - Date.now()) / 1000);
    if (left > 0) {
      el.textContent = left; el.className = '';
      if (lastTick !== r.timerEnds + ':' + left) { lastTick = r.timerEnds + ':' + left; if (left <= r.timerLen - 1 || r.timerLen <= 1) play('tick'); }
    } else {
      el.textContent = 'TIME!'; el.className = 'up';
      if (timeFired !== r.timerEnds) { timeFired = r.timerEnds; play('time'); }
    }
  }
  setInterval(tickTimer, 100);

  function play(n) { if (S && S.settings.sound) Sfx.play(n); }

  function apply(st) {
    if (!st) return;
    S = st;
    let fxName = '';
    if (lastFx !== null && S.fx.id !== lastFx) { fxName = S.fx.name; play(fxName); }
    else if (lastFx === null && S.round && S.round.timerEnds) timeFired = S.round.timerEnds;
    lastFx = S.fx.id;
    render(fxName);
    countUp();
  }

  TTL.chan.onmessage = e => { if (e.data && e.data.type === 'state') apply(e.data.state); };
  window.addEventListener('storage', e => { if (e.key === TTL.K.state) apply(TTL.get(TTL.K.state, null)); });
  window.addEventListener('resize', () => { if (S) render(''); });

  function unlock() { Sfx.unlock(); gate.hidden = true; gate.style.display = 'none'; }
  document.addEventListener('click', unlock);
  document.addEventListener('keydown', e => {
    unlock();
    if (e.metaKey || e.ctrlKey || e.altKey || e.repeat) return;
    const k = e.key.toLowerCase();
    if (k === 'f') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
    } else if (k.length === 1) {
      if (k === ' ') e.preventDefault();
      TTL.chan.postMessage({ type: 'key', key: k }); /* buzzers and operator keys both go to the operator screen */
    }
  });

  apply(TTL.get(TTL.K.state, null));
  if (!S) render('');
  TTL.chan.postMessage({ type: 'hello' });
  setInterval(() => TTL.chan.postMessage({ type: 'ping' }), 1500);
})();
