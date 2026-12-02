const themeButton = document.querySelector('[data-theme-button]');
function applyTheme(light) {
  document.documentElement.classList.toggle('light', light);
  themeButton.setAttribute('aria-pressed', String(light));
}
let light = true;
try { light = localStorage.getItem('lynk-theme') !== 'dark'; } catch {}
applyTheme(light);
themeButton.hidden = false;
themeButton.addEventListener('click', () => {
  light = !document.documentElement.classList.contains('light');
  applyTheme(light);
  try { localStorage.setItem('lynk-theme', light ? 'light' : 'dark'); } catch {}
});

const reducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)');
const film = document.querySelector('.film video');
if (film) {
  const control = document.querySelector('.film-control');
  film.muted = true;
  function updateControl() {
    control.textContent = film.paused ? 'Reproduzir vídeo' : 'Pausar vídeo';
  }
  function startFilm() {
    if (reducedMotion.matches) { film.pause(); return; }
    film.play().catch(updateControl);
  }
  film.addEventListener('play', updateControl);
  film.addEventListener('pause', updateControl);
  control.addEventListener('click', () => {
    if (film.paused) film.play().catch(updateControl);
    else film.pause();
  });
  film.controls = false;
  control.hidden = false;
  updateControl();
  startFilm();
  reducedMotion.addEventListener('change', startFilm);
}

if (window.anime && 'IntersectionObserver' in window) {
  const observer = new IntersectionObserver(entries => {
    for (const entry of entries) {
      if (!entry.isIntersecting) continue;
      observer.unobserve(entry.target);
      if (!reducedMotion.matches) {
        window.anime({targets:entry.target,translateY:[16,0],duration:650,easing:'easeOutCubic'});
      }
    }
  }, {threshold:0.12});
  document.querySelectorAll('.hero-copy,.film-stage,.section-heading,.services article,.case,.character,.steps>div,.footer-cta h2').forEach(element => observer.observe(element));
}
