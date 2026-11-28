
// ---- bilingual (English / Arabic) layer: same language setting as the store ----
let lang = localStorage.getItem('col_lang') === 'ar' ? 'ar' : 'en';
const AR = {
 'Sign in': 'تسجيل الدخول', 'Email': 'البريد الإلكتروني', 'Password': 'كلمة المرور', 'Sign out': 'تسجيل الخروج', 'Admin': 'لوحة التحكم',
 'Invalid login credentials': 'البريد أو كلمة المرور غير صحيحة', 'Sign in failed': 'فشل تسجيل الدخول',
 'Book file': 'ملف الكتاب', 'Upload book file': 'رفع ملف الكتاب', 'Replace book file': 'استبدال ملف الكتاب', 'no file': 'لا يوجد ملف', 'Open': 'فتح', 'Remove file': 'إزالة الملف', 'Remove the book file from this product?': 'إزالة ملف الكتاب من هذا المنتج؟', 'Book file (PDF/EPUB)': 'ملف الكتاب (PDF/EPUB)', 'Overview': 'نظرة عامة', 'Products & stock': 'المنتجات والمخزون', 'Shipping': 'الشحن', 'Couriers': 'شركات الشحن',
 'New orders': 'طلبات جديدة', 'All orders': 'كل الطلبات', 'Paid revenue': 'الإيراد المدفوع', 'Profit (where cost is set)': 'الربح (حيث التكلفة محددة)',
 'Messages': 'الرسائل', 'Low stock (5 or less)': 'مخزون منخفض (5 أو أقل)', 'Nothing low.': 'لا شيء منخفض.', 'Price still missing': 'السعر غير محدد بعد', 'None.': 'لا يوجد.',
 'Export CSV': 'تصدير CSV', 'All statuses': 'كل الحالات', 'new': 'جديد', 'paid': 'مدفوع', 'packed': 'تم التجهيز', 'shipped': 'تم الشحن', 'delivered': 'تم التسليم', 'cancelled': 'ملغي',
 'Order': 'الطلب', 'Customer': 'العميل', 'Items': 'المنتجات', 'Total': 'الإجمالي', 'Status': 'الحالة', 'Courier': 'شركة الشحن', 'Tracking': 'التتبع', 'Tracking no.': 'رقم التتبع', 'Last point (city)': 'آخر نقطة (المدينة)',
 'Save': 'حفظ', 'Saved': 'تم الحفظ', 'No orders.': 'لا توجد طلبات.', 'Delete': 'حذف', 'Delete this product?': 'حذف هذا المنتج؟',
 'Edit a row and press Save. Empty price = not for sale yet. Empty stock = unlimited (e-books). To make an offer, type the old (higher) price in "Old price". Stock 0 = Coming soon (locked).': 'عدّل الصف ثم اضغط حفظ. السعر الفارغ = غير معروض للبيع بعد. المخزون الفارغ = غير محدود (الكتب الإلكترونية). لعمل عرض اكتب السعر القديم (الأعلى) في "السعر القديم". المخزون 0 = قريبًا (مقفل).',
 'ID': 'الرمز', 'Cover': 'الغلاف', 'Name': 'الاسم', 'Category': 'القسم', 'Price EGP': 'السعر (جنيه)', 'Old price (offer)': 'السعر القديم (عرض)', 'Cost': 'التكلفة', 'Stock': 'المخزون', 'Active': 'مفعّل',
 'Change image': 'تغيير الصورة', 'built-in': 'مضمّنة', 'Add a product': 'إضافة منتج', 'Add': 'إضافة', 'Cover image': 'صورة الغلاف',
 'Name (English)': 'الاسم (إنجليزي)', 'Name (Arabic)': 'الاسم (عربي)', 'Category (Arabic)': 'القسم (عربي)', 'Price': 'السعر', 'Old price (offer)': 'السعر القديم (عرض)',
 'id (optional, e.g. b30)': 'الرمز (اختياري، مثل b30)', 'Stock (0 = locked)': 'المخزون (0 = مقفل)', 'name and category needed': 'الاسم والقسم مطلوبان',
 'E-book': 'كتاب إلكتروني', 'Print': 'مطبوع', 'Supplies': 'أدوات',
 'Delivery fee per governorate (print and supplies). E-books ship free.': 'رسوم التوصيل لكل محافظة (المطبوع والأدوات). الكتب الإلكترونية بدون شحن.', 'Governorate': 'المحافظة', 'Fee EGP': 'الرسوم (جنيه)',
 'New courier': 'شركة شحن جديدة', 'Remove': 'إزالة',
 'Accounts created by visitors on the store (Supabase sign-ups).': 'حسابات أنشأها الزوار في المتجر.', 'Phone': 'الهاتف', 'Joined': 'تاريخ الانضمام', 'No accounts yet.': 'لا توجد حسابات بعد.',
 'No messages.': 'لا توجد رسائل.', 'Payments': 'الدفع', 'Receipt': 'الإيصال', 'Receiving details shown to the customer at checkout for each transfer method. An empty value shows "(to be added)" on the site.': 'بيانات التحويل اللي بتظهر للعميل عند كل طريقة دفع. القيمة الفاضية بتظهر "(هتضاف قريبًا)" في الموقع.', 'Visitor': 'زائر', 'Animals': 'حيوانات', 'Dinosaurs': 'ديناصورات', 'Vehicles': 'مركبات', 'Fantasy': 'خيال', 'Bundles': 'باقات', 'Coloring supplies': 'أدوات التلوين'
};
['Orders','Customers'].forEach(()=>0);
const PAT = [[/^Orders \((\d+)\)$/, 'الطلبات ($1)'], [/^Customers \((\d+)\)$/, 'العملاء ($1)'], [/^Messages \((\d+)\)$/, 'الرسائل ($1)'], [/^(.*): set a price in Products to make it buyable\.$/, '$1: حدّد سعرًا في المنتجات ليصبح قابلًا للشراء.'], [/^ship (.*)$/, 'الشحن $1'], [/^You are signed in as (.*), but this email is not an admin of the store\.$/, 'سجلت الدخول بـ $1 لكن هذا البريد ليس مسؤولًا عن المتجر.']];
function X(s) { if (lang !== 'ar' || s == null) return s; const m = String(s).match(/^(\s*)([\s\S]*?)(\s*)$/), core = m[2]; if (!core) return s;
  let out = AR[core]; if (out === undefined) { for (const [re, rp] of PAT) if (re.test(core)) { out = core.replace(re, rp); break; } }
  if (out === undefined && core.includes(' · ')) { const parts = core.split(' · ').map(x => AR[x] ?? x); if (parts.some((x, i) => x !== core.split(' · ')[i])) out = parts.join(' · '); }
  if (out === undefined && /\bEGP\b/.test(core)) out = core.replace(/\bEGP\b/g, 'ج.م');
  if (out === undefined && /\bx(\d+)\b/.test(core) && false) out = core;
  return out === undefined ? s : m[1] + out + m[3]; }
