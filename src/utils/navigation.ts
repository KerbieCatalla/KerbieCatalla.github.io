/** Shows one section at a time, chosen by the #name in the address. The page scrolls only if that section is long. */
export function setupViews() {
  const sections = [...document.querySelectorAll<HTMLElement>('main > section')];
  const links = [...document.querySelectorAll<HTMLAnchorElement>('nav ul a')];
  const show = () => {
    const id = sections.some(s => `#${s.id}` === location.hash) ? location.hash.slice(1) : 'me';
    for (const s of sections) s.hidden = s.id !== id;
    for (const a of links) a.hash === `#${id}` ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current');
    window.scrollTo(0, 0);
  };
  window.addEventListener('hashchange', show);
  show();
}
