/* Shared by the operator screen (index.html) and the presentation screen (display.html). */
const TTL = {
  K: { state: 'ttl3.state', bank: 'ttl3.bank', next: 'ttl3.game' },
  chan: new BroadcastChannel('ttl3'),

  get(k, d) {
    try { const v = JSON.parse(localStorage.getItem(k)); return v == null ? d : v; }
    catch (e) { return d; }
  },
  set(k, v) { localStorage.setItem(k, JSON.stringify(v)); },

  esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, c => (
      { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  },

  defaultState() {
    return {
      phase: 'idle', // idle | ready | open | answering | reopen | steal | result | final
      /* Always ten teams; settings.teams says how many are playing.
         key = what that team's buzzer types (the tenth sends 0). */
      teams: ['#2f6fed', '#e0352b', '#2e9e5b', '#f08c1a', '#8e4fd6', '#14a3a8', '#e24a9b', '#c99a06', '#9a6a3c', '#7d8799']
        .map((color, i) => ({ name: 'Team ' + (i + 1), color, score: 0, key: String((i + 1) % 10) })),
      settings: { brand: '', theme: 'navy', teams: 2, rounds: 10, timer: 5, stealTimer: 0, doubleFinal: true, tiebreak: true, sound: true },
      game: null,
      round: null,
      fx: { id: 0, name: '' },
      seq: 0
    };
  },

  /* The teams that are playing, and which of them share the top score. */
  playing(S) { return S.teams.slice(0, Math.max(2, Math.min(10, +S.settings.teams || 2))); },
  leaders(S) {
    const t = this.playing(S), top = Math.max(...t.map(x => x.score));
    return t.map((x, i) => i).filter(i => t[i].score === top);
  },

  /* Round bank = the built-in rounds, with any edits, plus custom rounds. */
  bankStore() {
    const b = this.get(this.K.bank, {});
    return { edits: b.edits || {}, custom: b.custom || [], off: b.off || [] };
  },
  bank() {
    const b = this.bankStore();
    const base = (window.TTL_ROUNDS || []).map((r, i) => {
      const id = i + 1;
      return b.edits[id] ? { ...b.edits[id], id, edited: true } : { ...r, id };
    });
    const all = base.concat(b.custom.map(r => ({ ...r, custom: true })));
    all.forEach(r => { r.off = b.off.includes(r.id); });
    return all;
  }
};

/* Sound effects are synthesized, so there are no audio files to host. */
const Sfx = (() => {
  let ctx;
  function ac() {
    ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
    if (ctx.state === 'suspended') ctx.resume();
    return ctx;
  }
  function tone(f, t, d, type, g, f2) {
    const c = ac(), o = c.createOscillator(), v = c.createGain(), t0 = c.currentTime + t;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    v.gain.setValueAtTime(0.0001, t0);
    v.gain.exponentialRampToValueAtTime(g || 0.2, t0 + 0.02);
    v.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(v).connect(c.destination);
    o.start(t0); o.stop(t0 + d + 0.05);
  }
  const lib = {
    start() { [392, 523, 659, 784].forEach((f, i) => tone(f, i * 0.12, 0.4, 'triangle', 0.2)); },
    next() { tone(523, 0, 0.18, 'triangle', 0.15); tone(784, 0.12, 0.25, 'triangle', 0.15); },
    reveal() { [523, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.09, 0.35, 'triangle', 0.18)); },
    buzz(i) { /* each team's buzzer has its own pitch */
      const f = [440, 311, 523, 370, 587, 415, 659, 466, 698, 349][i % 10], w = i % 2 ? 'sawtooth' : 'square';
      tone(f, 0, 0.5, w, 0.17); tone(f * 1.5, 0, 0.5, w, 0.1);
    },
    correct() { [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.1, 0.5, 'triangle', 0.2)); },
    wrong() { tone(180, 0, 0.7, 'sawtooth', 0.22, 90); tone(120, 0, 0.7, 'square', 0.12, 70); },
    time() { tone(880, 0, 0.15, 'square', 0.15); tone(880, 0.22, 0.15, 'square', 0.15); tone(660, 0.44, 0.45, 'square', 0.15); },
    tick() { tone(1000, 0, 0.05, 'square', 0.08); },
    lie() { tone(392, 0, 0.3, 'triangle', 0.18); tone(311, 0.25, 0.6, 'triangle', 0.18); },
    win() { [523, 523, 523, 659, 784, 659, 784, 1047].forEach((f, i) => tone(f, i * 0.16, 0.45, 'triangle', 0.2)); }
  };
  return {
    play(n) {
      try { const m = /^buzz(\d+)$/.exec(n); if (m) lib.buzz(+m[1]); else if (lib[n]) lib[n](); }
      catch (e) { /* audio not unlocked yet */ }
    },
    unlock() { try { ac(); } catch (e) { /* ignore */ } }
  };
})();
