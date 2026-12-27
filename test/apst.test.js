import test from 'node:test';
import assert from 'node:assert/strict';
import { gaps, rate, streak, dayKey, daysTo } from '../public/js/store.js';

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
test('tells the page whether accounts are on', async () => {
  assert.equal((await GET().json()).auth, null);
  process.env.SUPABASE_URL = 'https://x.supabase.co'; process.env.SUPABASE_PUBLISHABLE_KEY = 'sb_publishable_1';
  assert.equal((await GET().json()).auth.key, 'sb_publishable_1');
  delete process.env.SUPABASE_URL; delete process.env.SUPABASE_PUBLISHABLE_KEY;
});
