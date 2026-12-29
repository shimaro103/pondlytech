import { describe, it, expect } from 'vitest';
import { checkAsk, MAX_LEN } from './ask';

describe('checkAsk', () => {
  it('accepts a normal question and tidies whitespace', () => {
    expect(checkAsk({ question: '  How do I   start?  ' })).toEqual({ ok: true, question: 'How do I start?' });
  });
  it('rejects too short and too long', () => {
    expect(checkAsk({ question: 'hi' })).toEqual({ ok: false, reason: 'length' });
    expect(checkAsk({ question: 'x'.repeat(MAX_LEN + 1) })).toEqual({ ok: false, reason: 'length' });
  });
  it('rejects when the hidden honeypot is filled', () => {
    expect(checkAsk({ question: 'a perfectly fine question', website: 'http://spam' })).toEqual({ ok: false, reason: 'honeypot' });
  });
});
