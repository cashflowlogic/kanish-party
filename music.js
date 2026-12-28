// Original train tune made in the browser, so there is no audio file to download
(() => {
  const open = document.getElementById('welcome'), mute = document.getElementById('mute');
  let ctx, loop, on = false;
  function note(freq, at, len, type = 'triangle', vol = .12) {
    const o = ctx.createOscillator(), g = ctx.createGain();
    o.type = type; o.frequency.value = freq;
    g.gain.setValueAtTime(.001, at);
    g.gain.linearRampToValueAtTime(vol, at + .03);
    g.gain.exponentialRampToValueAtTime(.001, at + len);
    o.connect(g).connect(ctx.destination);
    o.start(at); o.stop(at + len);
  }
  const tune = [523,659,784,659,880,784,659,0, 587,698,880,698,784,659,523,0];
  const bass = [131,196,131,196,147,196,131,196];
  function play() {
    const t = ctx.currentTime + .05;
    tune.forEach((f, i) => f && note(f, t + i * .24, .22));
    bass.forEach((f, i) => note(f, t + i * .48, .3, 'sine', .15));
  }
  function start() {
    const A = window.AudioContext || window.webkitAudioContext;
    if (!A || on) return;
    ctx = new A(); ctx.resume(); on = true;
    const t = ctx.currentTime;
    [587, 740].forEach(f => { note(f, t, .35, 'square', .05); note(f, t + .45, .6, 'square', .05); }); // toot toot
    setTimeout(() => { if (on) { play(); loop = setInterval(play, 3840); } }, 1100);
    mute.hidden = false; mute.textContent = '🔊';
  }
  function stop() {
    if (!on) return;
    on = false; clearInterval(loop); ctx.close(); mute.textContent = '🔇';
  }
  document.getElementById('board').onclick = () => {
    start(); open.hidden = true; document.body.style.overflow = ''; window.scrollTo(0, 0);
  };
  document.body.style.overflow = 'hidden';
  mute.onclick = () => on ? stop() : start();
  // stop the tune when the guest taps the Apple Music player or leaves the page
  window.addEventListener('blur', () => setTimeout(() => document.activeElement.tagName === 'IFRAME' && stop()));
  document.addEventListener('visibilitychange', () => document.hidden && stop());
})();
