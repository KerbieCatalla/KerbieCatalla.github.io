import type { Project } from '../types';

/** Counts how many projects use each technology. It measures usage, not proficiency. */
export function countTechnologies(projects: Project[]): Map<string, number> {
  const counts = new Map<string, number>();
  for (const p of projects) for (const tech of new Set(p.technologies)) counts.set(tech, (counts.get(tech) ?? 0) + 1);
  return new Map([...counts].sort((a, b) => b[1] - a[1]));
}
