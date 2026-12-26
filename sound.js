/* More wooden clops the rarer the answer (tier 0 to 4), made in the browser. Off until the player turns it on. */
const Sound = (() => {
  let ctx;
  function clop(at, pitch) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = 'triangle';
    o.frequency.setValueAtTime(pitch, at);
    o.frequency.exponentialRampToValueAtTime(pitch * 0.45, at + 0.07);
    g.gain.setValueAtTime(0.0001, at);
    g.gain.exponentialRampToValueAtTime(0.35, at + 0.004);
    g.gain.exponentialRampToValueAtTime(0.0001, at + 0.09);
    o.connect(g).connect(ctx.destination);
    o.start(at); o.stop(at + 0.1);
  }
  function play(pitches, gap) {
    try {
      ctx ??= new (window.AudioContext || window.webkitAudioContext)();
      ctx.resume();
      pitches.forEach((p, i) => clop(ctx.currentTime + 0.02 + i * gap, p));
    } catch {}
  }
  return {
    hit: tier => play(Array.from({ length: 2 + tier * 1.5 }, (_, i) => (i % 2 ? 620 : 820) + i * 25), 0.105),
    miss: () => play([190], 0),
  };
})();
