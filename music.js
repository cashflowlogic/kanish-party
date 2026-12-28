// Opening page. The music starts from the guest's tap.
const cover = document.getElementById('welcome'), tune = document.getElementById('tune'), mute = document.getElementById('mute');
const icon = () => mute.textContent = tune.paused ? '🔇' : '🔊';
tune.onplay = tune.onpause = icon;
document.body.style.overflow = 'hidden';
document.getElementById('board').onclick = () => {
  tune.play().catch(icon); mute.hidden = false;
  cover.hidden = true; document.body.style.overflow = ''; window.scrollTo(0, 0);
};
mute.onclick = () => tune.paused ? tune.play() : tune.pause();
document.addEventListener('visibilitychange', () => document.hidden && tune.pause());
