const imgSrc = (u) => { const n = String(u).replace(/^img\//, ''); return esc((window.IMGS && IMGS[n]) || n); };
const T = {
 en:{hero1:'Coloring books that kids love',hero2:'E-books, printed books and supplies. Order here, pay by transfer, confirm on WhatsApp.',shopnow:'Shop now',search:'Search books and supplies',all:'All',s_feat:'Featured',s_pa:'Price: low to high',s_pd:'Price: high to low',s_az:'Name A to Z',f_all:'All formats',maxp:'Price range',mapbtn:'Pick delivery location on map',maphint:'Tap the map to place the pin, or use my location.',mymap:'Use my location',maploc:'Location pinned',maploading:'Loading the map...',st_left:'Left the store',st_courier:'Handed to the shipping company',st_eta:'Arriving within',mapfail:'The map could not load right now. Please type your full address instead.',items:'items',cart:'Cart',empty:'Your cart is empty.',add:'Add to cart',soon:'Price coming soon',out:'Out of stock',inside:'Look inside',close:'Close',ebook:'E-book',print:'Print',supplies:'Supplies',checkout:'Checkout',sub:'Subtotal',ship:'Shipping',total:'Total',name:'Full name',phone:'Phone (WhatsApp)',gov:'Governorate',addr:'Address',pay:'Payment method',place:'Place order',remove:'Remove',trk:'Track your order',trkgo:'Track',ordno:'Order number (COL-...)',how:'How it works',h1:'Pick your books and place the order.',h2:'Pay by transfer (InstaPay, Vodafone Cash, Orange Cash, e& Cash or bank). We send the transfer details on WhatsApp.',h3:'Send the receipt on WhatsApp. We confirm and deliver (E-books are sent on WhatsApp).',nocard:'There is no card payment on this site.',contact:'Contact us',send:'Send',yourname:'Your name',msg:'Your message',foot:'Prices in EGP',sent:'Sent. Thank you!',done:'Order placed',donemsg:'Your order number is',wa:'Send the order on WhatsApp',paynote:'Next: pay by transfer and send the receipt on WhatsApp. We will confirm.',cod:'Cash on delivery (print books only)',other:'Transfer (details sent on WhatsApp)',ebookonly:'E-books are delivered on WhatsApp, no shipping.',age:'Age',pages:'pages',status:{new:'Received',paid:'Paid',packed:'Packed',shipped:'Shipped',delivered:'Delivered',cancelled:'Cancelled'},notfound:'Order not found. Check the number and phone.',req:'Please fill name, phone and address.',lowstock:'Few left',wayspay:'Ways to pay',psteps:'Payment steps',ps2:'Send the receipt on WhatsApp with your order number.',ps3:'We confirm and send your e-book on WhatsApp.'},
 ar:{hero1:'كتب تلوين يحبها الأطفال',hero2:'كتب إلكترونية ومطبوعة وأدوات تلوين. اطلب من هنا وادفع بالتحويل وأكّد على واتساب.',shopnow:'تسوّق الآن',search:'ابحث عن كتب وأدوات',all:'الكل',s_feat:'المميز',s_pa:'السعر: من الأقل',s_pd:'السعر: من الأعلى',s_az:'الاسم',f_all:'كل الأنواع',maxp:'نطاق السعر',mapbtn:'حدد موقع التوصيل على الخريطة',maphint:'اضغط على الخريطة لوضع الدبوس أو استخدم موقعي.',mymap:'استخدم موقعي',maploc:'تم تحديد الموقع',maploading:'جاري تحميل الخريطة...',st_left:'غادر المخزن',st_courier:'اتسلّم لشركة الشحن',st_eta:'هيوصل خلال',mapfail:'تعذر تحميل الخريطة الآن. من فضلك اكتب عنوانك بالكامل بدلًا منها.',items:'منتج',cart:'السلة',empty:'السلة فاضية.',add:'أضف للسلة',soon:'السعر قريباً',out:'نفد المخزون',inside:'تصفّح الكتاب',close:'إغلاق',ebook:'كتاب إلكتروني',print:'مطبوع',supplies:'أدوات',checkout:'إتمام الطلب',sub:'المجموع',ship:'الشحن',total:'الإجمالي',name:'الاسم بالكامل',phone:'الهاتف (واتساب)',gov:'المحافظة',addr:'العنوان',pay:'طريقة الدفع',place:'تأكيد الطلب',remove:'حذف',trk:'تتبع طلبك',trkgo:'تتبع',ordno:'رقم الطلب (COL-...)',how:'إزاي بتطلب',h1:'اختار كتبك وأكمل الطلب.',h2:'ادفع بالتحويل (إنستاباي، فودافون كاش، أورنج كاش، اتصالات كاش أو بنك). هنبعتلك بيانات التحويل على واتساب.',h3:'ابعت الإيصال على واتساب. نؤكد ونوصّل (الكتب الإلكترونية بتتبعت على واتساب).',nocard:'لا يوجد دفع بالبطاقة في الموقع.',contact:'تواصل معنا',send:'إرسال',yourname:'اسمك',msg:'رسالتك',foot:'الأسعار بالجنيه المصري',sent:'تم الإرسال. شكراً!',done:'تم استلام الطلب',donemsg:'رقم طلبك',wa:'أرسل الطلب على واتساب',paynote:'الخطوة الجاية: حوّل المبلغ وابعت الإيصال على واتساب وهنأكد.',cod:'الدفع عند الاستلام (للمطبوع فقط)',other:'تحويل (البيانات على واتساب)',ebookonly:'الكتب الإلكترونية بتتبعت على واتساب، بدون شحن.',age:'السن',pages:'صفحة',status:{new:'تم الاستلام',paid:'تم الدفع',packed:'جاري التجهيز',shipped:'تم الشحن',delivered:'تم التسليم',cancelled:'ملغي'},notfound:'الطلب غير موجود. راجع الرقم والهاتف.',req:'من فضلك اكتب الاسم والهاتف والعنوان.',lowstock:'كمية قليلة',wayspay:'طرق الدفع',psteps:'خطوات الدفع',ps2:'ابعت الإيصال على واتساب مع رقم طلبك.',ps3:'هنأكد ونبعتلك كتابك الإلكتروني على واتساب.'}};
const PAY = [['instapay','InstaPay','إنستاباي'],['vodafone','Vodafone Cash','فودافون كاش'],['orange','Orange Cash','أورنج كاش'],['etisalat','e& Cash','اتصالات كاش'],['fawry','Fawry','فوري'],['bank','Bank transfer','تحويل بنكي'],['cod','COD','الدفع عند الاستلام']];
const PAYINFO = { instapay: ['Transfer to our InstaPay handle (to be added here). We confirm every transfer on WhatsApp.', 'حوّل على عنوان إنستاباي الخاص بنا (سيتم إضافته هنا). نؤكد كل تحويل على واتساب.'], vodafone: ['Transfer to our Vodafone Cash wallet number (to be added here), then send the receipt on WhatsApp.', 'حوّل على رقم محفظة فودافون كاش الخاصة بنا (سيتم إضافته هنا)، ثم ابعت الإيصال على واتساب.'], orange: ['Transfer to our Orange Cash wallet number (to be added here), then send the receipt on WhatsApp.', 'حوّل على رقم محفظة أورنج كاش الخاصة بنا (سيتم إضافته هنا)، ثم ابعت الإيصال على واتساب.'], etisalat: ['Transfer to our e& Cash wallet number (to be added here), then send the receipt on WhatsApp.', 'حوّل على رقم محفظة اتصالات كاش الخاصة بنا (سيتم إضافته هنا)، ثم ابعت الإيصال على واتساب.'], fawry: ['Pay at any Fawry point with our merchant code (to be added here), or with the Fawry app.', 'ادفع من أي منفذ فوري بكود التاجر الخاص بنا (سيتم إضافته هنا)، أو من تطبيق فوري.'], bank: ['Bank transfer to our account (bank, account number and IBAN to be added here).', 'تحويل بنكي على حسابنا (اسم البنك ورقم الحساب والآيبان سيتم إضافتهم هنا).'], cod: ['Pay the courier in cash when your printed order arrives.', 'ادفع كاش للمندوب عند استلام طلبك المطبوع.'] };
let PAYSET = {};
let lang = ['en', 'ar'].includes(localStorage.getItem('col_lang')) ? localStorage.getItem('col_lang') : 'en', prods = [], fees = [], cat = '', cart = JSON.parse(localStorage.getItem('col_cart') || '{}');
const t = (k) => (T[lang][k] ?? T.en[k] ?? k), ar = () => lang === 'ar';
const $ = (s) => document.querySelector(s), layer = $('#layer');
const pname = (p) => (ar() && p.name_ar) || p.name_en, pcat = (p) => (ar() && p.category_ar) || p.category, pdet = (p) => (ar() && p.detail_ar) || p.detail_en || '';
const ageT = (a) => ar() ? String(a).replace(/Ages (\d+) to (\d+)/,'من $1 إلى $2 سنوات').replace(/Any age/i,'كل الأعمار') : a;
function toast(m) { let e = document.getElementById('toast'); if (!e) { e = document.createElement('div'); e.id = 'toast'; e.setAttribute('role', 'status'); document.body.appendChild(e); } e.textContent = m; e.className = 'on'; clearTimeout(toast.t); toast.t = setTimeout(() => e.className = '', 2800); }
const DELIVERY_TIME = { en: 'X days', ar: 'X أيام' };
function stagesHtml(status) {
  const d1 = ['packed', 'shipped', 'delivered'].includes(status), d2 = ['shipped', 'delivered'].includes(status), d3 = status === 'delivered';
  const row = (label, on) => `<div class="row" style="gap:8px;margin:3px 0"><b style="color:${on ? '#2e9e4f' : '#bbb'}">${on ? '✔' : '○'}</b><span>${label}</span></div>`;
  return '<div style="margin:8px 0">' + row(t('st_left'), d1) + row(t('st_courier'), d2) + (d3 ? row(t('status')[status], true) : row(t('st_eta') + ' ' + (ar() ? DELIVERY_TIME.ar : DELIVERY_TIME.en), false)) + '</div>';
}
const fmtLabel = (f) => t(f === 'E-book' ? 'ebook' : f === 'Print' ? 'print' : 'supplies');
const saveCart = () => localStorage.setItem('col_cart', JSON.stringify(cart));
function applyLang() {
  renderAcct();
  document.documentElement.lang = lang; document.body.dir = ar() ? 'rtl' : 'ltr'; $('#lang').textContent = ar() ? 'English' : 'العربية';
  document.querySelectorAll('[data-t]').forEach(e => e.textContent = t(e.dataset.t));
  document.querySelectorAll('[data-ph]').forEach(e => e.placeholder = t(e.dataset.ph));
  $('#cwa').href = wa('Hello Coloring, I have a question.'); renderAll();
}
const wa = (txt) => `https://wa.me/${COLORING.WHATSAPP}?text=${encodeURIComponent(txt)}`;
function cover(p, big) {
  const img = p.image_url ? `<img src="${imgSrc(p.image_url)}" alt="${esc(p.name_en)}" loading="lazy">` : `<div class="ph" style="--c:${esc(p.hue || '#3aa17e')}"><i class="bunt"></i><div class="fr"><b>${esc(pname(p))}</b><small>${esc(pcat(p))}</small></div><em>${esc(fmtLabel(p.format))}</em></div>`;
  return `<div class="cover ${p.id === 'p1' ? 'book' : ''}" style="background:${esc(p.hue || '#eee')}33" data-open="${esc(p.id)}">${img}<span class="tag">${esc(fmtLabel(p.format))}</span>${p.old_price && p.price ? `<span class="sale">-${Math.round(100 - p.price / p.old_price * 100)}%</span>` : ''}</div>`;
}
function priceHtml(p) { return p.price == null ? `<span class="muted">${t('soon')}</span>` : `<span class="price">${egp(p.price)}${p.old_price ? `<s>${egp(p.old_price)}</s>` : ''}</span>`; }
function renderCats() {
  const cs = [...new Set(prods.map(p => p.category))];
  $('#cats').innerHTML = `<button class="chip ${cat === '' ? 'on' : ''}" data-cat="">${t('all')}</button><button class="chip offers ${cat === '__offers' ? 'on' : ''}" data-cat="__offers">${ar() ? 'عروض' : 'Offers'}</button>` + cs.map(c => { const p = prods.find(x => x.category === c); return `<button class="chip ${cat === c ? 'on' : ''}" data-cat="${esc(c)}">${esc(ar() ? p.category_ar || c : c)}</button>`; }).join('');
}
const PR = { lo: 0, hi: 0, done: false };
function initPR() { if (PR.done || !prods.length) return; const v = prods.filter(p => p.price != null).map(p => +p.price); if (!v.length) return; PR.lo = Math.floor(Math.min(...v) / 10) * 10; PR.hi = Math.ceil(Math.max(...v) / 10) * 10; ['pmin', 'pmax'].forEach(i => { const e = $('#' + i); e.min = PR.lo; e.max = PR.hi; e.step = 10; }); $('#pmin').value = PR.lo; $('#pmax').value = PR.hi; PR.done = true; }
function renderGrid() {
  const q = $('#q').value.trim().toLowerCase(), f = $('#fmt').value, s = $('#sort').value; initPR(); const lo = +$('#pmin').value, hi = +$('#pmax').value; $('#prl').textContent = egp(lo) + ' – ' + egp(hi); const mp = NaN;
  let l = prods.filter(p => (!cat || (cat === '__offers' ? (p.price != null && p.old_price != null && +p.old_price > +p.price) : p.category === cat)) && (!f || p.format === f) && (p.price == null ? (lo <= PR.lo) : (p.price >= lo && p.price <= hi)) && (!q || (p.name_en + ' ' + (p.name_ar || '') + ' ' + p.category).toLowerCase().includes(q)));
  const pv = (p) => p.price ?? 1e9;
  if (s === 'pa') l.sort((a, b) => pv(a) - pv(b)); else if (s === 'pd') l.sort((a, b) => (b.price ?? -1) - (a.price ?? -1)); else if (s === 'az') l.sort((a, b) => pname(a).localeCompare(pname(b))); else l.sort((a, b) => a.sort - b.sort);
  $('#count').textContent = l.length + ' ' + t('items');
  $('#grid').innerHTML = l.map((p, i) => `<div class="card" style="animation-delay:${Math.min(i, 12) * 35}ms">${cover(p)}<div class="info"><h3>${esc(pname(p))}</h3><div class="muted">${esc(pcat(p))}${p.age ? ' · ' + esc(ageT(p.age)) : ''}</div>${priceHtml(p)}<div class="spacer"></div><div class="row">${p.id === 'p1' ? `<button class="btn ghost sm" data-open="${p.id}">${t('inside')}</button>` : ''}${p.format === 'Supplies' ? `<button class="btn sm" data-add="${esc(p.id)}" ${p.price == null || !p.in_stock ? 'data-na="1" aria-disabled="true"' : ''}>${!p.in_stock ? t('out') : p.price == null ? t('soon') : t('add')}</button><button class="plus" data-add="${esc(p.id)}" aria-label="${esc(t('add'))}" ${p.price == null || !p.in_stock ? 'data-na="1" aria-disabled="true"' : ''}><svg viewBox="0 0 24 24" width="20" height="20" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round"><path d="M12 5v14M5 12h14"/></svg></button>` : (p.price == null || !p.in_stock ? `<button class="btn sm" data-add="${esc(p.id)}" data-na="1" aria-disabled="true">${p.price == null ? t('soon') : t('out')}</button>` : `<button class="btn sm" style="flex:1;min-width:0" data-buy="${esc(p.id)}" data-bf="E">${flab('E')}</button><button class="btn ghost sm" style="flex:1;min-width:0" data-buy="${esc(p.id)}" data-bf="P">${flab('P')}</button>`)}</div></div></div>`).join('');
}
const FL = { E: ['E-book', 'إلكتروني'], P: ['Print', 'مطبوع'], S: ['Supplies', 'أدوات'] };
const fk = (p, f) => p.format === 'Supplies' ? 'S' : (f === 'E' || f === 'P' ? f : (p.format === 'E-book' ? 'E' : 'P'));
const flab = (c) => FL[c][ar() ? 1 : 0];
function cartLines() { return Object.entries(cart).map(([k, q]) => { const [id, f] = k.split('|'); const p = prods.find(x => x.id === id); return { k, p, q, f: p ? fk(p, f) : 'P' }; }).filter(x => x.p && x.p.price != null); }
function pickFormat(id, src) {
  const p = prods.find(x => x.id === id); if (!p) return;
  if (p.format === 'Supplies') return addToCart(id, src, 'S');
  modal(`<h2>${esc(pname(p))}</h2><p class="muted">${ar() ? 'اختر النسخة' : 'Choose a format'}</p><div class="fmtpick"><button class="btn" data-fmt="E" data-pid="${esc(id)}"><b>${flab('E')}</b><small>${ar() ? 'ملف PDF يُرسل على واتساب' : 'PDF sent on WhatsApp'}</small><span>${egp(p.price)}</span></button><button class="btn ghost" data-fmt="P" data-pid="${esc(id)}"><b>${flab('P')}</b><small>${ar() ? 'كتاب مطبوع، الدفع عند الاستلام متاح' : 'Printed book, cash on delivery available'}</small><span>${egp(p.price)}</span></button></div>`);
}
function renderCartBtn() { const n = Object.values(cart).reduce((a, b) => a + b, 0); $('#cartBtn').innerHTML = '<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="9" cy="20" r="1.4"/><circle cx="18" cy="20" r="1.4"/><path d="M2 3h3l2.7 12.4a1 1 0 0 0 1 .8h8.9a1 1 0 0 0 1-.8L20.5 8H6"/></svg><span>' + esc(t('cart')) + ' (' + n + ')</span>'; }
function renderAll() { renderCats(); renderGrid(); renderCartBtn(); }
function flyToCart(src) {
  const cb = $('#cartBtn'); if (!src || !cb || !src.getBoundingClientRect) return;
  const card = src.closest('.card') || src.closest('.modal,.layer') || document.body, im = card.querySelector('.cover img'), ph = card.querySelector('.cover .ph');
  const a = src.getBoundingClientRect(), b = cb.getBoundingClientRect(), d = document.createElement('div');
  d.className = 'fly'; if (im) d.style.backgroundImage = `url("${im.currentSrc || im.src}")`; else if (ph) d.style.background = getComputedStyle(ph).getPropertyValue('--c') || '#3aa17e';
  d.style.left = (a.left + a.width / 2 - 28) + 'px'; d.style.top = (a.top + a.height / 2 - 28) + 'px'; document.body.appendChild(d);
  const dx = b.left + b.width / 2 - (a.left + a.width / 2), dy = b.top + b.height / 2 - (a.top + a.height / 2);
  const an = d.animate([{ transform: 'translate(0,0) scale(1)', opacity: 1 }, { transform: `translate(${dx * .5}px,${dy * .5 - 70}px) scale(.8)`, opacity: 1, offset: .5 }, { transform: `translate(${dx}px,${dy}px) scale(.15)`, opacity: .6 }], { duration: 750, easing: 'cubic-bezier(.5,0,.75,.4)' });
  an.onfinish = () => { d.remove(); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); };
}
function addToCart(id, src, f) { const k = id + '|' + f; cart[k] = Math.min((cart[k] || 0) + 1, 20); saveCart(); renderCartBtn(); flyToCart(src); toast(ar() ? 'تمت الإضافة إلى السلة' : 'Added to cart'); }
function closeLayer() { layer.innerHTML = ''; }
function modal(html) { layer.innerHTML = `<div class="modal" data-close><div class="sheet">${'<button class="x" data-close aria-label="close">×</button>'}${html}</div></div>`; }
function openProduct(id) {
  const p = prods.find(x => x.id === id); if (!p) return;
  const book = id === 'p1' ? bookHtml() : cover(p);
  modal(`<h2>${esc(pname(p))}</h2><div class="muted">${esc(pcat(p))} · ${esc(fmtLabel(p.format))}${p.age ? ' · ' + esc(ageT(p.age)) : ''}${p.pages ? ' · ' + p.pages + ' ' + t('pages') : ''}</div>${book}<p>${esc(pdet(p))}</p><div class="row">${priceHtml(p)}<span class="spacer"></span><button class="btn" data-add="${esc(p.id)}" ${p.price == null || !p.in_stock ? 'data-na="1" aria-disabled="true"' : ''}>${p.price == null ? t('soon') : !p.in_stock ? t('out') : t('add')}</button></div>`);
  if (id === 'p1') initBook();
}
let bi = 0; const NP = 9;
function bookHtml() { let h = ''; for (let i = NP; i >= 1; i--) h += `<div class="pg" data-i="${i}" style="z-index:${i}"><img src="${imgSrc('cozy_p'+i+'.jpg')}" alt="page ${i}"><div class="back"></div></div>`;
  return `<div class="book"><div class="bk" id="bk">${h}</div></div><div class="row" style="justify-content:center"><button class="btn ghost sm" id="bprev">‹</button><span class="muted" id="bnum"></span><button class="btn ghost sm" id="bnext">›</button></div>`; }
function initBook() { bi = 0; const upd = () => { document.querySelectorAll('#bk .pg').forEach(pg => { const i = +pg.dataset.i; pg.classList.toggle('fl', i <= bi); pg.style.zIndex = i <= bi ? i : 100 - i; }); $('#bnum').textContent = (bi + 1) + ' / ' + (NP + 1); };
  $('#bnext').onclick = () => { if (bi < NP) { bi++; upd(); } }; $('#bprev').onclick = () => { if (bi > 0) { bi--; upd(); } }; $('#bk').onclick = (e) => { const r = e.currentTarget.getBoundingClientRect(); (e.clientX > r.left + r.width / 2 ? $('#bnext') : $('#bprev')).click(); }; upd(); }
function totals(gov) { const L = cartLines(); const sub = L.reduce((a, x) => a + x.p.price * x.q, 0); const phys = L.some(x => x.f !== 'E'); const fee = fees.find(f => f.gov === gov); return { L, sub, phys, ship: phys ? (fee ? +fee.fee : 60) : 0 }; }
function openCart() {
  const L = cartLines(); const tt = totals(fees[0] && fees[0].gov); const phys = L.some(x => x.f !== 'E'); const pays = PAY.filter(x => x[0] !== 'cod' || phys).map(x => x[0] === 'cod' ? t('cod') : (ar() ? x[2] : x[1])).join(' · ');
  layer.innerHTML = `<div class="modal" data-close style="justify-content:flex-end;align-items:stretch;padding:0"><div class="drawer"><div class="row"><h2 style="margin:0">${t('cart')}</h2><span class="spacer"></span><button class="btn ghost sm" data-close>${t('close')}</button></div>
  ${L.length ? L.map(x => `<div class="li"><div class="n"><b>${esc(pname(x.p))}</b><div class="muted"><span class="fchip">${flab(x.f)}</span> ${egp(x.p.price)}</div></div><div class="qty row"><button data-dec="${x.k}">−</button>${x.q}<button data-inc="${x.k}">+</button></div><button class="btn ghost sm" data-del="${x.k}">×</button></div>`).join('') + `<div class="row"><b>${t('sub')}</b><span class="spacer"></span><b>${egp(tt.sub)}</b></div><div class="note" style="margin:8px 0"><b>${t('wayspay')}</b><br>${esc(pays)}</div><button class="btn" data-checkout>${t('checkout')}</button>` : `<p class="muted">${t('empty')}</p><div class="note" style="margin:8px 0"><b>${t('wayspay')}</b><br>${esc(pays)}</div>`}</div></div>`;
}
let LOC = null, MAP = null;
function loadLeaflet() { return new Promise((res, rej) => { if (window.L) return res(); const c = document.createElement('link'); c.rel = 'stylesheet'; c.href = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.css'; document.head.appendChild(c); const j = document.createElement('script'); j.src = 'https://unpkg.com/leaflet@1.9.4/dist/leaflet.js'; j.onload = res; j.onerror = () => rej(new Error('leaflet')); document.head.appendChild(j); setTimeout(() => window.L ? res() : rej(new Error('leaflet timeout')), 20000); }); }
async function openMap(lat, lng) {
  const box = $('#o_map'); box.style.display = 'block'; box.innerHTML = `<div class="muted" style="font-size:.85rem;padding:8px">${t('maploading')}</div>`; try { await loadLeaflet(); } catch (e) { box.innerHTML = `<div class="note" style="margin-top:8px">${t('mapfail')}</div>`; return; } box.innerHTML = `<div id="o_mapc"></div><div class="muted" style="font-size:.8rem">${t('maphint')}</div>`;
  if (MAP) { MAP.remove(); MAP = null; }
  const c = typeof lat === 'number' ? [lat, lng] : (LOC || [31.2001, 29.9187]);
  MAP = L.map('o_mapc').setView(c, typeof lat === 'number' ? 16 : 11); L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', { maxZoom: 19, attribution: '&copy; OpenStreetMap' }).addTo(MAP);
  let mk = null; const put = (ll) => { LOC = [ll.lat, ll.lng]; if (mk) mk.setLatLng(ll); else mk = L.marker(ll).addTo(MAP); $('#o_loc').innerHTML = `${t('maploc')}: <a target="_blank" rel="noopener" href="https://www.google.com/maps?q=${ll.lat.toFixed(6)},${ll.lng.toFixed(6)}">Google Maps</a>`; };
  MAP.on('click', e => put(e.latlng)); if (typeof lat === 'number' || LOC) put(L.latLng(c[0], c[1])); setTimeout(() => MAP.invalidateSize(), 100);
}
function openCheckout() {
  const L = cartLines(); if (!L.length) return; const phys = L.some(x => x.f !== 'E');
  modal(`<h2>${t('checkout')}</h2><div class="f"><label>${t('name')}</label><input id="o_name" autocomplete="name"><label>${t('phone')}</label><input id="o_phone" type="tel" autocomplete="tel">
  ${phys ? `<label>${t('gov')}</label><select id="o_gov">${fees.map(f => `<option value="${esc(f.gov)}">${esc(f.gov)}</option>`).join('')}</select><label>${t('addr')}</label><textarea id="o_addr" rows="2"></textarea><div class="row" style="margin-top:8px"><button type="button" class="btn ghost sm" id="o_mapbtn">${t('mapbtn')}</button><button type="button" class="btn ghost sm" id="o_me">${t('mymap')}</button></div><div id="o_map" style="display:none"></div><div id="o_loc" class="muted"></div>` : `<div class="note" style="margin-top:8px">${t('ebookonly')}</div>`}
  <label>${t('pay')}</label><select id="o_pay">${PAY.filter(x => x[0] !== 'cod' || phys).map(x => `<option value="${x[0]}">${x[0] === 'cod' ? t('cod') : ar() ? x[2] : x[1]}</option>`).join('')}</select><div class="note" id="o_payinfo" style="margin-top:6px"></div><div id="o_recv"></div><div id="o_steps"></div><div id="o_snd"></div></div>
  <div id="o_tot" style="margin:12px 0"></div><div id="o_err"></div><button class="btn" id="o_go">${t('place')}</button>`);
  const upd = () => { const m = $('#o_pay').value, isCod = m === 'cod'; const pi = $('#o_payinfo'); if (pi) pi.textContent = (PAYINFO[m] || [])[ar() ? 1 : 0] || '';
    const rc = $('#o_recv'); if (rc) { if (!isCod) { const fl = PAYSET[m] || []; rc.innerHTML = `<div class="note" style="margin-top:6px"><b>${t('rcv')}:</b><br>` + (fl.length ? fl.map(f => `${esc(ar() ? f.ar : f.en)}: <b>${esc(f.value || t('tba'))}</b>`).join('<br>') : esc((PAYINFO[m] || [])[ar() ? 1 : 0] || '')) + '</div>'; } else rc.innerHTML = ''; }
    const st = $('#o_steps'); if (st) { let h = ''; if (!isCod) h += `<div class="note" style="margin-top:6px"><b>${t('sfT')}</b><ol style="margin:4px 0 0;padding-inline-start:20px"><li>${t('sf1')}</li><li>${t('sf2')}</li><li>${t('sf3')}</li><li>${t('sf4')}</li></ol></div>`; if (!phys) { const mn = (PAY.find(x => x[0] === m) || [])[ar() ? 2 : 1] || m, inf = (PAYINFO[m] || [])[ar() ? 1 : 0] || ''; h += `<div class="note" style="margin-top:6px"><b>${t('psteps')}</b><ol style="margin:4px 0 0;padding-inline-start:20px"><li>${ar() ? 'حوّل الإجمالي عن طريق ' + esc(mn) + '. ' : 'Transfer the total via ' + esc(mn) + '. '}${esc(inf)}</li><li>${t('ps2')}</li><li>${t('ps3')}</li></ol></div>`; } st.innerHTML = h; }
    const sn = $('#o_snd'); if (sn) { if (!isCod && !sn.dataset.on) { sn.dataset.on = '1'; sn.innerHTML = `<div class="note" style="margin-top:6px"><label>${t('sndname')}</label><input id="o_sname"><label>${t('sndacct')}</label><input id="o_sacct"><label>${t('rcpt')}</label><input id="o_rcpt" type="file" accept="image/jpeg,image/png,image/webp"></div>`; } else if (isCod) { sn.dataset.on = ''; sn.innerHTML = ''; } }
    const g = $('#o_gov') ? $('#o_gov').value : ''; const tt = totals(g); $('#o_tot').innerHTML = `<div class="row"><span>${t('sub')}</span><span class="spacer"></span>${egp(tt.sub)}</div><div class="row"><span>${t('ship')}</span><span class="spacer"></span>${egp(tt.ship)}</div><div class="row"><b>${t('total')}</b><span class="spacer"></span><b>${egp(tt.sub + tt.ship)}</b></div>`; };
  if ($('#o_mapbtn')) { LOC = null; openMap(); $('#o_mapbtn').onclick = openMap; $('#o_me').onclick = () => navigator.geolocation ? navigator.geolocation.getCurrentPosition(pp => { openMap(pp.coords.latitude, pp.coords.longitude); }, () => toast(ar() ? 'تعذر تحديد موقعك' : 'Could not get your location')) : 0; }
  if ($('#o_gov')) $('#o_gov').onchange = upd; $('#o_pay').onchange = upd; upd(); if (U) { $('#o_name').value = U.name || ''; $('#o_phone').value = U.phone || ''; }
  $('#o_go').onclick = async () => {
    const name = $('#o_name').value.trim(), phone = $('#o_phone').value.trim(), gov = $('#o_gov') ? $('#o_gov').value : '', addr = $('#o_addr') ? $('#o_addr').value.trim() : ''; const addrOnly = addr; if (LOC && $('#o_addr')) addr = (addr + ' | https://www.google.com/maps?q=' + LOC[0].toFixed(6) + ',' + LOC[1].toFixed(6)).trim();
    if (name.length < 2 || phone.length < 8 || (phys && !addrOnly)) { $('#o_err').innerHTML = `<div class="note err">${t('req')}</div>`; return; }
    $('#o_go').disabled = true;
    try {
      const pay = $('#o_pay').value;
      let sender_name = '', sender_account = '', receipt_path = null;
      if (pay !== 'cod') {
        sender_name = $('#o_sname') ? $('#o_sname').value.trim() : ''; sender_account = $('#o_sacct') ? $('#o_sacct').value.trim() : '';
        if (sender_name.length < 2 || sender_account.length < 4) { $('#o_err').innerHTML = `<div class="note err">${t('req2')}</div>`; $('#o_go').disabled = false; return; }
        const f = $('#o_rcpt') && $('#o_rcpt').files[0];
        if (f) {
          if (!/^image\/(jpeg|png|webp)$/.test(f.type)) { $('#o_err').innerHTML = `<div class="note err">${t('badimg')}</div>`; $('#o_go').disabled = false; return; }
          if (f.size > 5242880) { $('#o_err').innerHTML = `<div class="note err">${t('bigimg')}</div>`; $('#o_go').disabled = false; return; }
          const ext = f.type === 'image/png' ? 'png' : f.type === 'image/webp' ? 'webp' : 'jpg';
          const rp = Date.now().toString(36) + '-' + Math.random().toString(36).slice(2, 10) + '.' + ext;
          const up = await fetch(COLORING.SUPABASE_URL + '/storage/v1/object/receipts/' + rp, { method: 'POST', headers: { apikey: COLORING.SUPABASE_KEY, Authorization: 'Bearer ' + COLORING.SUPABASE_KEY, 'Content-Type': f.type, 'x-upsert': 'false' }, body: f });
          if (up.ok) receipt_path = rp; else { $('#o_err').innerHTML = `<div class="note err">${t('upfail')}</div>`; }
        }
      }
      const r = await rest('rpc/place_order', { method: 'POST', body: JSON.stringify({ p_customer: { name, phone, gov, address: addr, payment: pay, email: (U && U.email) || null, sender_name, sender_account, receipt_path }, p_items: L.map(x => ({ id: x.p.id, qty: x.q, format: x.f })) }) });
      const lines = L.map(x => `- ${x.p.name_en} (${FL[x.f][0]}) x${x.q}`).join('\n');
      const payRow = PAY.find(x => x[0] === pay); const msg = `Hello Coloring! Order ${r.number}\n${lines}\nTotal: ${r.total} EGP (shipping ${r.shipping})\nName: ${name}\nPayment: ${payRow ? payRow[1] : pay}\nI will send the transfer receipt here.`;
      cart = {}; saveCart(); renderCartBtn();
      modal(`<h2>${t('done')} ✓</h2><div class="note ok">${t('donemsg')} <b>${esc(r.number)}</b><br>${t('total')}: <b>${egp(r.total)}</b></div>${phys ? stagesHtml('new') : ''}<p>${t('paynote')}</p><a class="btn" target="_blank" rel="noopener" href="${wa(msg)}">${t('wa')}</a>`);
      load(true);
    } catch (e) { $('#o_err').innerHTML = `<div class="note err">${esc(e.message)}</div>`; $('#o_go').disabled = false; }
  };
}
document.addEventListener('click', (e) => {
  const a = e.target.closest('[data-fmt],[data-add],[data-buy],[data-open],[data-cat],[data-inc],[data-dec],[data-del],[data-checkout],[data-close]'); if (!a) return;
  if (a.hasAttribute('data-close')) { if (e.target === a || a.tagName === 'BUTTON') closeLayer(); return; }
  if (a.dataset.buy) { addToCart(a.dataset.buy, a, a.dataset.bf); } else if (a.dataset.add) { if (a.dataset.na) toast(prods.find(x => x.id === a.dataset.add)?.price == null ? (ar() ? 'هذا الكتاب قريبًا، السعر لم يُحدد بعد' : 'Coming soon. The price is not set yet.') : (ar() ? 'هذا المنتج غير متاح حاليًا، قريبًا' : 'Not available yet. Coming soon.')); else pickFormat(a.dataset.add, a); } else if (a.dataset.open) openProduct(a.dataset.open);
  else if (a.dataset.cat !== undefined) { cat = a.dataset.cat; renderCats(); renderGrid(); }
  else if (a.dataset.fmt) { const id = a.dataset.pid; closeLayer(); addToCart(id, null, a.dataset.fmt); }
  else if (a.dataset.inc) { cart[a.dataset.inc] = Math.min(20, (cart[a.dataset.inc] || 0) + 1); saveCart(); openCart(); renderCartBtn(); }
  else if (a.dataset.dec) { cart[a.dataset.dec] = (cart[a.dataset.dec] || 1) - 1; if (cart[a.dataset.dec] <= 0) delete cart[a.dataset.dec]; saveCart(); openCart(); renderCartBtn(); }
  else if (a.dataset.del) { delete cart[a.dataset.del]; saveCart(); openCart(); renderCartBtn(); }
  else if (a.hasAttribute('data-checkout')) openCheckout();
});
document.addEventListener('click', async (e) => { const b = e.target.closest('[data-eb]'); if (!b) return; b.disabled = true; try { const r = await fetch(COLORING.SUPABASE_URL + '/storage/v1/object/sign/ebooks/' + b.dataset.eb, { method: 'POST', headers: { apikey: COLORING.SUPABASE_KEY, Authorization: 'Bearer ' + COLORING.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify({ expiresIn: 300 }) }); const j = await r.json(); if (j.signedURL) window.open(COLORING.SUPABASE_URL + '/storage/v1' + j.signedURL, '_blank'); } catch (e2) {} b.disabled = false; });
$('#lang').onclick = () => { lang = ar() ? 'en' : 'ar'; localStorage.setItem('col_lang', lang); applyLang(); };
$('#cartBtn').onclick = openCart; ['q', 'sort', 'fmt'].forEach(i => $('#' + i).addEventListener('input', renderGrid)); ['pmin', 'pmax'].forEach(i => $('#' + i).addEventListener('input', () => { const a = $('#pmin'), b = $('#pmax'); if (+a.value > +b.value) { if (i === 'pmin') a.value = b.value; else b.value = a.value; } renderGrid(); }));
$('#tgo').onclick = async () => { const n = $('#tn').value.trim().toUpperCase(), p = $('#tp').value.trim(); if (!n || !p) return;
  try { const r = await rest('rpc/track_order', { method: 'POST', body: JSON.stringify({ p_number: n, p_phone: p }) });
    $('#tres').innerHTML = r ? `<div class="note ok"><b>${esc(r.number)}</b>: ${esc(t('status')[r.status] || r.status)}${r.courier ? ' · ' + esc(r.courier) : ''}${r.tracking ? ' · ' + esc(r.tracking) : ''}<br>${t('total')}: ${egp(r.total)}${r.status !== 'cancelled' ? stagesHtml(r.status) : ''}</div>` : `<div class="note err">${t('notfound')}</div>`; if (r && r.status !== 'new' && r.status !== 'cancelled') { try { const eb = await rest('rpc/ebook_files', { method: 'POST', body: JSON.stringify({ p_number: n, p_phone: p }) }); if (eb && eb.length) $('#tres').innerHTML += `<div class="note" style="margin-top:8px"><b>${t('yb')}</b>` + eb.map(b => `<div class="row" style="margin-top:6px"><span>${esc(ar() && b.name_ar ? b.name_ar : b.name)}</span><span class="spacer"></span><button class="btn sm" data-eb="${esc(b.path)}">${t('dl')}</button></div>`).join('') + '</div>'; } catch (e2) {} } } catch (e) { $('#tres').innerHTML = `<div class="note err">${esc(e.message)}</div>`; } };
$('#csend').onclick = async () => { const m = $('#cm').value.trim(); if (!m) return; try { await rest('inquiries', { method: 'POST', body: JSON.stringify({ name: $('#cn').value.trim().slice(0, 80), message: m.slice(0, 1000) }), headers: { Prefer: 'return=minimal' } }); $('#cm').value = ''; $('#cres').textContent = t('sent'); } catch (e) { $('#cres').textContent = e.message; } };
function loadPay() { rest('payment_settings?select=*').then(rows => { PAYSET = Object.fromEntries((rows || []).map(r => [r.key, r.fields || []])); }).catch(() => {}); }
loadPay();
async function load(quiet) { try { [prods, fees] = await Promise.all([rest('products_public?select=*&order=sort'), rest('shipping_fees?select=*&order=gov')]); } catch (e) { $('#grid').innerHTML = `<div class="note err">${esc(e.message)}</div>`; return; } if (!quiet) applyLang(); else renderAll(); }


Object.assign(T.en, { rcv: 'Transfer to', tba: '(to be added)', sfT: 'Safe transfer', sf1: 'Check the receiving number and account name before you send.', sf2: 'Transfer the exact total shown below.', sf3: 'Keep the transfer receipt.', sf4: 'Send the receipt with your order number on WhatsApp.', sndname: 'Sender name', sndacct: 'Number / account you transferred from', rcpt: 'Transfer receipt (image, optional)', req2: 'Please add the sender name and the number/account you transferred from.', badimg: 'Receipt must be a JPG, PNG or WebP image.', bigimg: 'Receipt image is too large (max 5 MB).', upfail: 'Receipt upload failed. You can place the order without it and send the receipt on WhatsApp.', yb: 'Your e-books', dl: 'Open / download PDF' });
Object.assign(T.ar, { rcv: 'حوّل على', tba: '(هتضاف قريبًا)', sfT: 'تحويل آمن', sf1: 'اتأكد من الرقم واسم الحساب قبل ما تحوّل.', sf2: 'حوّل الإجمالي بالظبط زي المكتوب تحت.', sf3: 'احتفظ بإيصال التحويل.', sf4: 'ابعت الإيصال مع رقم طلبك على واتساب.', sndname: 'اسم المرسل', sndacct: 'الرقم / الحساب اللي حوّلت منه', rcpt: 'إيصال التحويل (صورة، اختياري)', req2: 'من فضلك اكتب اسم المرسل والرقم/الحساب اللي حوّلت منه.', badimg: 'الإيصال لازم يكون صورة JPG أو PNG أو WebP.', bigimg: 'صورة الإيصال كبيرة (الحد الأقصى 5 ميجا).', upfail: 'رفع الإيصال فشل. ممكن تكمل الطلب بدونه وتبعت الإيصال على واتساب.', yb: 'كتبك الإلكترونية', dl: 'افتح / حمّل PDF' });
Object.assign(T.en, { acct: 'Account', signin: 'Sign in', signup: 'Create account', signout: 'Sign out', email: 'Email', pass: 'Password (6+ characters)', hello: 'Hello', acctnote: 'Your account saves your name and phone for faster checkout.', badcred: 'Wrong email or password.', checkmail: 'Account created. Please confirm your email, then sign in.', haveacct: 'I already have an account', newacct: 'Create a new account' });
Object.assign(T.ar, { acct: 'حسابي', signin: 'تسجيل الدخول', signup: 'إنشاء حساب', signout: 'تسجيل الخروج', email: 'البريد الإلكتروني', pass: 'كلمة المرور (6 أحرف أو أكثر)', hello: 'أهلاً', acctnote: 'حسابك بيحفظ اسمك ورقمك لإتمام الطلب أسرع.', badcred: 'البريد أو كلمة المرور غلط.', checkmail: 'تم إنشاء الحساب. أكّد بريدك الإلكتروني ثم سجّل الدخول.', haveacct: 'عندي حساب', newacct: 'إنشاء حساب جديد' });
let U = JSON.parse(localStorage.getItem('col_user') || 'null');
async function authCall(path, body) {
  const r = await fetch(COLORING.SUPABASE_URL + '/auth/v1/' + path, { method: 'POST', headers: { apikey: COLORING.SUPABASE_KEY, 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
  const j = await r.json(); if (!r.ok) throw new Error(j.msg || j.error_description || j.message || 'error'); return j;
}
function setUser(j, extra) {
  const m = (j.user && j.user.user_metadata) || {};
  U = { email: j.user.email, name: m.name || (extra && extra.name) || '', phone: m.phone || (extra && extra.phone) || '' };
  localStorage.setItem('col_user', JSON.stringify(U)); renderAcct();
}
function renderAcct() { const b = $('#acctBtn'); if (b) b.innerHTML = '<svg class="ic" viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="8" r="4"/><path d="M4 21c0-4.4 3.6-7 8-7s8 2.6 8 7"/></svg><span>' + esc(U ? (U.name || U.email.split('@')[0]) : t('signin')) + '</span>'; }
function openAccount(mode) {
  if (U) { modal(`<h2>${t('acct')}</h2><p>${t('hello')} <b>${esc(U.name || '')}</b><br><span class="muted">${esc(U.email)}${U.phone ? ' · ' + esc(U.phone) : ''}</span></p><p class="muted">${t('acctnote')}</p><button class="btn ghost" id="a_out">${t('signout')}</button>`); $('#a_out').onclick = () => { U = null; localStorage.removeItem('col_user'); renderAcct(); closeLayer(); }; return; }
  const up = mode === 'up';
  modal(`<h2>${up ? t('signup') : t('signin')}</h2><div class="f">${up ? `<label>${t('name')}</label><input id="a_name" autocomplete="name"><label>${t('phone')}</label><input id="a_phone" type="tel" autocomplete="tel">` : ''}<label>${t('email')}</label><input id="a_email" type="email" autocomplete="email"><label>${t('pass')}</label><input id="a_pass" type="password" autocomplete="${up ? 'new-password' : 'current-password'}"></div><div id="a_err" style="margin:8px 0"></div><div class="row"><button class="btn" id="a_go">${up ? t('signup') : t('signin')}</button><button class="btn ghost" id="a_sw">${up ? t('haveacct') : t('newacct')}</button></div>`);
  $('#a_sw').onclick = () => openAccount(up ? 'in' : 'up');
  const go = async () => {
    const email = $('#a_email').value.trim(), password = $('#a_pass').value; if (!email || password.length < 6) { $('#a_err').innerHTML = `<div class="note err">${t('badcred')}</div>`; return; }
    $('#a_go').disabled = true;
    try {
      let j, extra = null;
      if (up) { extra = { name: $('#a_name').value.trim().slice(0, 80), phone: $('#a_phone').value.trim().slice(0, 30) }; j = await authCall('signup', { email, password, data: extra }); if (!j.access_token) { try { j = await authCall('token?grant_type=password', { email, password }); } catch (e) { $('#a_err').innerHTML = `<div class="note ok">${t('checkmail')}</div>`; $('#a_go').disabled = false; return; } } }
      else j = await authCall('token?grant_type=password', { email, password });
      setUser(j, extra); closeLayer();
    } catch (e) { $('#a_err').innerHTML = `<div class="note err">${esc(up ? e.message : t('badcred'))}</div>`; $('#a_go').disabled = false; }
  };
  $('#a_go').onclick = go; $('#a_pass').onkeydown = (e) => { if (e.key === 'Enter') go(); };
}
if ($('#acctBtn')) $('#acctBtn').onclick = () => openAccount('in');
applyLang(); load();
const _bp = new URLSearchParams(location.search).get('b');
if (_bp) { const _w = setInterval(() => { if (prods.length) { clearInterval(_w); if (prods.find(x => x.id === _bp)) openProduct(_bp); } }, 300); setTimeout(() => clearInterval(_w), 20000); }
