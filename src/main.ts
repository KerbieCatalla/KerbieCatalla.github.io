import '@fontsource/inter/latin-400.css';
import '@fontsource/inter/latin-600.css';
import '@fontsource/inter/latin-700.css';
import './styles/main.css';
import { h } from './dom';
import { load } from './services/data';
import { countTechnologies } from './services/analyzer';
import { home } from './sections/home';
import { projects } from './sections/projects';
import { skills } from './sections/skills';
import { about } from './sections/about';
import { contact } from './sections/contact';
import { setupViews } from './utils/navigation';
import type { Contact, Profile, Project, SkillGroup } from './types';

const list = Array.isArray;
const profile = load<Profile>('profile.json', d => d?.name && list(d.about) && list(d.focus) && d.education);
const work = load<Project[]>('projects.json', d => list(d) && d.every(p => p?.name && list(p.technologies)));
const curated = load<SkillGroup[]>('skills.json', d => list(d) && d.every(g => g?.category && list(g.skills)));
const reach = load<Contact>('contact.json', d => d?.email && list(d.links));

// Each section loads on its own, so one broken file does not blank the whole page.
async function render(id: string, build: () => Promise<(Node | boolean)[]>) {
  const el = document.getElementById(id)!;
  try { el.replaceChildren(...(await build()).filter((n): n is Node => n instanceof Node)); }
  catch (err) { el.replaceChildren(h('p', { class: 'card', role: 'alert' }, `This section could not load. ${(err as Error).message}`)); }
}

setupViews();
render('me', async () => home(await profile, await reach.catch(() => undefined)));
render('projects', async () => projects(await work));
render('skills', async () => skills(await curated, countTechnologies(await work.catch(() => []))));
render('about', async () => about(await profile));
render('contact', async () => contact(await reach));
