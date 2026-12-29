import { parse } from 'yaml';
import { marked } from 'marked';
import type { Lang } from '../i18n/ui';

export type Pillar = 'dev' | 'ai' | 'learning';

export interface FaqItem {
  q: string;
  a: string;
}

export interface PostData {
  title: string;
  description: string;
  date: Date;
  updated?: Date;
  pillars: Pillar[];
  tags: string[];
  translationKey: string;
  draft: boolean;
  translationStatus?: 'machine' | 'reviewed' | 'stale';
  faq?: FaqItem[];
}

export interface Post {
  id: string; // lang/slug
  lang: Lang;
  slug: string;
  data: PostData;
  html: string;
}

const yamlFiles = import.meta.glob('/src/content/posts/*/*/index.yaml', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

const bodyFiles = import.meta.glob('/src/content/posts/*/*/body.mdx', {
  eager: true,
  query: '?raw',
  import: 'default',
}) as Record<string, string>;

function toDate(value: unknown): Date | undefined {
  if (!value) return undefined;
  const d = value instanceof Date ? value : new Date(String(value));
  return Number.isNaN(d.valueOf()) ? undefined : d;
}

const SOURCE_LANG: Lang = 'th';

export function getAllPosts(): Post[] {
  const posts: Post[] = [];
  // A Translation cannot outlive its Source post: show en/zh only while a published Thai post shares the key.
  const sourceKeys = new Set<string>();
  for (const [path, raw] of Object.entries(yamlFiles)) {
    const m = path.match(/\/src\/content\/posts\/([^/]+)\/([^/]+)\/index\.yaml$/);
    if (!m || m[1] !== SOURCE_LANG) continue;
    const d = (parse(raw) ?? {}) as Record<string, unknown>;
    if (d.draft !== true) sourceKeys.add(String(d.translationKey || m[2]));
  }
  for (const [path, raw] of Object.entries(yamlFiles)) {
    const match = path.match(/\/src\/content\/posts\/([^/]+)\/([^/]+)\/index\.yaml$/);
    if (!match) continue;
    const [, lang, slug] = match;
    const rawData = (parse(raw) ?? {}) as Record<string, unknown>;
    if (rawData.draft === true) continue;
    if (lang !== SOURCE_LANG && !sourceKeys.has(String(rawData.translationKey || slug))) continue;
    const date = toDate(rawData.date) ?? new Date();
    const body = bodyFiles[`/src/content/posts/${lang}/${slug}/body.mdx`] ?? '';
    const faqRaw = rawData.faq as Array<Record<string, unknown>> | undefined;
    const data: PostData = {
      title: String(rawData.title ?? slug),
      description: String(rawData.description ?? ''),
      date,
      updated: toDate(rawData.updated),
      pillars: (Array.isArray(rawData.pillars) ? rawData.pillars : []) as Pillar[],
      tags: (Array.isArray(rawData.tags) ? rawData.tags : []).map(String),
      translationKey: String(rawData.translationKey || slug),
      draft: false,
      translationStatus: ['machine', 'reviewed', 'stale'].includes(String(rawData.translationStatus))
        ? (rawData.translationStatus as PostData['translationStatus'])
        : undefined,
      faq: Array.isArray(faqRaw)
        ? faqRaw.map((item) => ({ q: String(item.q ?? ''), a: String(item.a ?? '') }))
        : undefined,
    };
    posts.push({
      id: `${lang}/${slug}`,
      lang: lang as Lang,
      slug,
      data,
      html: marked.parse(body, { async: false }) as string,
    });
  }
  return posts.sort((a, b) => b.data.date.valueOf() - a.data.date.valueOf());
}

export async function getPosts(lang: Lang): Promise<Post[]> {
  return getAllPosts().filter((p) => p.lang === lang);
}

export function postSlug(id: string): string {
  return id.split('/').slice(1).join('/');
}

export function postPath(lang: Lang, id: string): string {
  return `/${lang}/blog/${postSlug(id)}/`;
}

export async function getAlternates(translationKey: string): Promise<Partial<Record<Lang, string>>> {
  const out: Partial<Record<Lang, string>> = {};
  for (const p of getAllPosts()) {
    if (p.data.translationKey === translationKey) out[p.lang] = postPath(p.lang, p.id);
  }
  return out;
}
