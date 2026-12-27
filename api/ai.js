// The only server code. Holds the API key, builds the prompt, and enforces limits.
import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { buildRequest } from '../public/js/prompts.js';
import { authSettings } from './config.js';
import { askFree } from './_free.js';

const MODEL = process.env.APST_MODEL || 'claude-haiku-5-5';
const SMALL = MODEL.includes('haiku'); // costs far less, so it can think longer
const PER_PERSON = Number(process.env.DAILY_LIMIT_PER_PERSON) || Infinity; // no limit unless you set one
const TOTAL = Number(process.env.DAILY_LIMIT_TOTAL) || 300;
const EFFORT = SMALL ? { tutor: 'medium', cards: 'medium', guide: 'medium', quiz: 'high', frq: 'high', grade: 'high' }
  : { tutor: 'low', cards: 'low', guide: 'low', quiz: 'medium', frq: 'medium', grade: 'medium' };

// 'off' never uses the free AI, 'on' tries it before Claude. Unset, only a test request reaches it.
const FREE = process.env.FREE_AI;

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (status, code, message, more) => reply(status, { code, message, ...more });

// Daily counters. With accounts on, Supabase keeps them (see count_ai in supabase/setup.sql).
// Otherwise Upstash Redis does, or this function's memory, which resets when the host
// restarts it: a soft limit only.
const memory = new Map();
async function count(key, add) {
  const url = process.env.UPSTASH_REDIS_REST_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const r = await fetch(`${url}/pipeline`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify(add ? [['INCR', key], ['EXPIRE', key, '172800']] : [['GET', key]]) });
    if (!r.ok) throw new Error(`Counter store returned ${r.status}`);
    return Number((await r.json())[0].result) || 0;
  }
  const day = key.split(':')[1];
  for (const k of memory.keys()) if (k.split(':')[1] !== day) memory.delete(k);
  const n = (memory.get(key) ?? 0) + (add ? 1 : 0);
  if (add) memory.set(key, n);
  return n;
}
async function inAccount(request, add) {
  const auth = authSettings();
  if (!auth) return null;
  const r = await fetch(`${auth.url}/rest/v1/rpc/count_ai`, { method: 'POST', headers: { apikey: auth.key, Authorization: request.headers.get('authorization'), 'Content-Type': 'application/json' }, body: JSON.stringify({ spend: add }), signal: AbortSignal.timeout(8000) });
  const n = await r.json().catch(() => null);
  if (r.ok && Number.isInteger(n?.mine) && Number.isInteger(n?.everyone)) return n;
  console.error('count_ai is missing in Supabase, so limits are approximate. Run supabase/setup.sql.', r.status);
  return null;
}

// Returns the account id, null when accounts are switched off, or false when not logged in.
async function student(request) {
  const auth = authSettings();
  if (!auth) return null;
  const bearer = request.headers.get('authorization');
  if (!bearer?.startsWith('Bearer ')) return false;
  const r = await fetch(`${auth.url}/auth/v1/user`, { headers: { apikey: auth.key, Authorization: bearer }, signal: AbortSignal.timeout(8000) });
  if (r.status === 401 || r.status === 403) return false;
  if (!r.ok) throw new Error(`Accounts returned ${r.status}`);
  return (await r.json()).id;
}

// Counts one request (or only looks) and returns this person's and everyone's totals for today.
async function used(request, id, add) {
  const saved = await inAccount(request, add);
  if (saved) return saved;
  const day = new Date().toISOString().slice(0, 10);
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  // Hashed with the date, so no address or account id is stored and visits can't be linked across days.
  const who = createHash('sha256').update(`${day}|${id ?? ip}|${process.env.ANTHROPIC_API_KEY}`).digest('hex').slice(0, 24);
  const mine = await count(`p:${day}:${who}`, add);
  // Someone who is over their own limit doesn't use up everyone else's.
  return { mine, everyone: await count(`t:${day}`, add && mine <= PER_PERSON) };
}
// Empty when students have no limit of their own, so the page shows no counter.
const remaining = (n) => PER_PERSON === Infinity ? {} : { limit: PER_PERSON, left: Math.max(0, Math.min(PER_PERSON - n.mine, TOTAL - n.everyone)) };

