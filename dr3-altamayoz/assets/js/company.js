/* =========================================================
   DR3 — v1.2 company pages: about, contact, projects, certifications, export
   Every number, name, address and term comes from config.js (window.DR3_CONFIG).
   Rule: empty/null → the item hides. While C.showDemoMedia is true the demo shows
   a flagged sample instead (data-placeholder) so the layout can be reviewed.
   Depends on site.js (window.DR3) and components.js (DR3.productVisual, DR3.projectItems).
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const { C, S, $, $$, fmt, ph, track, waLink, reduced } = window.DR3;
    const DEMO = !!C.showDemoMedia;
    const empty = v => v == null || v === '' || (Array.isArray(v) && !v.length);
    const get = path => path.split('.').reduce((o, k) => (o == null ? o : o[k]), C);
    const flag = (html, key) => `<span data-placeholder="${key}">${html}</span>`;
    const phBox = label => `<div class="ph-media"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg><span>${label}</span></div>`;
    const hideSection = el => (el.closest('[data-hide-if-empty]') || el.closest('section') || el).remove();

    /* ---------- media slots: real image → (demo) stock or placeholder → otherwise removed (text full width) ---------- */
    $$('[data-cfg-img]').forEach(fig => {
      const src = get(fig.dataset.cfgImg), alt = fig.dataset.alt || '';
      const grid = fig.closest('[data-media-grid]');
      if (!empty(src)) {
        fig.classList.add('stock');
        fig.innerHTML = `<img src="${src}" alt="${alt}" width="1200" height="900" decoding="async" data-fallback>`;
      } else if (DEMO && fig.dataset.stock && C.stock[fig.dataset.stock]) {
        const st = C.stock[fig.dataset.stock];
        fig.classList.add('stock');
        fig.innerHTML = `<img src="${st.src}" alt="${alt}" width="1600" height="1067" decoding="async" data-fallback><figcaption class="stock__src">من الإنترنت</figcaption>`;
        fig.setAttribute('data-placeholder', fig.dataset.cfgImg.toUpperCase());
      } else if (DEMO) {
        fig.innerHTML = phBox(fig.dataset.phLabel || alt);
        fig.setAttribute('data-placeholder', fig.dataset.cfgImg.toUpperCase());
      } else {
        fig.remove(); if (grid) grid.classList.add('is-solo');
      }
      window.DR3.watchImages(fig.parentNode || document);
    });

    /* ---------- drawn product visuals (brand drawings, not photos) ---------- */
    $$('[data-product-visual]').forEach(el => {
      const p = C.products.find(x => x.slug === el.dataset.productVisual);
      if (p && window.DR3.productVisual) el.innerHTML = window.DR3.productVisual(p);
    });

    /* ---------- A2: numbers strip (static values; null cell hides) ---------- */
    $$('[data-component="about-stats"]').forEach(root => {
      const V = {
        years: [C.company.yearsExperience, S.yearsExperience, 'YEARS_EXPERIENCE'],
        projects: [C.about.projectsCount, S.projectsCount, 'PROJECTS_COUNT'],
        warranty: [C.warranty.years, S.warrantyYears, 'WARRANTY_YEARS']
      };
      $$('[data-stat]', root).forEach(li => {
        const v = V[li.dataset.stat]; if (!v) return;
        const [val, sample, key] = v;
        if (val == null && !DEMO) { li.remove(); return; }
        $('[data-stat-v]', li).innerHTML = val == null ? flag(fmt(sample), key) : fmt(val);
        if (li.dataset.stat === 'warranty') $('[data-stat-v]', li).insertAdjacentHTML('beforeend', '<small> سنين</small>');
      });
      root.style.setProperty('--n', $$('[data-stat]', root).length);
    });

    /* ---------- A3: story (3 paragraphs from config; temporary text until then) ---------- */
    $$('[data-component="about-story"]').forEach(box => {
      const st = C.about.story;
      if (!empty(st)) { box.innerHTML = st.map(p => `<p>${p}</p>`).join(''); return; }
      const t = $('[data-story-temp]', box); if (t) t.setAttribute('data-placeholder', 'COMPANY_STORY');
      if (C.about.foundedYear == null && DEMO) box.insertAdjacentHTML('afterbegin', `<p class="story__year">من سنة ${flag(`<span class="num">${S.foundedYear}</span>`, 'FOUNDED_YEAR')}</p>`);
      else if (C.about.foundedYear != null) box.insertAdjacentHTML('afterbegin', `<p class="story__year">من سنة <span class="num">${C.about.foundedYear}</span></p>`);
    });

    /* ---------- A4: other services row (only when about.otherServices has items) ---------- */
    $$('[data-component="other-services"]').forEach(box => {
      const real = C.about.otherServices, list = empty(real) ? (DEMO ? S.otherServices : []) : real;
      if (!list.length) { box.remove(); return; }
      $('[data-other-list]', box).innerHTML = list.map(n => `<li data-item><span data-field="title">${n}</span>
        <a class="btn btn-ghost btn-sm" href="${waLink('retail', 'السلام عليكم، محتاج استفسار عن ' + n)}" target="_blank" rel="noopener" data-event="click_whatsapp_about_other">واتساب</a></li>`).join('');
      if (empty(real)) box.setAttribute('data-placeholder', 'OTHER_SERVICES');
      box.hidden = false;
    });

    /* ---------- A6: gallery + lightbox [HIDE-IF-EMPTY · no stock] ---------- */
    function lightbox(list) {
      let dlg = $('#lightbox');
      if (!dlg) {
        document.body.insertAdjacentHTML('beforeend', `<dialog class="lb" id="lightbox" aria-label="عرض الصورة">
          <button class="icon-btn lb__x" type="button" data-close aria-label="اقفل"><svg aria-hidden="true"><use href="#icon-x"/></svg></button>
          <figure class="lb__fig"><img alt="" data-lb-img><figcaption data-lb-cap></figcaption></figure>
          <button class="lb__nav lb__prev" type="button" data-lb="-1" aria-label="الصورة السابقة"><svg aria-hidden="true"><use href="#icon-arrow-r"/></svg></button>
          <button class="lb__nav lb__next" type="button" data-lb="1" aria-label="الصورة التالية"><svg aria-hidden="true"><use href="#icon-arrow"/></svg></button></dialog>`);
        dlg = $('#lightbox');
        $('[data-close]', dlg).addEventListener('click', () => dlg.close());
        dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); });
      }
      let i = 0;
      const show = k => { i = (k + list.length) % list.length; $('[data-lb-img]', dlg).src = list[i].src; $('[data-lb-img]', dlg).alt = list[i].caption; $('[data-lb-cap]', dlg).textContent = list[i].caption; };
      $$('[data-lb]', dlg).forEach(b => b.onclick = () => show(i + +b.dataset.lb));
      dlg.onkeydown = e => { if (e.key === 'ArrowLeft') show(i + 1); if (e.key === 'ArrowRight') show(i - 1); };
      return k => { show(k); dlg.showModal(); };
    }
    window.DR3.lightbox = lightbox;
    $$('[data-component="about-gallery"]').forEach(root => {
      const items = (C.about.gallery || []).slice(0, 6), grid = $('[data-gallery]', root);
      if (!items.length) {
        if (!DEMO) { hideSection(root); return; }
        const caps = ['ألواح متخزنة بالمقاسات', 'تحميل عربية', 'الفريق في موقع تركيب', 'ألواح قرميد متخزنة', 'رصّ الألواح قبل الشحن', 'مدخل المخزن'];
        grid.innerHTML = caps.map((c, k) => `<li class="pgal__item${k === 0 ? ' pgal__item--wide' : ''}" data-item data-placeholder="ABOUT_GALLERY">${phBox('صورة حقيقية: ' + c)}</li>`).join('');
        return;
      }
      grid.innerHTML = items.map((g, k) => `<li class="pgal__item${k === 0 ? ' pgal__item--wide' : ''}" data-item><button type="button" data-g="${k}" aria-label="كبّر الصورة: ${g.caption}">
        <img src="${g.src}" alt="${g.caption}" width="800" height="600" loading="lazy" decoding="async" data-fallback data-field="image"></button></li>`).join('');
      const open = lightbox(items);
      grid.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) { open(+b.dataset.g); track('use_about_gallery'); } });
      window.DR3.watchImages(grid);
    });

    /* ---------- A7 / K2: branch cards ---------- */
    const MAP_SVG = `<svg class="branch__mapart" viewBox="0 0 320 180" aria-hidden="true" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-linecap="round">
      <path d="M-10 128C60 112 96 140 160 120s130-40 180-30" stroke-width="10" opacity=".55"/><path d="M40-10 70 200M210-10l-30 210M-10 52h340" stroke-width="5" opacity=".4"/>
      <path d="M110-10l40 200M260 20 300 190M-10 158h340" stroke-width="2" opacity=".35"/></g></svg>`;
    $$('[data-component="branches"]').forEach(root => {
      const ctx = root.dataset.ctx || 'about';
      root.innerHTML = C.company.branches.map((b, k) => {
        const key = b.key, addrS = k === 0 ? S.addrOct : S.addrBasatin, addrK = 'ADDR_' + key.toUpperCase();
        const addr = b.address ?? addrS;
        const mapUrl = b.mapUrl || ('https://www.google.com/maps/search/?api=1&query=' + encodeURIComponent('درع التميز ' + addr));
        const wa = b.whatsapp ? 'https://wa.me/' + b.whatsapp + '?text=' + encodeURIComponent('السلام عليكم، استفسار لـ ' + b.name) : waLink('retail', 'السلام عليكم، استفسار لـ ' + b.name);
        const evDir = ctx === 'about' ? `click_about_directions_${key}` : `click_contact_directions_${key}`;
        const evWa = ctx === 'about' ? `click_whatsapp_about_${key}` : `click_whatsapp_contact_${key}`;
        const map = b.mapImage
          ? `<img src="${b.mapImage}" alt="موقع ${b.name} على الخريطة" width="640" height="360" loading="lazy" decoding="async">`
          : `<span class="branch__mapph"${DEMO ? ` data-placeholder="MAP_${key.toUpperCase()}"` : ''}>${MAP_SVG}<span class="branch__pin"><svg aria-hidden="true"><use href="#icon-pin"/></svg></span><span class="branch__maptag">افتح في خرائط جوجل</span></span>`;
        return `<article class="branch" data-item>
          <a class="branch__map" href="${mapUrl}" target="_blank" rel="noopener" aria-label="موقع ${b.name} على خرائط جوجل" data-event="${evDir}" data-field="map">${map}</a>
          <div class="branch__body">
            <p class="branch__role" data-field="role">${b.role}</p>
            <h3 class="branch__name" data-field="title">${b.name}</h3>
            <ul class="branch__facts">
              <li><svg aria-hidden="true"><use href="#icon-pin"/></svg><span data-field="address">${b.address == null ? flag(addr, addrK) : addr}</span></li>
              <li><svg aria-hidden="true"><use href="#icon-clock"/></svg><span data-field="hours">${ph(C.company.hours, S.hours, 'HOURS')}</span></li>
            </ul>
            <div class="branch__ctas">
              <a class="btn btn-ink btn-sm" href="${mapUrl}" target="_blank" rel="noopener" data-event="${evDir}">الاتجاهات <svg aria-hidden="true"><use href="#icon-arrow"/></svg></a>
              <a class="btn btn-wa btn-sm" href="${wa}" target="_blank" rel="noopener" data-event="${evWa}"><svg aria-hidden="true"><use href="#icon-wa"/></svg> واتساب الفرع</a>
            </div>
          </div></article>`;
      }).join('');
    });

    /* ---------- A8: official data (null item hides) ---------- */
    $$('[data-component="about-legal"]').forEach(root => {
      const V = { legalName: [C.about.legalName || null, 'درع التميز للمقاولات والتوريدات', 'LEGAL_NAME'], cr: [C.company.crNumber, S.crNumber, 'CR_NUMBER'], tax: [C.about.taxId, S.taxId, 'TAX_ID'] };
      $$('[data-legal]', root).forEach(el => {
        const k = el.dataset.legal;
        if (k === 'catalog') { if (!C.company.catalogPdf) el.remove(); return; }
        const [v, s, key] = V[k];
        if (v == null && !DEMO) { el.remove(); return; }
        $('[data-legal-v]', el).innerHTML = v == null ? flag(s, key) : v;
      });
    });

    /* ---------- K3: lead form extras (500-char counter) ---------- */
    $$('[data-component="lead-form"] textarea[maxlength]').forEach(t => {
      const out = t.closest('.field').querySelector('[data-count]');
      t.addEventListener('input', () => { out.textContent = t.value.length; });
    });

    /* ---------- W1: hero collage — first 3 project photos from config (decorative) ---------- */
    $$('[data-collage]').forEach(box => {
      const ps = C.media.projects.filter(p => p.img && (!p.demo || DEMO)).slice(0, 3);
      if (ps.length < 3) { box.remove(); box.closest('.proj-hero__grid')?.classList.add('is-solo'); return; }
      box.innerHTML = ps.map((p, k) => `<figure class="collage__item collage__item--${k + 1} stock"><img src="${p.img}" alt="" width="640" height="480" decoding="async" data-fallback>${p.stock ? '<figcaption class="stock__src">من الإنترنت</figcaption>' : ''}</figure>`).join('')
        + '<span class="collage__tape" aria-hidden="true"></span>';
      window.DR3.watchImages(box);
    });

    /* ---------- W2: project modal ---------- */
    const pdlg = $('#project-dlg');
    if (pdlg) {
      const CAT = { homes: 'بيوت وفلل', factories: 'مصانع وهناجر', farms: 'مزارع', pergolas: 'برجولات ومظلات' };
      document.addEventListener('click', e => {
        const b = e.target.closest('[data-proj]'); if (!b) return;
        const p = (window.DR3.projectItems || [])[+b.dataset.proj]; if (!p) return;
        const pics = [p.img, ...(p.gallery || [])].filter(Boolean);
        const prod = C.products.find(x => x.slug === p.productSlug);
        $('[data-pd-gallery]', pdlg).innerHTML = pics.map((src, k) => `<figure class="pd__slide stock">${p.stock && k === 0 ? '<figcaption class="stock__src">من الإنترنت</figcaption>' : ''}<img src="${src}" alt="سقف ${p.product} — صورة ${k + 1}" width="1200" height="800" decoding="async" data-fallback></figure>`).join('') || `<figure class="pd__slide">${phBox('صور المشروع')}</figure>`;
        $('[data-pd-dots]', pdlg).innerHTML = pics.length > 1 ? pics.map((_, k) => `<i${k === 0 ? ' class="is-on"' : ''}></i>`).join('') : '';
        $('[data-pd-title]', pdlg).textContent = `${CAT[p.cat]} — ${p.product}`;
        const facts = [
          ['المحافظة', ph(p.gov, 'المحافظة', 'PROJECT_GOV')],
          ['المساحة', `${ph(p.area, 320, 'PROJECT_AREA', true)} م²`],
          ['المنتج', [prod ? prod.name : p.product, p.thickness != null ? `<span class="num">${p.thickness}</span> مم` : (DEMO ? flag('السُمك', 'PROJECT_THICKNESS') : ''), p.color || (DEMO ? flag('اللون', 'PROJECT_COLOR') : '')].filter(Boolean).join(' · ')],
          p.days != null ? ['مدة التنفيذ', `<span class="num">${p.days}</span> يوم`] : null
        ].filter(Boolean);
        $('[data-pd-facts]', pdlg).innerHTML = facts.map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join('');
        const q = new URLSearchParams(); if (prod) { q.set('type', prod.type); if (prod.origin) q.set('origin', prod.origin); }
        $('[data-pd-calc]', pdlg).href = 'calculator.html' + (q.toString() ? '?' + q : '');
        const pg = $('[data-pd-page]', pdlg); if (pg) pg.href = 'template-project.html?p=' + b.dataset.proj;
        window.DR3.watchImages(pdlg);
        pdlg.showModal(); $('[data-pd-gallery]', pdlg).scrollLeft = 0;
        track('use_project_open');
      });
      const gal = $('[data-pd-gallery]', pdlg);
      gal.addEventListener('scroll', () => {
        const k = Math.round(Math.abs(gal.scrollLeft) / gal.clientWidth);
        $$('[data-pd-dots] i', pdlg).forEach((d, j) => d.classList.toggle('is-on', j === k));
      }, { passive: true });
      $('[data-close]', pdlg).addEventListener('click', () => pdlg.close());
      pdlg.addEventListener('click', e => { if (e.target === pdlg) pdlg.close(); });
    }

    /* ---------- T2: test videos (poster first, video loads on click) [HIDE-IF-EMPTY] ---------- */
    $$('[data-component="test-videos"]').forEach(root => {
      const V = C.tests.videos;
      $$('[data-video]', root).forEach(li => {
        const k = li.dataset.video, v = V[k] || {};
        if (empty(v.url) && !DEMO) { li.remove(); return; }
        const media = $('[data-poster]', li);
        media.innerHTML = v.poster ? `<img src="${v.poster}" alt="${media.dataset.alt.replace('{المنتج}', v.note || '')}" width="1280" height="720" loading="lazy" decoding="async">` : phBox(k === 'impact' ? 'لقطة من فيديو اختبار الكسر' : 'لقطة من فيديو اختبار الحريق');
        $('[data-note]', li).innerHTML = v.note ? v.note : (DEMO ? flag('المنتج والسُمك اللي اتختبر', `TEST_VIDEO_${k.toUpperCase()}_NOTE`) : '');
        if (empty(v.url)) li.setAttribute('data-placeholder', `TEST_VIDEO_${k.toUpperCase()}`);
        $('.vcard__poster', li).addEventListener('click', e => {
          if (empty(v.url)) return;
          const btn = e.currentTarget, isEmbed = /youtube|youtu\.be|vimeo/.test(v.url);
          btn.outerHTML = isEmbed
            ? `<div class="vcard__frame"><iframe src="${v.url}${v.url.includes('?') ? '&' : '?'}autoplay=1" title="${k === 'impact' ? 'اختبار الكسر' : 'اختبار الحريق'}" allow="autoplay; fullscreen" allowfullscreen></iframe></div>`
            : `<video class="vcard__frame" src="${v.url}" poster="${v.poster || ''}" controls autoplay playsinline></video>`;
        });
      });
      if (!$$('[data-video]', root).length) hideSection(root);
    });

    /* ---------- T3: certificates (only what is in tests.certificates[]) ---------- */
    $$('[data-component="certificates"]').forEach(root => {
      const real = C.tests.certificates || [];
      const list = real.length ? real : (DEMO ? [S.certificate] : []);
      if (!list.length) { hideSection(root); return; }
      const demo = !real.length;
      root.innerHTML = list.map((c, k) => `<li class="cert-card" data-item${demo ? ' data-placeholder="CERTIFICATES"' : ''}>
        <span class="cert-card__seal" aria-hidden="true"><svg><use href="#icon-shield"/></svg></span>
        <h3 class="cert-card__title" data-field="title">${c.name}</h3>
        <dl class="cert-card__facts">
          ${c.issuer ? `<div><dt>الجهة</dt><dd data-field="issuer">${c.issuer}</dd></div>` : ''}
          ${c.product ? `<div><dt>المنتج</dt><dd data-field="product">${c.product}</dd></div>` : ''}
          ${c.date ? `<div><dt>التاريخ</dt><dd class="num" data-field="date">${c.date}</dd></div>` : ''}
          ${c.number ? `<div><dt>الرقم</dt><dd class="num" data-field="number">${c.number}</dd></div>` : ''}
        </dl>
        ${c.pdf || demo ? `<button class="btn btn-ghost btn-sm" type="button" data-cert="${k}" data-event="use_certificate_view">اعرض التقرير</button>` : ''}</li>`).join('');
      const dlg = $('#cert-dlg');
      root.addEventListener('click', e => {
        const b = e.target.closest('[data-cert]'); if (!b || !dlg) return;
        const c = list[+b.dataset.cert];
        $('[data-cert-title]', dlg).textContent = c.name;
        $('[data-cert-frame]', dlg).innerHTML = c.pdf ? `<iframe src="${c.pdf}" title="${c.name}"></iframe>` : phBox('ملف PDF للتقرير');
        dlg.showModal();
      });
      if (dlg) { $('[data-close]', dlg).addEventListener('click', () => dlg.close()); dlg.addEventListener('click', e => { if (e.target === dlg) dlg.close(); }); }
    });

    /* ---------- E2: export products (no price) ---------- */
    $$('[data-component="export-products"] [data-export-card]').forEach(card => {
      const ps = C.products.filter(p => p.type === card.dataset.exportCard && p.origin);
      const uniq = a => [...new Set(a)];
      const ORIGIN = { eg: 'مصري', tr: 'تركي', kr: 'كوري' };
      const th = uniq(ps.flatMap(p => p.thicknesses)).sort((a, b) => a - b);
      const ln = uniq(ps.flatMap(p => p.availableLengths)).sort((a, b) => a - b);
      $('[data-x-specs]', card).innerHTML = `
        <div><dt>المنشأ</dt><dd>${ps.map(p => `<span class="xchip">${ORIGIN[p.origin]}</span>`).join('')}</dd></div>
        <div><dt>السُمك</dt><dd>${th.map(t => `<span class="num">${t}</span>`).join(' · ')} مم</dd></div>
        <div><dt>الأطوال</dt><dd>${ln.map(l => `<span class="num">${Number.isInteger(l) ? l : l.toFixed(2)}</span>`).join(' · ')} م</dd></div>`;
    });

    /* ---------- E3: export terms table ---------- */
    $$('[data-component="export-terms"]').forEach(table => {
      const X = C.export; let shown = 0;
      $$('[data-x]', table).forEach(tr => {
        const k = tr.dataset.x; let v = X[k];
        if (Array.isArray(v)) v = v.join('، ');
        if (empty(v)) {
          if (!DEMO) { tr.remove(); return; }
          $('[data-x-v]', tr).innerHTML = flag(S.exportRows[k], 'EXPORT_' + k.replace(/[A-Z]/g, m => '_' + m).toUpperCase());
        } else $('[data-x-v]', tr).textContent = v;
        shown++;
      });
      if (!shown) hideSection(table);
    });
  });
})();
