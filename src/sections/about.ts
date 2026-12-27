import { h, heading } from '../dom';
import type { Profile } from '../types';

export const about = (p: Profile) => [heading('About & Approach', 'How I think about software, problem-solving, and building practical products.'),
  h('div', { class: 'grid' },
    h('div', { class: 'card' }, h('h3', {}, 'Background & mindset'), ...p.about.map(t => h('p', {}, t)),
      h('hr'), h('strong', {}, p.education.degree), h('p', { class: 'muted' }, p.education.school)),
    h('div', { class: 'stack' }, ...p.focus.map(f => h('div', { class: 'card' }, h('h3', {}, f.title), h('p', {}, f.text)))))];
