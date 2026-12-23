// Plomma veks fram i egget når du rullar, og filmen av hønene kan stansast. Sida er heil utan dette.
{
  const roleg = matchMedia('(prefers-reduced-motion: reduce)');
  const skal = document.querySelector('.skalet');
  if (skal) {
    let ventar = false;
    const teikn = () => {
      ventar = false;
      if (roleg.matches) { skal.style.removeProperty('--p'); return; }
      const r = skal.getBoundingClientRect();
      const t = Math.min(1, Math.max(0, (innerHeight * 0.95 - r.top) / (innerHeight * 0.35 + r.height * 0.5)));
      skal.style.setProperty('--p', (0.18 + 0.82 * t * t * (3 - 2 * t)).toFixed(3));
    };
    const be = () => { if (!ventar) { ventar = true; requestAnimationFrame(teikn); } };
    addEventListener('scroll', be, { passive: true });
    addEventListener('resize', be);
    roleg.addEventListener('change', be);
    teikn();
  }
  const film = document.querySelector('.film video');
  const knapp = document.querySelector('.film button');
  if (film && knapp) {
    const vis = () => { knapp.textContent = film.paused ? 'Spel av' : 'Stans filmen'; };
    film.addEventListener('play', vis);
    film.addEventListener('pause', vis);
    knapp.addEventListener('click', () => { film.paused ? film.play().catch(vis) : film.pause(); });
    knapp.hidden = false;
    if (roleg.matches) film.pause(); else film.play().catch(vis);
    vis();
  }
}
