/* =========================================================
   DR3 — Product page (WooCommerce single product, catalog mode, order on WhatsApp)
   Prototype: the product comes from DR3_CONFIG by ?p=slug (default tile-tr).
   WordPress: the same hooks are filled by the WooCommerce product + its variations.
   Runs in two passes: (1) now — prepare data-* presets for the shared components,
   (2) on DOMContentLoaded — bind the variant chips, order box, colour preview and sync with C1.
   ========================================================= */
(function () {
  'use strict';
  const D = window.DR3, C = window.DR3_CONFIG;
  const $ = D.$, $$ = D.$$, fmt = D.fmt, ph = D.ph, track = D.track;
  const ON = { eg: 'مصري', tr: 'تركي', kr: 'كوري' };
  const slug = new URLSearchParams(location.search).get('p') || 'tile-tr';
  const p = C.products.find(x => x.slug === slug) || C.products.find(x => x.slug === 'tile-tr');
  const isMain = p.type === 'sheet' || p.type === 'tile';
  const typeName = p.type === 'tile' ? 'قرميد بلاستيك' : 'بديل صاج UPVC';
  const catName = p.type === 'tile' || p.tab === 'tile' ? 'قرميد بلاستيك' : 'بديل الصاج';
  const h1 = isMain ? `${typeName} ${ON[p.origin]} ${p.layers} ${p.layers > 2 ? 'طبقات' : 'طبقة'}` : p.name;
  const state = { t: p.thicknesses[1] || p.thicknesses[0], L: p.availableLengths[p.availableLengths.length - 1], color: (p.colors || [{}])[0].n, qty: 1 };

  /* ---------- pass 1: presets for shared components ---------- */
  const calc = $('[data-component="calculator"]');
  if (calc) calc.dataset.preset = JSON.stringify({ type: p.type, origin: p.origin, t: state.t, color: state.color, roof: p.type === 'tile' ? 'gable' : 'single' });
  $$('[data-component="layers"]').forEach(l => { l.dataset.type = p.type; l.dataset.origin = p.origin; });
  const rel = $('[data-component="related"]');
  if (rel) {
    const alt = C.products.filter(x => x.type === p.type && x.slug !== p.slug).map(x => x.slug);
    const acc = C.products.filter(x => x.tab === p.type).map(x => x.slug);
    rel.dataset.slugs = acc.concat(alt).join(',');
  }
  if (!isMain) $$('[data-main-only]').forEach(el => el.remove());

  /* ---------- helpers ---------- */
  const unit = () => {
    if (!isMain) return null;
    const k = p.calc;
    if (k.pricePerMeter) return { v: k.pricePerMeter[String(state.t)], u: 'متر طولي' };
    return { v: k.pricePerSheet[`${state.t}|${state.L}`], u: 'لوح' };
  };
  /* price of one sheet for any thickness × length (option cards show it) */
  const priceFor = (t, L) => {
    if (!isMain) return null; const k = p.calc;
    if (k.pricePerMeter) { const v = k.pricePerMeter[String(t)]; return v == null ? null : v * L; }
    return k.pricePerSheet[`${t}|${L}`] ?? null;
  };
  const colorHex = () => ((p.colors || []).find(c => c.n === state.color) || {}).c;

  /* ---------- fill static fields ---------- */
  function fill() {
    document.title = `${h1} | السعر والمقاسات والألوان — درع التميز`;
    $$('[data-p="h1"]').forEach(el => el.textContent = h1);
    $$('[data-p="name"]').forEach(el => el.textContent = p.name);
    $$('[data-p="cat"]').forEach(el => el.textContent = catName);
    $$('[data-p="layers"]').forEach(el => el.innerHTML = p.layers ? `<span class="num">${p.layers}</span>` : '—');
    $$('[data-p="warranty"]').forEach(el => el.innerHTML = ph(p.warrantyYears, C._samples.warrantyYears, 'product.warrantyYears', true));
    $$('[data-p="best"]').forEach(el => el.textContent = p.bestFor || '—');
    $$('[data-p="origin"]').forEach(el => el.textContent = p.origin ? ON[p.origin] : '—');
    $$('[data-p="totalWidth"]').forEach(el => el.innerHTML = p.calc ? ph(null, p.calc.totalWidth, 'totalWidth', true) + ' م' : '—');
    $$('[data-p="effWidth"]').forEach(el => el.innerHTML = p.calc ? ph(null, p.calc.effectiveWidth, 'effectiveWidth', true) + ' م' : '—');
    $$('[data-p="lengths"]').forEach(el => el.innerHTML = p.availableLengths.map(l => `<span class="num">${l}</span>`).join(' · ') + ' م');
    $$('[data-p="thicksHl"]').forEach(el => el.innerHTML = `<span class="hl-list" dir="ltr">${p.thicknesses.map(t => `<span class="num">${t}</span>`).join('')}</span><small>مم</small>`);
    $$('[data-p="lengthsHl"]').forEach(el => el.innerHTML = `<span class="hl-list" dir="ltr">${p.availableLengths.map(t => `<span class="num">${t}</span>`).join('')}</span><small>م</small>`);
    $$('[data-p="thicks"]').forEach(el => el.innerHTML = p.thicknesses.map(t => `<span class="num">${t}</span>`).join(' · ') + ' مم');
    $$('[data-p="weight"]').forEach(el => el.innerHTML = '<span data-placeholder="WEIGHT">حسب السُمك</span>');
    $$('[data-p="colors"]').forEach(el => el.textContent = (p.colors || []).map(c => c.n).join('، '));
    $$('[data-p="visual"]').forEach(el => el.innerHTML = D.productVisual ? D.productVisual(p) : '');
  }

  /* ---------- P2 variants + price + order on WhatsApp ---------- */
  function renderBuy() {
    $$('[data-v-t]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.vT === +state.t));
    $$('[data-v-l]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.vL === +state.L));
    $$('[data-v-color]').forEach(b => b.setAttribute('aria-pressed', b.dataset.vColor === state.color));
    $$('[data-p="colorName"]').forEach(el => el.textContent = state.color);
    const pr = v => v == null ? 'اسأل' : `<span class="num">${fmt(Math.round(v))}</span> ج`;
    $$('[data-vp-t]').forEach(el => el.innerHTML = pr(priceFor(+el.dataset.vpT, state.L)));
    $$('[data-vp-l]').forEach(el => el.innerHTML = pr(priceFor(state.t, +el.dataset.vpL)));
    const u = unit();
    $$('[data-p="price"]').forEach(el => el.innerHTML = u && u.v != null ? (p.calc.sample ? `<span class="num" data-placeholder="PRICE">${fmt(Math.round(u.v))}</span>` : `<span class="num">${fmt(Math.round(u.v))}</span>`) : 'اسأل عن السعر');
    $$('[data-p="unit"]').forEach(el => el.textContent = u ? u.u : '');
    $$('[data-price-wrap]').forEach(el => el.hidden = !(u && u.v != null));
    const per = u && u.v != null ? (u.u === 'متر طولي' ? u.v * state.L : u.v) : null;
    $$('[data-p="orderTotal"]').forEach(el => el.innerHTML = per ? `<span class="num">${fmt(Math.round(per * state.qty))}</span> ج تقريبًا` : '');
    const q = $('[data-qty]'); if (q && +q.value !== state.qty) q.value = state.qty;
    const order = $('[data-order]');
    if (order) {
      const msg = [`السلام عليكم، عايز أطلب ${h1}`, isMain ? `السُمك: ${state.t} مم — الطول: ${state.L} م — اللون: ${state.color}` : '', `العدد: ${state.qty} ${isMain ? 'لوح' : 'قطعة'}`, `لينك المنتج: ${location.href}`].filter(Boolean).join('\n');
      order.href = D.waLink('retail', msg);
    }
    $$('[data-mbar-price]').forEach(el => el.innerHTML = u && u.v != null ? `<span class="num">${fmt(Math.round(u.v))}</span> ج / ${u.u}` : 'اسأل عن السعر');
    const prev = $('[data-color-preview]');
    if (prev && isMain) prev.innerHTML = D.roofDrawing(p.type === 'tile' ? 'hip' : 'gable', p.type, colorHex(), true);
  }

  /* sheet FAQ = the category FAQ from spec §3.4 (tiles FAQ still [OPEN] → section hidden) */
  const FAQ = {
    sheet: [
      ['هل اللوح بيصدّي؟', 'اللوح نفسه مش معدن فمبيصديش. الشاسيه والمسامير المعدنية محتاجين حماية.'],
      ['هل بيمنع التسريب؟', 'الخامة مبتخليش المية تعدي، لكن الإحكام بيعتمد على الميل والتداخل والمسامير والتركيب.'],
      ['المقاس المعتاد كام؟', 'طول 6 م وعرض <span class="num">1.08</span> م، ومقاسات خاصة للكميات.'],
      ['ينفع أضيف ألواح شفافة للإضاءة؟', 'أيوه، بشرط إن التعريجة والمقاس يكونوا متوافقين.'],
      ['السعر شامل التركيب؟', 'لأ، إلا لو عرض السعر قال كده.']
    ]
  };
  function pageData() {
    /* per-product tracking names */
    $$('[data-event$="_tile-tr"]').forEach(el => el.dataset.event = el.dataset.event.replace('tile-tr', p.slug));
    /* images by type */
    if (p.type === 'sheet' || p.tab === 'sheet') {
      const imgs = $$('[data-gallery-track] img, .gallery__thumbs img');
      const map = [C.productImg.sheet, C.media.sheetsCategoryImg, C.stock.cmpSheet.src];
      ['product', 'colors', 'project'].forEach((k, i) => { imgs.filter(im => im.dataset.g === k).forEach(im => { if (map[i]) im.src = map[i]; }); });
    }
    /* P7 mini compare */
    const mc = $('[data-mini-compare]');
    if (mc && isMain) mc.innerHTML = C.products.filter(x => x.type === p.type).map(x => {
      const u = x.calc.pricePerMeter ? x.calc.pricePerMeter['2'] : x.calc.pricePerSheet['2|5.5'];
      return `<a class="mcol${x.slug === p.slug ? ' is-current' : ''}" href="template-product.html?p=${x.slug}" data-item ${x.slug === p.slug ? 'aria-current="page"' : ''}>
        <span class="mcol__vis" aria-hidden="true">${D.productVisual(x)}</span>
        <span class="mcol__name">${ON[x.origin]}${x.slug === p.slug ? '<span class="badge badge-soft">المنتج ده</span>' : ''}</span>
        <span class="mcol__row"><span>طبقات الحماية</span><b class="num">${x.layers}</b></span>
        <span class="mcol__row"><span>الضمان</span><b>${ph(x.warrantyYears, C._samples.warrantyYears, 'product.warrantyYears', true)} سنين</b></span>
        <span class="mcol__row"><span>يبدأ من</span><b><span class="num">${fmt(u)}</span> ج / ${x.priceUnit}</b></span></a>`;
    }).join('');
    /* P8 FAQ */
    const list = FAQ[p.type], sec = $('[data-product-faq]');
    if (sec && list) {
      $('[data-faq-list]', sec).innerHTML = list.map(([q, a], i) => `<details data-item${i ? '' : ' open'}><summary>${q}<span class="pm" aria-hidden="true"><svg><use href="#icon-plus"/></svg></span></summary><p class="ans">${a}</p></details>`).join('');
      sec.hidden = false;
    }
  }

  document.addEventListener('DOMContentLoaded', () => {
    fill(); pageData();
    const tBox = $('[data-variants-t]'), lBox = $('[data-variants-l]'), cBox = $('[data-variants-c]');
    if (tBox) tBox.innerHTML = p.thicknesses.map(t => `<button class="vopt" type="button" data-v-t="${t}"><span class="vopt__v"><span class="num">${t}</span> مم</span><span class="vopt__p" data-vp-t="${t}"></span></button>`).join('');
    if (lBox) lBox.innerHTML = p.availableLengths.map(l => `<button class="vopt" type="button" data-v-l="${l}"><span class="vopt__v"><span class="num">${l}</span> م</span><span class="vopt__p" data-vp-l="${l}"></span></button>`).join('');
    $$('[data-variants-c]').forEach(box => box.innerHTML = (p.colors || []).map(c => `<button class="swatch" type="button" style="--sw:${c.c}" data-v-color="${c.n}" aria-label="${c.n}"></button>`).join(''));

    /* gallery: thumbs + swipe (scroll-snap) */
    const gal = $('[data-component="gallery"]');
    if (gal) {
      const track_ = $('[data-gallery-track]', gal), thumbs = $$('[data-gallery-thumb]', gal);
      const go = i => { const slide = track_.children[i]; track_.scrollTo({ left: slide.offsetLeft - track_.offsetLeft, behavior: D.reduced ? 'auto' : 'smooth' }); thumbs.forEach((t, j) => t.setAttribute('aria-current', j === i)); };
      thumbs.forEach((t, i) => t.addEventListener('click', () => go(i)));
      track_.addEventListener('scroll', () => { const i = Math.round(Math.abs(track_.scrollLeft) / track_.clientWidth); thumbs.forEach((t, j) => t.setAttribute('aria-current', j === i)); }, { passive: true });
    }

    const calcEl = $('[data-component="calculator"]');
    const pushToCalc = () => { if (calcEl) calcEl.dispatchEvent(new CustomEvent('calc:set', { detail: { t: state.t, color: state.color, type: p.type, origin: p.origin } })); };
    document.addEventListener('click', e => {
      const b = e.target.closest('button'); if (!b) return;
      const d = b.dataset;
      if (d.vT) { state.t = +d.vT; track('variant_select', { variant: 'thickness' }); pushToCalc(); }
      else if (d.vL) { state.L = +d.vL; track('variant_select', { variant: 'length' }); }
      else if (d.vColor) { state.color = d.vColor; if (b.closest('[data-color-preview-wrap]')) track('use_color_preview', {}); pushToCalc(); }
      else if (d.qtyStep) { state.qty = Math.max(1, state.qty + (+d.qtyStep)); }
      else return;
      renderBuy();
    });
    const q = $('[data-qty]');
    if (q) q.addEventListener('input', () => { state.qty = Math.max(1, parseInt(q.value, 10) || 1); renderBuy(); });
    /* calculator → product: thickness/colour back, and its sheet count into the order quantity */
    document.addEventListener('calc:change', e => {
      const { state: cs, result: r } = e.detail;
      let ch = false;
      if (cs.t && +cs.t !== +state.t) { state.t = +cs.t; ch = true; }
      if (cs.color && cs.color !== state.color) { state.color = cs.color; ch = true; }
      if (r && r.ok && r.sheets !== state.qty) { state.qty = r.sheets; if (p.availableLengths.includes(r.L)) state.L = r.L; ch = true; }
      if (ch) renderBuy();
    });
    renderBuy();
  });

  /* ---------- sticky section nav: active link + FAQ link only when the FAQ shows ---------- */
  document.addEventListener('DOMContentLoaded', () => (function initPdpNav(root) {
    if (!root || root.dataset.init) return; root.dataset.init = '1';
    const faq = $('[data-product-faq]'), faqLi = $('[data-pdp-nav-faq]', root);
    if (faq && faqLi) faqLi.hidden = faq.hidden;
    const links = $$('a[href^="#"]', root).filter(a => { const t = document.querySelector(a.getAttribute('href')); return t && !t.hidden && !a.closest('[hidden]'); });
    const io = new IntersectionObserver(es => es.forEach(e => {
      if (!e.isIntersecting) return;
      links.forEach(a => { const on = a.getAttribute('href') === '#' + e.target.id; a.classList.toggle('is-on', on); if (on) a.scrollIntoView({ block: 'nearest', inline: 'center' }); });
    }), { rootMargin: '-30% 0px -60% 0px' });
    links.forEach(a => io.observe(document.querySelector(a.getAttribute('href'))));
  })($('[data-component="pdp-nav"]')));
})();
