import { describe, it, expect } from 'vitest';
import { localize, type RawEntry } from './entries';

const w = (o: Partial<RawEntry>): RawEntry => ({ id: 'x', title_th: 'ไทย', ...o });

describe('localize', () => {
  it('hides entry without Thai source', () => {
    expect(localize([w({ title_th: '', title_en: 'EN' })], 'en')).toHaveLength(0);
  });
  it('shows a locale only when it has text', () => {
    const r = [w({ title_en: 'EN' })];
    expect(localize(r, 'en')).toHaveLength(1);
    expect(localize(r, 'zh')).toHaveLength(0);
    expect(localize(r, 'th')[0].title).toBe('ไทย');
  });
  it('timeline hides entries with no year and sorts by year', () => {
    const r = [w({ id: 'b', year: '2026' }), w({ id: 'n' }), w({ id: 'a', year: '2015' })];
    expect(localize(r, 'th', true).map((e) => e.id)).toEqual(['a', 'b']);
  });
});
