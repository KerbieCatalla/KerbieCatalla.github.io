import { asset } from '../dom';

export async function load<T>(file: string, valid: (data: any) => boolean): Promise<T> {
  const res = await fetch(asset(`data/${file}`), { cache: 'no-cache' });
  if (!res.ok) throw new Error(`${file}: HTTP ${res.status}`);
  const data = await res.json().catch(() => { throw new Error(`${file} is not valid JSON`); });
  if (!valid(data)) throw new Error(`${file} is missing required fields`);
  return data as T;
}