// How many requests this student has left today.
export async function GET(request) {
  if (PER_PERSON === Infinity) return reply(200, {});
  if (!process.env.ANTHROPIC_API_KEY) return reply(200, { limit: PER_PERSON, left: null });
  try {
    const id = await student(request);
    return reply(200, id === false ? { limit: PER_PERSON, left: null } : remaining(await used(request, id, false)));
  } catch (e) { console.error('usage check failed', e.message); return reply(200, { limit: PER_PERSON, left: null }); }
}

export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) return fail(503, 'not_set_up', 'The AI tutor isn’t connected yet. Flashcards, starter quizzes and starter FRQs still work.');
  // Browsers always send Origin on a cross-site POST, so this stops other sites using the tutor.
  const origin = request.headers.get('origin');
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get('host'))) return fail(403, 'origin', 'Open APST to use the tutor.');

  let req, task, left;
  try {
    const text = await request.text();
    if (text.length > 60_000) return fail(413, 'too_long', 'That’s too long. Try a shorter question.');
    const body = JSON.parse(text);
    task = body.task;
    req = buildRequest(task, body.data);
  } catch (e) {
    return fail(400, 'bad_request', e instanceof RangeError ? e.message : 'That request didn’t make sense.');
  }

  try {
    const id = await student(request);
    if (id === false) return fail(401, 'signed_out', 'Log in again to use the tutor.');
    const n = await used(request, id, true);
    left = remaining(n);
    if (n.mine > PER_PERSON) return fail(429, 'limit', `You’ve used today’s ${PER_PERSON} AI requests. Your checklists, flashcards and starter quizzes still work.`, left);
    if (n.everyone > TOTAL) return fail(429, 'limit', 'The tutor has reached its limit for today. Your checklists, flashcards and starter quizzes still work.', left);
  } catch (e) {
    console.error('account or limit check failed', e.message);
    return fail(503, 'busy', 'The tutor is having trouble right now. Try again in a minute.');
  }

  const started = Date.now(), testing = request.headers.get('x-apst-test');
  if (FREE !== 'off' && (testing || FREE === 'on')) {
    try {
      const free = await askFree(request, task, req, testing || undefined);
      return reply(200, { result: free.result, ...left, ...(testing && { usage: free.usage, ms: Date.now() - started }) });
    } catch (e) {
      // Out of free credit, too many at once, or a bad answer: Claude takes over.
      console.warn('free AI skipped', task, e.message);
      if (testing) return fail(502, 'free_failed', e.message, left);
    }
  }

  // Finish before the host stops the function (maxDuration in vercel.json).
  const client = new Anthropic({ maxRetries: 1, timeout: 105_000 - (Date.now() - started) });
  try {
    const msg = await client.beta.messages.create({
      model: MODEL,
      max_tokens: 16000,
      system: req.system,
      messages: req.messages,
      output_config: { effort: EFFORT[task], format: { type: 'json_schema', schema: req.schema } },
      // If a safety check wrongly declines a science question, larger models can retry on another one.
      ...(!SMALL && { betas: ['server-side-fallback-2026-07-01'], fallbacks: 'default' }),
    });
    if (msg.stop_reason === 'refusal') return fail(422, 'declined', 'The tutor can’t help with that one. Try asking about the science another way.', left);
    if (msg.stop_reason !== 'end_turn') throw new SyntaxError(`stopped: ${msg.stop_reason}`);
    return reply(200, { result: JSON.parse(msg.content.findLast((b) => b.type === 'text').text), ...left });
  } catch (e) {
    console.error(task, e.name, e.status ?? '', e.message);
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return fail(503, 'not_set_up', 'The AI tutor isn’t connected properly yet.', left);
    if (e instanceof Anthropic.RateLimitError) return fail(429, 'busy', 'Lots of students are asking right now. Try again in a minute.', left);
    return fail(502, 'failed', 'The tutor couldn’t finish that answer. Try again.', left);
  }
}
