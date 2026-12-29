// Validation for the Ask form. Kept pure so it can be unit-tested.
export const MIN_LEN = 10;
export const MAX_LEN = 500;

export type AskInput = { question?: unknown; website?: unknown };
export type AskCheck = { ok: true; question: string } | { ok: false; reason: 'honeypot' | 'length' };

export function checkAsk(input: AskInput): AskCheck {
  if (String(input.website ?? '').trim()) return { ok: false, reason: 'honeypot' }; // bots fill hidden field
  const question = String(input.question ?? '').trim().replace(/\s+/g, ' ');
  if (question.length < MIN_LEN || question.length > MAX_LEN) return { ok: false, reason: 'length' };
  return { ok: true, question };
}

export const RATE_LIMIT = 3; // submissions per IP per hour
