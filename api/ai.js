// The only server code. Holds the API key, builds the prompt, and enforces limits.
import { createHash } from 'node:crypto';
import Anthropic from '@anthropic-ai/sdk';
import { buildRequest } from '../public/js/prompts.js';
import { authSettings } from './config.js';

const MODEL = process.env.APST_MODEL || 'claude-haiku-5-5';
const SMALL = MODEL.includes('haiku'); // costs far less, so it can think longer
const PER_PERSON = Number(process.env.DAILY_LIMIT_PER_PERSON) || 25;
const TOTAL = Number(process.env.DAILY_LIMIT_TOTAL) || 300;
const EFFORT = SMALL ? { tutor: 'medium', cards: 'medium', guide: 'medium', quiz: 'high', frq: 'high', grade: 'high' }
  : { tutor: 'low', cards: 'low', guide: 'low', quiz: 'medium', frq: 'medium', grade: 'medium' };

const reply = (status, body) => Response.json(body, { status, headers: { 'Cache-Control': 'no-store' } });
const fail = (status, code, message) => reply(status, { code, message });

// Daily counters. With Upstash Redis they are exact. Without it they live in
// memory, so they reset when the host restarts the function: a soft limit only.
const memory = new Map();
async function bump(key) {
  const url = process.env.UPSTASH_REDIS_REST_URL, token = process.env.UPSTASH_REDIS_REST_TOKEN;
  if (url && token) {
    const r = await fetch(`${url}/pipeline`, { method: 'POST', headers: { Authorization: `Bearer ${token}` }, body: JSON.stringify([['INCR', key], ['EXPIRE', key, '172800']]) });
    if (!r.ok) throw new Error(`Counter store returned ${r.status}`);
    return (await r.json())[0].result;
  }
  const day = key.split(':')[1];
  for (const k of memory.keys()) if (k.split(':')[1] !== day) memory.delete(k);
  const n = (memory.get(key) ?? 0) + 1;
  memory.set(key, n);
  return n;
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

async function overLimit(request, id) {
  const day = new Date().toISOString().slice(0, 10);
  const ip = request.headers.get('x-real-ip') || request.headers.get('x-forwarded-for')?.split(',')[0].trim() || 'unknown';
  // Hashed with the date, so no address or account id is stored and visits can't be linked across days.
  const who = createHash('sha256').update(`${day}|${id ?? ip}|${process.env.ANTHROPIC_API_KEY}`).digest('hex').slice(0, 24);
  if (await bump(`p:${day}:${who}`) > PER_PERSON) return `You’ve used today’s ${PER_PERSON} tutor requests. They reset tomorrow. Flashcards and starter quizzes still work.`;
  if (await bump(`t:${day}`) > TOTAL) return 'The tutor has reached its limit for today. Flashcards and starter quizzes still work.';
  return null;
}

export async function POST(request) {
  if (!process.env.ANTHROPIC_API_KEY) return fail(503, 'not_set_up', 'The AI tutor isn’t connected yet. Flashcards, starter quizzes and starter FRQs still work.');
  // Browsers always send Origin on a cross-site POST, so this stops other sites using the tutor.
  const origin = request.headers.get('origin');
  if (origin && (!URL.canParse(origin) || new URL(origin).host !== request.headers.get('host'))) return fail(403, 'origin', 'Open APST to use the tutor.');

  let req, task;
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
    const limited = await overLimit(request, id);
    if (limited) return fail(429, 'limit', limited);
  } catch (e) {
    console.error('account or limit check failed', e.message);
    return fail(503, 'busy', 'The tutor is having trouble right now. Try again in a minute.');
  }

  const client = new Anthropic({ maxRetries: 1, timeout: 100_000 });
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
    if (msg.stop_reason === 'refusal') return fail(422, 'declined', 'The tutor can’t help with that one. Try asking about the science another way.');
    if (msg.stop_reason !== 'end_turn') throw new SyntaxError(`stopped: ${msg.stop_reason}`);
    return reply(200, { result: JSON.parse(msg.content.findLast((b) => b.type === 'text').text) });
  } catch (e) {
    console.error(task, e.name, e.status ?? '', e.message);
    if (e instanceof Anthropic.AuthenticationError || e instanceof Anthropic.PermissionDeniedError) return fail(503, 'not_set_up', 'The AI tutor isn’t connected properly yet.');
    if (e instanceof Anthropic.RateLimitError) return fail(429, 'busy', 'Lots of students are asking right now. Try again in a minute.');
    return fail(502, 'failed', 'The tutor couldn’t finish that answer. Try again.');
  }
}
