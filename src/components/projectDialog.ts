import { h, asset, external } from '../dom';
import type { Project } from '../types';

function gallery(p: Project) {
  const images = p.images ?? [];
  if (!images.length) return false;
  const track = h('div', { class: 'track', tabindex: '0', 'aria-label': 'Project images' },
    ...images.map((src, i) => h('img', { src: asset(src), alt: `${p.name}, image ${i + 1} of ${images.length}`, loading: 'lazy' })));
  const move = (dir: number) => track.scrollBy({ left: dir * track.clientWidth });
  const arrow = (label: string, text: string, dir: number) => {
    const b = h('button', { class: 'btn', type: 'button', 'aria-label': label }, text);
    b.onclick = () => move(dir);
    return b;
  };
  const count = h('span', { class: 'muted', 'aria-live': 'polite' }, `1 / ${images.length}`);
  track.onscroll = () => { count.textContent = `${Math.round(track.scrollLeft / track.clientWidth) + 1} / ${images.length}`; };
  return h('div', {}, track, images.length > 1 && h('div', { class: 'controls' }, arrow('Previous image', '‹', -1), count, arrow('Next image', '›', 1)));
}

export function openProject(p: Project) {
  const close = h('button', { class: 'btn close', type: 'button' }, 'Close ✕');
  const block = (title: string, text?: string) => text ? h('section', {}, h('h4', {}, title), h('p', {}, text)) : false;
  const dialog = h('dialog', { 'aria-label': p.name }, close, gallery(p),
    h('h3', {}, p.name), h('p', { class: 'accent' }, `${p.status} · ${p.category}`),
    block('Overview', p.description), block('Problem', p.problem), block('Solution', p.solution),
    p.features?.length ? h('section', {}, h('h4', {}, 'Key features'), h('ul', {}, ...p.features.map(f => h('li', {}, f)))) : false,
    block('My role', p.role),
    h('div', { class: 'chips' }, ...p.technologies.map(t => h('span', { class: 'chip' }, t))),
    h('div', { class: 'actions' }, p.links?.github ? external('Source code', p.links.github) : false, p.links?.demo ? external('Live demo', p.links.demo, 'btn primary') : false));
  close.onclick = () => dialog.close();
  dialog.onclick = e => { if (e.target === dialog) dialog.close(); };
  dialog.onclose = () => dialog.remove();
  document.body.append(dialog);
  dialog.showModal();
}
