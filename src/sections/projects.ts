import { h, asset, heading } from '../dom';
import { openProject } from '../components/projectDialog';
import type { Project } from '../types';

export function projects(list: Project[]) {
  const card = (p: Project) => {
    const button = h('button', { class: 'card project', type: 'button' },
      p.images?.[0] ? h('img', { src: asset(p.images[0]), alt: '', loading: 'lazy' }) : false,
      h('h3', {}, p.name), h('span', { class: 'accent' }, `${p.status} · ${p.category}`), h('span', {}, p.description),
      h('span', { class: 'chips' }, ...p.technologies.map(t => h('span', { class: 'chip' }, t))),
      h('span', { class: 'accent' }, 'View details'));
    button.onclick = () => openProject(p);
    return button;
  };
  return [heading('Featured Projects', 'Practical software solutions built for real-world problems.'),
    list.length ? h('div', { class: 'grid' }, ...list.map(card))
      : h('div', { class: 'card empty' }, h('h3', {}, 'No projects yet'), h('p', { class: 'muted' }, 'I’m working on some. Check back soon.'))];
}
