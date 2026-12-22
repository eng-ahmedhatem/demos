/* =========================================================
   DR3 — shared site script (every page)
   Works on [data-component] hooks, never on design classes.
   Depends on: config.js (window.DR3_CONFIG)
   ========================================================= */
(function () {
  'use strict';
  const C = window.DR3_CONFIG;
  const S = C._samples;
  document.documentElement.classList.add('js');

  /* ---------- helpers ---------- */
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => Array.from(r.querySelectorAll(s));
  const fmt = n => new Intl.NumberFormat('en-US').format(n);
  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

  /** value-or-sample: returns HTML; null values render the sample wrapped in a dev placeholder outline */
  function ph(value, sample, key, isNum) {
    const v = value ?? sample;
    const txt = isNum && typeof v === 'number' ? fmt(v) : v;
    const cls = isNum ? ' class="num"' : '';
    return value == null ? `<span${cls} data-placeholder="${key}">${txt}</span>` : (isNum ? `<span class="num">${txt}</span>` : String(txt));
  }
  /** tracking stub: GA4/Meta wiring is the developer's job; we push to dataLayer */
  function track(name, params) {
    window.dataLayer = window.dataLayer || [];
    window.dataLayer.push(Object.assign({ event: name }, params || {}));
  }
  function waLink(dept, text) {
    return 'https://wa.me/' + C.company.whatsapp[dept] + '?text=' + encodeURIComponent(text);
  }
  const WA_DEPTS = [
    { dept: 'retail', label: 'أفراد وبيوت', hint: 'سقف لبيتك أو فيلتك', text: 'السلام عليكم، محتاج استفسار عن سقف لبيتي' },
    { dept: 'b2b', label: 'مقاولين وشركات', hint: 'عرض سعر كميات', text: 'السلام عليكم، شركة/مقاول ومحتاج عرض سعر كميات' },
    { dept: 'export', label: 'تصدير', hint: 'Export inquiry', text: 'Hello, export inquiry / استفسار تصدير' }
  ];
  window.DR3 = { C, S, $, $$, fmt, ph, track, waLink, reduced };

  /* ---------- bind config values into [data-cfg] ---------- */
  function bindConfig() {
    const map = {
      phoneDisplay: () => C.company.phoneDisplay,
      yearsExperience: () => ph(C.company.yearsExperience, S.yearsExperience, 'YEARS_EXPERIENCE', true),
      warrantyYears: () => ph(C.warranty.years, S.warrantyYears, 'WARRANTY_YEARS', true),
      deliveryDays: () => ph(C.company.deliveryDays, S.deliveryDays, 'DELIVERY_DAYS', true),
      freeShipMin: () => `<span class="num">${fmt(C.pricing.freeShipMin)}</span>`,
      pricesUpdated: () => `<span class="num">${C.pricing.updated}</span>`,
      hours: () => ph(C.company.hours, S.hours, 'HOURS'),
      crNumber: () => ph(C.company.crNumber, S.crNumber, 'CR_NUMBER', true),
      addrOct: () => ph(C.company.branches[0].address, S.addrOct, 'ADDR_OCT'),
      addrBasatin: () => ph(C.company.branches[1].address, S.addrBasatin, 'ADDR_BASATIN'),
      year: () => `<span class="num">${new Date().getFullYear()}</span>`,
      faqInspection: () => ph(C.faq.inspection, S.faqInspection, 'FAQ_INSPECTION'),
      faqWarranty: () => ph(C.faq.warranty, S.faqWarranty, 'FAQ_WARRANTY'),
      colorClaim: () => ph(C.claims.colorClaim, S.colorClaim, 'COLOR_CLAIM'),
      callbackTime: () => ph(C.company.callbackTime, S.callbackTime, 'CALLBACK_TIME'),
      faqShowroom: () => ph(C.about.showroomFaq || null, S.faqShowroom, 'FAQ_SHOWROOM')
    };
    $$('[data-cfg]').forEach(el => { const f = map[el.dataset.cfg]; if (f) el.innerHTML = f(); });
    $$('[data-cfg-href="tel"]').forEach(a => a.href = 'tel:' + C.company.phoneTel);
    $$('[data-cfg-href="catalog"]').forEach(a => a.href = C.company.catalogPdf);
    $$('img[data-cfg-src="logo"]').forEach(i => { if (C.logo && i.src !== C.logo) i.src = C.logo; });
  }

  /* ---------- image fallback → premium placeholder ---------- */
  function imageFallback(img) {
    const box = document.createElement('div');
    box.className = 'ph-media';
    box.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg><span>' + (img.alt || '') + '</span>';
    img.replaceWith(box);
  }
  function watchImages(root) {
    $$('img[data-fallback]', root).forEach(img => {
      if (img.complete && img.naturalWidth === 0 && img.src) imageFallback(img);
      else img.addEventListener('error', () => imageFallback(img), { once: true });
    });
  }

  /* ---------- current page in nav (aria-current) ---------- */
  function currentNav() {
    const here = location.pathname.split('/').pop() || 'index.html';
    $$('.site-nav a, .drawer__list a, .site-footer a').forEach(a => { if (a.getAttribute('href') === here) a.setAttribute('aria-current', 'page'); });
  }

  /* ---------- header: shrink after 80px ---------- */
  function header() {
    const h = $('[data-component="site-header"]'); if (!h) return;
    const on = () => h.classList.toggle('is-scrolled', window.scrollY > 80);
    on(); window.addEventListener('scroll', on, { passive: true });
  }

  /* ---------- drawer (mobile menu) ---------- */
  function drawer() {
    const d = $('[data-component="drawer"]'); if (!d) return;
    const open = () => { d.classList.add('is-open'); d.setAttribute('aria-hidden', 'false'); document.body.style.overflow = 'hidden'; $('[data-drawer-close]', d).focus(); };
    const close = () => { d.classList.remove('is-open'); d.setAttribute('aria-hidden', 'true'); document.body.style.overflow = ''; };
    $$('[data-drawer-open]').forEach(b => b.addEventListener('click', open));
    $$('[data-drawer-close]', d).forEach(b => b.addEventListener('click', close));
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- WhatsApp department routing: floating menu (desktop) + bottom sheet ---------- */
  function waMenuHTML(source) {
    return '<p class="wa-menu__title">ابعت لمين؟</p>' + WA_DEPTS.map(d =>
      `<a href="${waLink(d.dept, d.text)}" target="_blank" rel="noopener" data-event="click_whatsapp_${source === 'float' ? 'float_' + d.dept : source}" data-dept="${d.dept}">
        <svg aria-hidden="true"><use href="#icon-wa"/></svg><span>${d.label}<small>${d.hint}</small></span></a>`).join('');
  }
  function waRouting() {
    const fl = $('[data-component="wa-float"]');
    if (fl) {
      $('.wa-menu', fl).innerHTML = waMenuHTML('float');
      const btn = $('button', fl);
      btn.addEventListener('click', () => { const o = fl.classList.toggle('is-open'); btn.setAttribute('aria-expanded', o); });
      document.addEventListener('click', e => { if (!fl.contains(e.target)) { fl.classList.remove('is-open'); btn.setAttribute('aria-expanded', false); } });
    }
    $$('[data-wa-custom]').forEach(a => { a.href = waLink(a.dataset.waCustom, a.dataset.waText || ''); });
    $$('[data-wa-dept]').forEach(a => { const d = WA_DEPTS.find(x => x.dept === a.dataset.waDept); if (d) a.href = waLink(d.dept, d.text); });
    const sheet = $('[data-component="wa-sheet"]'); if (!sheet) return;
    let last = null;
    const open = src => {
      $('.wa-menu', sheet).innerHTML = waMenuHTML(src);
      sheet.classList.add('is-open'); sheet.setAttribute('aria-hidden', 'false');
      $('.wa-menu a', sheet).focus();
    };
    const close = () => { sheet.classList.remove('is-open'); sheet.setAttribute('aria-hidden', 'true'); if (last) last.focus(); };
    $$('[data-wa-sheet]').forEach(b => b.addEventListener('click', () => { last = b; open(b.dataset.waSheet); }));
    $$('[data-sheet-close]', sheet).forEach(b => b.addEventListener('click', close));
    sheet.addEventListener('click', e => { if (e.target.closest('.wa-menu a')) close(); });
    document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
  }

  /* ---------- mobile sticky bar: hide while the keyboard is open ---------- */
  function mobileBar() {
    const bar = $('[data-component="mobile-bar"]'); if (!bar) return;
    const isField = el => el && /^(INPUT|SELECT|TEXTAREA)$/.test(el.tagName);
    document.addEventListener('focusin', e => { if (isField(e.target)) bar.classList.add('is-hidden'); });
    document.addEventListener('focusout', e => { if (isField(e.target)) bar.classList.remove('is-hidden'); });
  }

  /* ---------- reveal on scroll (once) ---------- */
  function reveal() {
    const els = $$('[data-reveal]');
    if (reduced || !('IntersectionObserver' in window)) { els.forEach(e => e.classList.add('is-in')); return; }
    const io = new IntersectionObserver(es => es.forEach(en => { if (en.isIntersecting) { en.target.classList.add('is-in'); io.unobserve(en.target); } }), { rootMargin: '0px 0px -8% 0px' });
    els.forEach(e => io.observe(e));
  }

  /* ---------- accordion: one open at a time ---------- */
  function accordions() {
    $$('[data-component="accordion"]').forEach(acc => {
      acc.addEventListener('toggle', e => {
        if (e.target.open) $$('details', acc).forEach(d => { if (d !== e.target) d.open = false; });
      }, true);
    });
  }

  /* ---------- corrugated profile (brand element) ---------- */
  function profilePath(mat, W = 1440, H = 72) {
    let d = 'M0 44';
    if (mat === 'tile') { for (let x = 0; x < W; x += 64) d += ` Q${x + 32} 4 ${x + 64} 44`; }
    else { for (let x = 0; x < W; x += 64) d += ` L${x + 12} 44 L${x + 22} 14 L${x + 42} 14 L${x + 52} 44 L${x + 64} 44`; }
    return d + ` L${W} ${H} L0 ${H} Z`;
  }
  function profiles() {
    $$('[data-component="profile"]').forEach(p => {
      p.innerHTML = `<svg viewBox="0 0 1440 72" preserveAspectRatio="none" aria-hidden="true">
        <path class="profile__sheet" d="${profilePath('sheet')}" fill="currentColor"/>
        <path class="profile__tile" d="${profilePath('tile')}" fill="currentColor" opacity="0"/></svg>`;
    });
  }
  /** signature moment: every profile on the page crossfades + lifts to the chosen material */
  function setProfileMaterial(mat) {
    $$('[data-component="profile"]').forEach(p => p.dataset.mat = mat);
  }
  window.DR3.setProfileMaterial = setProfileMaterial;
  window.DR3.watchImages = watchImages;

  /* ---------- roof drawing for the mini calculator ---------- */
  const ROOF_NAMES = { single: 'ميل واحد', gable: 'جملون', hip: 'هرمي', canopy: 'مظلة أو برجولة', area: 'عارف المساحة' };
  /* isometric roof illustration — real geometry, generated per roof type + material */
  /** darken/lighten a hex colour by amt (-1..1) */
  function shade(hex, amt) {
    const n = parseInt(hex.slice(1), 16), f = c => Math.max(0, Math.min(255, Math.round(c + (amt < 0 ? c * amt : (255 - c) * amt))));
    return '#' + [n >> 16, (n >> 8) & 255, n & 255].map(f).map(v => v.toString(16).padStart(2, '0')).join('');
  }
  function roofDrawing(roof, mat, color, noDims) {
    const L = 8, D = 5, H = 2.5, R = 1.7, c = 0.866;
    const iso = ([x, y, z]) => [(x - y) * c, (x + y) * 0.5 - z];
    const pts = a => a.map(p => iso(p).map(n => n.toFixed(2)).join(',')).join(' ');
    const lerp = (a, b, t) => a.map((v, i) => v + (b[i] - v) * t);
    const tile = mat === 'tile';
    const C = {
      roof: color ? [color, shade(color, -.14), shade(color, .16)] : (tile ? ['#C8683F', '#B0552F', '#D9805A'] : ['#AAB9CA', '#8DA0B6', '#C3CFDC']), /* front, side, back */
      line: tile ? '#6E2C12' : '#082441',
      wallF: '#F2EADC', wallS: '#E0D2BA', ink: '#082441', m: '#4F7FB0'
    };
    let id = 0;
    /* roof face with texture clipped inside; e0→e1 = eave edge, t1→t0 = top edge */
    function face(e0, e1, t1, t0, fill) {
      const poly = [e0, e1, t1, t0], k = 'rf' + (++id) + roof + mat;
      let lines = '';
      if (tile) {
        for (let t = 0.1; t < 1; t += 0.12) lines += `<polyline points="${pts([lerp(e0, t0, t), lerp(e1, t1, t)])}"/>`;
        for (let s = 0; s <= 1; s += 0.06) lines += `<polyline points="${pts([lerp(e0, e1, s), lerp(t0, t1, s)])}" stroke-opacity=".12"/>`;
      } else {
        for (let s = 0.03; s < 1; s += 0.055) lines += `<polyline points="${pts([lerp(e0, e1, s), lerp(t0, t1, s)])}"/>`;
      }
      return `<clipPath id="${k}"><polygon points="${pts(poly)}"/></clipPath>
        <polygon points="${pts(poly)}" fill="${fill}"/>
        <g clip-path="url(#${k})" stroke="${C.line}" stroke-opacity="${tile ? .35 : .28}" stroke-width="${tile ? 1.1 : 1.4}" fill="none">${lines}</g>
        <polygon points="${pts(poly)}" fill="none" stroke="${C.ink}" stroke-width="1.3" stroke-linejoin="round"/>`;
    }
    const wall = (poly, fill) => `<polygon points="${pts(poly)}" fill="${fill}" stroke="${C.ink}" stroke-width="1.2" stroke-linejoin="round"/>`;
    const shadow = `<polygon points="${pts([[0.4, 0.6, 0], [L + 0.9, 0.6, 0], [L + 0.9, D + 0.9, 0], [0.4, D + 0.9, 0]])}" fill="${C.ink}" fill-opacity=".07"/>`;
    const frontWall = wall([[0, D, 0], [L, D, 0], [L, D, H], [0, D, H]], C.wallF);
    const door = `<polygon points="${pts([[1.2, D, 0], [2.4, D, 0], [2.4, D, 1.6], [1.2, D, 1.6]])}" fill="${C.ink}" fill-opacity=".14"/>
      <polygon points="${pts([[4.2, D, 0.9], [6.2, D, 0.9], [6.2, D, 1.8], [4.2, D, 1.8]])}" fill="${C.m}" fill-opacity=".22" stroke="${C.ink}" stroke-opacity=".3"/>`;
    let body = '', bTop, bx = L * 0.62;
    if (roof === 'single') {
      body = shadow + wall([[L, 0, 0], [L, D, 0], [L, D, H], [L, 0, H + R]], C.wallS) + frontWall + door
        + face([0, D, H], [L, D, H], [L, 0, H + R], [0, 0, H + R], C.roof[0]);
      bTop = [bx, 0, H + R];
    } else if (roof === 'gable') {
      body = shadow + face([L, 0, H], [0, 0, H], [0, D / 2, H + R], [L, D / 2, H + R], C.roof[2])
        + wall([[L, 0, 0], [L, D, 0], [L, D, H], [L, D / 2, H + R], [L, 0, H]], C.wallS) + frontWall + door
        + face([0, D, H], [L, D, H], [L, D / 2, H + R], [0, D / 2, H + R], C.roof[0]);
      bTop = [bx, D / 2, H + R];
    } else if (roof === 'hip') {
      const r0 = [D / 2, D / 2, H + R], r1 = [L - D / 2, D / 2, H + R];
      body = shadow + face([L, 0, H], [0, 0, H], r0, r1, C.roof[2]) + face([0, 0, H], [0, D, H], r0, r0, C.roof[2])
        + wall([[L, 0, 0], [L, D, 0], [L, D, H], [L, 0, H]], C.wallS) + frontWall + door
        + face([L, D, H], [L, 0, H], r1, r1, C.roof[1]) + face([0, D, H], [L, D, H], r1, r0, C.roof[0]);
      bx = L / 2; bTop = [bx, D / 2, H + R];
    } else if (roof === 'canopy') {
      const hb = H + 0.7, hf = H, post = (x, y, z) => `<polyline points="${pts([[x, y, 0], [x, y, z]])}" stroke="${C.ink}" stroke-width="3" stroke-linecap="round"/>`;
      body = shadow + post(0, 0, hb) + post(L, 0, hb) + `<polygon points="${pts([[0, D + 1, 0], [L, D + 1, 0], [L, -0.2, 0], [0, -0.2, 0]])}" fill="${C.ink}" fill-opacity=".04"/>`
        + face([0, D, hf], [L, D, hf], [L, 0, hb], [0, 0, hb], C.roof[0])
        + `<polygon points="${pts([[0, D, hf], [L, D, hf], [L, D, hf - 0.18], [0, D, hf - 0.18]])}" fill="${C.roof[1]}" stroke="${C.ink}" stroke-width="1"/>`
        + post(0, D, hf - 0.18) + post(L, D, hf - 0.18);
      bTop = [bx, 0, hb];
    } else {
      let grid = '';
      for (let x = 1; x < L; x++) grid += `<polyline points="${pts([[x, 0, 0], [x, D, 0]])}"/>`;
      for (let y = 1; y < D; y++) grid += `<polyline points="${pts([[0, y, 0], [L, y, 0]])}"/>`;
      const ctr = iso([L / 2, D / 2, 0]);
      body = `<polygon points="${pts([[0, 0, 0], [L, 0, 0], [L, D, 0], [0, D, 0]])}" fill="${C.roof[2]}" stroke="${C.ink}" stroke-width="1.3"/>
        <g stroke="${C.ink}" stroke-opacity=".25" fill="none">${grid}</g>
        <text x="${ctr[0]}" y="${ctr[1] + 0.25}" text-anchor="middle" font-size=".9" font-weight="700" fill="${C.ink}" font-family="Readex Pro Variable,Readex Pro,sans-serif">م²</text>`;
    }
    /* dimension A along the front, on the ground */
    const yA = D + 1.3, a0 = iso([0, yA, 0]), a1 = iso([L, yA, 0]), am = iso([L / 2, yA, 0]);
    const tick = (p, q) => `<polyline points="${pts([p, q])}"/>`;
    let dims = `<g stroke="${C.m}" stroke-width="1.3" fill="none">${tick([0, yA, 0], [L, yA, 0])}${tick([0, D + 0.9, 0], [0, yA + 0.35, 0])}${tick([L, D + 0.9, 0], [L, yA + 0.35, 0])}</g>`;
    const label = (p, t) => `<g transform="translate(${p[0].toFixed(2)} ${p[1].toFixed(2)})"><rect x="-.62" y="-.5" width="1.24" height="1" rx=".24" fill="#FFFDF9" stroke="${C.m}" stroke-width="1.2" vector-effect="non-scaling-stroke"/><text y=".26" text-anchor="middle" font-size=".72" font-weight="700" fill="${C.ink}" font-family="Readex Pro Variable,Readex Pro,sans-serif">${t}</text></g>`;
    dims += label(am, 'A');
    if (roof !== 'area') {
      const eave = roof === 'canopy' ? [bx, D, H] : [bx, D, H];
      dims += `<polyline points="${pts([eave, bTop])}" stroke="${C.m}" stroke-width="2" stroke-dasharray="4 3" fill="none"/>`
        + `<circle cx="${iso(eave)[0]}" cy="${iso(eave)[1]}" r=".12" fill="${C.m}"/><circle cx="${iso(bTop)[0]}" cy="${iso(bTop)[1]}" r=".12" fill="${C.m}"/>`
        + label(iso(lerp(eave, bTop, .5)), 'B');
    }
    /* viewBox from geometry bounds */
    const all = [[0, 0, 0], [L, 0, 0], [L, D + 1.8, 0], [0, D + 1.8, 0], [0, 0, H + R + .4], [L, 0, H + R + .4], [L + 1, D + 1, 0]].map(iso);
    const xs = all.map(p => p[0]), ys = all.map(p => p[1]);
    const pad = .35, vb = [Math.min(...xs) - pad, Math.min(...ys) - pad, Math.max(...xs) - Math.min(...xs) + pad * 2, Math.max(...ys) - Math.min(...ys) + pad * 2];
    return `<svg viewBox="${vb.map(n => n.toFixed(2)).join(' ')}" role="img" aria-label="رسمة سقف ${ROOF_NAMES[roof]} من ${tile ? 'قرميد' : 'بديل صاج'}، وعليها المقاسات A وB" style="stroke-width:.04">
      <g style="vector-effect:non-scaling-stroke">${body}${noDims ? '' : dims}</g></svg>`;
  }
  window.DR3.roofDrawing = roofDrawing;
  window.DR3.ROOF_NAMES = ROOF_NAMES;

  /* ---------- C1 mini: step 1 only, continues to the full calculator with state ---------- */
  function calcMini() {
    $$('[data-component="calc-mini"]').forEach(box => {
      let state = { mat: box.dataset.mat || 'sheet', roof: 'single' };
      try { const s = JSON.parse(localStorage.getItem('dr3_calc_step1')); if (s && s.mat && s.roof) state = s; } catch (e) { /* storage off */ }
      if (box.dataset.mat) state.mat = box.dataset.mat;
      const draw = $('[data-mini-drawing]', box), read = $('[data-mini-readout]', box), go = $('[data-mini-go]', box);
      let started = false;
      function render() {
        $$('[data-mat]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.mat === state.mat));
        $$('[data-roof]', box).forEach(b => b.setAttribute('aria-pressed', b.dataset.roof === state.roof));
        if (draw) draw.innerHTML = roofDrawing(state.roof, state.mat);
        if (read) {
          const p = C.products.find(x => x.type === state.mat && x.origin === 'tr');
          read.innerHTML = `<span>${ROOF_NAMES[state.roof]}</span><span>${state.mat === 'tile' ? 'قرميد بلاستيك' : 'بديل صاج UPVC'}</span><span>طول ${p.availableLengths.map(l => `<span class="num">${l}</span>`).join(' · ')} م</span>`;
        }
        go.href = `calculator.html?type=${state.mat}&roof=${state.roof}`;
        setProfileMaterial(state.mat);
        try { localStorage.setItem('dr3_calc_step1', JSON.stringify(state)); } catch (e) { /* storage off */ }
      }
      box.addEventListener('click', e => {
        const b = e.target.closest('button'); if (!b) return;
        if (b.dataset.mat) state.mat = b.dataset.mat;
        if (b.dataset.roof) state.roof = b.dataset.roof;
        if (!started) { started = true; track('use_calc_start', { source: 'hero_mini' }); }
        render();
      });
      render();
    });
  }


  /* ---------- mega menus: product cards from config (static links stay as no-JS fallback) ---------- */
  function megaMenus() {
    const ON = { eg: 'مصري', tr: 'تركي', kr: 'كوري' };
    $$('[data-mega]').forEach(menu => {
      const type = menu.dataset.mega;
      const ps = C.products.filter(p => p.type === type);
      const extra = C.products.find(p => p.tab === type);
      menu.innerHTML = ps.map(p => `<li><a class="mega__card" href="template-product.html?p=${p.slug}" data-slug="/product/${p.slug}/">
          <span class="mega__layers" aria-hidden="true">${[0, 1, 2, 3].map(i => `<i style="height:${i < p.layers ? 100 : 25}%"></i>`).join('')}</span>
          <b>${p.name}</b><span class="mega__price">${p.layers} ${p.layers > 2 ? 'طبقات' : 'طبقة'} · يبدأ من <b>${ph(p.priceFrom, p.priceFromSample, 'product.priceFrom', true)}</b> ج / ${p.priceUnit}</span></a></li>`).join('')
        + `<li class="mega__side"><a href="${type === 'tile' ? 'category-tiles.html' : 'category-sheets.html'}">${type === 'tile' ? 'قرميد بلاستيك' : 'بديل الصاج'} <svg aria-hidden="true"><use href="#icon-arrow"/></svg></a>`
        + (extra ? `<a href="template-product.html?p=${extra.slug}" data-slug="/product/${extra.slug}/">${extra.name} <svg aria-hidden="true"><use href="#icon-arrow"/></svg></a>` : '')
        + `<a href="calculator.html" data-event="click_calc_header">حاسبة الأسقف <svg aria-hidden="true"><use href="#icon-arrow"/></svg></a></li>`;
    });
  }


  /* ---------- warranty ruler: one tick per year from config ---------- */
  function warrantyRuler() {
    $$('[data-component="warranty-ruler"]').forEach(r => {
      const n = C.warranty.years ?? S.warrantyYears;
      $('[data-ruler-ticks]', r).innerHTML = Array.from({ length: n + 1 }, (_, i) => `<span>${i % 2 === 0 || n <= 6 ? `<b class="num">${i}</b>` : ''}</span>`).join('');
    });
  }

  /* ---------- global event tracking via data-event ---------- */
  function events() {
    document.addEventListener('click', e => {
      const el = e.target.closest('[data-event]'); if (!el || el.type === 'submit') return;   /* submits are tracked on a valid submit only */
      track(el.dataset.event, { source: el.dataset.source || el.closest('[data-section]')?.dataset.section || 'global', department: el.dataset.dept });
    });
  }

  /* ---------- boot ---------- */
  document.addEventListener('DOMContentLoaded', () => {
    bindConfig(); currentNav(); megaMenus(); warrantyRuler(); profiles(); header(); drawer(); waRouting(); mobileBar(); accordions(); calcMini(); events();
    watchImages(document); reveal();
  });
})();
