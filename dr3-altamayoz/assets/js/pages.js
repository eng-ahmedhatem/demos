/* =========================================================
   DR3 — inner-page components: prices table + filters, shipping lookup,
   warranty years table, inspection form (validation, no double submit).
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const D = window.DR3; if (!D) return;
    const reduced = !!window.DR3.reduced; const { C, $, $$, fmt, ph, track } = D;
    const ON = { eg: 'مصري', tr: 'تركي', kr: 'كوري' };

    /* ---------- prices table (3.5) ---------- */
    function initPrices(root) {
      const type = root.dataset.type, body = $('[data-price-rows]', root);
      const rows = [];
      C.products.filter(p => p.type === type).forEach(p => p.thicknesses.forEach(t => p.availableLengths.forEach(L => {
        const k = p.calc, v = k.pricePerMeter ? k.pricePerMeter[String(t)] : k.pricePerSheet[`${t}|${L}`];
        rows.push({ p, t, L, v });
      })));
      const f = { origin: 'all', t: 'all', L: 'all' };
      function render() {
        body.innerHTML = rows.filter(r => (f.origin === 'all' || r.p.origin === f.origin) && (f.t === 'all' || +f.t === r.t) && (f.L === 'all' || +f.L === r.L)).map(r => `<tr data-item>
          <th scope="row"><a href="template-product.html?p=${r.p.slug}">${r.p.name}</a></th><td data-label="المنشأ">${ON[r.p.origin]}</td><td data-label="السُمك"><span class="num">${r.t}</span> مم</td><td data-label="الطول"><span class="num">${r.L}</span> م</td>
          <td data-label="الطبقات"><span class="num">${r.p.layers}</span></td><td class="ptab__price" data-label="السعر (ج)">${r.v == null ? 'اسأل عن السعر' : (r.p.calc.sample ? `<span class="num" data-placeholder="PRICE">${fmt(r.v)}</span>` : `<span class="num">${fmt(r.v)}</span>`)}</td><td data-label="الوحدة">${r.p.priceUnit}</td>
          <td class="ptab__cta"><a class="btn btn-ghost btn-sm" href="calculator.html?type=${type}&origin=${r.p.origin}&t=${r.t}" data-event="click_calc_price_row">احسب لسقفك</a></td></tr>`).join('');
      }
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-f]'); if (!b) return;
        const [k, v] = b.dataset.f.split(':'); f[k] = v;
        $$(`[data-f^="${k}:"]`, root).forEach(x => x.setAttribute('aria-pressed', x === b));
        track('use_price_filter', { filter: k }); render();
      });
      render();
    }

    /* ---------- shipping lookup (3.8) ---------- */
    function initShipping(root) {
      const sel = $('select', root), out = $('[data-ship-out]', root);
      sel.insertAdjacentHTML('beforeend', C.shipping.map(g => `<option>${g.gov}</option>`).join(''));
      sel.addEventListener('change', () => {
        const g = C.shipping.find(x => x.gov === sel.value);
        out.hidden = !g; if (!g) return;
        $('[data-ship-cost]', out).innerHTML = g.cost == null ? `<span class="num" data-placeholder="SHIP_COST">${fmt(g.costSample)}</span>` : `<span class="num">${fmt(g.cost)}</span>`;
        $('[data-ship-days]', out).innerHTML = `<span class="num" data-placeholder="SHIP_DAYS">${g.days}</span>`;
        $$('[data-ship-row]').forEach(r => r.classList.toggle('is-on', r.dataset.shipRow === g.gov));
        track('use_shipping_lookup', {});
      });
      /* all governorates at a glance — same config table; clicking a row fills the lookup */
      const all = $('[data-ship-all]');
      if (all) {
        all.innerHTML = C.shipping.map(g => `<li data-item><button type="button" class="ship-row" data-ship-row="${g.gov}">
          <span class="ship-row__gov" data-field="title">${g.gov}</span>
          <span class="ship-row__cost">${g.cost == null ? `<span class="num" data-placeholder="SHIP_COST">${fmt(g.costSample)}</span>` : `<span class="num">${fmt(g.cost)}</span>`} ج</span>
          <span class="ship-row__days"><span class="num">${g.days}</span> أيام</span></button></li>`).join('');
        all.addEventListener('click', e => { const b = e.target.closest('[data-ship-row]'); if (!b) return; sel.value = b.dataset.shipRow; sel.dispatchEvent(new Event('change')); root.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' }); });
      }
    }

    /* ---------- warranty per product type (3.7) ---------- */
    function initWarrantyTable(root) {
      const ps = C.products.filter(p => p.origin);
      const yrs = p => p.warrantyYears ?? C._samples.warrantyYears;
      const max = Math.max(...ps.map(yrs));
      const body = p => `<span class="wcard__vis" aria-hidden="true">${window.DR3.productVisual ? window.DR3.productVisual(p) : ''}</span>
          <h3 class="wcard__name" data-field="title">${p.name}</h3>
          <p class="wcard__yrs"><b>${ph(p.warrantyYears, C._samples.warrantyYears, 'product.warrantyYears', true)}</b> سنين</p>
          <span class="wcard__bar" aria-hidden="true"><i style="--w:${(yrs(p) / max * 100).toFixed(0)}%"></i></span>`;
      if (root.tagName === 'UL') root.innerHTML = ps.map(p => `<li class="wcard wcard--${p.type}" data-item>${body(p)}</li>`).join('');
      else $('tbody', root).innerHTML = ps.map(p => `<tr data-item><th scope="row">${p.name}</th><td>${ph(p.warrantyYears, C._samples.warrantyYears, 'product.warrantyYears', true)} سنين</td></tr>`).join('');
    }
    /* decorative isometric roof (inspection page) */
    $$('[data-roof-art]').forEach(el => { if (window.DR3.roofDrawing) el.innerHTML = window.DR3.roofDrawing(el.dataset.roofArt, el.dataset.mat || 'tile', null, false); });

    /* ---------- inspection form (§4) ---------- */
    function initForm(form) {
      if (form.dataset.ready) return; form.dataset.ready = '1';
      const gov = form.querySelector('select[name="gov"]');
      if (gov && gov.options.length < 3) gov.insertAdjacentHTML('beforeend', C.shipping.map(g => `<option>${g.gov}</option>`).join(''));
      const rules = {
        name: v => v.trim().length > 1 || 'اكتب اسمك من فضلك',
        phone: v => /^01[0125][0-9]{8}$/.test(v.replace(/\s/g, '')) || 'اكتب رقم موبايل مصري صحيح من 11 رقم يبدأ بـ 01',
        gov: v => !!v || 'اختار المحافظة',
        need: v => !!v || 'اختار نوع الطلب'
      };
      function check(el) {
        const r = rules[el.name]; if (!r) return true;
        const res = r(el.value), box = el.closest('.field'), msg = box.querySelector('.msg');
        const ok = res === true;
        box.classList.toggle('is-error', !ok); el.setAttribute('aria-invalid', !ok);
        msg.hidden = ok; msg.innerHTML = ok ? '' : `<svg aria-hidden="true"><use href="#icon-alert"/></svg>${res}`;
        return ok;
      }
      form.addEventListener('focusout', e => { if (e.target.name && e.target.value) check(e.target); });
      form.addEventListener('submit', e => {
        e.preventDefault();
        const els = $$('input[name],select[name]', form), bad = els.filter(el => !check(el));
        if (bad.length) { bad[0].focus(); return; }
        const btn = $('button[type="submit"]', form); btn.disabled = true; btn.classList.add('is-loading'); btn.setAttribute('aria-busy', 'true');
        track(btn.dataset.event || 'submit_inspection_form', {});
        const done = () => { location.href = form.dataset.success || 'thank-you.html'; };
        const fail = () => { btn.disabled = false; btn.classList.remove('is-loading'); $('[data-form-fail]', form).hidden = false; };
        const action = form.getAttribute('action');
        if (!action || action.startsWith('{{')) { setTimeout(done, 700); return; }   /* prototype: no endpoint yet */
        fetch(action, { method: 'POST', body: new FormData(form) }).then(r => r.ok ? done() : fail()).catch(fail);
      });
    }

    $$('[data-component="prices"]').forEach(initPrices);
    $$('[data-component="shipping-lookup"]').forEach(initShipping);
    $$('[data-component="warranty-table"]').forEach(initWarrantyTable);
    $$('[data-component="inspection-form"], [data-component="lead-form"]').forEach(initForm);
  });
})();
