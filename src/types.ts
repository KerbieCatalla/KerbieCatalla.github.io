export interface Profile { name: string; title: string; tagline: string; intro: string; resume?: string; about: string[]; education: { degree: string; school: string }; focus: { title: string; text: string }[] }
export interface Project { id: string; name: string; category: string; status: string; description: string; technologies: string[]; images?: string[]; problem?: string; solution?: string; features?: string[]; role?: string; links?: { github?: string; demo?: string } }
export interface SkillGroup { category: string; description: string; skills: { name: string; icon?: string }[] }
export interface Contact { email: string; intro: string; links: { label: string; url: string; username?: string }[] }
