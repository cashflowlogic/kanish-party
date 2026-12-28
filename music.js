// Opening page. The song plays from the Apple Music player in index.html.
const cover = document.getElementById('welcome');
document.body.style.overflow = 'hidden';
document.getElementById('board').onclick = () => {
  cover.hidden = true; document.body.style.overflow = ''; window.scrollTo(0, 0);
};
