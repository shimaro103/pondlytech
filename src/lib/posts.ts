import { getCollection, type CollectionEntry } from 'astro:content';
import type { Lang } from '../i18n/ui';

export type Post = CollectionEntry<'posts'>;

export async function getPosts(lang: Lang): Promise<Post[]> {
  const all = await getCollection('posts', (p) => !p.data.draft && p.id.startsWith(lang + '/'));
  return all.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export function postSlug(id: string): string {
  return id.split('/').slice(1).join('/');
}

export function postPath(lang: Lang, id: string): string {
  return `/${lang}/blog/${postSlug(id)}/`;
}

export async function getAlternates(translationKey: string): Promise<Partial<Record<Lang, string>>> {
  const all = await getCollection('posts', (p) => !p.data.draft && p.data.translationKey === translationKey);
  const out: Partial<Record<Lang, string>> = {};
  for (const p of all) {
    const lang = p.id.split('/')[0] as Lang;
    out[lang] = postPath(lang, p.id);
  }
  return out;
}
