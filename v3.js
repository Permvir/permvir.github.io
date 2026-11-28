(function () {
  const X = {
    en: { add: '+ Add', mcon: 'Customer service', macct: 'My account', mhow: 'How to order', mtrk: 'Track your order',
      trkSub: 'Enter your order number and the phone number you used.', st1: 'Order placed', st2: 'Payment confirmed', st3: 'Left the library', st4: 'With the shipping company', st5: 'Received',
      lastpt: 'Last point', nolast: 'Not updated yet', route: 'Delivery route', from: 'From', to: 'To', mapnote: 'The map is approximate.', trkcan: 'This order was cancelled.', courierL: 'Shipping company', trkL: 'Tracking no.', placed: 'Placed on', libr: 'Coloring library',
      sup: 'Customer service', supsub: 'We are here to help. Reach us any way you like.', supwa: 'Chat on WhatsApp', supcall: 'Call us', supform: 'Send us a message', faq: 'Common questions', yourphone: 'Your phone (optional)',
      q1: 'How do I pay?', q2: 'How do I track my order?', a2: 'Open "Track your order" from the menu and enter your order number and phone.', q3: 'How much is delivery?', a3: 'The fee is shown per governorate when you check out. E-books have no delivery fee.', q4: 'I did not get my e-book.', a4: 'Message us on WhatsApp with your order number.',
      chatHi: 'Hi! How can we help?', chatSent: 'Thanks! We got your message and will reply soon.', back: 'Back to the shop', home: 'Home', suptitle: 'Chat with us', gotrk: 'Track', chatph: 'Write your message' },
    ar: { add: '+ أضف', mcon: 'خدمة العملاء', macct: 'حسابي', mhow: 'إزاي تطلب', mtrk: 'تتبّع طلبك',
      trkSub: 'اكتب رقم الطلب ورقم التليفون اللي استخدمته.', st1: 'تم استلام الطلب', st2: 'تم تأكيد الدفع', st3: 'خرج من المكتبة', st4: 'مع شركة الشحن', st5: 'تم الاستلام',
      lastpt: 'آخر نقطة', nolast: 'لم يتم التحديث بعد', route: 'مسار التوصيل', from: 'من', to: 'إلى', mapnote: 'الخريطة تقريبية.', trkcan: 'تم إلغاء هذا الطلب.', courierL: 'شركة الشحن', trkL: 'رقم التتبع', placed: 'تاريخ الطلب', libr: 'مكتبة Coloring',
      sup: 'خدمة العملاء', supsub: 'إحنا هنا نساعدك. كلمنا بالطريقة اللي تناسبك.', supwa: 'تحدث على واتساب', supcall: 'اتصل بنا', supform: 'ابعتلنا رسالة', faq: 'أسئلة شائعة', yourphone: 'رقم تليفونك (اختياري)',
      q1: 'أدفع إزاي؟', q2: 'أتابع طلبي إزاي؟', a2: 'افتح "تتبّع طلبك" من القائمة واكتب رقم الطلب والتليفون.', q3: 'التوصيل بكام؟', a3: 'الرسوم بتظهر لكل محافظة وقت إتمام الطلب. الكتب الإلكترونية من غير رسوم توصيل.', q4: 'ماوصلنيش الكتاب الإلكتروني.', a4: 'ابعتلنا على واتساب ومعاك رقم الطلب.',
      chatHi: 'أهلاً! نقدر نساعدك إزاي؟', chatSent: 'شكرًا! وصلتنا رسالتك وهنرد قريب.', back: 'الرجوع للمتجر', home: 'الرئيسية', suptitle: 'تحدث معنا', gotrk: 'تتبّع', chatph: 'اكتب رسالتك' },
    es: { add: '+ Añadir', mcon: 'Atención al cliente', macct: 'Mi cuenta', mhow: 'Cómo pedir', mtrk: 'Seguir tu pedido',
      trkSub: 'Escribe tu número de pedido y el teléfono que usaste.', st1: 'Pedido recibido', st2: 'Pago confirmado', st3: 'Salió de la biblioteca', st4: 'Con la empresa de envío', st5: 'Recibido',
      lastpt: 'Último punto', nolast: 'Aún sin actualizar', route: 'Ruta de entrega', from: 'Desde', to: 'Hasta', mapnote: 'El mapa es aproximado.', trkcan: 'Este pedido fue cancelado.', courierL: 'Empresa de envío', trkL: 'N.º de seguimiento', placed: 'Pedido el', libr: 'Biblioteca Coloring',
      sup: 'Atención al cliente', supsub: 'Estamos para ayudarte. Escríbenos como prefieras.', supwa: 'Chatear por WhatsApp', supcall: 'Llámanos', supform: 'Envíanos un mensaje', faq: 'Preguntas frecuentes', yourphone: 'Tu teléfono (opcional)',
      q1: '¿Cómo pago?', q2: '¿Cómo sigo mi pedido?', a2: 'Abre "Seguir tu pedido" en el menú y escribe tu número de pedido y teléfono.', q3: '¿Cuánto cuesta el envío?', a3: 'La tarifa se muestra por provincia al finalizar. Los libros electrónicos no tienen envío.', q4: 'No recibí mi libro electrónico.', a4: 'Escríbenos por WhatsApp con tu número de pedido.',
      chatHi: '¡Hola! ¿En qué podemos ayudarte?', chatSent: '¡Gracias! Recibimos tu mensaje y responderemos pronto.', back: 'Volver a la tienda', home: 'Inicio', suptitle: 'Chatea con nosotros', gotrk: 'Seguir', chatph: 'Escribe tu mensaje' },
    de: { add: '+ Hinzufügen', mcon: 'Kundenservice', macct: 'Mein Konto', mhow: 'So bestellst du', mtrk: 'Bestellung verfolgen',
      trkSub: 'Gib deine Bestellnummer und die verwendete Telefonnummer ein.', st1: 'Bestellung eingegangen', st2: 'Zahlung bestätigt', st3: 'Hat die Bibliothek verlassen', st4: 'Beim Versandunternehmen', st5: 'Erhalten',
      lastpt: 'Letzter Punkt', nolast: 'Noch nicht aktualisiert', route: 'Lieferroute', from: 'Von', to: 'Nach', mapnote: 'Die Karte ist ungefähr.', trkcan: 'Diese Bestellung wurde storniert.', courierL: 'Versandunternehmen', trkL: 'Sendungsnr.', placed: 'Bestellt am', libr: 'Coloring Bibliothek',
      sup: 'Kundenservice', supsub: 'Wir helfen gern. Erreiche uns, wie du möchtest.', supwa: 'Per WhatsApp chatten', supcall: 'Anrufen', supform: 'Schreib uns eine Nachricht', faq: 'Häufige Fragen', yourphone: 'Deine Telefonnummer (optional)',
      q1: 'Wie bezahle ich?', q2: 'Wie verfolge ich meine Bestellung?', a2: 'Öffne im Menü "Bestellung verfolgen" und gib Bestellnummer und Telefon ein.', q3: 'Was kostet die Lieferung?', a3: 'Die Gebühr wird beim Bezahlen je Gouvernement angezeigt. E-Books haben keine Lieferkosten.', q4: 'Ich habe mein E-Book nicht erhalten.', a4: 'Schreib uns per WhatsApp mit deiner Bestellnummer.',
      chatHi: 'Hallo! Wie können wir helfen?', chatSent: 'Danke! Wir haben deine Nachricht und antworten bald.', back: 'Zurück zum Shop', home: 'Start', suptitle: 'Chatte mit uns', gotrk: 'Verfolgen', chatph: 'Schreibe deine Nachricht' }
  };
  for (const k of Object.keys(X)) T[k] = Object.assign(T[k] || {}, X[k]);
  const $$ = (s) => document.querySelector(s), $A = (s) => [...document.querySelectorAll(s)];
  const CITY = { alexandria: [29.92, 31.2, 'الإسكندرية'], aswan: [32.9, 24.09, 'أسوان'], asyut: [31.18, 27.18, 'أسيوط'], assiut: [31.18, 27.18, 'أسيوط'], cairo: [31.24, 30.04, 'القاهرة'], fayoum: [30.84, 29.31, 'الفيوم'], giza: [31.2, 30.01, 'الجيزة'], hurghada: [33.8, 27.26, 'الغردقة'], luxor: [32.65, 25.7, 'الأقصر'], mansoura: [31.38, 31.04, 'المنصورة'], minya: [30.75, 28.1, 'المنيا'], 'port said': [32.3, 31.26, 'بورسعيد'], suez: [32.55, 29.97, 'السويس'], tanta: [31.0, 30.79, 'طنطا'], damietta: [31.82, 31.42, 'دمياط'], ismailia: [32.27, 30.6, 'الإسماعيلية'], zagazig: [31.5, 30.58, 'الزقازيق'], 'beni suef': [31.1, 29.07, 'بني سويف'], sohag: [31.7, 26.56, 'سوهاج'], qena: [32.72, 26.16, 'قنا'], damanhur: [30.47, 31.03, 'دمنهور'], banha: [31.18, 30.46, 'بنها'], 'kafr el sheikh': [30.94, 31.11, 'كفر الشيخ'] };
  const findCity = (s) => { if (!s) return null; const l = String(s).toLowerCase(); for (const k of Object.keys(CITY)) if (l.includes(k) || String(s).includes(CITY[k][2])) return { k, v: CITY[k] }; return null; };
  const OUT = [[25, 31.65], [29, 30.9], [31, 31.6], [32.3, 31.25], [34.25, 31.3], [34.9, 29.5], [34.25, 27.75], [33.55, 28.4], [32.65, 29.95], [33.1, 28.35], [33.8, 27.25], [33.95, 26.75], [34.9, 25.05], [35.5, 23.9], [36.9, 22.2], [36.9, 22], [25, 22]];
  const PX = (lon) => ((lon - 24.5) * 22).toFixed(1), PY = (lat) => ((32 - lat) * 22).toFixed(1);
  function mapSvg(o) {
    const org = CITY.alexandria, dc = findCity(o.gov), lp = findCity(o.last_point);
    const dst = dc ? dc.v : null; const ar_ = ar();
    const nm = (c, k) => ar_ ? c[2] : k.replace(/\b\w/g, (x) => x.toUpperCase());
    let cur = org; if (o.status === 'delivered' && dst) cur = dst; else if (o.status === 'shipped') cur = lp ? lp.v : (dst ? [(org[0] + dst[0]) / 2, (org[1] + dst[1]) / 2] : org);
    const poly = OUT.map((p) => PX(p[0]) + ',' + PY(p[1])).join(' ');
    let s = `<svg viewBox="0 0 280 230" class="emap" role="img" aria-label="${esc(t('route'))}"><polygon points="${poly}" fill="#e8f5ec" stroke="#9ccdaa" stroke-width="1.5"/>`;
    const X1 = PX(org[0]), Y1 = PY(org[1]);
    if (dst) { const X2 = PX(dst[0]), Y2 = PY(dst[1]); s += `<path d="M${X1},${Y1} Q${(+X1 + +X2) / 2 + 18},${(+Y1 + +Y2) / 2} ${X2},${Y2}" fill="none" stroke="#2e9e4f" stroke-width="2" stroke-dasharray="5 4"/><circle cx="${X2}" cy="${Y2}" r="5" fill="#d64545"/><text x="${+X2 + 8}" y="${+Y2 + 4}" font-size="10" fill="#444">${esc(nm(dst, dc.k))}</text>`; }
    s += `<circle cx="${X1}" cy="${Y1}" r="5" fill="#2e9e4f"/><text x="${+X1 - 2}" y="${+Y1 - 9}" font-size="10" fill="#444" text-anchor="middle">${esc(ar_ ? 'الإسكندرية' : 'Alexandria')}</text>`;
    s += `<g class="pos"><circle cx="${PX(cur[0])}" cy="${PY(cur[1])}" r="9" fill="#2e9e4f" opacity=".25"><animate attributeName="r" values="7;14;7" dur="1.8s" repeatCount="indefinite"/></circle><text x="${PX(cur[0])}" y="${+PY(cur[1]) + 5}" font-size="15" text-anchor="middle">${o.status === 'delivered' ? '📍' : '🚚'}</text></g></svg>`;
    return s;
  }
  function trackHtml(r) {
    const ord = { new: 1, paid: 2, packed: 3, shipped: 4, delivered: 5 };
    if (r.status === 'cancelled') return `<div class="note err">${esc(r.number)}: ${t('trkcan')}</div>`;
    const n = ord[r.status] || 1; let steps = '';
    for (let i = 1; i <= 5; i++) steps += `<li class="${i < n ? 'done' : i === n ? 'now' : ''}"><span class="dot">${i < n || (i === n && i === 5) ? '✓' : i}</span><span class="lb">${t('st' + i)}${i === 4 && r.courier ? `<small>${esc(r.courier)}${r.tracking ? ' · ' + esc(r.tracking) : ''}</small>` : ''}</span></li>`;
    return `<div class="trk"><div class="trkh"><b>${esc(r.number)}</b><span>${t('total')}: ${egp(r.total)}</span></div><ol class="steps">${steps}</ol>
      <div class="lastp"><span>📍 ${t('lastpt')}:</span> <b>${r.last_point ? esc(r.last_point) : t('nolast')}</b></div>
      <h3>${t('route')}</h3>${mapSvg(r)}<p class="muted" style="font-size:.8rem">${t('from')}: ${t('libr')} · ${t('to')}: ${esc(r.gov || '')} · ${t('mapnote')}</p></div>`;
  }
  // ---------- pages ----------
  const main = $$('main.wrap');
  const hero = $$('.hero');
  const how = $$('#how'), trk = $$('#track'), con = $$('#contact');
  // restructure content of separate pages
  trk.innerHTML = `<h2 data-t="mtrk"></h2><p class="muted" data-t="trkSub"></p><div class="row f"><input id="tn" data-ph="ordno" style="max-width:220px"><input id="tp" data-ph="phone" style="max-width:200px"><button class="btn" id="tgo" data-t="trkgo"></button></div><div id="tres" style="margin-top:12px"></div>`;
  how.innerHTML = `<h2 data-t="mhow"></h2><ol class="hl"><li data-t="h1"></li><li data-t="h2"></li><li data-t="h3"></li></ol><p class="muted" data-t="nocard"></p><div class="row"><a class="btn" href="#/" data-t="back"></a></div>`;
  con.innerHTML = `<h2 data-t="sup"></h2><p class="muted" data-t="supsub"></p><div class="row" style="margin:10px 0"><a class="btn" id="cwa" target="_blank" rel="noopener" data-t="supwa"></a><a class="btn ghost" href="tel:+201068071558">📞 <span data-t="supcall"></span> +20 106 807 1558</a></div>
  <h3 data-t="supform"></h3><div class="f"><input id="cn" data-ph="yourname"><input id="cp" data-ph="yourphone" type="tel"><textarea id="cm" rows="3" data-ph="msg"></textarea></div><div class="row" style="margin-top:8px"><button class="btn" id="csend" data-t="send"></button><span id="cres"></span></div>
  <h3 data-t="faq"></h3><div class="faq"><details><summary data-t="q1"></summary><p data-t="h2"></p></details><details><summary data-t="q2"></summary><p data-t="a2"></p></details><details><summary data-t="q3"></summary><p data-t="a3"></p></details><details><summary data-t="q4"></summary><p data-t="a4"></p></details></div>`;
  $$('#csend').onclick = async () => { const m = $$('#cm').value.trim(); if (!m) return; try { await rest('inquiries', { method: 'POST', body: JSON.stringify({ name: $$('#cn').value.trim().slice(0, 80), phone: $$('#cp').value.trim().slice(0, 30) || null, message: m.slice(0, 1000) }), headers: { Prefer: 'return=minimal' } }); $$('#cm').value = ''; $$('#cres').textContent = t('chatSent'); } catch (e) { $$('#cres').textContent = e.message; } };
  $$('#tgo').onclick = async () => {
    const n = $$('#tn').value.trim().toUpperCase(), p = $$('#tp').value.trim(); if (!n || !p) return;
    try { const r = await rest('rpc/track_order', { method: 'POST', body: JSON.stringify({ p_number: n, p_phone: p }) }); $$('#tres').innerHTML = r ? trackHtml(r) : `<div class="note err">${t('notfound')}</div>`; }
    catch (e) { $$('#tres').innerHTML = `<div class="note err">${esc(e.message)}</div>`; }
  };
  const PAGES = { '#/track': trk, '#/how': how, '#/support': con };
  function route() {
    const h = location.hash; const pg = PAGES[h];
    document.body.dataset.page = pg ? h.slice(2) : 'home';
    [trk, how, con].forEach((e) => { e.style.display = e === pg ? '' : 'none'; });
    document.title = pg ? t(h === '#/track' ? 'mtrk' : h === '#/how' ? 'mhow' : 'sup') + ' | Coloring' : TITLE;
    if (pg) window.scrollTo(0, 0);
  }
  const TITLE = document.title;
  window.addEventListener('hashchange', route);
  // menu routing (capture so the old scroll handler does not run)
  document.addEventListener('click', (e) => {
    const b = e.target.closest('#sm button[data-mi]'); if (!b) return;
    const id = b.dataset.mi, map = { trk: '#/track', how: '#/how', con: '#/support' };
    if (map[id]) { e.stopImmediatePropagation(); e.preventDefault(); $$('#sm').classList.remove('on'); $$('#sm-ov').classList.remove('on'); location.hash = map[id]; route(); }
    else if (id === 'acct') { e.stopImmediatePropagation(); $$('#sm').classList.remove('on'); $$('#sm-ov').classList.remove('on'); $$('#acctBtn').click(); }
    else if (id === 'home' || id === 'books') { if (location.hash) { history.replaceState(null, '', location.pathname); route(); } }
  }, true);
  // extra menu item
  new MutationObserver(() => { const m = $$('#sm'); if (m && !m.querySelector('[data-mi=acct]')) { const l = m.querySelector('[data-mi=lang]'); const b = document.createElement('button'); b.className = 'mi'; b.dataset.mi = 'acct'; b.textContent = '👤 ' + t('macct'); if (l) l.before(b); else m.append(b); } }).observe($$('#sm'), { childList: true });
  // footer links
  const ft = $$('footer'); ft.insertAdjacentHTML('afterbegin', `<a href="#/track" data-t="mtrk"></a> · <a href="#/how" data-t="mhow"></a> · <a href="#/support" data-t="sup"></a> · `);
  // chat bubble
  const cb = document.createElement('button'); cb.id = 'chatb'; cb.textContent = '💬'; cb.setAttribute('aria-label', 'Chat'); document.body.appendChild(cb);
  const cp = document.createElement('div'); cp.id = 'chatp'; document.body.appendChild(cp);
  function chatRender() { cp.innerHTML = `<div class="ch"><b>${t('suptitle')}</b><button id="chx" aria-label="close">×</button></div><div class="cb"><div class="bub">${t('chatHi')}</div><div id="chm"></div></div><div class="cf"><input id="chi" placeholder="${esc(t('chatph'))}"><button class="btn sm" id="chs">${t('send')}</button></div><a class="wl" target="_blank" rel="noopener" href="${wa('Hello Coloring, I have a question.')}">${t('supwa')}</a>`;
    $$('#chx').onclick = () => cp.classList.remove('on');
    $$('#chs').onclick = async () => { const i = $$('#chi'), m = i.value.trim(); if (!m) return; i.value = ''; $$('#chm').insertAdjacentHTML('beforeend', `<div class="bub me">${esc(m)}</div>`); try { await rest('inquiries', { method: 'POST', body: JSON.stringify({ name: (typeof U !== 'undefined' && U && U.name) || 'Chat', phone: (typeof U !== 'undefined' && U && U.phone) || null, message: m.slice(0, 1000) }), headers: { Prefer: 'return=minimal' } }); $$('#chm').insertAdjacentHTML('beforeend', `<div class="bub">${t('chatSent')}</div>`); } catch (e) { $$('#chm').insertAdjacentHTML('beforeend', `<div class="bub">${esc(e.message)}</div>`); } };
    $$('#chi').onkeydown = (e) => { if (e.key === 'Enter') $$('#chs').click(); }; }
  cb.onclick = () => { chatRender(); cp.classList.toggle('on'); };
  // animated wordmark
  const logoA = $$('.top > a'); const wm = document.createElement('a'); wm.id = 'wm'; wm.href = './'; wm.setAttribute('aria-label', 'Coloring');
  const cols = ['#e53935', '#fb8c00', '#fdd835', '#43a047', '#1e88e5', '#8e24aa', '#ec407a', '#00acc1'];
  wm.innerHTML = [...'Coloring'].map((c, i) => `<span style="--c:${cols[i]};--i:${i}">${c}</span>`).join('') + '<i class="em">🖍️</i>';
  logoA.after(wm);
  const EM = ['🎨', '🖍️', '✨', '🌈', '⭐', '🖌️'];
  wm.addEventListener('click', (e) => {
    e.preventDefault(); wm.classList.remove('go'); void wm.offsetWidth; wm.classList.add('go');
    const r = wm.getBoundingClientRect();
    for (let i = 0; i < 8; i++) { const s = document.createElement('span'); s.className = 'burst'; s.textContent = EM[i % EM.length]; s.style.left = (r.left + r.width / 2) + 'px'; s.style.top = (r.top + r.height / 2) + 'px'; s.style.setProperty('--dx', (Math.cos(i / 8 * 6.283) * 70) + 'px'); s.style.setProperty('--dy', (Math.sin(i / 8 * 6.283) * 50 - 30) + 'px'); document.body.appendChild(s); setTimeout(() => s.remove(), 1000); }
    setTimeout(() => { wm.classList.remove('go'); }, 1300);
    if (location.hash) { history.replaceState(null, '', location.pathname); route(); }
    window.scrollTo({ top: 0, behavior: 'smooth' });
  });
  setInterval(() => { if (!wm.classList.contains('go')) { wm.classList.add('idle'); setTimeout(() => wm.classList.remove('idle'), 1200); } }, 6000);
  // session: remember the signed-in customer and refresh the token when they return
  const oSet = setUser;
  setUser = function (j, extra) { oSet(j, extra); try { if (j.refresh_token) localStorage.setItem('col_rt', j.refresh_token); } catch (e) { } };
  (async () => { const rt = localStorage.getItem('col_rt'); if (!rt || !localStorage.getItem('col_user')) return; try { const j = await authCall('token?grant_type=refresh_token', { refresh_token: rt }); setUser(j); } catch (e) { if (/invalid|expired|not found/i.test(e.message)) { localStorage.removeItem('col_rt'); localStorage.removeItem('col_user'); U = null; renderAcct(); } } })();
  const oa = applyLang;
  applyLang = function () { oa(); route(); if (cp.classList.contains('on')) chatRender(); };
  applyLang();
})();
