// Tells the page what is switched on. Everything returned here is public by design:
// the Supabase publishable key only allows what the rules in supabase/setup.sql allow.
export function authSettings(env = process.env) {
  // Vercel's own Supabase integration adds the same two values under other names.
  const pick = (...names) => names.map((n) => env[n]?.trim()).find(Boolean);
  const url = pick('SUPABASE_URL', 'NEXT_PUBLIC_SUPABASE_URL')?.replace(/\/+$/, ''), key = pick('SUPABASE_PUBLISHABLE_KEY', 'NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY', 'SUPABASE_ANON_KEY', 'NEXT_PUBLIC_SUPABASE_ANON_KEY');
  if (!url && !key) return null;
  let role = '';
  try { role = JSON.parse(Buffer.from(key.split('.')[1], 'base64url')).role; } catch { /* a new-style key */ }
  // A secret key in this slot would hand every visitor full control of the database.
  if (!url || !key || key.startsWith('sb_secret_') || role === 'service_role') throw new Error('SUPABASE_URL and SUPABASE_PUBLISHABLE_KEY must both be set, and the key must be the publishable one');
  return { url, key };
}

export function GET() {
  const headers = { 'Cache-Control': 'no-store' };
  try {
    return Response.json({ ai: Boolean(process.env.ANTHROPIC_API_KEY), auth: authSettings() }, { headers });
  } catch (e) {
    console.error(e.message);
    return Response.json({ message: 'Log in isn’t set up correctly yet.' }, { status: 500, headers });
  }
}
