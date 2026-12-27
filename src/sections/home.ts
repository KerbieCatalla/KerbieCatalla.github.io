import { h, asset } from '../dom';
import type { Contact, Profile } from '../types';

export const home = (p: Profile, c?: Contact) => [h('div', { class: 'hero' },
  h('div', {},
    h('p', { class: 'accent lead' }, 'Hello, I’m'), h('h1', {}, p.name), h('p', { class: 'accent role' }, p.title),
    h('p', { class: 'lead' }, p.tagline), h('p', { class: 'muted' }, p.intro),
    h('div', { class: 'actions' }, h('a', { href: '#projects', class: 'btn primary' }, 'View Projects'),
      p.resume ? h('a', { href: asset(p.resume), class: 'btn', download: '' }, 'Resume') : false,
      h('a', { href: '#contact', class: 'btn' }, 'Contact me'))),
  h('div', { class: 'portrait' },
    h('img', { src: asset('images/avatar.png'), alt: `Illustrated avatar of ${p.name}`, class: 'avatar', width: '1212', height: '1298' }),
    c ? h('a', { href: `mailto:${c.email}`, class: 'email' }, h('img', { src: asset('icons/email.svg'), alt: '', class: 'icon' }), c.email) : false))];
