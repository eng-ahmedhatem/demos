/* =========================================================
   DR3 — shared content components (C2, C3, C4, C6, C7, C10, testimonials)
   Reused on home, category and product pages. Depends on site.js (window.DR3).
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const { C, S, $, $$, fmt, ph, track, waLink, reduced } = window.DR3;
    const ORIGINS = [{ k: 'eg', n: 'مصري' }, { k: 'tr', n: 'تركي' }, { k: 'kr', n: 'كوري' }];
    const product = (type, origin) => C.products.find(p => p.type === type && p.origin === origin);
    const bus = new EventTarget();   /* tiny pub/sub between components (audience → comparison/projects) */

    /* ---------- C2: comparison tabs ---------- */
    function comparison(root) {
      const table = $('[data-compare-table]', root);
      const tabs = $$('[data-compare-tab]', root);
      let type = root.dataset.type || 'sheet';
      function cell(p, row) {
        switch (row) {
          case 'layers': return `<span class="cmp__layers"><span class="num">${p.layers}</span> ${p.layers > 2 ? 'طبقات' : 'طبقة'}</span>`;
          case 'thick': return p.thicknesses.map(t => `<span class="num">${t}</span>`).join(' · ') + ' مم';
          case 'len': return p.availableLengths.map(l => `<span class="num">${l.toFixed ? (Number.isInteger(l) ? l : l.toFixed(2)) : l}</span>`).join(' · ') + ' م';
          case 'warranty': return ph(p.warrantyYears, S.warrantyYears, 'product.warrantyYears', true) + ' سنين';
          case 'price': return p.priceFrom == null && p.priceFromSample == null ? 'اسأل عن السعر'
            : `<b class="cmp__price">${ph(p.priceFrom, p.priceFromSample, 'product.priceFrom', true)}</b> ج / ${p.priceUnit}`;
          case 'best': return p.bestFor;
          case 'cta': return `<a class="btn btn-ghost btn-sm" href="calculator.html?type=${p.type}&origin=${p.origin}" data-event="click_calc_compare_${p.origin}">احسب بالنوع ده</a>`;
        }
      }
      const ROWS = [['layers', 'طبقات الحماية'], ['thick', 'السُمك المتاح'], ['len', 'الطول المتاح'], ['warranty', 'الضمان'], ['price', 'السعر يبدأ من'], ['best', 'الأنسب لـ'], ['cta', '<span class="sr-only">احسب</span>']];
      function render() {
        tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.compareTab === type));
        const ps = ORIGINS.map(o => product(type, o.k));
        table.innerHTML = `<caption class="sr-only">مقارنة ${type === 'tile' ? 'القرميد البلاستيك' : 'بديل الصاج'}: مصري وتركي وكوري</caption>
          <thead><tr><td></td>${ps.map((p, i) => `<th scope="col"><span class="cmp__vis cmp__vis--${type}">${productVisual(p)}</span>${ORIGINS[i].n}</th>`).join('')}</tr></thead>
          <tbody>${ROWS.map(([k, l]) => `<tr class="cmp__row cmp__row--${k}"><th scope="row">${l}</th>${ps.map(p => `<td>${cell(p, k)}</td>`).join('')}</tr>`).join('')}</tbody>`;
        table.classList.remove('is-swap'); void table.offsetWidth; table.classList.add('is-swap');
        const ph_ = $('[data-compare-photo]', root.closest('section') || document);
        if (ph_) { const st = C.stock[type === 'tile' ? 'cmpTile' : 'cmpSheet']; const im = $('img', ph_); im.src = st.src; im.alt = st.alt; }
        bus.dispatchEvent(new CustomEvent('type', { detail: type }));
      }
      tabs.forEach(t => t.addEventListener('click', () => { type = t.dataset.compareTab; render(); }));
      root.addEventListener('keydown', e => {
        if (!e.target.matches('[data-compare-tab]') || !['ArrowLeft', 'ArrowRight'].includes(e.key)) return;
        const i = tabs.indexOf(e.target), n = tabs[(i + 1) % tabs.length]; n.focus(); n.click();
      });
      bus.addEventListener('audience', e => { type = e.detail.tab; render(); });
      render();
    }

    /* ---------- C3: layers cross-section ---------- */
    const LAYER_DEFS = {
      asa: { n: 'طبقة ASA الخارجية', t: () => ph(C.layers.asa, S.layerAsa, 'LAYER_ASA'), c: '#6F8FB3', ct: '#B5532A' },
      core: { n: 'الطبقة الأساسية UPVC', t: () => ph(C.layers.core, S.layerCore, 'LAYER_CORE'), c: '#E4E8EE' },
      reinf: { n: 'طبقة التقوية', t: () => ph(C.layers.reinf, S.layerReinf, 'LAYER_REINF'), c: '#A9B6C5' },
      inner: { n: 'الطبقة الداخلية', t: () => ph(C.layers.inner, S.layerInner, 'LAYER_INNER'), c: '#F6F4EF' }
    };
    const STACK = { 2: ['asa', 'core'], 3: ['asa', 'core', 'inner'], 4: ['asa', 'core', 'reinf', 'inner'] };
    function ribPath(y0, y1, W = 560) {
      /* trapezoid rib band between top line y0 and bottom line y1 (same profile) */
      const top = [], bot = [];
      for (let x = 0; x <= W; x += 80) {
        const pts = [[x, 0], [x + 16, 0], [x + 30, -34], [x + 50, -34], [x + 64, 0], [x + 80, 0]];
        pts.forEach(p => { if (p[0] <= W) top.push([p[0], p[1] + y0]); });
      }
      for (let i = top.length - 1; i >= 0; i--) bot.push([top[i][0], top[i][1] - y0 + y1]);
      return 'M' + top.concat(bot).map(p => p.join(' ')).join(' L') + ' Z';
    }
    function layers(root) {
      const svgBox = $('[data-layers-svg]', root), list = $('[data-layers-list]', root), tip = $('[data-layers-tip]', root);
      let type = root.dataset.type || 'sheet', origin = root.dataset.origin || 'tr', active = null, touched = false;
      function render() {
        const p = product(type, origin), keys = STACK[p.layers];
        $$('[data-layers-origin]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.layersOrigin === origin));
        const th = 14;
        svgBox.innerHTML = `<svg viewBox="-10 -50 580 ${50 + keys.length * (th + 30) + 20}" role="img" aria-label="مقطع عرضي للوح ${p.name}: ${keys.length} طبقات">
          ${keys.map((k, i) => {
            const d = LAYER_DEFS[k], y0 = i * th;
            return `<g class="lyr" data-k="${k}" style="--i:${i}" tabindex="0" role="button" aria-label="${d.n}">
              <path d="${ribPath(y0, y0 + th)}" fill="${k === 'asa' && type === 'tile' ? d.ct : d.c}" stroke="#082441" stroke-width="1.2" stroke-linejoin="round"/></g>`;
          }).join('')}</svg>`;
        list.innerHTML = keys.map((k, i) => `<li><button type="button" data-k="${k}" aria-pressed="${active === k}"><i style="background:${k === 'asa' && type === 'tile' ? LAYER_DEFS[k].ct : LAYER_DEFS[k].c}"></i><span class="num">${i + 1}</span> ${LAYER_DEFS[k].n}</button></li>`).join('');
        $('[data-layers-count]', root).innerHTML = `<span class="num">${keys.length}</span> ${keys.length > 2 ? 'طبقات' : 'طبقة'}`;
        if (!keys.includes(active)) active = null;
        showTip();
        requestAnimationFrame(() => root.classList.add('is-exploded'));
      }
      function showTip() {
        $$('.lyr', svgBox).forEach(g => g.classList.toggle('is-active', g.dataset.k === active));
        $$('button[data-k]', list).forEach(b => b.setAttribute('aria-pressed', b.dataset.k === active));
        if (!active) { tip.hidden = true; return; }
        tip.hidden = false;
        tip.innerHTML = `<b>${LAYER_DEFS[active].n}</b><span>${LAYER_DEFS[active].t()}</span>`;
      }
      function pick(k) { active = active === k ? null : k; showTip(); if (!touched) { touched = true; track('use_layers_explorer', {}); } }
      root.addEventListener('click', e => {
        const o = e.target.closest('[data-layers-origin]'); if (o) { origin = o.dataset.layersOrigin; root.classList.remove('is-exploded'); render(); return; }
        const k = e.target.closest('[data-k]'); if (k) pick(k.dataset.k);
      });
      root.addEventListener('keydown', e => { const g = e.target.closest('.lyr'); if (g && (e.key === 'Enter' || e.key === ' ')) { e.preventDefault(); pick(g.dataset.k); } });
      bus.addEventListener('type', e => { type = e.detail; render(); });
      /* explode once when it scrolls into view */
      if (!reduced && 'IntersectionObserver' in window) {
        root.classList.add('is-stacked');
        const io = new IntersectionObserver(es => { if (es[0].isIntersecting) { root.classList.remove('is-stacked'); io.disconnect(); } }, { threshold: .45 });
        io.observe(root);
      }
      render();
    }

    /* ---------- C4: "اسمع الفرق" — real files if supplied, WebAudio stand-in otherwise ---------- */
    function audioCompare(root) {
      const A = C.media.audio;
      if (!A.metal && !A.upvc && !(A.demoSynth && C.showDemoMedia)) { root.remove(); return; }
      let ctx = null, cur = null;
      const bars = $$('[data-wave] i', root);
      function noiseBuffer() {
        const b = ctx.createBuffer(1, ctx.sampleRate * 2, ctx.sampleRate), d = b.getChannelData(0);
        for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1;
        return b;
      }
      function synth(kind, out) {
        const src = ctx.createBufferSource(); src.buffer = noiseBuffer(); src.loop = true;
        const f = ctx.createBiquadFilter(), g = ctx.createGain();
        if (kind === 'metal') { f.type = 'highpass'; f.frequency.value = 1800; g.gain.value = .22; }
        else { f.type = 'lowpass'; f.frequency.value = 650; g.gain.value = .32; }
        src.connect(f).connect(g).connect(out); src.start();
        const drops = setInterval(() => {               /* individual rain drops */
          for (let n = 0; n < (kind === 'metal' ? 4 : 3); n++) {
            const t = ctx.currentTime + Math.random() * .12;
            const s = ctx.createBufferSource(); s.buffer = noiseBuffer();
            const bp = ctx.createBiquadFilter(), eg = ctx.createGain();
            bp.type = kind === 'metal' ? 'bandpass' : 'lowpass';
            bp.frequency.value = kind === 'metal' ? 2600 + Math.random() * 3600 : 260 + Math.random() * 220;
            bp.Q.value = kind === 'metal' ? 18 : .7;
            eg.gain.setValueAtTime(kind === 'metal' ? 1.6 : .55, t);
            eg.gain.exponentialRampToValueAtTime(.001, t + (kind === 'metal' ? .16 : .09));
            s.connect(bp).connect(eg).connect(out); s.start(t, Math.random()); s.stop(t + .2);
          }
        }, 70);
        return () => { clearInterval(drops); src.stop(); };
      }
      function play(kind, btn) {
        stop();
        ctx = ctx || new (window.AudioContext || window.webkitAudioContext)();
        ctx.resume();
        const an = ctx.createAnalyser(); an.fftSize = 64; an.connect(ctx.destination);
        let end;
        const url = A[kind];
        if (url) {
          const el = new Audio(url); el.loop = true; el.crossOrigin = 'anonymous';
          ctx.createMediaElementSource(el).connect(an); el.play(); end = () => el.pause();
        } else end = synth(kind, an);
        const data = new Uint8Array(an.frequencyBinCount); let raf;
        const loop = () => { an.getByteFrequencyData(data); bars.forEach((b, i) => b.style.transform = `scaleY(${.12 + (data[i % data.length] / 255) * .95})`); raf = requestAnimationFrame(loop); };
        if (!reduced) loop();
        cur = { btn, stop: () => { end(); cancelAnimationFrame(raf); bars.forEach(b => b.style.transform = ''); } };
        btn.setAttribute('aria-pressed', 'true'); root.dataset.playing = kind;
        track('use_audio_compare_' + kind, {});
      }
      function stop() {
        if (!cur) return; cur.stop(); cur.btn.setAttribute('aria-pressed', 'false'); delete root.dataset.playing; cur = null;
      }
      $$('[data-play]', root).forEach(b => b.addEventListener('click', () => (cur && cur.btn === b) ? stop() : play(b.dataset.play, b)));
      document.addEventListener('visibilitychange', () => { if (document.hidden) stop(); });
    }

    /* ---------- C7: audience switcher ---------- */
    const AUD = {
      home: { tab: 'tile', cta: 'احسب سقف بيتك', filter: 'homes' },
      farm: { tab: 'sheet', cta: 'احسب سقف المصنع', filter: 'factories' },
      contractor: { tab: 'sheet', cta: 'ابعت المقايسة', filter: 'factories', b2b: true }
    };
    function audience(root) {
      const banner = $('[data-aud-banner]');
      function apply(key, silent) {
        const a = AUD[key];
        $$('[data-aud]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.aud === key));
        $$('[data-audience-cta]').forEach(cta => {
          if (!cta.dataset.base) cta.dataset.base = JSON.stringify({ t: cta.querySelector('[data-cta-label]').textContent, h: cta.getAttribute('href'), e: cta.dataset.event });
          const base = JSON.parse(cta.dataset.base);
          cta.querySelector('[data-cta-label]').textContent = a ? a.cta : base.t;
          if (a && a.b2b) {
            cta.href = waLink('b2b', 'السلام عليكم، شركة/مقاول ومحتاج عرض سعر كميات'); cta.target = '_blank'; cta.rel = 'noopener';
            cta.dataset.event = cta.dataset.eventB2b; cta.classList.replace('btn-primary', 'btn-wa');
          } else {
            cta.href = base.h; cta.removeAttribute('target'); cta.dataset.event = base.e; cta.classList.replace('btn-wa', 'btn-primary');
          }
        });
        if (banner) banner.hidden = !(a && a.b2b);
        $$('[data-hide-b2b]').forEach(el => el.hidden = !!(a && a.b2b));
        if (a) { bus.dispatchEvent(new CustomEvent('audience', { detail: a })); if (!silent) track('use_audience_select_' + key, {}); }
        try { key ? localStorage.setItem('dr3_audience', key) : localStorage.removeItem('dr3_audience'); } catch (e) { /* storage off */ }
      }
      root.addEventListener('click', e => { const b = e.target.closest('[data-aud]'); if (b) apply(b.getAttribute('aria-pressed') === 'true' ? null : b.dataset.aud); });
      let saved = null; try { saved = localStorage.getItem('dr3_audience'); } catch (e) { /* storage off */ }
      if (saved && AUD[saved]) apply(saved, true);
    }

    /* ---------- C10: projects grid with filter [HIDE-IF-EMPTY] ---------- */
    function projects(root) {
      const items = C.media.projects.filter(p => !p.demo || C.showDemoMedia);
      const grid = $('[data-projects-grid]', root);
      if (!items.length) {
        /* empty state (projects page only): the current site photos, no filters, no cards */
        const legacy = $('[data-legacy]', root), imgs = C.media.legacyProjectImages || [];
        if (legacy && imgs.length) {
          $$('[data-filters], [data-projects-grid]', root).forEach(el => el.remove());
          $('[data-legacy-grid]', legacy).innerHTML = imgs.map(src => `<li class="gallery__item"><img src="${src}" alt="سقف ركّبته درع التميز" width="640" height="480" loading="lazy" decoding="async" data-fallback></li>`).join('');
          legacy.hidden = false; window.DR3.watchImages(legacy); return;
        }
        (root.closest('[data-hide-if-empty]') || root).remove(); return;
      }
      const CAT = { homes: 'بيوت وفلل', factories: 'مصانع وهناجر', farms: 'مزارع', pergolas: 'برجولات ومظلات' };
      const modal = root.dataset.modal === '1';
      grid.innerHTML = items.map((p, i) => {
        const alt = `سقف ${p.product} بمساحة ${p.area ?? '—'} م² في ${p.gov ?? '—'}`;
        const media = `${p.stock ? '<span class="stock__src">من الإنترنت</span>' : ''}${p.img ? `<img src="${p.img}" alt="${alt}" width="640" height="480" loading="lazy" decoding="async" data-fallback>` : `<div class="ph-media"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg><span>صورة مشروع حقيقي — ${CAT[p.cat]}</span></div>`}`;
        const meta = `<span class="proj__gov">${ph(p.gov, 'المحافظة', 'PROJECT_GOV')}</span>
          <span class="proj__facts">${ph(p.area, 320, 'PROJECT_AREA', true)} م² · ${p.product}</span>`;
        if (modal) {
          const prod = C.products.find(x => x.slug === p.productSlug);
          return `<li class="pcard${i === 0 ? ' pcard--lead' : ''}" data-cat="${p.cat}" data-item><button class="pcard__btn" type="button" data-proj="${i}" aria-haspopup="dialog">
            <span class="pcard__media">${media}<span class="pcard__cat">${CAT[p.cat]}</span></span>
            <span class="pcard__body">
              <span class="pcard__title" data-field="title">${ph(p.gov, 'المحافظة', 'PROJECT_GOV')}</span>
              <span class="pcard__facts">
                <span><svg aria-hidden="true"><use href="#icon-ruler"/></svg>${ph(p.area, 320, 'PROJECT_AREA', true)} م²</span>
                <span><svg aria-hidden="true"><use href="#icon-layers"/></svg>${prod ? prod.name : p.product}</span>
              </span>
              <span class="pcard__more">شوف المشروع <svg aria-hidden="true"><use href="#icon-arrow"/></svg></span>
            </span></button></li>`;
        }
        return `<li class="proj" data-cat="${p.cat}"><div class="proj__media">${media}</div><div class="proj__meta">${meta}</div></li>`;
      }).join('');
      const empty = $('[data-proj-empty]', root);
      if (modal) $$('[data-filter]', root).forEach(b => {   /* count per type, from the data */
        const k = b.dataset.filter, n = k === 'all' ? items.length : items.filter(p => p.cat === k).length;
        if (!b.querySelector('.chip__n') && b.closest('[data-filters]')) b.insertAdjacentHTML('beforeend', ` <span class="chip__n num">${n}</span>`);
        if (n === 0 && k !== 'all' && b.closest('[data-filters]')) b.disabled = true;
      });
      /* the home audience band says "factories" for factories + farms */
      const match = (cat, li) => cat === 'all' || li.dataset.cat === cat || (root.dataset.urlFilter !== '1' && cat === 'factories' && li.dataset.cat === 'farms');
      const filter = cat => {
        $$('[data-filters] [data-filter], .filters [data-filter]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.filter === cat));
        let n = 0; $$('.proj, .pcard', grid).forEach(li => { li.hidden = !match(cat, li); if (!li.hidden) n++; });
        if (empty) empty.hidden = n > 0;
        const vis = $$('.pcard', grid).filter(li => !li.hidden);   /* first visible card leads the grid */
        /* pick the lead shape that fills complete rows of 3: n%3==1 → full-width lead, n%3==0 → 2×2 lead, else no lead */
        const n3 = vis.length % 3, shape = vis.length < 3 ? '' : n3 === 1 ? 'pcard--lead' : n3 === 0 ? 'pcard--big' : '';
        $$('.pcard', grid).forEach(li => li.classList.remove('pcard--lead', 'pcard--big'));
        if (shape && vis[0]) vis[0].classList.add(shape);
      };
      root.addEventListener('click', e => { const b = e.target.closest('[data-filter]'); if (b) filter(b.dataset.filter); });
      bus.addEventListener('audience', e => filter(e.detail.filter));
      /* coming from C7 (audience) → filter preselected: ?type=homes|factories|farms|pergolas */
      let start = root.dataset.only || 'all';
      if (root.dataset.urlFilter === '1') {
        const q = new URLSearchParams(location.search).get('type');
        let aud = null; try { aud = { home: 'homes', farm: 'factories', contractor: 'factories' }[localStorage.getItem('dr3_audience') || '']; } catch (e) { /* storage off */ }
        start = (q && (q in CAT)) ? q : (aud || 'all');
      }
      filter(start);
      window.DR3.watchImages(grid);
      if (modal) window.DR3.projectItems = items;
    }

    /* ---------- C6: install reels [HIDE-IF-EMPTY] ---------- */
    function reels(root) {
      const items = C.media.reels.filter(r => !r.demo || C.showDemoMedia);
      if (!items.length) { (root.closest('[data-hide-if-empty]') || root).remove(); return; }
      $('[data-reels-track]', root).innerHTML = items.map((r, i) => `<li class="reel">
        <button class="reel__poster" type="button" data-reel="${i}" aria-label="شغّل فيديو التركيب ${i + 1}" data-event="use_install_reel">
          ${r.poster ? `<img src="${r.poster}" alt="" width="360" height="640" loading="lazy">${r.stock ? '<span class="stock__src">من الإنترنت</span>' : ''}` : `<span class="ph-media"><span>فيديو تركيب 9:16 من موقع شغل</span></span>`}
          <span class="reel__play"><svg viewBox="0 0 24 24" fill="currentColor"><path d="M8 5.5v13l11-6.5z"/></svg></span></button>
        <p class="reel__cap">${ph(r.type, 'نوع المشروع', 'REEL_TYPE')} · ${ph(r.gov, 'المحافظة', 'REEL_GOV')}</p></li>`).join('');
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-reel]'); if (!b) return;
        const r = items[+b.dataset.reel]; if (!r.video) return;
        b.outerHTML = `<video src="${r.video}" poster="${r.poster || ''}" playsinline muted autoplay controls width="360" height="640"></video>`;
      });
    }

    /* ---------- testimonials: featured stage + customer list [HIDE-IF-EMPTY] ---------- */
    function testimonials(root) {
      const items = C.media.testimonials;
      if (!items.length) { (root.closest('[data-hide-if-empty]') || root).remove(); return; }
      const list = $('[data-v-list]', root), panel = $('[data-v-panel]', root), bars = $('[data-v-bars]', root);
      const pad = n => String(n).padStart(2, '0');
      const plain = n => n.replace(/^(م\.|أ\/|م\/|د\.|أ\.)\s*/, '');
      const icon = t => /مزرعة|دواجن/.test(t) ? 'icon-feather' : /مخزن|مصنع|جمالون|هنجر/.test(t) ? 'icon-factory' : /فيلا|بيت|روف/.test(t) ? 'icon-house' : 'icon-layers';
      list.innerHTML = items.map((t, i) => `<li data-item><button type="button" role="tab" id="v-tab-${i}" aria-controls="v-panel" aria-selected="false" data-v="${i}">
          <span class="voices__mono" aria-hidden="true">${plain(t.name).charAt(0)}</span>
          <span class="voices__li"><b data-field="name">${t.name}</b><span data-field="projectType"><svg aria-hidden="true"><use href="#${icon(t.projectType || '')}"/></svg>${[t.projectType, t.gov].filter(Boolean).join(' · ')}</span></span></button></li>`).join('');
      bars.innerHTML = items.map(() => '<i></i>').join('');
      panel.id = 'v-panel';
      $('[data-v-n]', root).textContent = pad(items.length);
      let cur = -1;
      function show(i) {
        i = (i + items.length) % items.length; if (i === cur) return;
        const t = items[i];
        const apply = () => {
          $('[data-v-text]', root).textContent = t.text;
          $('[data-v-name]', root).textContent = t.name;
          $('[data-v-meta]', root).textContent = [t.projectType, t.gov].filter(Boolean).join(' · ');
          $('[data-v-mono]', root).textContent = plain(t.name).charAt(0);
          $('[data-v-i]', root).textContent = pad(i + 1);
          panel.setAttribute('aria-labelledby', 'v-tab-' + i);
          panel.classList.remove('is-out');
        };
        $$('[role="tab"]', list).forEach((b, k) => { b.setAttribute('aria-selected', k === i); b.tabIndex = k === i ? 0 : -1; });
        $$('i', bars).forEach((b, k) => b.classList.toggle('is-on', k === i));
        if (cur < 0 || reduced) apply(); else { panel.classList.add('is-out'); setTimeout(apply, 180); }
        cur = i;
        const tab = $('#v-tab-' + i); if (matchMedia('(max-width:1023px)').matches) tab.scrollIntoView({ block: 'nearest', inline: 'center', behavior: reduced ? 'auto' : 'smooth' });
      }
      list.addEventListener('click', e => { const b = e.target.closest('[data-v]'); if (b) { show(+b.dataset.v); track('use_testimonial_select'); } });
      list.addEventListener('keydown', e => {
        const k = { ArrowDown: 1, ArrowUp: -1, ArrowLeft: 1, ArrowRight: -1 }[e.key]; if (k == null) return;
        e.preventDefault(); show(cur + k); $('#v-tab-' + cur).focus();
      });
      $('[data-slider-prev]', root).addEventListener('click', () => show(cur - 1));
      $('[data-slider-next]', root).addEventListener('click', () => show(cur + 1));
      /* swipe on the stage (mobile) */
      let x0 = null; const stage = $('.voices__stage', root);
      stage.addEventListener('touchstart', e => { x0 = e.touches[0].clientX; }, { passive: true });
      stage.addEventListener('touchend', e => { if (x0 == null) return; const dx = e.changedTouches[0].clientX - x0; if (Math.abs(dx) > 40) show(cur + (dx > 0 ? 1 : -1)); x0 = null; });
      show(0);
    }

    /* ---------- C9 grid: products we sell (tabs sheet / tile) ---------- */
    const ORIGIN_N = { eg: 'مصري', tr: 'تركي', kr: 'كوري' };
    /* product visual: the sheet itself, drawn — profile × real layer count, exploded on hover */
    function profileD(type, y0, y1, W = 240) {
      const top = [];
      if (type === 'tile') {
        for (let x = 0; x <= W; x += 4) top.push([x, y0 - Math.abs(Math.sin(x / 48 * Math.PI)) * 22]);
      } else {
        for (let x = 0; x <= W; x += 48) [[x, 0], [x + 9, 0], [x + 17, -20], [x + 31, -20], [x + 39, 0], [x + 48, 0]].forEach(p => { if (p[0] <= W) top.push([p[0], p[1] + y0]); });
      }
      const bot = top.slice().reverse().map(p => [p[0], p[1] - y0 + y1]);
      return 'M' + top.concat(bot).map(p => p.map(n => Math.round(n * 10) / 10).join(' ')).join(' L') + ' Z';
    }
    function productVisual(p) {
      if (p.type === 'clear') return `<svg viewBox="-8 -40 256 100" aria-hidden="true"><path d="${profileD('sheet', 20, 30)}" fill="#DCEBF7" fill-opacity=".7" stroke="#4F7FB0" stroke-width="1.4"/><path d="${profileD('sheet', 20, 30)}" fill="none" stroke="#fff" stroke-width="3" stroke-opacity=".6" transform="translate(0 -3)"/></svg>`;
      if (p.type === 'accessory') return `<svg viewBox="0 0 400 170" aria-hidden="true" fill="none" stroke="#082441" stroke-width="1.6" stroke-linejoin="round"><path d="M70 120 140 60 210 120" fill="#B5532A" fill-opacity=".85"/><path d="M70 120h140" /><path d="M250 120c0-30 25-50 55-50s55 20 55 50" fill="#B5532A" fill-opacity=".6"/><circle cx="305" cy="120" r="4" fill="#082441"/></svg>`;
      const keys = { 2: ['asa', 'core'], 3: ['asa', 'core', 'inner'], 4: ['asa', 'core', 'reinf', 'inner'] }[p.layers];
      const col = { asa: p.type === 'tile' ? '#B5532A' : '#6F8FB3', core: '#E4E8EE', reinf: '#A9B6C5', inner: '#F6F4EF' };
      const th = 8;
      return `<svg viewBox="-8 -34 256 ${44 + keys.length * 20}" aria-hidden="true">${keys.map((k, i) =>
        `<path class="prod__lyr" style="--i:${i}" d="${profileD(p.type, i * th, i * th + th)}" fill="${col[k]}" stroke="#082441" stroke-width="1.1" stroke-linejoin="round"/>`).join('')}</svg>`;
    }
    function productCard(p) {
      const isMain = p.type === 'sheet' || p.type === 'tile';
      const range = a => a.length ? `<span class="num">${a[0]}</span>${a.length > 1 ? '–<span class="num">' + a[a.length - 1] + '</span>' : ''}` : '—';
      const price = (p.priceFrom == null && p.priceFromSample == null)
        ? `<p class="prod__price prod__price--ask">السعر حسب المقاس</p>`
        : `<p class="prod__price"><span>يبدأ من</span><b>${ph(p.priceFrom, p.priceFromSample, 'product.priceFrom', true)}</b><span>ج / ${p.priceUnit}</span></p>`;
      const cta = isMain
        ? `<a class="btn btn-ink btn-sm prod__cta" href="calculator.html?type=${p.type}&origin=${p.origin}" data-event="click_calc_card_${p.slug}">احسب بالنوع ده</a>`
        : `<a class="btn btn-wa btn-sm prod__cta" href="${waLink('retail', 'السلام عليكم، محتاج سعر ' + p.name)}" target="_blank" rel="noopener" data-event="click_whatsapp_product_${p.slug}"><svg aria-hidden="true"><use href="#icon-wa"/></svg>اسأل عن السعر</a>`;
      return `<li class="prod prod--${p.type}${p.origin ? ' prod--' + p.origin : ''}">
        <a class="prod__visual" href="template-product.html?p=${p.slug}" data-slug="/product/${p.slug}/" tabindex="-1" aria-hidden="true">
          ${p.origin ? `<span class="prod__origin">${ORIGIN_N[p.origin]}</span>` : ''}
          ${p.layers ? `<span class="prod__count"><b class="num">${p.layers}</b>${p.layers > 2 ? 'طبقات' : 'طبقة'}</span>` : ''}
          ${productVisual(p)}
        </a>
        <div class="prod__body">
          <h3 class="prod__name"><a href="template-product.html?p=${p.slug}" data-slug="/product/${p.slug}/">${p.name}</a></h3>
          ${isMain ? `<dl class="prod__specs">
            <div><dt>السُمك</dt><dd>${range(p.thicknesses)} مم</dd></div>
            <div><dt>الطول</dt><dd>${p.availableLengths.map(l => `<span class="num">${l}</span>`).join(' · ')} م</dd></div>
            <div><dt>الضمان</dt><dd>${ph(p.warrantyYears, S.warrantyYears, 'product.warrantyYears', true)} سنين</dd></div></dl>` : ''}
          ${p.bestFor ? `<p class="prod__best">الأنسب لـ ${p.bestFor}</p>` : ''}
          <div class="prod__foot">${price}
            <div class="prod__actions">${cta}<a class="prod__more" href="template-product.html?p=${p.slug}" data-slug="/product/${p.slug}/" aria-label="تفاصيل ${p.name}"><svg aria-hidden="true"><use href="#icon-arrow"/></svg></a></div>
          </div>
        </div></li>`;
    }
    function productsGrid(root) {
      const grid = $('[data-products-grid]', root), tabs = $$('[data-products-tab]', root);
      let tab = root.dataset.type || 'sheet';
      function render() {
        tabs.forEach(t => t.setAttribute('aria-selected', t.dataset.productsTab === tab));
        grid.innerHTML = C.products.filter(p => p.type === tab || p.tab === tab).map(productCard).join('');
        grid.classList.remove('is-swap'); void grid.offsetWidth; grid.classList.add('is-swap');
      }
      tabs.forEach(t => t.addEventListener('click', () => { tab = t.dataset.productsTab; render(); }));
      bus.addEventListener('audience', e => { tab = e.detail.tab; render(); });
      render();
    }

    /* ---------- related products (product page P9) ---------- */
    function related(root) {
      const slugs = (root.dataset.slugs || '').split(',').filter(Boolean);
      const grid = $('[data-related-grid]', root);
      grid.innerHTML = slugs.map(sl => C.products.find(p => p.slug === sl)).filter(Boolean).map(productCard).join('');
    }
    window.DR3.productVisual = productVisual;

    /* ---------- latest posts ---------- */
    function posts(root) {
      const items = (C.posts || []).slice(0, 3);
      if (!items.length) { (root.closest('[data-hide-if-empty]') || root).remove(); return; }
      const df = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
      $('[data-posts-grid]', root).innerHTML = items.map(p => `<li><a class="post" href="${p.url}" data-event="click_blog_post">
        <div class="post__media"><img src="${p.img}" alt="${p.title}" width="800" height="500" loading="lazy" decoding="async" data-fallback></div>
        <div class="post__meta"><span class="badge badge-soft">${p.cat}</span><time datetime="${p.date}">${df.format(new Date(p.date))}</time></div>
        <h3 class="post__title">${p.title}</h3></a></li>`).join('');
      window.DR3.watchImages(root);
    }

    $$('[data-component="comparison"]').forEach(comparison);
    $$('[data-component="layers"]').forEach(layers);
    $$('[data-component="audio-compare"]').forEach(audioCompare);
    $$('[data-component="products"]').forEach(productsGrid);
    $$('[data-component="posts"]').forEach(posts);
    $$('[data-component="related"]').forEach(related);
    $$('[data-component="projects"]').forEach(projects);
    $$('[data-component="audience"]').forEach(audience);
    $$('[data-component="reels"]').forEach(reels);
    $$('[data-component="testimonials"]').forEach(testimonials);
  });
})();
