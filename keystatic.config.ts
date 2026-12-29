import { config, fields, collection } from '@keystatic/core';

const postSchema = {
  title: fields.text({ label: 'Title' }),
  description: fields.text({ label: 'Description (meta)', multiline: true }),
  date: fields.date({ label: 'Date' }),
  pillars: fields.multiselect({
    label: 'Pillars',
    options: [
      { label: 'Dev & tools', value: 'dev' },
      { label: 'AI & productivity', value: 'ai' },
      { label: 'Learning notes', value: 'learning' },
    ],
  }),
  tags: fields.array(fields.text({ label: 'Tag' }), {
    label: 'Tags',
    itemLabel: (props) => props.value,
  }),
  translationKey: fields.text({ label: 'Translation key (same across languages)' }),
  draft: fields.checkbox({ label: 'Draft', defaultValue: false }),
  faq: fields.array(
    fields.object({
      q: fields.text({ label: 'Question' }),
      a: fields.text({ label: 'Answer', multiline: true }),
    }),
    { label: 'FAQ (AEO)', itemLabel: (props) => props.fields.q.value }
  ),
  body: fields.mdx({ label: 'Body', extension: 'mdx' }),
};

const localeCollection = (label: string, locale: 'en' | 'th' | 'zh') =>
  collection({
    label,
    path: `src/content/posts/${locale}/*`,
    schema: postSchema,
  });

export default config({
  storage: import.meta.env.DEV
    ? { kind: 'local' }
    : {
        kind: 'github',
        repo: { owner: 'shimaro103', name: 'pondlytech' },
      },
  collections: {
    postsEn: localeCollection('Posts · English', 'en'),
    postsTh: localeCollection('Posts · Thai', 'th'),
    postsZh: localeCollection('Posts · Chinese', 'zh'),
  },
});
