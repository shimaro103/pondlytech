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

const translationStatus = fields.select({
  label: 'Translation status',
  description: 'machine = unreviewed, reviewed = checked, stale = Thai source changed after translation',
  options: [
    { label: 'Machine translated', value: 'machine' },
    { label: 'Reviewed', value: 'reviewed' },
    { label: 'Stale (re-translate)', value: 'stale' },
  ],
  defaultValue: 'machine',
});

// Thai is the Source post; only EN/ZH are Translations and carry a status.
const localeCollection = (label: string, locale: 'en' | 'th' | 'zh') =>
  collection({
    label,
    path: `src/content/posts/${locale}/*`,
    schema: locale === 'th' ? postSchema : { ...postSchema, translationStatus },
  });

const entryText = (kind: string) => ({
  title_th: fields.text({ label: 'Title · Thai (required)', validation: { isRequired: true } }),
  title_en: fields.text({ label: 'Title · English' }),
  title_zh: fields.text({ label: 'Title · Chinese' }),
  desc_th: fields.text({ label: 'Description · Thai', multiline: true }),
  desc_en: fields.text({ label: 'Description · English', multiline: true }),
  desc_zh: fields.text({ label: 'Description · Chinese', multiline: true }),
  year: fields.text({ label: 'Year', description: kind === 'timeline' ? 'Required: entries without a year are hidden' : 'Optional' }),
  ...(kind === 'timeline' ? { url: fields.url({ label: 'Link (e.g. Internet Archive capture)' }) } : {}),
});

export default config({
  storage: {
    kind: 'github',
    repo: { owner: 'shimaro103', name: 'pondlytech' },
  },
  collections: {
    postsEn: localeCollection('Posts · English', 'en'),
    postsTh: localeCollection('Posts · Thai', 'th'),
    postsZh: localeCollection('Posts · Chinese', 'zh'),
    works: collection({
      label: 'Work',
      path: 'src/content/works/*/',
      slugField: 'title_th',
      schema: {
        ...entryText('work'),
        status: fields.select({ label: 'Status', options: [{ label: 'Live', value: 'live' }, { label: 'Building', value: 'building' }, { label: 'Archived', value: 'archived' }], defaultValue: 'live' }),
        url: fields.url({ label: 'Link (optional)' }),
        order: fields.integer({ label: 'Order (higher first)', defaultValue: 0 }),
      },
    }),
    timeline: collection({
      label: 'Timeline',
      path: 'src/content/timeline/*/',
      slugField: 'title_th',
      schema: entryText('timeline'),
    }),
  },
});
