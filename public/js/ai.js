// Sends a task to the tutor. On your own site this calls /api/ai. In the Claude
// preview there is no server, so the page asks Claude through the viewer's account.
import { buildRequest } from './prompts.js';
import { token } from './auth.js';
import { told } from './usage.js';

export class AIError extends Error { constructor(code, message) { super(message); this.code = code; } }

const preview = typeof window !== 'undefined' && window.claude?.use ? window.claude.use('sample').catch(() => null) : null;

export async function ask(task, data, signal) {
  if (preview) {
    const sample = await preview;
    if (!sample) throw new AIError('offline', 'The tutor isn’t available in this preview. Open the page in Claude while signed in.');
    const { system, schema, messages } = buildRequest(task, data);
    const input = [...messages];
    input[input.length - 1] = { role: 'user', content: `${system}\n\nReply with one JSON object that matches this JSON Schema, and nothing else:\n${JSON.stringify(schema)}\n\nStudent:\n${input.at(-1).content}` };
    try { return await sample.json(input, { signal, cache: false }); } catch (e) {
      if (signal?.aborted) throw new AIError('aborted', 'Stopped.');
      if (e?.code === 'rate_limited') throw new AIError('limit', 'That’s a lot of questions. Wait a minute and try again.');
      if (e?.code === 'not_granted') throw new AIError('offline', 'The tutor needs your permission to use Claude in this preview. Reload the page to be asked again.');
      throw new AIError('failed', 'The tutor couldn’t finish that answer. Try again.');
    }
  }
  let res;
  try {
    const t = await token();
    res = await fetch('/api/ai', { method: 'POST', headers: { 'Content-Type': 'application/json', ...(t && { Authorization: `Bearer ${t}` }) }, body: JSON.stringify({ task, data }), signal });
  } catch {
    if (signal?.aborted) throw new AIError('aborted', 'Stopped.');
    throw new AIError('offline', 'You seem to be offline. Your cards and starter quizzes still work.');
  }
  const body = await res.json().catch(() => null);
  told(body ?? {}, true);
  if (!res.ok || !body?.result) throw new AIError(body?.code ?? 'failed', body?.message ?? 'The tutor couldn’t finish that answer. Try again.');
  return body.result;
}

// Asks how many requests are left without using one.
export async function loadUsage() {
  if (preview) return;
  try { const t = await token(), r = await fetch('/api/ai', { headers: t ? { Authorization: `Bearer ${t}` } : {} }); if (r.ok) told(await r.json()); } catch { /* it shows after the next answer */ }
}
