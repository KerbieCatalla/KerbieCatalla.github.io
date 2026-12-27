import { h, asset, heading, external } from '../dom';
import type { Contact } from '../types';

function social(label: string, url: string, username?: string) {
  const key = label.toLowerCase().trim();
  const link = external('', url, 'social');
  if (['github', 'linkedin', 'facebook'].includes(key))
    link.prepend(h('img', { src: asset(`icons/${key}.svg`), alt: '', class: key === 'github' ? 'icon light' : 'icon' }));
  link.append(h('div', {}, username ? h('small', { class: 'muted' }, label) : false, h('div', {}, username ?? label)), h('span', { 'aria-hidden': 'true' }, '›'));
  return link;
}

export function contact(c: Contact) {
  const status = h('p', { role: 'status', class: 'muted' });
  const copy = h('button', { class: 'btn', type: 'button' }, 'Copy email');
  copy.onclick = async () => {
    try { await navigator.clipboard.writeText(c.email); status.textContent = 'Email copied.'; }
    catch { status.textContent = 'Copy failed. Select the address and copy it.'; }
  };
  const field = (label: string, el: HTMLElement) => h('label', {}, label, el);
  const name = h('input', { required: '', autocomplete: 'name', placeholder: 'John Doe' });
  const email = h('input', { type: 'email', required: '', autocomplete: 'email', placeholder: 'johndoe@example.com' });
  const message = h('textarea', { required: '', rows: '5', placeholder: 'Hello Kerbie, I saw your portfolio and would like to talk about...' });
  const form = h('form', { class: 'card' }, h('h3', {}, 'Send a quick message'), field('Your name', name), field('Your email', email), field('Your message', message),
    h('button', { class: 'btn primary', type: 'submit' }, 'Open in email app'),
    h('p', { class: 'muted' }, 'This opens a draft in your email app. Press send there.'));
  form.onsubmit = e => {
    e.preventDefault();
    const body = `${message.value}\n\nFrom: ${name.value} (${email.value})`;
    location.href = `mailto:${c.email}?subject=${encodeURIComponent(`Portfolio message from ${name.value}`)}&body=${encodeURIComponent(body)}`;
  };
  return [heading('Let’s Build Together', c.intro), h('div', { class: 'grid' },
    h('div', { class: 'card stack' }, h('h3', {}, 'My email'), h('p', {}, c.email), copy, status, ...c.links.map(l => social(l.label, l.url, l.username))),
    form)];
}
