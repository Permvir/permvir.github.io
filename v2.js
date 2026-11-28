(function () {
  const X = {
    en: { menu: 'Menu', mhome: 'All products', mbooks: 'Story books', nobooks: 'Illustrated story books for kids are coming soon.', mshop: 'Shop by category', mfmt: 'Formats', moff: 'Offers', moffall: 'All offers', nooff: 'No offers right now. Check back soon.', mtrk: 'Track your order', mhow: 'How it works', mcon: 'Contact us', mlang: 'Language', flip: 'Tap the book to open it', pgs: 'Pages', out: 'Coming soon', soon: 'Coming soon' },
    ar: { menu: 'القائمة', mhome: 'كل المنتجات', mbooks: 'كتب القصص', nobooks: 'كتب قصص مصورة للأطفال قريبًا.', mshop: 'تسوّق حسب القسم', mfmt: 'النوع', moff: 'العروض', moffall: 'كل العروض', nooff: 'لا توجد عروض الآن. تابعنا قريبًا.', mtrk: 'تتبّع طلبك', mhow: 'طريقة الطلب', mcon: 'تواصل معنا', mlang: 'اللغة', flip: 'اضغط على الكتاب لفتحه', pgs: 'صفحة', out: 'قريبًا', soon: 'قريبًا' },
    es: { hero1: 'Libros para colorear que a los niños les encantan', hero2: 'Libros electrónicos, impresos y materiales. Pide aquí, paga por transferencia y confirma por WhatsApp.', shopnow: 'Comprar ahora', search: 'Buscar libros y materiales', all: 'Todo', s_feat: 'Destacados', s_pa: 'Precio: de menor a mayor', s_pd: 'Precio: de mayor a menor', s_az: 'Nombre A-Z', f_all: 'Todos los formatos', maxp: 'Precio máx. (EGP)', items: 'artículos', cart: 'Carrito', empty: 'Tu carrito está vacío.', add: 'Añadir al carrito', soon: 'Próximamente', out: 'Próximamente', inside: 'Ver por dentro', close: 'Cerrar', ebook: 'E-book', print: 'Impreso', supplies: 'Materiales', checkout: 'Finalizar pedido', sub: 'Subtotal', ship: 'Envío', total: 'Total', name: 'Nombre completo', phone: 'Teléfono (WhatsApp)', gov: 'Gobernación', addr: 'Dirección', pay: 'Método de pago', place: 'Hacer pedido', remove: 'Quitar', trk: 'Sigue tu pedido', trkgo: 'Buscar', ordno: 'Número de pedido (COL-...)', how: 'Cómo funciona', h1: 'Elige tus libros y haz el pedido.', h2: 'Paga por transferencia (InstaPay, Vodafone Cash, Orange Cash, e& Cash o banco). Te enviamos los datos por WhatsApp.', h3: 'Envía el comprobante por WhatsApp. Confirmamos y entregamos (los e-books se envían por WhatsApp).', nocard: 'Este sitio no acepta pagos con tarjeta.', contact: 'Contáctanos', send: 'Enviar', yourname: 'Tu nombre', msg: 'Tu mensaje', foot: 'Precios en EGP', sent: '¡Enviado! Gracias.', done: 'Pedido realizado', donemsg: 'Tu número de pedido es', wa: 'Enviar el pedido por WhatsApp', paynote: 'Siguiente paso: paga por transferencia y envía el comprobante por WhatsApp. Te confirmaremos.', cod: 'Pago contra entrega (solo libros impresos)', other: 'Transferencia (datos por WhatsApp)', ebookonly: 'Los e-books se entregan por WhatsApp, sin envío.', age: 'Edad', pages: 'páginas', status: { new: 'Recibido', paid: 'Pagado', packed: 'Preparado', shipped: 'Enviado', delivered: 'Entregado', cancelled: 'Cancelado' }, notfound: 'Pedido no encontrado. Revisa el número y el teléfono.', req: 'Completa nombre, teléfono y dirección.', lowstock: 'Quedan pocos', menu: 'Menú', mhome: 'Todos los productos', mbooks: 'Cuentos ilustrados', nobooks: 'Los cuentos ilustrados para niños llegan pronto.', mshop: 'Comprar por categoría', mfmt: 'Formatos', moff: 'Ofertas', moffall: 'Todas las ofertas', nooff: 'No hay ofertas ahora. Vuelve pronto.', mtrk: 'Sigue tu pedido', mhow: 'Cómo funciona', mcon: 'Contáctanos', mlang: 'Idioma', flip: 'Toca el libro para abrirlo', pgs: 'Páginas' },
    de: { hero1: 'Malbücher, die Kinder lieben', hero2: 'E-Books, gedruckte Bücher und Zubehör. Hier bestellen, per Überweisung bezahlen, per WhatsApp bestätigen.', shopnow: 'Jetzt shoppen', search: 'Bücher und Zubehör suchen', all: 'Alle', s_feat: 'Empfohlen', s_pa: 'Preis: aufsteigend', s_pd: 'Preis: absteigend', s_az: 'Name A-Z', f_all: 'Alle Formate', maxp: 'Max. Preis (EGP)', items: 'Artikel', cart: 'Warenkorb', empty: 'Dein Warenkorb ist leer.', add: 'In den Warenkorb', soon: 'Bald verfügbar', out: 'Bald verfügbar', inside: 'Einblick', close: 'Schließen', ebook: 'E-Book', print: 'Print', supplies: 'Zubehör', checkout: 'Zur Kasse', sub: 'Zwischensumme', ship: 'Versand', total: 'Gesamt', name: 'Vollständiger Name', phone: 'Telefon (WhatsApp)', gov: 'Gouvernement', addr: 'Adresse', pay: 'Zahlungsart', place: 'Bestellung aufgeben', remove: 'Entfernen', trk: 'Bestellung verfolgen', trkgo: 'Suchen', ordno: 'Bestellnummer (COL-...)', how: 'So funktioniert es', h1: 'Bücher auswählen und bestellen.', h2: 'Per Überweisung bezahlen (InstaPay, Vodafone Cash, Orange Cash, e& Cash oder Bank). Die Zahlungsdaten senden wir per WhatsApp.', h3: 'Beleg per WhatsApp senden. Wir bestätigen und liefern (E-Books kommen per WhatsApp).', nocard: 'Auf dieser Seite gibt es keine Kartenzahlung.', contact: 'Kontakt', send: 'Senden', yourname: 'Dein Name', msg: 'Deine Nachricht', foot: 'Preise in EGP', sent: 'Gesendet. Danke!', done: 'Bestellung aufgegeben', donemsg: 'Deine Bestellnummer ist', wa: 'Bestellung per WhatsApp senden', paynote: 'Als Nächstes: per Überweisung bezahlen und den Beleg per WhatsApp senden. Wir bestätigen.', cod: 'Nachnahme (nur gedruckte Bücher)', other: 'Überweisung (Daten per WhatsApp)', ebookonly: 'E-Books werden per WhatsApp geliefert, kein Versand.', age: 'Alter', pages: 'Seiten', status: { new: 'Eingegangen', paid: 'Bezahlt', packed: 'Gepackt', shipped: 'Versendet', delivered: 'Zugestellt', cancelled: 'Storniert' }, notfound: 'Bestellung nicht gefunden. Nummer und Telefon prüfen.', req: 'Bitte Name, Telefon und Adresse ausfüllen.', lowstock: 'Nur noch wenige', menu: 'Menü', mhome: 'Alle Produkte', mbooks: 'Bilderbücher', nobooks: 'Illustrierte Kinderbücher mit Geschichten kommen bald.', mshop: 'Nach Kategorie', mfmt: 'Formate', moff: 'Angebote', moffall: 'Alle Angebote', nooff: 'Gerade keine Angebote. Schau bald wieder vorbei.', mtrk: 'Bestellung verfolgen', mhow: 'So funktioniert es', mcon: 'Kontakt', mlang: 'Sprache', flip: 'Tippe auf das Buch, um es zu öffnen', pgs: 'Seiten' }
  };
  for (const k of Object.keys(X)) T[k] = Object.assign(T[k] || {}, X[k]);
  const LANGS = [['en', 'English'], ['ar', 'العربية'], ['es', 'Español'], ['de', 'Deutsch']];
  const $$ = (s) => document.querySelector(s);
  let offers = false;
  const cats = () => [...new Set(prods.map(p => p.category))];
  // language select
  const hdr = $$('.top');
  const sel = document.createElement('select'); sel.id = 'langSel'; sel.setAttribute('aria-label', 'Language');
  sel.innerHTML = LANGS.map(l => `<option value="${l[0]}">${l[1]}</option>`).join('');
  hdr.insertBefore(sel, $$('#acctBtn'));
  function setLang(l) { lang = l; localStorage.setItem('col_lang', l); applyLang(); }
  sel.onchange = () => setLang(sel.value);
  // menu button + drawer
  const mb = document.createElement('button'); mb.className = 'mbtn'; mb.id = 'mbtn'; mb.innerHTML = '<svg viewBox="0 0 24 24" width="22" height="22" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round"><path d="M4 6h16M4 12h16M4 18h16"/></svg>'; mb.setAttribute('aria-label', 'Menu');
  hdr.insertBefore(mb, hdr.firstChild);
  const ov = document.createElement('div'); ov.id = 'sm-ov';
  const sm = document.createElement('nav'); sm.id = 'sm'; sm.setAttribute('aria-label', 'Menu');
  document.body.append(ov, sm);
  const openM = (on) => { sm.classList.toggle('on', on); ov.classList.toggle('on', on); };
  mb.onclick = () => { buildMenu(); openM(true); }; ov.onclick = () => openM(false);
  const go = (sel2) => { openM(false); const e = $$(sel2); if (e) e.scrollIntoView({ behavior: 'smooth' }); };
  function show(c, f, off) {
    offers = !!off; cat = c || ''; $$('#fmt').value = f || ''; $$('#q').value = ''; if ($$('#pmin')) { $$('#pmin').value = PR.lo; $$('#pmax').value = PR.hi; }
    renderCats(); renderGrid(); openM(false); $$('#shop').scrollIntoView({ behavior: 'smooth' });
  }
  function buildMenu() {
    const catBtns = cats().map(c => { const p = prods.find(x => x.category === c); return `<button data-mc="${esc(c)}">${esc(ar() ? p.category_ar || c : c)}</button>`; }).join('');
    const fmts = ['E-book', 'Print', 'Supplies'].map(f => `<button data-mf="${f}">${esc(fmtLabel(f))}</button>`).join('');
    const lg = LANGS.map(l => `<button data-ml="${l[0]}">${l[1]}</button>`).join('');
    const item = (id, label, sub, cls) => `<button class="mi ${cls || ''}" data-mi="${id}">${label}${sub ? '<span class="ar2">›</span>' : ''}</button>${sub ? `<div class="sub" id="sub-${id}">${sub}</div>` : ''}`;
    sm.innerHTML = `<div class="sh"><b>${t('menu')}</b><button class="x2" id="smx" aria-label="close">×</button></div>` +
      item('home', '' + t('mhome')) + item('books', '' + t('mbooks')) + item('cat', '' + t('mshop'), catBtns) + item('fmt', '' + t('mfmt'), fmts) +
      item('off', '' + t('moff'), `<button data-moff="1">${t('moffall')}</button>`, 'offers') +
      item('trk', '' + t('mtrk')) + item('how', 'ℹ️ ' + t('mhow')) + item('con', '' + t('mcon')) + item('lang', '' + t('mlang'), lg);
  }
  sm.addEventListener('click', (e) => {
    const b = e.target.closest('button'); if (!b) return;
    if (b.id === 'smx') return openM(false);
    if (b.dataset.mc !== undefined) return show(b.dataset.mc);
    if (b.dataset.mf) return show('', b.dataset.mf);
    if (b.dataset.moff) return show('', '', true);
    if (b.dataset.ml) { setLang(b.dataset.ml); return openM(false); }
    const id = b.dataset.mi; if (!id) return;
    const sub = document.getElementById('sub-' + id);
    if (sub) { const o = !sub.classList.contains('open'); sm.querySelectorAll('.sub').forEach(s => s.classList.remove('open')); sm.querySelectorAll('.mi').forEach(s => s.classList.remove('open')); if (o) { sub.classList.add('open'); b.classList.add('open'); } return; }
    if (id === 'home') show(''); else if (id === 'books') show('Books'); else if (id === 'trk') go('#track'); else if (id === 'how') go('#how'); else if (id === 'con') go('#contact');
  });
  // category chips reset the offers filter
  document.addEventListener('click', (e) => { if (e.target.closest('[data-cat]')) offers = false; }, true);
  // offers filter wraps renderGrid
  const og = renderGrid;
  renderGrid = function () {
    if (!offers) { og(); if (cat === 'Books' && !$$('#grid').children.length) $$('#grid').innerHTML = `<div class="empty2">${t('nobooks')}</div>`; return; }
    const all = prods; prods = all.filter(p => p.old_price);
    try { og(); if (!prods.length) { $$('#grid').innerHTML = `<div class="empty2">${t('nooff')}</div>`; } } finally { prods = all; }
  };
  // language sync after applyLang
  const oa = applyLang;
  applyLang = function () { oa(); sel.value = lang; hdr.dataset.l = lang; if (sm.classList.contains('on')) buildMenu(); };
  // logo bounce
  const lg = $$('.top img.logo');
  if (lg) { lg.parentElement.addEventListener('click', (e) => { e.preventDefault(); lg.classList.remove('bounce'); void lg.offsetWidth; lg.classList.add('bounce'); window.scrollTo({ top: 0, behavior: 'smooth' }); }); }
  // fly to cart
  let lastAdd = null;
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-add]'); if (b) lastAdd = b; }, true);
  const oadd = addToCart;
  addToCart = function (id, s, f) { return oadd(id, s, f); }; const _old = function (id) {
    const b = lastAdd; lastAdd = null;
    const cb = $$('#cartBtn'); if (!b || !cb) return oadd(id);
    const src = (b.closest('.card') && b.closest('.card').querySelector('.cover img')) || (b.closest('.sheet') && b.closest('.sheet').querySelector('img'));
    const r = (src || b).getBoundingClientRect(), c = cb.getBoundingClientRect();
    const f = src ? src.cloneNode(false) : document.createElement('div');
    if (!src) { f.textContent = ''; f.style.cssText = 'font-size:34px;text-align:center'; }
    f.className = 'fly'; f.removeAttribute('id'); f.style.left = r.left + 'px'; f.style.top = r.top + 'px'; f.style.width = Math.min(r.width, 140) + 'px'; f.style.height = Math.min(r.height, 140) + 'px';
    document.body.appendChild(f);
    requestAnimationFrame(() => requestAnimationFrame(() => { f.style.left = (c.left + c.width / 2 - 14) + 'px'; f.style.top = (c.top + c.height / 2 - 14) + 'px'; f.style.transform = 'scale(.2) rotate(25deg)'; f.style.opacity = '.4'; }));
    setTimeout(() => { f.remove(); cb.classList.remove('bump'); void cb.offsetWidth; cb.classList.add('bump'); oadd(id); }, 780);
  };
  // generic 3D book for products without interior pages
  const op = openProduct;
  openProduct = function (id) {
    op(id);
    if (id === 'p1') return;
    const p = prods.find(x => x.id === id); const cv = document.querySelector('.sheet .cover'); if (!p || !cv) return;
    const img = p.image_url ? `<img src="${imgSrc(p.image_url)}" alt="${esc(p.name_en)}">` : `<div class="ph" style="background:${esc(p.hue || '#999')};width:100%;height:100%;display:flex;align-items:center;justify-content:center">${esc(pname(p))}</div>`;
    const meta = [pcat(p), fmtLabel(p.format), p.age, p.pages ? p.pages + ' ' + t('pages') : ''].filter(Boolean).map(esc).join(' · ');
    const w = document.createElement('div');
    w.innerHTML = `<div class="gbw"><div class="gb" id="gb"><div class="in"><h3>${esc(pname(p))}</h3><small>${meta}</small><p>${esc(pdet(p))}</p></div><div class="cv"><div class="fc">${img}</div><div class="fcb"></div></div></div></div><div class="gb-hint">${t('flip')}</div>`;
    cv.replaceWith(w);
    const gb = document.getElementById('gb'); gb.querySelector('.cv').onclick = () => gb.classList.toggle('open');
    setTimeout(() => gb.classList.add('open'), 350);
  };
  // initial
  const saved = localStorage.getItem('col_lang'); if (saved && T[saved]) lang = saved;
  applyLang();
})();
