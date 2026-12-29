import { parse } from 'yaml';
import type { Lang } from '../i18n/ui';

// Work and Timeline entries: one yaml per entry, Thai required (Source), EN/ZH optional.
// An entry shows in a locale only if it has text in that locale (Locale-only listing).
export interface RawEntry {
  id: string;
  title_th?: string; title_en?: string; title_zh?: string;
  desc_th?: string; desc_en?: string; desc_zh?: string;
  year?: string | number;
  status?: 'live' | 'building' | 'archived';
  url?: string;
  order?: number;
}
export interface Entry {
  id: string;
  title: string;
  desc: string;
  year: string;
  status?: RawEntry['status'];
  url?: string;
}

export function localize(raw: RawEntry[], lang: Lang, requireYear = false): Entry[] {
  return raw
    .filter((r) => String(r.title_th ?? '').trim()) // Source (Thai) required
    .map((r) => ({
      id: r.id,
      title: String(r[`title_${lang}`] ?? '').trim(),
      desc: String(r[`desc_${lang}`] ?? '').trim(),
      year: String(r.year ?? '').trim(),
      status: r.status,
      url: r.url || undefined,
      order: r.order ?? 0,
    }))
    .filter((e) => e.title && (!requireYear || e.year))
    .sort((a, b) => (requireYear ? a.year.localeCompare(b.year) : b.order - a.order))
    .map(({ order, ...e }) => e);
}

function load(files: Record<string, string>): RawEntry[] {
  return Object.entries(files).map(([p, raw]) => ({
    ...(parse(raw) as object),
    id: p.split('/').slice(-2)[0],
  })) as RawEntry[];
}

const works = import.meta.glob('/src/content/works/*/index.yaml', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;
const timeline = import.meta.glob('/src/content/timeline/*/index.yaml', { eager: true, query: '?raw', import: 'default' }) as Record<string, string>;

export const getWorks = (lang: Lang) => localize(load(works), lang);
export const getTimeline = (lang: Lang) => localize(load(timeline), lang, true);
