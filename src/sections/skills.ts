import { h, asset, heading } from '../dom';
import type { SkillGroup } from '../types';

export function skills(groups: SkillGroup[], usage: Map<string, number>) {
  // A mistyped icon name removes the picture instead of showing a broken one.
  const logo = (icon: string) => {
    const img = h('img', { src: asset(`icons/${icon}.svg`), alt: '', class: icon === 'github' ? 'icon light' : 'icon' });
    img.onerror = () => img.remove();
    return img;
  };
  // Skip entries without a name, then skip categories with nothing left.
  const filled = groups.map(g => ({ ...g, skills: g.skills.filter(s => s?.name) })).filter(g => g.skills.length);
  const chip = (name: string, icon?: string) => {
    const n = usage.get(name);
    return h('li', { class: 'chip' }, icon ? logo(icon) : false,
      name, n ? h('small', { class: 'accent' }, `${n} project${n > 1 ? 's' : ''}`) : false);
  };
  return [heading('Skills & Tooling', 'Technologies, frameworks, and workflows I use to build software.'),
    !filled.length ? h('div', { class: 'card empty' }, h('h3', {}, 'No skills listed yet')) : h('div', { class: 'grid skill-grid' }, ...filled.map(g => h('div', { class: 'card' }, h('h3', {}, g.category), h('p', { class: 'muted' }, g.description),
      h('ul', { class: 'chips' }, ...g.skills.map(s => chip(s.name, s.icon)))))),
    usage.size ? h('div', { class: 'card' }, h('h3', {}, 'Used in my projects'), h('ul', { class: 'chips' }, ...[...usage.keys()].map(t => chip(t)))) : false];
}
