import test from 'node:test';
import assert from 'node:assert/strict';
import { createServer } from 'node:http';

const seen = []; let next;
const mock = createServer(async (req, res) => {
  const c = []; for await (const x of req) c.push(x);
  seen.push({ url: req.url, headers: req.headers, body: JSON.parse(Buffer.concat(c)) });
  res.writeHead(next.status ?? 200, { 'content-type': 'application/json' }); res.end(JSON.stringify(next.body));
});
await new Promise((r) => mock.listen(0, r));
test.after(() => mock.close());
process.env.ANTHROPIC_BASE_URL = `http://127.0.0.1:${mock.address().port}`;
process.env.FREE_AI_URL = `${process.env.ANTHROPIC_BASE_URL}/free`;
process.env.DAILY_LIMIT_PER_PERSON = '4';
delete process.env.ANTHROPIC_API_KEY;
const { POST, GET: LEFT } = await import('../api/ai.js');
const { gaps, rate, streak, dayKey, daysTo } = await import('../public/js/store.js');
const msg = (stop_reason, text) => ({ id: 'm', type: 'message', role: 'assistant', model: 'x', stop_reason, content: text ? [{ type: 'text', text }] : [], usage: { input_tokens: 1, output_tokens: 1 } });
const call = (body, ip = '1.1.1.1', h = {}) => POST(new Request('http://apst.test/api/ai', { method: 'POST', headers: { host: 'apst.test', 'x-real-ip': ip, ...h }, body: typeof body === 'string' ? body : JSON.stringify(body) }));
const left = async (ip, h = {}) => (await LEFT(new Request('http://apst.test/api/ai', { headers: { 'x-real-ip': ip, ...h } }))).json();
const ask = { task: 'tutor', data: { subject: 'bio', messages: [{ role: 'user', content: 'Why?' }] } };

