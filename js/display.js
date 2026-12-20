/* Presentation screen: shows whatever the operator screen tells it to. */
(() => {
  const app = document.getElementById('app');
  const gate = document.getElementById('gate');
  const esc = TTL.esc;
  let S = null, lastFx = null, timeFired = null, lastTick = null;

  function teamBox(i) {
    const t = S.teams[i], on = S.round && S.round.active === i;
    return `<div class="team t${i}${on ? ' on' : ''}" style="--c:${esc(t.color)}">
      <div class="tn">${esc(t.name)}</div><div class="ts">${t.score}</div></div>`;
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
    if (p === 'answering') return `<footer ${tm(r.active)}><span>${esc(S.teams[r.active].name)} — which is the lie?</span><span id="timer"></span></footer>`;
    if (p === 'steal') return `<footer ${tm(r.active)}><span>${esc(S.teams[r.active].name)} — your chance to steal!</span><span id="timer"></span></footer>`;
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
        foot = it.lie ? `✘ THE LIE — ${esc(it.note || 'Never recorded in Scripture.')}` : `✔ TRUE — ${esc(it.ref || '')}`;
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
    if (!S || S.phase === 'idle') {
      app.innerHTML = `<section class="splash"><h1>3 Truths <i>and a</i> Lie</h1>
        <p>Three things Jesus said or did. One that Scripture never records. Can you find the lie?</p></section>`;
      return;
    }
    const head = (label, cls) => `<header class="bar">${teamBox(0)}<div class="mid">
      <div class="logo">3 Truths <i>and a</i> Lie</div><div class="rlabel ${cls}">${esc(label)}</div></div>${teamBox(1)}</header>`;
    if (S.phase === 'final') {
      const [a, b] = S.teams;
      const w = a.score === b.score ? null : (a.score > b.score ? a : b);
      app.innerHTML = head('Final score', '') + `<section class="final" style="--c:${esc(w ? w.color : '#f6c85a')}">
        <h2>${w ? 'Winner' : 'It is a tie'}</h2><h1>${esc(w ? w.name : 'Well played!')}</h1>
        <div class="fs"><div>${esc(a.name)}<b>${a.score}</b></div><div>${esc(b.name)}<b>${b.score}</b></div></div></section>` + confetti();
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
  }

  TTL.chan.onmessage = e => { if (e.data && e.data.type === 'state') apply(e.data.state); };
  window.addEventListener('storage', e => { if (e.key === TTL.K.state) apply(TTL.get(TTL.K.state, null)); });
  window.addEventListener('resize', () => { if (S) render(''); });

  function unlock() { Sfx.unlock(); gate.hidden = true; gate.style.display = 'none'; }
  document.addEventListener('click', unlock);
  document.addEventListener('keydown', e => {
    unlock();
    if (e.key === '1' || e.key === '2') TTL.chan.postMessage({ type: 'buzz', team: e.key === '1' ? 0 : 1 });
    else if (e.key === 'f' || e.key === 'F') {
      if (document.fullscreenElement) document.exitFullscreen(); else document.documentElement.requestFullscreen();
    } else if ([' ', 'a', 'b', 'c', 'd', 'x', 'p', 'z'].includes(e.key.toLowerCase())) {
      TTL.chan.postMessage({ type: 'key', key: e.key.toLowerCase() });
    }
  });

  apply(TTL.get(TTL.K.state, null));
  if (!S) render('');
  TTL.chan.postMessage({ type: 'hello' });
  setInterval(() => TTL.chan.postMessage({ type: 'ping' }), 1500);
})();
