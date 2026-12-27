// The free AI: Cloudflare gives each account some AI use every day at no charge.
// https://developers.cloudflare.com/workers-ai/platform/pricing/. cloudflare/worker.js passes it on.
// Files that start with _ are not public addresses.
const WORKER = process.env.FREE_AI_URL || 'https://apst-ai.apst-tutor.workers.dev';
export const MODELS = { gptoss: '@cf/openai/gpt-oss-120b', gemma: '@cf/google/gemma-4-26b-a4b-it' };
const MODEL = 'gptoss';
const EFFORT = { tutor: 'low', cards: 'low', guide: 'low', quiz: 'medium', frq: 'medium', grade: 'medium' };

// Open models don't always keep to the format, and a page would break without a field it needs.
export function fits(v, s) {
  if (s.type === 'object') return !!v && typeof v === 'object' && !Array.isArray(v) && Object.entries(s.properties ?? {}).every(([k, p]) => fits(v[k], p));
  if (s.type === 'array') return Array.isArray(v) && v.every((x) => fits(x, s.items));
  if (s.type === 'integer') return Number.isInteger(v);
  if (s.type === 'number') return Number.isFinite(v);
  return typeof v === s.type && (!s.enum || s.enum.includes(v));
}

// Returns { result, usage } or throws, so the caller can use Claude instead.
export async function askFree(request, task, { system, schema, messages }, name = MODEL) {
  // Vercel signs the site in by itself: this token comes with every request it passes on.
  const key = request.headers.get('x-vercel-oidc-token');
  if (!key) throw new Error('no sign-in token');
  const r = await fetch(WORKER, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODELS[name] ?? MODELS[MODEL],
      max_tokens: 8000,
      ...(name !== 'gemma' && { reasoning_effort: EFFORT[task] }),
      messages: [{ role: 'system', content: `${system}\n\nReply with one JSON object that matches this JSON Schema, and nothing else:\n${JSON.stringify(schema)}` }, ...messages],
      response_format: { type: 'json_schema', json_schema: { name: task, strict: true, schema } },
    }),
    signal: AbortSignal.timeout(55_000),
  });
  const body = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`${r.status} ${String(body?.error ?? '').slice(0, 300)}`);
  const choice = body?.choices?.[0], text = choice?.message?.content ?? body?.response;
  if (!text || (choice && choice.finish_reason !== 'stop')) throw new Error(`stopped: ${choice?.finish_reason}`);
  const result = typeof text === 'string' ? JSON.parse(text.replace(/^\s*```(?:json)?|```\s*$/g, '')) : text;
  if (!fits(result, schema)) throw new Error('wrong format');
  return { result, usage: body.usage };
}