test('says so when no key is set', async () => { const r = await call(ask); assert.equal(r.status, 503); assert.equal((await r.json()).code, 'not_set_up'); process.env.ANTHROPIC_API_KEY = 'test'; });
test('returns the parsed answer and sends a well-formed request', async () => {
  next = { body: msg('end_turn', '{"lead":"Because"}') };
  const r = await call(ask, '2.2.2.2'); assert.equal(r.status, 200); assert.deepEqual(await r.json(), { result: { lead: 'Because' }, limit: 4, left: 3 });
  assert.deepEqual(await left('2.2.2.2'), { limit: 4, left: 3 }); assert.deepEqual(await left('2.2.2.3'), { limit: 4, left: 4 });
  const { body, headers } = seen.at(-1);
  assert.equal(body.model, 'claude-haiku-5-5'); assert.equal(body.output_config.format.type, 'json_schema'); assert.equal(body.output_config.effort, 'medium'); assert.equal(body.fallbacks, undefined); assert.doesNotMatch(headers['anthropic-beta'] ?? '', /fallback/);
});
test('rejects bad input without calling the model', async () => {
  const n = seen.length;
  for (const b of ['nope', 'null', {}, { task: 'constructor', data: { subject: 'bio' } }, { task: 'tutor', data: { subject: '__proto__' } }, { task: 'tutor', data: { subject: 'bio', messages: [] } }, { task: 'grade', data: { subject: 'bio' } }]) assert.equal((await call(b)).status, 400, JSON.stringify(b));
  assert.equal((await call('x'.repeat(60001))).status, 413);
  assert.equal((await call(ask, '3.3.3.3', { origin: 'https://evil.test' })).status, 403); assert.equal((await call(ask, '3.3.3.3', { origin: 'null' })).status, 403);
  assert.equal(seen.length, n);
});
test('handles refusals, cut-off answers and rejected keys', async () => {
  next = { body: msg('refusal') }; assert.equal((await call(ask, '4.4.4.4')).status, 422);
  next = { body: msg('max_tokens', '{"lead":') }; assert.equal((await call(ask, '4.4.4.4')).status, 502);
  next = { status: 401, body: { type: 'error', error: { type: 'authentication_error', message: 'bad' } } }; assert.equal((await call(ask, '4.4.4.4')).status, 503);
});
test('stops one person after the daily limit, not everyone', async () => {
  next = { body: msg('end_turn', '{}') };
  for (let i = 0; i < 4; i++) assert.equal((await call(ask, '5.5.5.5')).status, 200);
  assert.equal((await call(ask, '5.5.5.5')).status, 429); assert.equal((await call(ask, '6.6.6.6')).status, 200);
});
test('the free AI answers first and Claude takes over when it fails', async () => {
  const { askFree } = await import('../api/_free.js');
  const say = (content, finish_reason = 'stop') => ({ choices: [{ finish_reason, message: { content } }], usage: { total_tokens: 5 } });
  const req = new Request('http://apst.test', { headers: { 'x-vercel-oidc-token': 'tok' } });
  const input = { system: 'S', schema: { type: 'object', properties: { lead: { type: 'string' } } }, messages: [{ role: 'user', content: 'Why?' }] };
  next = { body: say('{"lead":"Free"}') };
  assert.deepEqual((await askFree(req, 'tutor', input)).result, { lead: 'Free' });
  const sent = seen.at(-1); assert.equal(sent.url, '/free'); assert.equal(sent.headers.authorization, 'Bearer tok'); assert.equal(sent.body.messages[0].role, 'system');
  await assert.rejects(askFree(new Request('http://apst.test'), 'tutor', input), /no sign-in/);
  next = { body: say('{"lead":', 'length') }; await assert.rejects(askFree(req, 'tutor', input), /stopped/);
  next = { body: say('{"lead":4}') }; await assert.rejects(askFree(req, 'tutor', input), /wrong format/);
  next = { status: 502, body: { error: 'daily allowance used' } }; await assert.rejects(askFree(req, 'tutor', input), /502 daily/);

  process.env.FREE_AI = 'on'; delete process.env.DAILY_LIMIT_PER_PERSON;
  const { POST: ON, GET: NONE } = await import('../api/ai.js?free');
  const go = (h = {}) => ON(new Request('http://apst.test/api/ai', { method: 'POST', headers: { host: 'apst.test', 'x-real-ip': '7.7.7.7', 'x-vercel-oidc-token': 'tok', ...h }, body: JSON.stringify(ask) }));
  const whole = { title: 't', unit: 1, lead: 'Free', points: [], steps: [], diagram: { type: 'none', title: '', nodes: [], columns: [], xLabel: '', yLabel: '', series: [] }, tip: '' };
  next = { body: say(JSON.stringify(whole)) }; assert.deepEqual(await (await go()).json(), { result: whole });
  next = { body: { ...msg('end_turn', '{"lead":"Claude"}') } }; // no choices, so the free attempt fails
  assert.deepEqual(await (await go()).json(), { result: { lead: 'Claude' } }); assert.match(seen.at(-1).url, /messages/);
  assert.equal((await (await go({ 'x-apst-test': 'free' })).json()).code, 'free_failed');
  for (let i = 0; i < 30; i++) assert.equal((await go()).status, 200); // no limit per student
  assert.deepEqual(await (await NONE(new Request('http://apst.test/api/ai'))).json(), {});
  delete process.env.FREE_AI;
});
test('spaced repetition always moves forward', () => {
  assert.deepEqual(gaps({ gap: 0 }), [0, 1, 3, 7]);
  for (let g = 1; g < 200; g++) { const [, h, o, e] = gaps({ gap: g }); assert.ok(g < h && h < o && o < e, String(g)); }
  const c = { gap: 3 }; rate(c, 0); assert.equal(c.due, 0); assert.equal(c.gap, 0);
});
test('streaks and countdown use local dates', () => {
  const now = new Date(2026, 2, 9, 0, 30), days = [0, 1, 2].map((n) => dayKey(new Date(2026, 2, 9 - n)));
  assert.equal(streak(now, days), 3); assert.equal(streak(now, days.slice(1)), 2); assert.equal(streak(now, days.slice(2)), 0);
  assert.equal(daysTo('2027-05-03', new Date(2026, 11, 26)), 128);
});