function xl(root) { if (lang !== 'ar') return; root = root || document.body;
  root.querySelectorAll('option').forEach(o => { if (!o.hasAttribute('value')) o.value = o.textContent; });
  const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); const ns = []; while (w.nextNode()) ns.push(w.currentNode);
  ns.forEach(n => { if (n.parentNode && /^(SCRIPT|STYLE|TEXTAREA)$/.test(n.parentNode.tagName)) return; const v = X(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; });
  root.querySelectorAll('[placeholder]').forEach(e => { const v = X(e.getAttribute('placeholder')); if (v !== e.getAttribute('placeholder')) e.setAttribute('placeholder', v); }); }
function setDir() { document.documentElement.lang = lang; document.documentElement.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.body.dir = lang === 'ar' ? 'rtl' : 'ltr'; document.title = lang === 'ar' ? 'لوحة تحكم كولورينج' : 'Coloring admin'; }
(function () { const out = document.getElementById('out'); const b = document.createElement('button'); b.className = 'btn ghost sm'; b.id = 'lang'; b.style.marginInline = '8px'; out.before(b);
  b.onclick = () => { lang = lang === 'ar' ? 'en' : 'ar'; localStorage.setItem('col_lang', lang); location.reload(); };
  b.textContent = lang === 'ar' ? 'English' : 'العربية'; setDir(); out.textContent = X('Sign out'); document.querySelector('.top b').textContent = X('Admin'); })();
