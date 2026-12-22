/* =========================================================
   DR3 — inner-page components: prices table + filters, shipping lookup,
   warranty years table, inspection form (validation, no double submit).
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const D = window.DR3; if (!D) return;
    const { C, $, $$, fmt, ph, track } = D;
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
          <th scope="row"><a href="template-product.html?p=${r.p.slug}">${r.p.name}</a></th><td>${ON[r.p.origin]}</td><td><span class="num">${r.t}</span> مم</td><td><span class="num">${r.L}</span> م</td>
          <td><span class="num">${r.p.layers}</span></td><td class="ptab__price">${r.v == null ? 'اسأل عن السعر' : (r.p.calc.sample ? `<span class="num" data-placeholder="PRICE">${fmt(r.v)}</span>` : `<span class="num">${fmt(r.v)}</span>`)}</td><td>${r.p.priceUnit}</td>
          <td><a class="btn btn-ghost btn-sm" href="calculator.html?type=${type}&origin=${r.p.origin}&t=${r.t}" data-event="click_calc_price_row">احسب لسقفك</a></td></tr>`).join('');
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
        track('use_shipping_lookup', {});
      });
    }

    /* ---------- warranty per product type (3.7) ---------- */
    function initWarrantyTable(root) {
      $('tbody', root).innerHTML = C.products.filter(p => p.origin).map(p => `<tr data-item><th scope="row">${p.name}</th><td>${ph(p.warrantyYears, C._samples.warrantyYears, 'product.warrantyYears', true)} سنين</td></tr>`).join('');
    }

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
        msg.hidden = ok; msg.innerHTML = ok ? '' : `<svg aria-hidden="true"><use href="#i-alert"/></svg>${res}`;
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
