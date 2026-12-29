import { describe, it, expect, beforeEach, vi } from 'vitest';
import type { Lang } from '../i18n/ui';

interface FixturePost {
  lang: Lang;
  slug: string;
  title?: string;
  description?: string;
  date?: string;
  draft?: boolean;
  /** `undefined` = omit field entirely, `''` = empty field (falls back to slug). */
  translationKey?: string;
  pillars?: string[];
  tags?: string[];
  body?: string;
}

interface Fixtures {
  yaml: Record<string, string>;
  body: Record<string, string>;
}

declare global {
  // Injected by the `posts-fixtures` Vite plugin in vitest.config.ts.
  // eslint-disable-next-line no-var
  var __POSTS_FIXTURES__: Fixtures | undefined;
}

const yamlPath = (lang: string, slug: string) =>
  `/src/content/posts/${lang}/${slug}/index.yaml`;
const bodyPath = (lang: string, slug: string) =>
  `/src/content/posts/${lang}/${slug}/body.mdx`;

function makeFixtures(posts: FixturePost[]): Fixtures {
  const yaml: Record<string, string> = {};
  const body: Record<string, string> = {};

  for (const p of posts) {
    const lines = [
      `title: ${p.title ?? p.slug}`,
      `description: ${p.description ?? 'desc'}`,
      `date: '${p.date ?? '2024-01-01'}'`,
    ];
    if (p.draft) lines.push('draft: true');
    if (p.translationKey !== undefined) {
      lines.push(`translationKey: '${p.translationKey}'`);
    }
    lines.push(`pillars: [${(p.pillars ?? ['dev']).join(', ')}]`);
    lines.push(`tags: [${(p.tags ?? ['t']).join(', ')}]`);

    yaml[yamlPath(p.lang, p.slug)] = lines.join('\n');
    body[bodyPath(p.lang, p.slug)] = p.body ?? `# ${p.slug}`;
  }

  return { yaml, body };
}

/** Inject a fresh fixture set, then re-import the module under test. */
async function loadPosts(fixtures: Fixtures) {
  globalThis.__POSTS_FIXTURES__ = fixtures;
  vi.resetModules();
  return import('./posts');
}

const langs = (posts: { lang: Lang }[]) => posts.map((p) => p.lang).sort();

beforeEach(() => {
  globalThis.__POSTS_FIXTURES__ = { yaml: {}, body: {} };
  vi.resetModules();
});

describe('getAllPosts', () => {
  it('shows a complete source + translation set (th, en, zh)', async () => {
    const { getAllPosts } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: 'k1', date: '2024-01-01' },
        { lang: 'en', slug: 'hello', translationKey: 'k1', date: '2024-01-02' },
        { lang: 'zh', slug: 'hello', translationKey: 'k1', date: '2024-01-03' },
      ]),
    );

    const posts = getAllPosts();
    expect(posts).toHaveLength(3);
    expect(langs(posts)).toEqual(['en', 'th', 'zh']);
    expect(posts.map((p) => p.id).sort()).toEqual([
      'en/hello',
      'th/hello',
      'zh/hello',
    ]);
    expect(posts[0].html).toContain('<h1');
  });

  it('hides every language when the Thai source post is a draft', async () => {
    const { getAllPosts } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: 'k1', draft: true },
        { lang: 'en', slug: 'hello', translationKey: 'k1' },
        { lang: 'zh', slug: 'hello', translationKey: 'k1' },
      ]),
    );

    expect(getAllPosts()).toHaveLength(0);
  });

  it('hides en/zh when there is no Thai source post at all', async () => {
    const { getAllPosts } = await loadPosts(
      makeFixtures([
        { lang: 'en', slug: 'orphan', translationKey: 'k1' },
        { lang: 'zh', slug: 'orphan', translationKey: 'k1' },
      ]),
    );

    expect(getAllPosts()).toHaveLength(0);
  });

  it('falls back to the slug when translationKey is empty', async () => {
    const { getAllPosts } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: '' },
        { lang: 'en', slug: 'hello', translationKey: '' },
        // Different slug + no key => must NOT be treated as a translation.
        { lang: 'zh', slug: 'other', translationKey: '' },
      ]),
    );

    const posts = getAllPosts();
    expect(posts).toHaveLength(2);
    expect(langs(posts)).toEqual(['en', 'th']);
    expect(posts.every((p) => p.data.translationKey === 'hello')).toBe(true);
  });

  it('hides only the drafted language (en draft keeps th + zh)', async () => {
    const { getAllPosts } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: 'k1' },
        { lang: 'en', slug: 'hello', translationKey: 'k1', draft: true },
        { lang: 'zh', slug: 'hello', translationKey: 'k1' },
      ]),
    );

    expect(langs(getAllPosts())).toEqual(['th', 'zh']);
  });

  it('sorts posts newest first', async () => {
    const { getAllPosts } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'old', translationKey: 'old', date: '2023-01-01' },
        { lang: 'th', slug: 'new', translationKey: 'new', date: '2025-06-01' },
        { lang: 'th', slug: 'mid', translationKey: 'mid', date: '2024-03-15' },
      ]),
    );

    expect(getAllPosts().map((p) => p.slug)).toEqual(['new', 'mid', 'old']);
  });
});

describe('getAlternates', () => {
  it('returns only languages that actually have a published post', async () => {
    const { getAlternates } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: 'k1' },
        { lang: 'en', slug: 'hello', translationKey: 'k1' },
        { lang: 'zh', slug: 'hello', translationKey: 'k1' },
      ]),
    );

    expect(await getAlternates('k1')).toEqual({
      th: '/th/blog/hello/',
      en: '/en/blog/hello/',
      zh: '/zh/blog/hello/',
    });
  });

  it('omits a language whose post is a draft and unknown keys', async () => {
    const { getAlternates } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: 'k1' },
        { lang: 'en', slug: 'hello', translationKey: 'k1', draft: true },
      ]),
    );

    expect(await getAlternates('k1')).toEqual({ th: '/th/blog/hello/' });
    expect(await getAlternates('missing')).toEqual({});
  });

  it('omits translations that have no living Thai source', async () => {
    const { getAlternates } = await loadPosts(
      makeFixtures([
        { lang: 'th', slug: 'hello', translationKey: 'k1' },
        { lang: 'zh', slug: 'orphan', translationKey: 'k2' },
      ]),
    );

    expect(await getAlternates('k1')).toEqual({ th: '/th/blog/hello/' });
    expect(await getAlternates('k2')).toEqual({});
  });
});
