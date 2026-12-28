// Opening page. Tapping the button opens the invitation and starts the YouTube song.
const cover = document.getElementById('welcome');
document.body.style.overflow = 'hidden';
document.getElementById('board').onclick = () => {
  const id = 'vrAx2wPG9B0'; // change this to use another YouTube video
  document.getElementById('song').src = `https://www.youtube.com/embed/${id}?autoplay=1&playsinline=1&rel=0&loop=1&playlist=${id}`;
  cover.hidden = true; document.body.style.overflow = ''; window.scrollTo(0, 0);
};
