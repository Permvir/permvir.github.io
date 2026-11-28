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
  const [orders, products, fees, couriers, inq, adm, customers] = await Promise.all([api('orders?select=*&order=created_at.desc'), api('products?select=*&order=sort'), api('shipping_fees?select=*&order=gov'), api('couriers?select=*&order=name'), api('inquiries?select=*&order=created_at.desc'), api('admins?select=email'), api('customers?select=*&order=created_at.desc')]);
  D = { orders, products, fees, couriers, inq, adm, customers };
}
async function render() {
  document.getElementById('out').hidden = !S; document.getElementById('who').textContent = S ? S.email : '';
  if (!S) return loginView();
  try { await loadAll(); } catch (e) { if (e.message === 'signin') return loginView(); return app.innerHTML = `<div class="note err">${esc(e.message)}</div>`; }
  if (!D.adm.length) { app.innerHTML = `<div class="note err">You are signed in as ${esc(S.email)}, but this email is not an admin of the store.</div>`; return; }
  const tabs = [['overview', 'Overview'], ['orders', 'Orders (' + D.orders.length + ')'], ['products', 'Products & stock'], ['shipping', 'Shipping'], ['couriers', 'Couriers'], ['customers', 'Customers (' + D.customers.length + ')'], ['messages', 'Messages (' + D.inq.length + ')']];
  app.innerHTML = `<div class="tabs">${tabs.map(([k, l]) => `<button class="chip ${tab === k ? 'on' : ''}" data-tab="${k}">${l}</button>`).join('')}</div><div id="pane"></div>`;
  app.querySelectorAll('[data-tab]').forEach(b => b.onclick = () => { tab = b.dataset.tab; render(); });
  ({ overview, orders, products, shipping, couriers, customers, messages })[tab]();
}
const pane = () => document.getElementById('pane');
const notify = (m, bad) => { const n = document.createElement('div'); n.className = 'note ' + (bad ? 'err' : 'ok'); n.style.cssText = 'position:fixed;bottom:14px;inset-inline-start:14px;z-index:99'; n.textContent = m; document.body.appendChild(n); setTimeout(() => n.remove(), 2500); };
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
  const draw = () => { const f = document.getElementById('of').value; document.getElementById('ob').innerHTML = D.orders.filter(o => !f || o.status === f).map(o => `<tr data-id="${o.id}"><td><b>${esc(o.number)}</b><br><span class="muted">${new Date(o.created_at).toLocaleString()}</span></td><td>${esc(o.customer.name)}<br><a href="https://wa.me/${esc(String(o.customer.phone).replace(/\D/g, '').replace(/^0/, '20'))}" target="_blank" rel="noopener">${esc(o.customer.phone)}</a><br><span class="muted">${esc(o.customer.gov || '')} ${esc(o.customer.address || '')}<br>${esc(o.payment || '')}</span></td><td>${(o.items || []).map(i => esc(i.name) + ' x' + i.qty).join('<br>')}</td><td>${egp(o.total)}<br><span class="muted">ship ${egp(o.shipping)}</span></td><td><select class="st">${opts(o.status, STAT)}</select></td><td><select class="co"><option></option>${opts(o.courier, D.couriers.map(c => c.name))}</select></td><td><input class="tr" value="${esc(o.tracking || '')}" placeholder="Tracking no."><br><input class="lp" value="${esc(o.last_point || '')}" placeholder="Last point (city)" style="margin-top:4px"></td><td><button class="btn sm sv">Save</button></td></tr>`).join('') || '<tr><td colspan=8 class="muted">No orders.</td></tr>'; };
  draw(); document.getElementById('of').onchange = draw;
  document.getElementById('ob').onclick = (e) => { const b = e.target.closest('.sv'); if (!b) return; const tr = b.closest('tr'), id = tr.dataset.id; const body = { status: tr.querySelector('.st').value, courier: tr.querySelector('.co').value || null, tracking: tr.querySelector('.tr').value.trim() || null, last_point: tr.querySelector('.lp').value.trim() || null };
    act(async () => { const old = D.orders.find(o => o.id === id); await api('orders?id=eq.' + id, { method: 'PATCH', body: JSON.stringify(body), headers: { Prefer: 'return=minimal' } });
      if (body.status === 'cancelled' && old.status !== 'cancelled') for (const i of old.items || []) { const p = D.products.find(x => x.id === i.id); if (p && p.stock != null) { p.stock += i.qty; await api('products?id=eq.' + i.id, { method: 'PATCH', body: JSON.stringify({ stock: p.stock }), headers: { Prefer: 'return=minimal' } }); } }
      Object.assign(old, body); }); };
  document.getElementById('csv').onclick = () => { const q = (v) => '"' + String(v ?? '').replace(/"/g, '""') + '"'; const rows = [['number', 'date', 'name', 'phone', 'gov', 'address', 'items', 'subtotal', 'shipping', 'total', 'payment', 'status', 'courier', 'tracking'].map(q).join(',')].concat(D.orders.map(o => [o.number, o.created_at, o.customer.name, o.customer.phone, o.customer.gov, o.customer.address, (o.items || []).map(i => i.name + ' x' + i.qty).join('; '), o.subtotal, o.shipping, o.total, o.payment, o.status, o.courier, o.tracking].map(q).join(',')));
    const a = document.createElement('a'); a.href = URL.createObjectURL(new Blob(['\ufeff' + rows.join('\n')], { type: 'text/csv' })); a.download = 'coloring-orders.csv'; a.click(); };
}
function products() {
  const num = (v) => v === '' ? null : +v;
  pane().innerHTML = `<p class="muted">Edit a row and press Save. Empty price = not for sale yet. Empty stock = unlimited (e-books).</p><div class="tw"><table><thead><tr><th>ID</th><th>Name</th><th>Price EGP</th><th>Old price</th><th>Cost</th><th>Stock</th><th>Active</th><th></th></tr></thead><tbody>${D.products.map(p => `<tr data-id="${esc(p.id)}" class="${p.stock != null && p.stock <= 5 ? 'low' : ''}"><td>${esc(p.id)}</td><td>${esc(p.name_en)}<br><span class="muted">${esc(p.format)} · ${esc(p.category)}</span></td><td><input class="pr" type="number" step="0.01" value="${p.price ?? ''}"></td><td><input class="op" type="number" step="0.01" value="${p.old_price ?? ''}"></td><td><input class="cs" type="number" step="0.01" value="${p.cost ?? ''}"></td><td><input class="sk" type="number" value="${p.stock ?? ''}"></td><td><input class="ac" type="checkbox" ${p.active ? 'checked' : ''} style="width:auto"></td><td><button class="btn sm sv">Save</button></td></tr>`).join('')}</tbody></table></div>
  <section class="box f"><h3>Add a product</h3><div class="row"><input id="n_id" placeholder="id (e.g. p20)" style="max-width:110px"><input id="n_name" placeholder="Name (English)"><input id="n_ar" placeholder="Name (Arabic)"><input id="n_cat" placeholder="Category"><select id="n_fmt" style="max-width:120px"><option>E-book</option><option>Print</option><option>Supplies</option></select><input id="n_pr" type="number" placeholder="Price" style="max-width:100px"><button class="btn sm" id="n_go">Add</button></div></section>`;
  pane().querySelector('tbody').onclick = (e) => { const b = e.target.closest('.sv'); if (!b) return; const tr = b.closest('tr'), id = tr.dataset.id; const body = { price: num(tr.querySelector('.pr').value), old_price: num(tr.querySelector('.op').value), cost: num(tr.querySelector('.cs').value), stock: num(tr.querySelector('.sk').value), active: tr.querySelector('.ac').checked };
    act(async () => { await api('products?id=eq.' + encodeURIComponent(id), { method: 'PATCH', body: JSON.stringify(body), headers: { Prefer: 'return=minimal' } }); Object.assign(D.products.find(p => p.id === id), body); tr.classList.toggle('low', body.stock != null && body.stock <= 5); }); };
  document.getElementById('n_go').onclick = () => act(async () => { const id = document.getElementById('n_id').value.trim(), name = document.getElementById('n_name').value.trim(), cat = document.getElementById('n_cat').value.trim(); if (!id || !name || !cat) throw new Error('id, name, category needed');
    await api('products', { method: 'POST', body: JSON.stringify({ id, name_en: name, name_ar: document.getElementById('n_ar').value.trim() || null, category: cat, format: document.getElementById('n_fmt').value, price: num(document.getElementById('n_pr').value), hue: '#f6d98a', sort: 100 }), headers: { Prefer: 'return=minimal' } }); render(); });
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
function messages() {
  pane().innerHTML = D.inq.map(m => `<div class="note" style="margin:8px 0"><b>${esc(m.name || 'Visitor')}</b> <span class="muted">${new Date(m.created_at).toLocaleString()}</span><p style="margin:4px 0">${esc(m.message)}</p><button class="btn ghost sm" data-d="${m.id}">Delete</button></div>`).join('') || '<p class="muted">No messages.</p>';
  pane().onclick = (e) => { const b = e.target.closest('[data-d]'); if (b) act(async () => { await api('inquiries?id=eq.' + b.dataset.d, { method: 'DELETE' }); render(); }); };
}
render();
