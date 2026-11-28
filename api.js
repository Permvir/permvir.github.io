const C = window.COLORING;
const H = (tok) => { const h = { apikey: C.SUPABASE_KEY, 'Content-Type': 'application/json' }; if (tok) h.Authorization = 'Bearer ' + tok; return h; };
async function rest(path, opt = {}, tok) {
  const r = await fetch(C.SUPABASE_URL + '/rest/v1/' + path, { ...opt, headers: { ...H(tok), ...(opt.headers || {}) } });
  const t = await r.text(); let j = null; try { j = t ? JSON.parse(t) : null; } catch (e) { j = t; }
  if (!r.ok) { const e = new Error((j && j.message) || r.statusText); e.status = r.status; throw e; }
  return j;
}
const esc = (s) => String(s ?? '').replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const egp = (n) => (n == null ? '' : Number(n).toLocaleString('en-US', { maximumFractionDigits: 2 }) + (document.documentElement.lang === 'ar' || document.documentElement.dir === 'rtl' ? ' ج.م' : ' EGP'));