const st = document.createElement('style'); st.textContent = '.th{width:46px;height:60px;object-fit:cover;border-radius:6px;border:1px solid #e5e5e5}td input[class]{min-width:90px}.up{display:inline-block;cursor:pointer;margin-top:4px}'; document.head.appendChild(st);
const app = document.getElementById('app');
let S = JSON.parse(localStorage.getItem('col_admin') || 'null'), tab = 'overview', D = {};
const STAT = ['new', 'paid', 'packed', 'shipped', 'delivered', 'cancelled'];
async function auth(path, body) {
  const r = await fetch(C.SUPABASE_URL + '/auth/v1/' + path, { method: 'POST', headers: { apikey: C.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json(); if (!r.ok) throw new Error(j.msg || j.error_description || j.message || 'Sign in failed'); return j;
}
function setS(j) { S = { access: j.access_token, refresh: j.refresh_token, email: j.user && j.user.email, exp: Date.now() + (j.expires_in || 3600) * 1000 - 60000 }; localStorage.setItem('col_admin', JSON.stringify(S)); }
async function tok() { if (!S) throw new Error('signin'); if (Date.now() > S.exp) { try { setS(await auth('token?grant_type=refresh_token', { refresh_token: S.refresh })); } catch (e) { signout(); throw e; } } return S.access; }
const api = async (p, o) => rest(p, o, await tok());
function signout() { S = null; localStorage.removeItem('col_admin'); render(); }
document.getElementById('out').onclick = signout;
function loginView(msg) {
  app.innerHTML = `<section class="box f" style="max-width:380px;margin:40px auto"><h2>Sign in</h2><label>Email</label><input id="e" type="email" autocomplete="username"><label>Password</label><input id="p" type="password" autocomplete="current-password"><div style="margin:8px 0">${msg ? `<div class="note err">${esc(msg)}</div>` : ''}</div><button class="btn" id="go">Sign in</button></section>`;
  const go = async () => { try { setS(await auth('token?grant_type=password', { email: document.getElementById('e').value.trim(), password: document.getElementById('p').value })); render(); } catch (e) { loginView(e.message); } };
  document.getElementById('go').onclick = go; document.getElementById('p').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}
async function loadAll() {
  const [orders, products, fees, couriers, inq, adm, customers, payset] = await Promise.all([api('orders?select=*&order=created_at.desc'), api('products?select=*&order=sort'), api('shipping_fees?select=*&order=gov'), api('couriers?select=*&order=name'), api('inquiries?select=*&order=created_at.desc'), api('admins?select=email'), api('customers?select=*&order=created_at.desc'), api('payment_settings?select=*&order=key')]);
  D = { orders, products, fees, couriers, inq, adm, customers, payset };
}
async function render() {
  document.getElementById('out').hidden = !S; document.getElementById('who').textContent = S ? S.email : ''; document.getElementById('out').textContent = X('Sign out');
  if (!S) return loginView();
  try { await loadAll(); } catch (e) { if (e.message === 'signin') return loginView(); return app.innerHTML = `<div class="note err">${esc(e.message)}</div>`; }
  if (!D.adm.length) { app.innerHTML = `<div class="note err">You are signed in as ${esc(S.email)}, but this email is not an admin of the store.</div>`; return; }
  const tabs = [['overview', 'Overview'], ['orders', 'Orders (' + D.orders.length + ')'], ['products', 'Products & stock'], ['shipping', 'Shipping'], ['couriers', 'Couriers'], ['customers', 'Customers (' + D.customers.length + ')'], ['messages', 'Messages (' + D.inq.length + ')'], ['payments', 'Payments']];
  app.innerHTML = `<div class="tabs">${tabs.map(([k, l]) => `<button class="chip ${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div><div id="pane"></div>`;
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
  ({ overview, orders, products, shipping, couriers, customers, messages, payments })[tab]();
}
const pane = () => document.getElementById('pane');
const notify = (m, bad) => { const n = document.createElement('div'); n.className = 'note ' + (bad ? 'err' : 'ok'); n.style.cssText = 'position:fixed;bottom:14px;inset-inline-start:14px;z-index:99'; n.textContent = X(m); document.body.appendChild(n); setTimeout(() => n.remove(), 2500); };
const act = async (fn) => { try { await fn(); notify('Saved'); } catch (e) { notify(e.message, true); } };
function overview() {
  const O = D.orders, live = O.filter(o => o.status !== 'cancelled'), rev = live.filter(o => ['paid', 'packed', 'shipped', 'delivered'].includes(o.status));
  const sum = (a) => a.reduce((x, o) => x + +o.total, 0);
  const cost = rev.reduce((x, o) => x + (o.items || []).reduce((y, i) => y + (+i.cost || 0) * i.qty, 0), 0);
  const low = D.products.filter(p => p.stock != null && p.stock <= 5 && p.active);
  pane().innerHTML = `<div class="stat"><div><b>${O.filter(o => o.status === 'new').length}</b>New orders</div><div><b>${O.length}</b>All orders</div><div><b>${egp(sum(rev))}</b>Paid revenue</div><div><b>${egp(sum(rev) - cost)}</b>Profit (where cost is set)</div><div><b>${D.inq.length}</b>Messages</div></div>
  <h3>Low stock (5 or less)</h3>${low.length ? `<ul>${low.map(p => `<li>${esc(p.name_en)}: <b>${p.stock}</b></li>`).join('')}</ul>` : '<p class="muted">Nothing low.</p>'}
  <h3>Price still missing</h3>${D.products.filter(p => p.price == null).map(p => `<p>${esc(p.name_en)}: set a price in Products to make it buyable.</p>`).join('') || '<p class="muted">None.</p>'}`;
}
function orders() {
  const opts = (v, a) => a.map(x => `<option ${x === v ? 'selected' : ''}>${esc(x)}</option>`).join('');
  pane().innerHTML = `<div class="row"><button class="btn ghost sm" id="csv">Export CSV</button><select id="of"><option value="">All statuses</option>${opts('', STAT)}</select></div><div class="tw"><table><thead><tr><th>Order</th><th>Customer</th><th>Items</th><th>Total</th><th>Status</th><th>Courier</th><th>Tracking</th><th></th></tr></thead><tbody id="ob"></tbody></table></div>`;
  const draw = () => { const f = document.getElementById('of').value; document.getElementById('ob').innerHTML = D.orders.filter(o => !f || o.status === f).map(o => `<tr data-id="${o.id}"><td><b>${esc(o.number)}</b><br><span class="muted">${new Date(o.created_at).toLocaleString()}</span></td><td>${esc(o.customer.name)}<br><a href="https://wa.me/${esc(String(o.customer.phone).replace(/\D/g, '').replace(/^0/, '20'))}" target="_blank" rel="noopener">${esc(o.customer.phone)}</a><br><span class="muted">${esc(o.customer.gov || '')} ${esc(o.customer.address || '').replace(/(https:\/\/www\.google\.com\/maps\?q=[0-9.,-]+)/, '<a target="_blank" rel="noopener" href="$1">Open in Google Maps</a>')}<br>${esc(o.payment || '')}${o.customer.sender_name ? '<br>Sender: ' + esc(o.customer.sender_name) + (o.customer.sender_account ? ' (' + esc(o.customer.sender_account) + ')' : '') : ''}${o.customer.receipt_path ? ' <button class="btn ghost sm rcv" data-p="' + esc(o.customer.receipt_path) + '">Receipt</button>' : ''}</span></td><td>${(o.items || []).map(i => esc(i.name) + (i.format ? ' [' + ({E:'E-book',P:'Print',S:'Supplies'}[i.format] || esc(i.format)) + ']' : '') + ' x' + i.qty).join('<br>')}</td><td>${egp(o.total)}<br><span class="muted">ship ${egp(o.shipping)}</span></td><td><select class="st">${opts(o.status, STAT)}</select></td><td><select class="co"><option></option>${opts(o.courier, D.couriers.map(c => c.name))}</select></td><td><input class="tr" value="${esc(o.tracking || '')}" placeholder="Tracking no."><br><input class="lp" value="${esc(o.last_point || '')}" placeholder="Last point (city)" style="margin-top:4px"></td><td><button class="btn sm sv">Save</button></td></tr>`).join('') || '<tr><td colspan=8 class="muted">No orders.</td></tr>'; };
  draw(); document.getElementById('of').onchange = draw;
  document.getElementById('ob').onclick = (e) => { const rcv = e.target.closest('.rcv'); if (rcv) { act(async () => { const rr = await fetch(C.SUPABASE_URL + '/storage/v1/object/sign/receipts/' + rcv.dataset.p, { method: 'POST', headers: { apikey: C.SUPABASE_KEY, Authorization: 'Bearer ' + await tok(), 'Content-Type': 'application/json' }, body: JSON.stringify({ expiresIn: 300 }) }); const jj = await rr.json(); if (jj.signedURL) window.open(C.SUPABASE_URL + '/storage/v1' + jj.signedURL, '_blank'); else throw new Error(jj.message || 'Could not open'); }); return; } const b = e.target.closest('.sv'); if (!b) return; const tr = b.closest('tr'), id = tr.dataset.id; const body = { status: tr.querySelector('.st').value, courier: tr.querySelector('.co').value || null, tracking: tr.querySelector('.tr').value.trim() || null, last_point: tr.querySelector('.lp').value.trim() || null };
    act(async () => { const old = D.orders.find(o => o.id === id); await api('orders?id=eq.' + id, { method: 'PATCH', body: JSON.stringify(body), headers: { Prefer: 'return=minimal' } });
      if (body.status === 'cancelled' && old.status !== 'cancelled') for (const i of old.items || []) { const p = D.products.find(x => x.id === i.id); if (p && p.stock != null) { p.stock += i.qty; await api('products?id=eq.' + i.id, { method: 'PATCH', body: JSON.stringify({ stock: p.stock }), headers: { Prefer: 'return=minimal' } }); } }
      Object.assign(old, body); }); };
  document.getElementById('csv').onclick = () => { const q = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"'; const rows = [['number', 'date', 'name', 'phone', 'gov', 'address', 'items', 'subtotal', 'shipping', 'total', 'payment', 'status', 'courier', 'tracking'].map(q).join(',')].concat(D.orders.map(o => [o.number, o.created_at, o.customer.name, o.customer.phone, o.customer.gov, o.customer.address, (o.items || []).map(i => i.name + ' x' + i.qty).join('; '), o.subtotal, o.shipping, o.total, o.payment, o.status, o.courier, o.tracking].map(q).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.join('\n')], { type: 'text/csv' })); a.download = 'coloring-orders.csv'; a.click(); };
}
const bkName = (p) => String(p.ebook_path || '').replace(/^[^/]*\//, '').replace(/^[a-z0-9]+-/i, '');
const bkHtml = (p) => `<span class="muted bn">${p.ebook_path ? esc(bkName(p)) : 'no file'}</span><br>${p.ebook_path ? '<button class="btn ghost sm bo">Open</button> <button class="btn ghost sm br">Remove file</button><br>' : ''}<label class="btn ghost sm up">${p.ebook_path ? 'Replace book file' : 'Upload book file'}<input class="bk" type="file" accept=".pdf,.epub,.zip,application/pdf,application/epub+zip" hidden></label>`;
async function uploadBook(file, id) {
  const safe = file.name.replace(/[^a-z0-9._-]/gi, '_').slice(-60), path = String(id).replace(/[^a-z0-9_-]/gi, '') + '/' + Date.now().toString(36) + '-' + safe;
  const token = await tok(), b64 = (x) => btoa(unescape(encodeURIComponent(x)));
  const base = C.SUPABASE_URL + '/storage/v1/upload/resumable', H = { apikey: C.SUPABASE_KEY, Authorization: 'Bearer ' + token, 'Tus-Resumable': '1.0.0' };
  const ct = file.type || 'application/octet-stream';
  const c = await fetch(base, { method: 'POST', headers: { ...H, 'Upload-Length': String(file.size), 'Upload-Metadata': 'bucketName ' + b64('ebooks') + ',objectName ' + b64(path) + ',contentType ' + b64(ct) + ',cacheControl ' + b64('3600') } });
  if (!c.ok) { let m = 'Upload failed (' + c.status + ')'; try { m = (await c.json()).message || m; } catch (e) { } throw new Error(m); }
  let loc = c.headers.get('Location'); if (!loc) throw new Error('Upload failed (no upload URL)'); if (loc.startsWith('/')) loc = C.SUPABASE_URL + loc;
  const CH = 6 * 1024 * 1024; let off = 0;
  while (off < file.size) {
    const end = Math.min(off + CH, file.size); let ok = false, last = 0;
    for (let k = 0; k < 4 && !ok; k++) {
      const r = await fetch(loc, { method: 'PATCH', headers: { ...H, 'Content-Type': 'application/offset+octet-stream', 'Upload-Offset': String(off) }, body: file.slice(off, end) });
      if (r.ok) ok = true; else { last = r.status; await new Promise(z => setTimeout(z, 1500 * (k + 1))); const h = await fetch(loc, { method: 'HEAD', headers: H }); const o = parseInt(h.headers.get('Upload-Offset') || '-1'); if (o >= end) ok = true; }
    }
    if (!ok) throw new Error('Upload failed at ' + Math.round(off / 1048576) + ' MB (' + last + ')');
    off = end; if (window.__upProg) window.__upProg(Math.round(off * 100 / file.size));
  }
  return path;
}
async function openBook(path) {
  const r = await fetch(C.SUPABASE_URL + '/storage/v1/object/sign/ebooks/' + path, { method: 'POST', headers: { apikey: C.SUPABASE_KEY, Authorization: 'Bearer ' + await tok(), 'Content-Type': 'application/json' }, body: JSON.stringify({ expiresIn: 300 }) });
  const j = await r.json(); if (!r.ok || !j.signedURL) throw new Error(j.message || 'Could not open file');
  window.open(C.SUPABASE_URL + '/storage/v1' + j.signedURL, '_blank');
}
function products() {
  const num = (v) => v === '' ? null : +v;
  const thumb = (p) => /^https?:/.test(p.image_url || '') ? `<img class="th" src="${esc(p.image_url)}" alt="">` : (p.image_url ? '<span class="muted">built-in</span>' : '<span class="muted">-</span>');
  pane().innerHTML = `<p class="muted">Edit a row and press Save. Empty price = not for sale yet. Empty stock = unlimited (e-books). To make an offer, type the old (higher) price in "Old price". Stock 0 = Coming soon (locked).</p><div class="tw"><table><thead><tr><th>ID</th><th>Cover</th><th>Name</th><th>Category</th><th>Price EGP</th><th>Old price (offer)</th><th>Cost</th><th>Stock</th><th>Book file</th><th>Active</th><th></th></tr></thead><tbody>${D.products.map(p => `<tr data-id="${esc(p.id)}" class="${p.stock != null && p.stock <= 5 ? 'low' : ''}"><td>${esc(p.id)}<br><span class="muted">${esc(p.format)}</span></td><td class="cv">${thumb(p)}<br><label class="btn ghost sm up">Change image<input class="im" type="file" accept="image/*" hidden></label></td><td><input class="ne" value="${esc(p.name_en)}" placeholder="Name (English)"><br><input class="na" dir="rtl" value="${esc(p.name_ar || '')}" placeholder="Name (Arabic)" style="margin-top:4px"></td><td><input class="ce" value="${esc(p.category)}" placeholder="Category"><br><input class="ca" dir="rtl" value="${esc(p.category_ar || '')}" placeholder="Category (Arabic)" style="margin-top:4px"></td><td><input class="pr" type="number" step="0.01" value="${p.price ?? ''}"></td><td><input class="op" type="number" step="0.01" value="${p.old_price ?? ''}"></td><td><input class="cs" type="number" step="0.01" value="${p.cost ?? ''}"></td><td><input class="sk" type="number" value="${p.stock ?? ''}"></td><td class="bkc">${bkHtml(p)}</td><td><input class="ac" type="checkbox" ${p.active ? 'checked' : ''} style="width:auto"></td><td><button class="btn sm sv">Save</button><br><button class="btn ghost sm dl" style="margin-top:4px">Delete</button></td></tr>`).join('')}</tbody></table></div>
  <section class="box f"><h3>Add a product</h3><div class="row"><input id="n_id" placeholder="id (optional, e.g. b30)" style="max-width:150px"><input id="n_name" placeholder="Name (English)"><input id="n_ar" dir="rtl" placeholder="Name (Arabic)"><input id="n_cat" placeholder="Category"><input id="n_catar" dir="rtl" placeholder="Category (Arabic)"><select id="n_fmt" style="max-width:120px"><option>E-book</option><option>Print</option><option>Supplies</option></select><input id="n_pr" type="number" placeholder="Price" style="max-width:100px"><input id="n_op" type="number" placeholder="Old price (offer)" style="max-width:130px"><input id="n_sk" type="number" placeholder="Stock (0 = locked)" style="max-width:140px"><label class="btn ghost sm">Cover image<input id="n_im" type="file" accept="image/*" hidden></label><span id="n_fn" class="muted"></span><label class="btn ghost sm">Book file (PDF/EPUB)<input id="n_bk" type="file" accept=".pdf,.epub,.zip,application/pdf,application/epub+zip" hidden></label><span id="n_bn" class="muted"></span><button class="btn sm" id="n_go">Add</button></div></section>`;
  document.getElementById('n_bk').onchange = (e) => { document.getElementById('n_bn').textContent = e.target.files[0] ? e.target.files[0].name : ''; };
  document.getElementById('n_im').onchange = (e) => { document.getElementById('n_fn').textContent = e.target.files[0] ? e.target.files[0].name : ''; };
  pane().querySelector('tbody').onchange = (e) => { const bk = e.target.closest('.bk'); if (bk) { if (!bk.files[0]) return; const tr = bk.closest('tr'), id = tr.dataset.id, file = bk.files[0]; act(async () => { const path = await uploadBook(file, id); await api('products?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ ebook_path: path }), headers: { Prefer: 'return=minimal' } }); D.products.find(p => p.id === id).ebook_path = path; tr.querySelector('.bkc').innerHTML = bkHtml(D.products.find(p => p.id === id)); xl(tr); }); return; } const f = e.target.closest('.im'); if (!f || !f.files[0]) return; const tr = f.closest('tr'), id = tr.dataset.id; act(async () => { const url = await uploadImg(f.files[0], id); await api('products?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ image_url: url }), headers: { Prefer: 'return=minimal' } }); D.products.find(p => p.id === id).image_url = url; tr.querySelector('.cv').firstChild.outerHTML = `<img class="th" src="${esc(url)}" alt="">`; }); };
  pane().querySelector('tbody').onclick = (e) => { const tr = e.target.closest('tr'); if (!tr) return; const id = tr.dataset.id;
    if (e.target.closest('.bo')) { const pp = D.products.find(p => p.id === id); act(async () => { await openBook(pp.ebook_path); }); return; }
    if (e.target.closest('.br')) { if (!confirm(X('Remove the book file from this product?') + ' ' + id)) return; act(async () => { await api('products?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify({ ebook_path: null }), headers: { Prefer: 'return=minimal' } }); const pp = D.products.find(p => p.id === id); pp.ebook_path = null; tr.querySelector('.bkc').innerHTML = bkHtml(pp); xl(tr); }); return; }
    if (e.target.closest('.dl')) { if (!confirm(X('Delete this product?') + ' ' + id)) return; act(async () => { await api('products?id=eq.' + encodeURIComponent(id), { method: 'DELETE' }); render(); }); return; }
    const b = e.target.closest('.sv'); if (!b) return; const body = { name_en: tr.querySelector('.ne').value.trim(), name_ar: tr.querySelector('.na').value.trim() || null, category: tr.querySelector('.ce').value.trim(), category_ar: tr.querySelector('.ca').value.trim() || null, price: num(tr.querySelector('.pr').value), old_price: num(tr.querySelector('.op').value), cost: num(tr.querySelector('.cs').value), stock: num(tr.querySelector('.sk').value), active: tr.querySelector('.ac').checked };
    act(async () => { if (!body.name_en || !body.category) throw new Error('name and category needed'); await api('products?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify(body), headers: { Prefer: 'return=minimal' } }); Object.assign(D.products.find(p => p.id === id), body); tr.classList.toggle('low', body.stock != null && body.stock <= 5); }); };
  document.getElementById('n_go').onclick = () => act(async () => { const v = (i) => document.getElementById(i).value.trim(); const name = v('n_name'), cat = v('n_cat'); if (!name || !cat) throw new Error('name and category needed'); const id = v('n_id') || ('n' + Date.now().toString(36)); const file = document.getElementById('n_im').files[0];
    const url = file ? await uploadImg(file, id) : null; const sk = v('n_sk'); const bf = document.getElementById('n_bk').files[0]; const bpath = bf ? await uploadBook(bf, id) : null;
    await api('products', { method: 'POST', body: JSON.stringify({ id, name_en: name, name_ar: v('n_ar') || null, category: cat, category_ar: v('n_catar') || null, format: v('n_fmt'), price: num(v('n_pr')), old_price: num(v('n_op')), stock: sk === '' ? 0 : +sk, image_url: url, ebook_path: bpath, hue: '#f6d98a', sort: 200 + D.products.length, active: true }), headers: { Prefer: 'return=minimal' } }); render(); });
}
async function uploadImg(file, id) {
  const bmp = await createImageBitmap(file); const w = 600, h = Math.round(bmp.height * w / bmp.width); const c = document.createElement('canvas'); c.width = Math.min(w, bmp.width); c.height = Math.round(bmp.height * c.width / bmp.width); c.getContext('2d').drawImage(bmp, 0, 0, c.width, c.height);
  const blob = await new Promise(r => c.toBlob(r, 'image/jpeg', 0.82)); const name = String(id).replace(/[^a-z0-9_-]/gi, '') + '-' + Date.now().toString(36) + '.jpg';
  const r = await fetch(C.SUPABASE_URL + '/storage/v1/object/covers/' + name, { method: 'POST', headers: { apikey: C.SUPABASE_KEY, Authorization: 'Bearer ' + await tok(), 'Content-Type': 'image/jpeg' }, body: blob });
  if (!r.ok) { let m = 'Upload failed'; try { m = (await r.json()).message || m; } catch (e) { } throw new Error(m); }
  return C.SUPABASE_URL + '/storage/v1/object/public/covers/' + name;
}
function shipping() {
  pane().innerHTML = `<p class="muted">Delivery fee per governorate (print and supplies). E-books ship free.</p><div class="tw"><table><thead><tr><th>Governorate</th><th>Fee EGP</th><th></th></tr></thead><tbody>${D.fees.map(f => `<tr data-g="${esc(f.gov)}"><td>${esc(f.gov)}</td><td><input type="number" value="${f.fee}"></td><td><button class="btn sm sv">Save</button></td></tr>`).join('')}</tbody></table></div>`;
  pane().querySelector('tbody').onclick = (e) => { const b = e.target.closest('.sv'); if (!b) return; const tr = b.closest('tr'); act(() => api('shipping_fees?gov=eq.' + encodeURIComponent(tr.dataset.g), { method: 'PATCH', body: JSON.stringify({ fee: +tr.querySelector('input').value }), headers: { Prefer: 'return=minimal' } })); };
}
function couriers() {
  pane().innerHTML = `<ul>${D.couriers.map(c => `<li>${esc(c.name)} <button class="btn ghost sm" data-d="${esc(c.name)}">Remove</button></li>`).join('')}</ul><div class="row f"><input id="cn" placeholder="New courier" style="max-width:220px"><button class="btn sm" id="ca">Add</button></div>`;
  document.getElementById('ca').onclick = () => act(async () => { const n = document.getElementById('cn').value.trim(); if (!n) return; await api('couriers', { method: 'POST', body: JSON.stringify({ name: n }), headers: { Prefer: 'return=minimal' } }); render(); });
  pane().onclick = (e) => { const b = e.target.closest('[data-d]'); if (b) act(async () => { await api('couriers?name=eq.' + encodeURIComponent(b.dataset.d), { method: 'DELETE' }); render(); }); };
}
function customers() {
  pane().innerHTML = `<p class="muted">Accounts created by visitors on the store (Supabase sign-ups).</p><div class="tw"><table><thead><tr><th>Name</th><th>Email</th><th>Phone</th><th>Joined</th></tr></thead><tbody>${D.customers.map(c => `<tr><td>${esc(c.name || '')}</td><td>${esc(c.email || '')}</td><td>${esc(c.phone || '')}</td><td>${new Date(c.created_at).toLocaleString()}</td></tr>`).join('') || '<tr><td colspan=4 class="muted">No accounts yet.</td></tr>'}</tbody></table></div>`;
}
function payments() {
  pane().innerHTML = '<p class="muted">Receiving details shown to the customer at checkout for each transfer method. An empty value shows "(to be added)" on the site.</p>' + (D.payset || []).map(m => `<div class="note" style="margin:8px 0" data-k="${esc(m.key)}"><b>${esc(m.key)}</b>${(m.fields || []).map((f, i) => `<div class="row" style="margin-top:6px;gap:8px"><span style="min-width:170px">${esc(f.en)} / ${esc(f.ar)}</span><input data-i="${i}" value="${esc(f.value || '')}" style="flex:1"></div>`).join('')}<div style="margin-top:6px"><button class="btn sm sv">Save</button></div></div>`).join('');
  pane().onclick = (e) => { const b = e.target.closest('.sv'); if (!b) return; const box = b.closest('[data-k]'), k = box.dataset.k, m = D.payset.find(x => x.key === k); box.querySelectorAll('input[data-i]').forEach(inp => { m.fields[+inp.dataset.i].value = inp.value.trim(); }); act(() => api('payment_settings?key=eq.' + encodeURIComponent(k), { method: 'PATCH', body: JSON.stringify({ fields: m.fields, updated_at: new Date().toISOString() }), headers: { Prefer: 'return=minimal' } })); };
}
function messages() {
  pane().innerHTML = D.inq.map(m => `<div class="note" style="margin:8px 0"><b>${esc(m.name || 'Visitor')}</b> <span class="muted">${new Date(m.created_at).toLocaleString()}</span><p style="margin:4px 0">${esc(m.message)}</p><button class="btn ghost sm" data-d="${m.id}">Delete</button></div>`).join('') || '<p class="muted">No messages.</p>';
  pane().onclick = (e) => { const b = e.target.closest('[data-d]'); if (b) act(async () => { await api('inquiries?id=eq.' + b.dataset.d, { method: 'DELETE' }); render(); }); };
}
const _render = render; render = async function () { await _render(); xl(app); };
const _lv = loginView; loginView = function (m) { _lv(m); xl(app); };
render();
