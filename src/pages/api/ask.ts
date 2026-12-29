import type { APIRoute } from 'astro';
import { checkAsk, RATE_LIMIT } from '../../lib/ask';

export const prerender = false;

const json = (body: object, status = 200) =>
  new Response(JSON.stringify(body), { status, headers: { 'content-type': 'application/json', 'cache-control': 'no-store' } });

async function sha256(s: string) {
  const buf = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(s));
  return [...new Uint8Array(buf)].map((b) => b.toString(16).padStart(2, '0')).join('');
}

export const POST: APIRoute = async ({ request }) => {
  let env: any;
  try {
    env = (await import('cloudflare:workers')).env;
  } catch {
    return json({ ok: false, error: 'unavailable' }, 503); // not running on the Worker (local dev)
  }
  const form = await request.formData().catch(() => null);
  if (!form) return json({ ok: false, error: 'bad_request' }, 400);

  const check = checkAsk({ question: form.get('question'), website: form.get('website') });
  if (!check.ok) return check.reason === 'honeypot' ? json({ ok: true }) : json({ ok: false, error: 'length' }, 400);

  // Fail closed: no secret configured means no submissions are stored.
  if (!env.TURNSTILE_SECRET || !env.QUESTIONS) return json({ ok: false, error: 'unavailable' }, 503);

  const ip = request.headers.get('cf-connecting-ip') ?? '';
  const ts = await fetch('https://challenges.cloudflare.com/turnstile/v0/siteverify', {
    method: 'POST',
    body: new URLSearchParams({ secret: env.TURNSTILE_SECRET, response: String(form.get('cf-turnstile-response') ?? ''), remoteip: ip }),
  }).then((r) => r.json() as Promise<{ success: boolean }>).catch(() => ({ success: false }));
  if (!ts.success) return json({ ok: false, error: 'bot' }, 403);

  // Rate limit by hashed IP (the IP itself is never stored). KV is eventually consistent: a soft limit.
  const rlKey = `rl:${await sha256(ip)}`;
  const used = Number((await env.QUESTIONS.get(rlKey)) ?? 0);
  if (used >= RATE_LIMIT) return json({ ok: false, error: 'rate' }, 429);
  await env.QUESTIONS.put(rlKey, String(used + 1), { expirationTtl: 3600 });

  const lang = ['en', 'th', 'zh'].includes(String(form.get('lang'))) ? String(form.get('lang')) : 'en';
  await env.QUESTIONS.put(`q:${new Date().toISOString()}:${crypto.randomUUID().slice(0, 8)}`, JSON.stringify({ question: check.question, lang }));
  return json({ ok: true });
};
