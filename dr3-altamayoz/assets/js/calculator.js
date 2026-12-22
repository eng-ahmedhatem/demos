/* =========================================================
   DR3 — C1 Calculator (spec §3.3). One engine, three modes:
   full (calculator.html) · inline (product page, product preselected) · mini lives in site.js
   All constants come from DR3_CONFIG; values still null fall back to *Sample and are flagged.
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const D = window.DR3; if (!D) return;
    const { C, $, $$, fmt, track, waLink } = D;
    const P = C.pricing;
    const ORIGINS = [{ k: 'eg', n: 'مصري' }, { k: 'tr', n: 'تركي' }, { k: 'kr', n: 'كوري' }];
    const ROOF = D.ROOF_NAMES;
    const TYPE_N = { sheet: 'بديل صاج', tile: 'قرميد' };
    const pick = (v, s) => (v == null ? s : v);
    const round10 = n => Math.round(n / 10) * 10;
    const product = (type, origin) => C.products.find(p => p.type === type && p.origin === origin);

    /* ---------- engine ---------- */
    const unitPrice = (p, t, L) => {
      const k = p.calc;
      if (k.pricePerMeter) return k.pricePerMeter[String(t)] == null ? null : k.pricePerMeter[String(t)] * L;
      return k.pricePerSheet ? pick(k.pricePerSheet[`${t}|${L}`], null) : null;
    };
    const calcReady = p => !!(p && p.calc && p.calc.effectiveWidth && p.calc.overlap != null && p.availableLengths.length && (p.calc.pricePerMeter || p.calc.pricePerSheet));

    /** slope length actually used (m) */
    function slopeLen(s) {
      if (s.mode === 'angle') { const r = +s.run, a = +s.angle; return r > 0 ? r / Math.cos(a * Math.PI / 180) : 0; }
      return +s.B;
    }
    /** best sheet length: min waste, tie → fewer rows (joints) */
    function bestLength(p, Beff) {
      const k = p.calc, cands = p.availableLengths.map(L => ({ L, custom: false }));
      if (k.customLength && k.customLength.allowed && Beff <= k.customLength.max) cands.push({ L: Math.max(k.customLength.min, Math.ceil((Beff + k.overlap) * 10) / 10), custom: true });
      let best = null;
      cands.forEach(c => {
        const rows = Math.max(1, Math.ceil(Beff / (c.L - k.overlap)));
        const used = rows * c.L - (rows - 1) * k.overlap;
        const waste = Math.max(0, 1 - Beff / used);
        if (!best || waste < best.waste - 1e-6 || (Math.abs(waste - best.waste) < 1e-6 && rows < best.rows)) best = { L: c.L, custom: c.custom, rows, waste };
      });
      return best;
    }
    function compute(s, p) {
      if (!calcReady(p)) return { ok: false, soon: true };
      const k = p.calc, o = (+s.overhang || 0) / 100, eff = k.effectiveWidth;
      const A = +s.A, B = slopeLen(s), Csh = +s.short;
      const t = s.t && p.thicknesses.includes(+s.t) ? +s.t : p.thicknesses[0];
      let sheets, area, caps = 0, side = 0, L, rows = 0, perRow = 0, slopes = 1, waste = 0, custom = false, cut;
      const wasteF = 1 + P.wastePct / 100;
      if (s.roof === 'area') {
        area = +s.area;
        L = Math.max(...p.availableLengths);
        sheets = Math.ceil(area / (eff * (L - k.overlap)) * wasteF);
      } else {
        const Aeff = A + 2 * o, Beff = B + o;
        const b = bestLength(p, Beff); L = b.L; rows = b.rows; waste = b.waste; custom = b.custom;
        perRow = Math.ceil(Aeff / eff);
        if (s.roof === 'hip') {
          const Al = Aeff, Cs = Csh + 2 * o;
          area = 2 * Al * Beff;
          sheets = Math.ceil(area / (eff * (L - k.overlap)) * wasteF * (1 + P.hipExtraPct / 100));
          const ridge = Math.max(0, Al - Cs), hip = Math.hypot(Beff, Cs / 2);
          caps = Math.ceil((ridge + 4 * hip) / k.capEffectiveLength);
          cut = { Al, Cs, Beff };
        } else {
          slopes = s.roof === 'gable' ? 2 : 1;
          sheets = Math.ceil(perRow * rows * slopes * wasteF);
          area = Aeff * Beff * slopes;
          if (s.roof === 'gable') caps = Math.ceil(Aeff / k.capEffectiveLength);
          side = Math.ceil((slopes * 2 * Beff) / k.capEffectiveLength);
        }
      }
      const fixings = sheets * k.fixingsPerSheet;
      const up = unitPrice(p, t, L);
      if (up == null) return { ok: false, noPrice: true };
      const acc = { cap: pick(P.accessories.cap, P.accessoriesSample.cap), side: pick(P.accessories.sideCap, P.accessoriesSample.sideCap), fix: pick(P.accessories.fixing, P.accessoriesSample.fixing) };
      const ad = { install: pick(P.addons.installPerM2, P.addonsSample.installPerM2), frame: pick(P.addons.framePerM2, P.addonsSample.framePerM2), clear: pick(P.addons.clearPerSheet, P.addonsSample.clearPerSheet) };
      const materials = sheets * up + caps * acc.cap + side * acc.side + fixings * acc.fix;
      const addons = (s.install ? area * ad.install : 0) + (s.frame ? area * ad.frame : 0) + (+s.clear || 0) * ad.clear;
      const sub = materials + addons;
      const g = C.shipping.find(x => x.gov === s.gov);
      const shipCost = g ? (sub >= P.freeShipMin ? 0 : pick(g.cost, g.costSample)) : null;
      const total = sub + (shipCost || 0);
      return {
        ok: true, p, t, L, custom, rows, perRow, slopes, waste, sheets, area, caps, side, fixings, materials, addons, sub,
        ship: shipCost, shipDays: g && g.days, total, min: round10(total * (1 - P.rangePct / 100)), max: round10(total * (1 + P.rangePct / 100)),
        warranty: pick(p.warrantyYears, C._samples.warrantyYears), cut
      };
    }

    /* ---------- validation (messages verbatim from spec §4) ---------- */
    const MSG = {
      pos: 'اكتب رقم أكبر من صفر',
      max: 'المقاس ده أكبر من المسموح في الحاسبة. كلمنا على واتساب نحسبه لك',
      bigB: 'المقاس ده كبير، اتأكد منه أو كلمنا',
      area: `اكتب مساحة بين 1 و${fmt(P.maxArea)} م²`,
      gov: 'اختار محافظتك عشان نحسب الشحن'
    };
    function validate(s) {
      const err = {}, warn = {};
      const need = s.roof === 'area' ? ['area'] : ['A', s.mode === 'angle' ? 'run' : 'B'].concat(s.roof === 'hip' ? ['short'] : []);
      need.forEach(f => {
        const v = +s[f];
        if (f === 'area') { if (!(v >= 1 && v <= P.maxArea)) err.area = MSG.area; return; }
        if (!(v > 0)) err[f] = MSG.pos; else if (v > P.maxDim) err[f] = MSG.max;
      });
      if (!err.B && !err.run && s.roof !== 'area' && slopeLen(s) > 20) warn[s.mode === 'angle' ? 'run' : 'B'] = MSG.bigB;
      return { err, warn, ok: !Object.keys(err).length };
    }

    /* ---------- layout drawing (top view): numbered sheets, hatched overlaps, ridge line ---------- */
    function layoutSVG(r, s, color) {
      if (!r.ok) return '';
      const fill = color || (s.type === 'tile' ? '#B5532A' : '#9FB0C3');
      if (s.roof === 'area' || s.roof === 'hip') {
        const n = r.sheets, cols = Math.min(n, 12), rowsN = Math.ceil(n / cols), w = 26, h = 40, W = cols * w, H = rowsN * h;
        let g = '';
        for (let i = 0; i < n; i++) { const x = (i % cols) * w, y = Math.floor(i / cols) * h; g += `<rect x="${x}" y="${y}" width="${w - 2}" height="${h - 2}" rx="2" fill="${fill}" stroke="#082441" stroke-width=".8"/>${n <= 60 ? `<text x="${x + w / 2 - 1}" y="${y + h / 2 + 4}" font-size="10" text-anchor="middle" fill="#082441" opacity=".7">${i + 1}</text>` : ''}`; }
        const shape = s.roof === 'hip' ? `<polygon points="0,${H} ${W},${H} ${W * .72},${H * .5} ${W * .28},${H * .5}" fill="none" stroke="#4F7FB0" stroke-width="2" stroke-dasharray="5 4"/>` : '';
        return `<svg viewBox="-6 -6 ${W + 12} ${H + 12}" role="img" aria-label="رسمة توزيع ${n} لوح على سقف ${ROOF[s.roof]}">${g}${shape}</svg>`;
      }
      const cw = 22, rh = 48, ov = Math.max(5, rh * (r.p.calc.overlap / r.L) * 2.2);
      const W = r.perRow * cw, slopeH = r.rows * rh - (r.rows - 1) * ov;
      const slope = (y0, flip) => {
        let g = '';
        for (let rr = 0; rr < r.rows; rr++) {
          const y = flip ? y0 + slopeH - (rr + 1) * rh + rr * ov : y0 + rr * (rh - ov);
          for (let c = 0; c < r.perRow; c++) g += `<rect x="${c * cw}" y="${y}" width="${cw - 1.5}" height="${rh}" fill="${fill}" stroke="#082441" stroke-width=".7"/>`;
          if (rr > 0) { const oy = flip ? y + rh - ov : y; g += `<rect x="0" y="${oy}" width="${W}" height="${ov}" fill="url(#hatch)"/>`; }
        }
        let n = 0;
        if (r.perRow * r.rows <= 80) for (let rr = 0; rr < r.rows; rr++) for (let c = 0; c < r.perRow; c++) {
          const y = flip ? y0 + slopeH - (rr + 1) * rh + rr * ov : y0 + rr * (rh - ov);
          g += `<text x="${c * cw + cw / 2 - 1}" y="${y + rh / 2 + 4}" font-size="9" text-anchor="middle" fill="#082441" opacity=".75">${++n}</text>`;
        }
        return g;
      };
      const gap = 6, total = s.roof === 'gable' ? slopeH * 2 + gap : slopeH;
      const ridge = s.roof === 'gable' ? `<line x1="-4" x2="${W + 4}" y1="${slopeH + gap / 2}" y2="${slopeH + gap / 2}" stroke="#C9A24B" stroke-width="0"/><line x1="-4" x2="${W + 4}" y1="${slopeH + gap / 2}" y2="${slopeH + gap / 2}" stroke="#082441" stroke-width="3"/>` : '';
      return `<svg viewBox="-8 -8 ${W + 16} ${total + 16}" role="img" aria-label="رسمة توزيع ${r.sheets} لوح على سقف ${ROOF[s.roof]}">
        <defs><pattern id="hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)"><rect width="6" height="6" fill="rgba(255,255,255,.35)"/><line y2="6" stroke="#082441" stroke-width="1.2" opacity=".55"/></pattern></defs>
        ${slope(0, false)}${s.roof === 'gable' ? slope(slopeH + gap, true) : ''}${ridge}</svg>`;
    }

    /* ---------- one calculator instance ---------- */
    function initCalculator(root) {
      if (root.dataset.ready) return; root.dataset.ready = '1';
      const mode = root.dataset.mode || 'full';
      const F = n => $(`[name="${n}"]`, root);
      const defaults = { roof: 'single', mode: 'slope', A: '', B: '', run: '', angle: 25, overhang: P.defaultOverhangCm, short: '', area: '', type: 'sheet', origin: 'tr', t: 2.5, color: '', compare: true, install: false, frame: false, clear: 0, gov: '' };
      let s = Object.assign({}, defaults, JSON.parse(root.dataset.preset || '{}'));
      const emptyDefault = ($('[data-empty-default]', root) || {}).textContent || '';
      let started = false, completed = false, calcId = String(Math.floor(10000 + Math.random() * 89999));

      /* restore: URL params win, then autosave banner */
      const q = new URLSearchParams(location.search);
      const MAP = { type: 'type', roof: 'roof', origin: 'origin', A: 'A', B: 'B', run: 'run', ang: 'angle', m: 'mode', o: 'overhang', sh: 'short', ar: 'area', t: 't', c: 'color' };
      let fromUrl = false;
      if (mode === 'full') Object.entries(MAP).forEach(([qk, sk]) => { if (q.has(qk)) { s[sk] = q.get(qk); fromUrl = true; } });
      if (mode === 'full') { try { const st = JSON.parse(localStorage.getItem('dr3_calc_step1')); if (st && !q.has('type') && !q.has('roof')) { s.type = st.mat; s.roof = st.roof; } } catch (e) { /* storage off */ } }
      const banner = $('[data-calc-resume]', root);
      let saved = null; try { saved = JSON.parse(localStorage.getItem('dr3_calc_state_' + mode)); } catch (e) { /* storage off */ }
      if (banner && saved && !fromUrl && (saved.A || saved.area)) {
        banner.hidden = false;
        $('[data-resume-yes]', banner).addEventListener('click', () => { s = Object.assign({}, defaults, saved); banner.hidden = true; toForm(); render(); });
        $('[data-resume-no]', banner).addEventListener('click', () => { banner.hidden = true; try { localStorage.removeItem('dr3_calc_state_' + mode); } catch (e) { /* storage off */ } });
      }

      /* add-on prices from config (sample shown until real) */
      $$('[data-addon-price]', root).forEach(el => { const k = el.dataset.addonPrice, v = P.addons[k]; el.textContent = fmt(pick(v, P.addonsSample[k])); if (v != null) el.removeAttribute('data-placeholder'); });
      /* shipping select */
      const gov = F('gov');
      if (gov && gov.options.length < 3) gov.insertAdjacentHTML('beforeend', C.shipping.map(g => `<option>${g.gov}</option>`).join(''));

      function currentProduct() { return product(s.type, s.origin); }
      function fillProductControls() {
        const p = currentProduct();
        const tBox = $('[data-calc-thick]', root), cBox = $('[data-calc-colors]', root);
        if (!p.thicknesses.includes(+s.t)) s.t = p.thicknesses[1] || p.thicknesses[0];
        if (tBox) tBox.innerHTML = p.thicknesses.map(t => `<button class="chip" type="button" data-t="${t}" aria-pressed="${+s.t === t}"><span class="num">${t}</span> مم</button>`).join('');
        if (cBox) {
          if (!p.colors.some(c => c.n === s.color)) s.color = p.colors[0].n;
          cBox.innerHTML = p.colors.map(c => `<button class="swatch" type="button" style="--sw:${c.c}" data-color="${c.n}" aria-label="${c.n}" aria-pressed="${c.n === s.color}"></button>`).join('');
          const nm = $('[data-calc-color-name]', root); if (nm) nm.textContent = s.color;
        }
      }
      function toForm() {
        $$('[data-roof]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.roof === s.roof));
        $$('[data-ctype]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.ctype === s.type));
        $$('[data-corigin]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.corigin === s.origin));
        $$('[data-slope-mode]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.slopeMode === s.mode));
        $$('[data-angle]', root).forEach(b => b.setAttribute('aria-pressed', +b.dataset.angle === +s.angle));
        ['A', 'B', 'run', 'overhang', 'short', 'area', 'clear'].forEach(n => { const el = F(n); if (el && el.value !== String(s[n] ?? '')) el.value = s[n] ?? ''; });
        const ang = F('angle'); if (ang) ang.value = s.angle;
        ['install', 'frame', 'compare'].forEach(n => { const el = F(n); if (el) el.checked = !!s[n]; });
        if (gov) gov.value = s.gov;
        root.dataset.roof = s.roof; root.dataset.slope = s.mode;
        fillProductControls();
      }

      function showErrors(v) {
        $$('[data-field-for]', root).forEach(box => {
          const f = box.dataset.fieldFor, msg = $('.msg', box), input = $('input,select', box);
          const e = v.err[f], w = v.warn[f];
          box.classList.toggle('is-error', !!e && box.dataset.touched === '1');
          box.classList.toggle('is-warn', !e && !!w);
          if (input) input.setAttribute('aria-invalid', !!e && box.dataset.touched === '1');
          if (msg) {
            const show = (e && box.dataset.touched === '1') ? e : (!e && w ? w : '');
            msg.hidden = !show;
            msg.innerHTML = show ? `<svg aria-hidden="true"><use href="#icon-alert"/></svg>${show}` : '';
          }
        });
      }

      function render() {
        const v = validate(s);
        showErrors(v);
        const p = currentProduct();
        const live = $('[data-calc-roof-live]', root);
        if (live) live.innerHTML = D.roofDrawing(s.roof, s.type, (p.colors.find(c => c.n === s.color) || {}).c);
        const B = slopeLen(s), bOut = $('[data-b-computed]', root);
        if (bOut) bOut.textContent = s.mode === 'angle' && +s.run > 0 ? B.toFixed(2) : '—';
        const r = v.ok ? compute(s, p) : { ok: false, empty: true };
        renderResult(r, v);
        try { localStorage.setItem('dr3_calc_state_' + mode, JSON.stringify(s)); } catch (e) { /* storage off */ }
        if (r.ok && !completed) { completed = true; track('use_calc_complete', { source: mode }); }
        root.dispatchEvent(new CustomEvent('calc:change', { detail: { state: s, result: r }, bubbles: true }));
        return r;
      }

      function renderResult(r, v) {
        const out = $('[data-calc-result]', root), bar = $('[data-calc-bar]');
        root.classList.toggle('has-result', !!r.ok);
        const empty = $('[data-calc-empty]', root);
        if (empty) {
          empty.hidden = !!r.ok;
          empty.innerHTML = r.soon ? 'الحساب لهذا النوع قريباً، ابعت المقاسات على واتساب' : (r.noPrice ? 'اسأل عن السعر' : emptyDefault);
        }
        if (!out) return;
        out.hidden = !r.ok;
        /* compare 3 columns */
        const cmpBox = $('[data-calc-compare]', root);
        if (cmpBox) {
          cmpBox.hidden = !s.compare || !r.ok;
          if (s.compare && r.ok) {
            cmpBox.innerHTML = ORIGINS.map(o => {
              const pr = product(s.type, o.k), rr = compute(Object.assign({}, s, { origin: o.k }), pr), sel = o.k === s.origin;
              return `<div class="cmpc${sel ? ' is-selected' : ''}">
                <p class="cmpc__name">${o.n}${sel ? '<span class="cmpc__tag"><svg aria-hidden="true"><use href="#icon-check"/></svg>المختار</span>' : ''}</p>
                ${rr.ok ? `<p class="cmpc__n"><b class="num">${fmt(rr.sheets)}</b> لوح</p>
                <p class="cmpc__p"><span class="num">${fmt(rr.min)}</span>–<span class="num">${fmt(rr.max)}</span> ج</p>
                <p class="cmpc__w">ضمان <span class="num">${rr.warranty}</span> سنين</p>` : '<p class="cmpc__w">اسأل عن السعر</p>'}
                <button class="btn btn-sm ${sel ? 'btn-ink' : 'btn-ghost'}" type="button" data-pick-origin="${o.k}" ${sel ? 'aria-pressed="true"' : ''}>اختار ده</button></div>`;
            }).join('');
          }
        }
        if (!r.ok) { if (bar) bar.classList.remove('is-ready'); return; }
        const set = (k, html) => { const el = $(`[data-r="${k}"]`, root); if (el) el.innerHTML = html; };
        set('sheets', `<span class="num">${fmt(r.sheets)}</span>`);
        if (s.roof !== 'area' && !root.dataset.optTracked) { root.dataset.optTracked = '1'; track('use_calc_length_optimizer', { L: r.L }); }
        set('length', s.roof === 'area' ? `<span class="num">${r.L}</span> م` : `اخترنا لك طول <span class="num">${r.L}</span> م${r.custom ? ' (مقاس مخصوص)' : ''} — هالك <span class="num">${Math.round(r.waste * 100)}</span>%`);
        set('caps', `<span class="num">${fmt(r.caps)}</span>`);
        set('side', `<span class="num">${fmt(r.side)}</span>`);
        set('fix', `<span class="num">${fmt(r.fixings)}</span>`);
        set('area', `<span class="num">${r.area.toFixed(1)}</span> م²`);
        set('addons', r.addons ? `<span class="num">${fmt(Math.round(r.addons))}</span> ج` : '—');
        set('ship', r.ship == null ? 'اختار المحافظة' : (r.ship === 0 ? 'مجاني' : `<span class="num">${fmt(r.ship)}</span> ج · <span class="num">${r.shipDays}</span> أيام`));
        set('min', `<span class="num">${fmt(r.min)}</span>`); set('max', `<span class="num">${fmt(r.max)}</span>`);
        set('waste', `<span class="num">${P.wastePct}</span>`);
        const left = Math.max(0, P.freeShipMin - r.sub), fs = $('[data-freeship]', root);
        if (fs) {
          $('[data-freeship-fill]', fs).style.transform = `scaleX(${Math.min(1, r.sub / P.freeShipMin)})`;
          $('[data-freeship-text]', fs).innerHTML = left > 0 ? `فاضلك <span class="num">${fmt(Math.round(left))}</span> جنيه وتاخد الشحن مجاني` : 'الشحن مجاني للطلبات اللي فوق <span class="num">' + fmt(P.freeShipMin) + '</span> جنيه';
        }
        const lay = $('[data-calc-layout]', root);
        if (lay) lay.innerHTML = layoutSVG(r, s, (r.p.colors.find(c => c.n === s.color) || {}).c);
        if (bar) {
          bar.classList.add('is-ready');
          $('[data-bar-sheets]', bar).innerHTML = `<span class="num">${fmt(r.sheets)}</span> لوح`;
          $('[data-bar-price]', bar).innerHTML = `<span class="num">${fmt(r.min)}</span>–<span class="num">${fmt(r.max)}</span> ج`;
        }
      }

      /* ---------- WhatsApp / PDF / share ---------- */
      function shareUrl() {
        const u = new URL(location.href.split('?')[0].replace(/template-product\.html$/, 'calculator.html'));
        const o = { type: s.type, origin: s.origin, roof: s.roof, m: s.mode, A: s.A, B: s.B, run: s.run, ang: s.angle, o: s.overhang, sh: s.short, ar: s.area, t: s.t, c: s.color };
        Object.entries(o).forEach(([k, v]) => { if (v !== '' && v != null) u.searchParams.set(k, v); });
        return u.toString();
      }
      function message(r) {
        const ad = [s.install && 'تركيب', s.frame && 'شاسيه حديد', +s.clear > 0 && `${s.clear} لوح أيكون شفاف`].filter(Boolean).join('، ') || 'بدون';
        const dims = s.roof === 'area' ? `${s.area} م²` : `${s.A} × ${slopeLen(s).toFixed(2)} م (بروز ${s.overhang} سم)`;
        return ['السلام عليكم، دي حسبتي من موقع درع التميز',
          `رقم الحسبة: #${calcId}`,
          `المنتج: ${TYPE_N[s.type]} ${ORIGINS.find(o => o.k === s.origin).n} — سُمك ${r.t} مم — لون ${s.color}`,
          `السقف: ${ROOF[s.roof]} — ${dims}`,
          `العدد: ${r.sheets} لوح طول ${r.L} م + ${r.caps + r.side} كاب + ${r.fixings} طقم تثبيت`,
          `إضافات: ${ad}`,
          `المحافظة: ${s.gov}`,
          `التكلفة التقريبية: ${fmt(r.min)} – ${fmt(r.max)} جنيه`,
          `لينك الحسبة: ${shareUrl()}`].join('\n');
      }
      function send() {
        const r = compute(s, currentProduct());
        if (!r.ok) { const f = $('[data-field-for]', root); if (f) { $$('[data-field-for]', root).forEach(b => b.dataset.touched = '1'); render(); $('input', f)?.focus(); } return; }
        if (!s.gov) {
          const box = $('[data-field-for="gov"]', root); box.classList.add('is-error');
          const msg = $('.msg', box); msg.hidden = false; msg.innerHTML = `<svg aria-hidden="true"><use href="#icon-alert"/></svg>${MSG.gov}`;
          gov.focus(); gov.scrollIntoView({ block: 'center', behavior: D.reduced ? 'auto' : 'smooth' }); return;
        }
        let aud = null; try { aud = localStorage.getItem('dr3_audience'); } catch (e) { /* storage off */ }
        window.open(waLink(aud === 'contractor' ? 'b2b' : 'retail', message(r)), '_blank', 'noopener');
        const dlg = $('[data-calc-confirm]');
        if (dlg) { $('[data-confirm-id]', dlg).textContent = calcId; dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', ''); }
      }
      function printPdf() {
        const r = compute(s, currentProduct()); if (!r.ok) return;
        const pr = $('[data-calc-print]');
        if (pr) {
          const d = new Date(), df = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
          $('[data-print-id]', pr).textContent = '#' + calcId;
          $('[data-print-date]', pr).textContent = df.format(d);
          $('[data-print-layout]', pr).innerHTML = layoutSVG(r, s, (r.p.colors.find(c => c.n === s.color) || {}).c);
          $('[data-print-body]', pr).innerHTML = message(r).split('\n').slice(2, 8).map(l => `<tr><td>${l.split(':')[0]}</td><td>${l.split(':').slice(1).join(':')}</td></tr>`).join('');
          $('[data-print-total]', pr).innerHTML = `${fmt(r.min)} – ${fmt(r.max)} جنيه`;
        }
        window.print();
      }

      /* ---------- events ---------- */
      function touchStart() { if (!started) { started = true; track('use_calc_start', { source: mode }); } }
      root.addEventListener('input', e => {
        const el = e.target; if (!el.name) return; touchStart();
        if (el.type === 'checkbox') { s[el.name] = el.checked; if (el.name === 'install' || el.name === 'frame') track('use_calc_addon_' + el.name, {}); }
        else s[el.name] = el.value;
        const box = el.closest('[data-field-for]'); if (box && el.value !== '') box.dataset.touched = '1';
        if (el.name === 'angle') $$('[data-angle]', root).forEach(b => b.setAttribute('aria-pressed', +b.dataset.angle === +s.angle));
        render();
      });
      root.addEventListener('focusout', e => { const box = e.target.closest('[data-field-for]'); if (box) { box.dataset.touched = '1'; showErrors(validate(s)); } });
      root.addEventListener('click', e => {
        const b = e.target.closest('button,a'); if (!b) return;
        const d = b.dataset;
        if (d.roof) { s.roof = d.roof; touchStart(); }
        else if (d.ctype) { s.type = d.ctype; s.color = ''; }
        else if (d.corigin) s.origin = d.corigin;
        else if (d.pickOrigin) { s.origin = d.pickOrigin; track('use_calc_compare', {}); }
        else if (d.slopeMode) { s.mode = d.slopeMode; if (d.slopeMode === 'angle') track('use_calc_slope_helper', {}); }
        else if (d.angle) { s.angle = +d.angle; }
        else if (d.t) s.t = +d.t;
        else if (d.color) s.color = d.color;
        else if (d.step) { const el = F('clear'); s.clear = Math.max(0, (+s.clear || 0) + (+d.step)); el.value = s.clear; track('use_calc_addon_clear', {}); }
        else if (b.matches('[data-calc-send]')) { e.preventDefault(); send(); return; }
        else if (b.matches('[data-calc-pdf]')) { printPdf(); return; }
        else if (b.matches('[data-calc-share]')) {
          const url = shareUrl();
          (navigator.clipboard ? navigator.clipboard.writeText(url) : Promise.reject()).then(() => toast('اتنسخ لينك الحسبة')).catch(() => prompt('انسخ لينك الحسبة', url));
          return;
        } else if (b.matches('[data-help]')) { openHelp(d.help); return; }
        else return;
        toForm(); render();
      });
      /* sync from outside (product page variant chips) */
      root.addEventListener('calc:set', e => { Object.assign(s, e.detail); toForm(); render(); });

      function toast(t) { const el = $('[data-calc-toast]', root); if (!el) return; el.textContent = t; el.hidden = false; clearTimeout(el._t); el._t = setTimeout(() => el.hidden = true, 2200); }
      function openHelp(which) {
        const dlg = $(`[data-help-sheet="${which}"]`); if (!dlg) return;
        dlg.showModal ? dlg.showModal() : dlg.setAttribute('open', '');
      }

      /* mobile result bar actions (outside root) */
      const bar = $('[data-calc-bar]');
      if (bar && mode === 'full') {
        document.addEventListener('focusin', e => { if (/^(INPUT|SELECT)$/.test(e.target.tagName) && e.target.type !== 'range') bar.classList.add('is-hidden'); });
        document.addEventListener('focusout', () => bar.classList.remove('is-hidden'));
        $('[data-bar-send]', bar).addEventListener('click', send);
        $('[data-bar-open]', bar).addEventListener('click', () => $('[data-calc-panel]', root).scrollIntoView({ behavior: D.reduced ? 'auto' : 'smooth', block: 'start' }));
      }
      toForm(); render();
      root._calc = { get state() { return s; }, set: o => { Object.assign(s, o); toForm(); render(); } };
    }

    $$('[data-component="calculator"]').forEach(initCalculator);
    $$('[data-cfg-reply]').forEach(el => el.innerHTML = D.ph(C.company.replyTime, C._samples.replyTime, 'REPLY_TIME'));
    $$('[data-print-valid]').forEach(el => el.textContent = P.quoteValidDays);
    $$('[data-calc-pdf-global]').forEach(b => b.addEventListener('click', () => { const pb = $('[data-component="calculator"] [data-calc-pdf]'); if (pb) pb.click(); }));
    $$('dialog [data-close]').forEach(b => b.addEventListener('click', () => b.closest('dialog').close()));
    window.DR3.calc = { compute, product, unitPrice, initCalculator };
  });
})();
