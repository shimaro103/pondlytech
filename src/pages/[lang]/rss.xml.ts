import rss from '@astrojs/rss';
import type { APIContext } from 'astro';
import { languages, type Lang, t } from '../../i18n/ui';
import { getPosts, postPath } from '../../lib/posts';
import { SITE } from '../../lib/site';

export function getStaticPaths() {
  return languages.map((lang) => ({ params: { lang } }));
}

export async function GET(context: APIContext) {
  const lang = context.params.lang as Lang;
  const s = t(lang);
  const posts = await getPosts(lang);
  return rss({
    title: `${SITE.fullName} · ${s.navBlog}`,
    description: s.tagline,
    site: new URL(`/${lang}/`, context.site ?? SITE.url).href,
    items: posts.map((post) => ({
      title: post.data.title,
      description: post.data.description,
      pubDate: post.data.date,
      link: postPath(lang, post.id),
    })),
    customData: `<language>${lang}</language>`,
  });
}