const { authSettings, GET } = await import('../api/config.js');
test('refuses a secret key in the public slot', () => {
  const url = 'https://x.supabase.co', jwt = (role) => `a.${Buffer.from(JSON.stringify({ role })).toString('base64url')}.b`;
  assert.equal(authSettings({}), null);
  assert.deepEqual(authSettings({ SUPABASE_URL: `${url}/`, SUPABASE_PUBLISHABLE_KEY: 'sb_publishable_1' }), { url, key: 'sb_publishable_1' });
  assert.ok(authSettings({ SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: jwt('anon') }));
  assert.equal(authSettings({ SUPABASE_URL: url, NEXT_PUBLIC_SUPABASE_ANON_KEY: 'sb_publishable_2' }).key, 'sb_publishable_2');
  for (const key of ['', 'sb_secret_1', jwt('service_role')]) assert.throws(() => authSettings({ SUPABASE_URL: url, SUPABASE_PUBLISHABLE_KEY: key }));
});
test('the tutor needs a real log in once accounts are on, and counts by account', async () => {
  const tally = {}; let counting = false;
  const accounts = createServer(async (req, res) => {
    const t = req.headers.authorization;
    if (req.url.endsWith('/count_ai')) { const c = []; for await (const x of req) c.push(x); if (!counting) { res.writeHead(404); return res.end('{}'); } if (JSON.parse(Buffer.concat(c)).spend) tally[t] = (tally[t] ?? 0) + 1; res.writeHead(200); return res.end(JSON.stringify({ mine: tally[t] ?? 0, everyone: 1 })); }
    res.writeHead(t === 'Bearer down' ? 500 : /^Bearer u/.test(t) ? 200 : 401, { 'content-type': 'application/json' }); res.end(JSON.stringify({ id: t })); });
  await new Promise((r) => accounts.listen(0, r));
  process.env.SUPABASE_URL = `http://127.0.0.1:${accounts.address().port}`; process.env.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_1';
  try {
    next = { body: msg('end_turn', '{}') };
    const n = seen.length;
    assert.equal((await call(ask, '7.7.7.7')).status, 401);
    assert.equal((await call(ask, '7.7.7.7', { authorization: 'Bearer fake' })).status, 401);
    assert.equal((await call(ask, '7.7.7.7', { authorization: 'Bearer down' })).status, 503);
    assert.equal(seen.length, n);
    for (let i = 0; i < 4; i++) assert.equal((await call(ask, '7.7.7.7', { authorization: 'Bearer u1' })).status, 200);
    assert.equal((await call(ask, '8.8.8.8', { authorization: 'Bearer u1' })).status, 429);
    assert.equal((await call(ask, '7.7.7.7', { authorization: 'Bearer u2' })).status, 200);
    counting = true; const u9 = { authorization: 'Bearer u9' };
    assert.deepEqual(await left('9.9.9.9', u9), { limit: 4, left: 4 }); assert.deepEqual(await left('9.9.9.9'), { limit: 4, left: null });
    assert.equal((await (await call(ask, '9.9.9.9', u9)).json()).left, 3); assert.deepEqual(await left('9.9.9.8', u9), { limit: 4, left: 3 });
    assert.equal((await GET().json()).auth.key, 'sb_publishable_1');
  } finally { delete process.env.SUPABASE_URL; delete process.env.SUPABASE_PUBLISHABLE_KEY; accounts.close(); }
});
test('every unit of every course has a checklist', async () => {
  const [{ CHECKLISTS }, { SUBJECTS }] = await Promise.all([import('../public/js/checklists.js'), import('../public/js/content.js')]);
  for (const [k, s] of Object.entries(SUBJECTS)) {
    assert.equal(CHECKLISTS[k].length, s.units.length);
    for (const u of CHECKLISTS[k]) { assert.ok(u.length >= 6); assert.equal(new Set(u.map((x) => x.topic)).size, u.length); assert.ok(u.every((x) => x.topic && x.goal)); }
  }
});

test('the Cloudflare worker accepts only requests signed for the live site', async () => {
  const { problem, default: worker } = await import('../cloudflare/worker.js');
  const pair = await crypto.subtle.generateKey({ name: 'RSASSA-PKCS1-v1_5', modulusLength: 2048, publicExponent: new Uint8Array([1, 0, 1]), hash: 'SHA-256' }, true, ['sign', 'verify']);
  const jwk = { ...await crypto.subtle.exportKey('jwk', pair.publicKey), kid: 'k1' }, real = globalThis.fetch;
  globalThis.fetch = async (u) => Response.json(String(u).endsWith('configuration') ? { jwks_uri: 'https://oidc.vercel.com/.well-known/jwks' } : { keys: [jwk] });
  const enc = (o) => Buffer.from(JSON.stringify(o)).toString('base64url'), now = Date.now() / 1000;
  const good = { iss: 'https://oidc.vercel.com', aud: 'https://vercel.com/30soyeonpark-web', owner: '30soyeonpark-web', project: 'apst', environment: 'production', nbf: now - 5, exp: now + 60 };
  const sign = async (c) => { const t = `${enc({ alg: 'RS256', kid: 'k1' })}.${enc(c)}`; return `${t}.${Buffer.from(await crypto.subtle.sign('RSASSA-PKCS1-v1_5', pair.privateKey, Buffer.from(t))).toString('base64url')}`; };
  try {
    const t = await sign(good); assert.equal(await problem(t), null);
    assert.equal(await problem(`${t.split('.')[0]}.${enc({ ...good, exp: now + 9e9 })}.${t.split('.')[2]}`), 'bad signature');
    for (const bad of [{ iss: 'https://evil.test' }, { owner: 'x' }, { project: 'x' }, { environment: 'preview' }, { aud: 'x' }, { exp: now - 1 }]) assert.notEqual(await problem(await sign({ ...good, ...bad })), null, JSON.stringify(bad));
    assert.equal(await problem(''), 'unreadable token');
    const post = (tok, model) => worker.fetch(new Request('https://w.test', { method: 'POST', headers: { authorization: `Bearer ${tok}` }, body: JSON.stringify({ model }) }), { AI: { run: async () => ({ ok: 1 }) } });
    assert.equal((await post('x', '@cf/openai/gpt-oss-120b')).status, 401); assert.equal((await post(t, 'other')).status, 400); assert.equal((await post(t, '@cf/openai/gpt-oss-120b')).status, 200);
  } finally { globalThis.fetch = real; }
});
