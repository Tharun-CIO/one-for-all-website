/** "Play from" moves the film on this page. Without scripts the same link opens the film at that moment. */
const film = document.querySelector<HTMLVideoElement>('#tour')!, calm = matchMedia('(prefers-reduced-motion: reduce)').matches
for (const link of document.querySelectorAll<HTMLAnchorElement>('[data-from]')) link.addEventListener('click', (e) => {
  e.preventDefault(); film.currentTime = Number(link.dataset.from); film.scrollIntoView({ block: 'center', behavior: calm ? 'auto' : 'smooth' }); film.focus({ preventScroll: true }); void film.play().catch(() => {})
})
