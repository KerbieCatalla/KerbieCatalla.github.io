type Child = Node | string | false | undefined;

/** Builds an element. Text is inserted as text, so JSON content can never inject HTML. */
export function h<K extends keyof HTMLElementTagNameMap>(tag: K, attrs: Record<string, string> = {}, ...children: Child[]): HTMLElementTagNameMap[K] {
  const el = document.createElement(tag);
  for (const [key, value] of Object.entries(attrs)) el.setAttribute(key, value);
  el.append(...children.filter((c): c is Node | string => Boolean(c)));
  return el;
}
export const asset = (path: string) => import.meta.env.BASE_URL + path.replace(/^\//, '');
export const external = (label: string, url: string, cls = 'btn') => h('a', { href: url, class: cls, target: '_blank', rel: 'noopener noreferrer' }, label);
export const heading = (title: string, sub: string) => h('header', {}, h('h2', {}, title), h('p', { class: 'muted' }, sub));
