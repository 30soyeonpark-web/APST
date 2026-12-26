// Accounts, through Supabase Auth. Supabase stores the passwords (hashed); this site
// never sees or keeps them. With no Supabase settings on the server, the site stays open.
import { S, open, close, replace, adoptGuest, onSave } from './store.js';

// Email and password sign-up accepts Google and Apple addresses. Empty the list to accept any.
export const EMAIL_DOMAINS = ['gmail.com', 'googlemail.com', 'icloud.com', 'me.com', 'mac.com'];
export const account = { on: false, ai: true, user: null, providers: [], notice: '', recovering: false, returned: false };

let sb = null, timer = null, pulled = false, dirty = false, pulledAt = 0, notify = () => {};

const script = (src) => new Promise((ok, no) => { const s = document.createElement('script'); s.src = src; s.onload = ok; s.onerror = () => no(new Error(`Could not load ${src}`)); document.head.append(s); });

export async function start(changed) {
  notify = changed;
  if (window.claude?.use) return; // the Claude preview has no server and no accounts
  const r = await fetch('/api/config');
  if (!r.ok) throw new Error((await r.json().catch(() => null))?.message ?? 'The site’s settings didn’t load.');
  const c = await r.json();
  account.ai = c.ai;
  if (!c.auth) return;
  account.on = true;

  // A failed Google or Apple sign-in comes back with the reason in the address.
  const back = new URLSearchParams(location.search), hash = new URLSearchParams(location.hash.slice(1));
  const failed = back.get('error_description') || hash.get('error_description');
  if (failed) { account.notice = /expired|invalid/i.test(failed) ? 'That link has expired or was already used. Ask for a new one.' : 'That sign-in didn’t finish. Try again.'; history.replaceState(null, '', `${location.pathname}#login`); }

  await script('js/vendor/supabase-2.121.0.js');
  sb = window.supabase.createClient(c.auth.url, c.auth.key, { auth: { flowType: 'pkce', storageKey: 'apst.session' } });
  sb.auth.onAuthStateChange((event, session) => {
    // Supabase holds a lock while this runs, so do the work afterwards.
    if (event === 'PASSWORD_RECOVERY') { account.recovering = true; setTimeout(notify); }
    if (event === 'SIGNED_OUT' && account.user) setTimeout(() => { account.user = null; close(); notify(); });
    if (event === 'SIGNED_IN' && session) setTimeout(() => { if (session.user.id !== account.user?.id) enter(session.user); });
  });
  const [{ data }, on] = await Promise.all([
    sb.auth.getSession(),
    fetch(`${c.auth.url}/auth/v1/settings`, { headers: { apikey: c.auth.key } }).then((x) => x.json()).catch(() => ({})),
  ]);
  account.providers = ['google', 'apple'].filter((p) => on.external?.[p]);
  if (back.has('code') && !data.session) account.notice ||= 'That sign-in didn’t finish. Try again, in the same browser you started in.';
  if (data.session) { account.returned = back.has('code'); await enter(data.session.user); }
}

let entering = null;
function enter(user) {
  if (entering?.id === user.id) return entering.work;
  const work = (async () => {
    clearTimeout(timer); pulled = false; dirty = false;
    open(user.id);
    await pull();
    account.user = user; entering = null; notify();
  })();
  entering = { id: user.id, work };
  return work;
}

/* ---------- Progress that follows the student ---------- */
async function pull() {
  const { data, error } = await sb.from('progress').select('data').maybeSingle();
  if (error) { console.error('Progress did not load:', error.message); return false; }
  pulled = true; pulledAt = Date.now();
  if ((data?.data.at ?? 0) > (S.at ?? 0)) { replace(data.data); dirty = false; return true; }
  if (!data) adoptGuest();
  if ((S.at ?? 0) > (data?.data.at ?? 0)) { dirty = true; push(); }
  return false;
}
async function push() {
  clearTimeout(timer);
  if (!sb || !dirty) return true;
  // Never write before reading, or an old device could wipe newer work.
  if (!pulled) { await pull(); if (!pulled) return false; if (!dirty) return true; }
  dirty = false;
  const { error } = await sb.from('progress').upsert({ data: S, updated_at: new Date().toISOString() });
  if (error) { dirty = true; console.error('Progress did not save:', error.message); }
  return !error;
}
onSave(() => { if (!account.user) return; dirty = true; clearTimeout(timer); timer = setTimeout(push, 1500); });
document.addEventListener('visibilitychange', async () => {
  if (!account.user) return;
  if (document.hidden) push();
  else if (!dirty && Date.now() - pulledAt > 30_000 && await pull()) notify('synced');
});

/* ---------- What the forms call. Each returns an error message, or nothing. ---------- */
const home = () => `${location.origin}${location.pathname}`;
const say = (e) => ({
  invalid_credentials: 'That email and password don’t match an account.',
  email_not_confirmed: 'Confirm your email first. Look for our message in your inbox or spam folder.',
  user_already_exists: 'You already have an account. Log in instead.',
  weak_password: 'Choose a stronger password: at least 8 characters, and not a common one.',
  same_password: 'That’s your current password. Choose a new one.',
  over_email_send_rate_limit: 'Too many emails were sent just now. Try again in an hour.',
  over_request_rate_limit: 'Too many tries. Wait a few minutes.',
  email_address_not_authorized: 'We can’t send email to that address yet. Tell the person who runs this site.',
  reauthentication_needed: 'For safety, log out and back in, then change your password.',
  signup_disabled: 'New accounts are closed right now.',
})[e.code] ?? (e.status ? 'Something went wrong. Try again.' : 'We couldn’t reach the log in service. Check your connection.');
const result = ({ error }) => { if (error) { console.error(error.code ?? error.message); return say(error); } };

export const token = async () => (sb ? (await sb.auth.getSession()).data.session?.access_token : null);
export const withProvider = async (provider) => result(await sb.auth.signInWithOAuth({ provider, options: { redirectTo: home() } }));
export async function logIn(email, password) {
  const r = await sb.auth.signInWithPassword({ email, password });
  if (r.error) return result(r);
  await enter(r.data.user);
}
// Returns { error } or { check: true } when the student has to confirm their email first.
export async function signUp(email, password) {
  if (EMAIL_DOMAINS.length && !EMAIL_DOMAINS.includes(email.split('@').at(-1).toLowerCase())) return { error: `Use a Google or Apple email address, such as one ending in @gmail.com or @icloud.com.${account.providers.includes('google') ? ' For a school Google account, use “Continue with Google”.' : ''}` };
  const r = await sb.auth.signUp({ email, password, options: { emailRedirectTo: home() } });
  if (r.error) return { error: result(r) };
  if (!r.data.session) return { check: true };
  await enter(r.data.user);
  return {};
}
export const sendReset = async (email) => result(await sb.auth.resetPasswordForEmail(email, { redirectTo: home() }));
export async function setPassword(password) { const e = result(await sb.auth.updateUser({ password })); if (!e) account.recovering = false; return e; }
export async function logOut() {
  const saved = await push(), id = account.user?.id;
  await sb.auth.signOut({ scope: 'local' });
  account.user = null; close(saved ? id : null);
  return saved;
}
export async function deleteAccount() {
  clearTimeout(timer); dirty = false;
  const e = result(await sb.rpc('delete_my_account'));
  if (e) return e;
  const id = account.user.id;
  await sb.auth.signOut({ scope: 'local' }).catch(() => {});
  account.user = null; close(id);
}
