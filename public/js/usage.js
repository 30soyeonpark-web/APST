// How many AI requests are left today. The server decides; this only shows it.
import { account } from './auth.js';

export const usage = { left: null, limit: 0 };
const KEY = 'apst.used', today = () => new Date().toISOString().slice(0, 10);
const mine = () => { try { const x = JSON.parse(localStorage.getItem(KEY)); return x?.day === today() ? x.n : 0; } catch { return 0; } };

// Without accounts the server's count can restart early, so this browser also keeps its own.
export function told({ left, limit } = {}, spent = false) {
  if (!Number.isInteger(limit)) return;
  if (spent && !account.on) try { localStorage.setItem(KEY, JSON.stringify({ day: today(), n: mine() + 1 })); } catch { /* the server's count is enough */ }
  usage.limit = limit;
  usage.left = Number.isInteger(left) ? Math.max(0, account.on ? left : Math.min(left, limit - mine())) : null;
}
// The day ends at midnight UTC. Show that in the student's own time.
export const resets = () => { const d = new Date(); return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate() + 1)).toLocaleTimeString([], { hour: 'numeric', minute: '2-digit' }); };
