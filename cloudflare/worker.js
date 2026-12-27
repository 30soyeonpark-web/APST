// Runs on Cloudflare as the Worker "apst-ai". It passes APST's requests to Cloudflare's free AI.
// Vercel signs every request from the live site, and this checks the signature, so no key is
// needed and nobody else can use up the free allowance. It stores and logs nothing.
const OWNER = '30soyeonpark-web', PROJECT = 'apst';
const ISSUERS = ['https://oidc.vercel.com', `https://oidc.vercel.com/${OWNER}`];
const MODELS = ['@cf/openai/gpt-oss-120b', '@cf/google/gemma-4-26b-a4b-it'];

const keys = new Map();
const bytes = (s) => Uint8Array.from(atob(s.replace(/-/g, '+').replace(/_/g, '/')), (c) => c.charCodeAt(0));
const json = (s) => JSON.parse(new TextDecoder().decode(bytes(s)));

async function keyFor(iss, kid) {
  const id = `${iss} ${kid}`;
  if (!keys.has(id)) {
    const config = await (await fetch(`${iss}/.well-known/openid-configuration`)).json();
    if (!config.jwks_uri?.startsWith('https://oidc.vercel.com/')) return null;
    for (const k of (await (await fetch(config.jwks_uri)).json()).keys) keys.set(`${iss} ${k.kid}`, await crypto.subtle.importKey('jwk', k, { name: 'RSASSA-PKCS1-v1_5', hash: 'SHA-256' }, false, ['verify']));
  }
  return keys.get(id);
}

// Returns null when the request really comes from the live site, or the reason it doesn't.
export async function problem(token) {
  try {
    const [head, body, sig] = token.split('.');
    const { alg, kid } = json(head), c = json(body), now = Date.now() / 1000;
    if (alg !== 'RS256' || !ISSUERS.includes(c.iss)) return 'wrong issuer';
    const key = await keyFor(c.iss, kid);
    if (!key || !await crypto.subtle.verify('RSASSA-PKCS1-v1_5', key, bytes(sig), new TextEncoder().encode(`${head}.${body}`))) return 'bad signature';
    if (!(c.exp > now) || c.nbf > now + 60) return 'expired';
    if (c.owner !== OWNER || c.aud !== `https://vercel.com/${OWNER}` || c.project !== PROJECT || c.environment !== 'production') return 'another project';
    return null;
  } catch { return 'unreadable token'; }
}

export default {
  async fetch(request, env) {
    if (request.method !== 'POST') return new Response('APST', { status: 404 });
    const bad = await problem((request.headers.get('authorization') ?? '').replace(/^Bearer /, ''));
    if (bad) return Response.json({ error: bad }, { status: 401 });
    const { model, ...input } = await request.json();
    if (!MODELS.includes(model)) return Response.json({ error: 'unknown model' }, { status: 400 });
    // Fails here once the day's free allowance is used up, and APST turns to Claude.
    try { return Response.json(await env.AI.run(model, input)); } catch (e) { return Response.json({ error: String(e.message).slice(0, 300) }, { status: 502 }); }
  },
};
