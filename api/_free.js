// The free AI: Vercel gives each account some AI credit every month, for certain models only.
// https://vercel.com/docs/ai-gateway/pricing. Files that start with _ are not public addresses.
// Buying AI credit on Vercel ends the free monthly credit, so don't.
const MODEL = process.env.FREE_AI_MODEL || 'openai/gpt-5-mini';
const EFFORT = { tutor: 'low', cards: 'low', guide: 'low', quiz: 'medium', frq: 'medium', grade: 'medium' };

// Returns { result, usage } or throws, so the caller can use Claude instead.
export async function askFree(request, task, { system, schema, messages }) {
  // Vercel signs the site in by itself: this token comes with every request it passes on.
  const key = process.env.AI_GATEWAY_API_KEY || request.headers.get('x-vercel-oidc-token');
  if (!key) throw new Error('no sign-in token');
  const r = await fetch(`${process.env.AI_GATEWAY_URL || 'https://ai-gateway.vercel.sh'}/v1/chat/completions`, {
    method: 'POST',
    headers: { Authorization: `Bearer ${key}`, 'Content-Type': 'application/json' },
    body: JSON.stringify({
      model: MODEL,
      max_tokens: 12000,
      reasoning_effort: EFFORT[task],
      messages: [{ role: 'system', content: system }, ...messages],
      response_format: { type: 'json_schema', json_schema: { name: task, strict: true, schema } },
      providerOptions: { gateway: { only: ['openai'] } }, // the privacy page names who receives questions
    }),
    signal: AbortSignal.timeout(55_000),
  });
  const body = await r.json().catch(() => null);
  if (!r.ok) throw new Error(`${r.status} ${body?.error?.type ?? ''} ${String(body?.error?.message ?? '').slice(0, 200)}`);
  const choice = body?.choices?.[0];
  if (choice?.finish_reason !== 'stop' || !choice.message?.content) throw new Error(`stopped: ${choice?.finish_reason}`);
  return { result: JSON.parse(choice.message.content), usage: body.usage };
}
