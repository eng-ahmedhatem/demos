/* =========================================================
   DR3 — single project page (template-project.html?p=index)
   WordPress: CPT "project" — every value below is a field of that post (ACF):
   title, date, gov, area, product (relation to a WooCommerce product), thickness, color, days, story, gallery.
   Empty/null → the item hides (demo shows a flagged sample while showDemoMedia is true).
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => initProject(document.querySelector('[data-component="project"]')));

  function initProject(root) {
    if (!root || root.dataset.init) return; root.dataset.init = '1';
    const { C, S, $, $$, fmt, ph, waLink } = window.DR3;
    const DEMO = !!C.showDemoMedia;
    const all = C.media.projects.filter(p => !p.demo || DEMO);
    const i = Math.min(Math.max(0, +(new URLSearchParams(location.search).get('p') || 0)), all.length - 1);
    const p = all[i]; if (!p) return;
    const CAT = { homes: 'بيوت وفلل', factories: 'مصانع وهناجر', farms: 'مزارع', pergolas: 'برجولات ومظلات' };
    const prod = C.products.find(x => x.slug === p.productSlug);
    const flag = (html, key) => `<span data-placeholder="${key}">${html}</span>`;
    const val = (v, sample, key) => v != null && v !== '' ? v : (DEMO ? flag(sample, key) : null);
    const df = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { month: 'long', year: 'numeric' });
    const date = p.date ? df.format(new Date(p.date + '-01')) : null;
    const title = p.title || `${CAT[p.cat]} — ${p.product}`;

    /* hero */
    const cover = $('[data-pj-cover]', root);
    cover.innerHTML = p.img ? `<img src="${p.img}" alt="${title}" width="1600" height="1000" decoding="async" data-fallback>${p.stock ? '<figcaption class="stock__src">من الإنترنت</figcaption>' : ''}` : '';
    $('[data-pj-cat]', root).textContent = CAT[p.cat];
    $('[data-pj-cat]', root).href = 'projects.html?type=' + p.cat;
    $('[data-pj-title]', root).innerHTML = p.title ? p.title : (DEMO ? flag(title, 'PROJECT_TITLE') : title);
    document.title = `${title} — سابقة أعمال درع التميز`;
    const crumb = $('.crumbs [aria-current]'); if (crumb) crumb.textContent = title;
    const meta = { gov: val(p.gov, 'المحافظة', 'PROJECT_GOV'), date: date || (DEMO ? flag(S.projectDate, 'PROJECT_DATE') : null), area: p.area != null ? `<span class="num">${fmt(p.area)}</span> م²` : (DEMO ? flag('<span class="num">320</span> م²', 'PROJECT_AREA') : null) };
    Object.entries(meta).forEach(([k, v]) => { const el = $(`[data-pj-${k}]`, root); if (v == null) el.closest('li').remove(); else el.innerHTML = v; });

    /* facts */
    const facts = [
      ['icon-pin', 'المحافظة', meta.gov],
      ['icon-calendar', 'التاريخ', meta.date],
      ['icon-ruler', 'المساحة', meta.area],
      ['icon-layers', 'المنتج', prod ? prod.name : p.product],
      ['icon-shield', 'السُمك واللون', [p.thickness != null ? `<span class="num">${p.thickness}</span> مم` : null, p.color].filter(Boolean).join(' · ') || (DEMO ? flag('السُمك · اللون', 'PROJECT_SPEC') : null)],
      ['icon-clock', 'مدة التنفيذ', p.days != null ? `<span class="num">${p.days}</span> يوم` : (DEMO ? flag('<span class="num">5</span> أيام', 'PROJECT_DAYS') : null)]
    ].filter(f => f[2]);
    $('[data-pj-facts]').innerHTML = facts.map(([ic, k, v]) => `<div data-item><dt><svg aria-hidden="true"><use href="#${ic}"/></svg>${k}</dt><dd data-field="text">${v}</dd></div>`).join('');

    /* story */
    const story = $('[data-pj-story]');
    if (p.story && p.story.length) story.innerHTML = p.story.map(t => `<p>${t}</p>`).join('');
    else if (DEMO) story.innerHTML = `<p data-placeholder="PROJECT_STORY">${S.projectStory}</p><div class="ph-lines" aria-hidden="true"><i></i><i></i><i></i></div>`;
    else story.closest('.pj-story').querySelector('h2').remove();

    /* product used */
    const pv = $('[data-pj-product]');
    if (prod) pv.innerHTML = `<a class="pj-product__a" href="template-product.html?p=${prod.slug}" data-event="click_project_product">
        <span class="pj-product__vis" aria-hidden="true">${window.DR3.productVisual ? window.DR3.productVisual(prod) : ''}</span>
        <span class="pj-product__body"><span class="pj-product__k">المنتج المستخدم</span><span class="pj-product__name">${prod.name}</span>
        <span class="link-arrow">شوف المنتج <svg aria-hidden="true"><use href="#icon-arrow"/></svg></span></span></a>`;
    else pv.remove();

    /* CTAs */
    if (prod) { const q = new URLSearchParams({ type: prod.type }); if (prod.origin) q.set('origin', prod.origin); $('[data-pj-calc]').href = 'calculator.html?' + q; }
    $('[data-pj-wa]').href = waLink('retail', `السلام عليكم، شفت مشروع "${title}" وعايز سقف زيه.`);

    /* gallery */
    const pics = [p.img, ...(p.gallery || [])].filter(Boolean);
    const gal = $('[data-pj-gallery]');
    const phTile = k => `<li class="pj-gal__item${k === 0 ? ' pj-gal__item--lead' : ''}" data-item data-placeholder="PROJECT_GALLERY"><div class="ph-media"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" aria-hidden="true"><rect x="3" y="4" width="18" height="16" rx="2"/><circle cx="9" cy="10" r="2"/><path d="m21 16-5-5-9 9"/></svg><span>صورة من المشروع</span></div></li>`;
    const items = pics.map((src, k) => ({ src, caption: `${title} — صورة ${k + 1}` }));
    let html = items.map((g, k) => `<li class="pj-gal__item${k === 0 ? ' pj-gal__item--lead' : ''}" data-item><button type="button" data-g="${k}" aria-label="كبّر الصورة ${k + 1}">
        <img src="${g.src}" alt="${g.caption}" width="1200" height="800" loading="lazy" decoding="async" data-fallback data-field="image">${p.stock && k === 0 ? '<span class="stock__src">من الإنترنت</span>' : ''}</button></li>`).join('');
    if (DEMO && pics.length < 5) for (let k = pics.length; k < 5; k++) html += phTile(k);
    gal.innerHTML = html;
    $('[data-pj-count]').innerHTML = `<span class="num">${pics.length}</span> ${pics.length === 1 ? 'صورة' : 'صور'}`;
    if (!html) gal.closest('section').remove();
    if (window.DR3.lightbox && items.length) {
      const open = window.DR3.lightbox(items);
      gal.addEventListener('click', e => { const b = e.target.closest('[data-g]'); if (b) open(+b.dataset.g); });
    }

    /* prev / next + more */
    const nav = $('[data-pj-nav]'), prev = all[i - 1], next = all[i + 1];
    const navA = (q, k, cls, label) => `<a class="pj-nav__a ${cls}" href="template-project.html?p=${k}"><span class="pj-nav__k">${label}</span><span class="pj-nav__t">${q.title || CAT[q.cat] + ' — ' + q.product}</span></a>`;
    nav.innerHTML = [prev && navA(prev, i - 1, '', '<svg aria-hidden="true"><use href="#icon-arrow-r"/></svg> المشروع السابق'), next && navA(next, i + 1, 'pj-nav__a--next', 'المشروع التالي <svg aria-hidden="true"><use href="#icon-arrow"/></svg>')].filter(Boolean).join('');
    const more = all.map((q, k) => ({ q, k })).filter(o => o.k !== i).sort((a, b) => (b.q.cat === p.cat) - (a.q.cat === p.cat)).slice(0, 3);
    $('[data-pj-more]').innerHTML = more.map(({ q, k }) => {
      const qp = C.products.find(x => x.slug === q.productSlug);
      return `<li class="pcard" data-cat="${q.cat}" data-item><a class="pcard__btn" href="template-project.html?p=${k}">
        <span class="pcard__media">${q.img ? `<img src="${q.img}" alt="${q.title || CAT[q.cat]}" width="640" height="480" loading="lazy" decoding="async" data-fallback>` : ''}${q.stock ? '<span class="stock__src">من الإنترنت</span>' : ''}<span class="pcard__cat">${CAT[q.cat]}</span></span>
        <span class="pcard__body"><span class="pcard__title">${q.title || ph(q.gov, 'المحافظة', 'PROJECT_GOV')}</span>
        <span class="pcard__facts"><span><svg aria-hidden="true"><use href="#icon-ruler"/></svg>${ph(q.area, 320, 'PROJECT_AREA', true)} م²</span><span><svg aria-hidden="true"><use href="#icon-layers"/></svg>${qp ? qp.name : q.product}</span></span>
        <span class="pcard__more">شوف المشروع <svg aria-hidden="true"><use href="#icon-arrow"/></svg></span></span></a></li>`;
    }).join('');
    window.DR3.watchImages(document);
  }
})();
