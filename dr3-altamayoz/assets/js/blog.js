/* =========================================================
   DR3 — blog listing (filters) + single article (TOC, progress, share)
   Data: C.posts (WordPress: the posts query). Filter state lives in the URL
   (?q=&cat=&year=&sort=&view=) so a filtered list can be shared or bookmarked.
   ========================================================= */
(function () {
  'use strict';
  document.addEventListener('DOMContentLoaded', () => {
    const { C, $, $$, track } = window.DR3;
    const reduced = !!window.DR3.reduced;
    const POSTS = (C.posts || []).map((p, i) => ({ ...p, i, d: new Date(p.date) }));
    const df = new Intl.DateTimeFormat('ar-EG-u-nu-latn', { day: 'numeric', month: 'long', year: 'numeric' });
    const norm = s => (s || '').toLowerCase().replace(/[أإآ]/g, 'ا').replace(/ة/g, 'ه').replace(/ى/g, 'ي').replace(/[ًٌٍَُِّْـ]/g, '');
    const CATS = [...new Set(POSTS.map(p => p.cat))];
    const tone = c => ['sheet', 'tile', 'export'][Math.max(0, CATS.indexOf(c)) % 3];
    const esc = s => s.replace(/[&<>"]/g, m => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[m]));

    /* brand art when a post has no featured image: the corrugated profile in the category tone */
    const art = c => `<span class="post-art post-art--${tone(c)}" aria-hidden="true"><svg viewBox="0 0 240 90" preserveAspectRatio="xMidYMid slice"><g fill="none" stroke="currentColor" stroke-width="2">
      ${[18, 38, 58, 78].map(y => `<path d="M-10 ${y}h24l12-14h28l12 14h28l12-14h28l12 14h28l12-14h28l12 14h24" opacity="${(0.25 + y / 200).toFixed(2)}"/>`).join('')}</g></svg></span>`;
    const media = p => p.img ? `<img src="${p.img}" alt="${esc(p.title)}" width="800" height="500" loading="lazy" decoding="async" data-fallback>` : art(p.cat);
    /* prototype: every card opens the article template; in WordPress each card uses its own permalink (p.url) */
    const href = () => 'blog-post.html';
    const card = p => `<li class="bcard bcard--${tone(p.cat)}" data-item><a class="bcard__a" href="${href(p)}" data-event="click_blog_post">
        <span class="bcard__media">${media(p)}<span class="bcard__cat" data-field="category">${p.cat}</span></span>
        <span class="bcard__body">
          <time class="bcard__date" datetime="${p.date}" data-field="date"><svg aria-hidden="true"><use href="#icon-calendar"/></svg>${df.format(p.d)}</time>
          <span class="bcard__title" data-field="title">${p.title}</span>
          <span class="bcard__more">اقرأ المقال <svg aria-hidden="true"><use href="#icon-arrow"/></svg></span>
        </span></a></li>`;
    window.DR3.postCard = card;

    /* ---------------- listing ---------------- */
    const root = $('[data-component="blog"]');
    if (root) {
      const grid = $('[data-bgrid]', root), q = $('#b-q'), year = $('[data-byear]', root), sort = $('[data-bsort]', root);
      const PAGE = 9; let shown = PAGE;
      const st = { q: '', cat: 'all', year: 'all', sort: 'new', view: 'grid' };
      const u = new URLSearchParams(location.search);
      ['q', 'cat', 'year', 'sort', 'view'].forEach(k => { if (u.get(k)) st[k] = u.get(k); });

      /* featured: latest post */
      const feat = $('[data-blog-featured]'), latest = [...POSTS].sort((a, b) => b.d - a.d)[0];
      if (feat && latest) feat.innerHTML = `<a class="feature__a" href="${href(latest)}" data-event="click_blog_featured">
          <span class="feature__media">${media(latest)}</span>
          <span class="feature__body"><span class="feature__k">أحدث مقال</span>
            <span class="feature__title" data-field="title">${latest.title}</span>
            <span class="feature__meta"><span class="bcard__cat bcard__cat--inline">${latest.cat}</span><time datetime="${latest.date}">${df.format(latest.d)}</time></span>
            <span class="btn btn-primary btn-sm">اقرأ المقال <svg aria-hidden="true"><use href="#icon-arrow"/></svg></span></span></a>`;

      /* controls from the data */
      $('[data-bcats]', root).innerHTML = [['all', 'الكل', POSTS.length], ...CATS.map(c => [c, c, POSTS.filter(p => p.cat === c).length])]
        .map(([k, n, c]) => `<button class="chip" type="button" data-bcat="${k}" aria-pressed="false" data-event="use_blog_filter">${n} <span class="chip__n num">${c}</span></button>`).join('');
      [...new Set(POSTS.map(p => p.d.getFullYear()))].sort((a, b) => b - a).forEach(y => year.insertAdjacentHTML('beforeend', `<option value="${y}">${y}</option>`));

      function list() {
        const nq = norm(st.q.trim());
        const r = POSTS.filter(p => (st.cat === 'all' || p.cat === st.cat) && (st.year === 'all' || p.d.getFullYear() === +st.year) && (!nq || norm(p.title + ' ' + p.cat).includes(nq)));
        return r.sort((a, b) => st.sort === 'old' ? a.d - b.d : b.d - a.d);
      }
      function sync() {
        const p = new URLSearchParams();
        if (st.q) p.set('q', st.q); if (st.cat !== 'all') p.set('cat', st.cat); if (st.year !== 'all') p.set('year', st.year);
        if (st.sort !== 'new') p.set('sort', st.sort); if (st.view !== 'grid') p.set('view', st.view);
        history.replaceState(null, '', location.pathname + (p.toString() ? '?' + p : ''));
      }
      function render(resetPage) {
        if (resetPage) shown = PAGE;
        const r = list(), vis = r.slice(0, shown);
        q.value = st.q; year.value = st.year; sort.value = st.sort;
        $$('[data-bcat]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.bcat === st.cat));
        $$('[data-bview]', root).forEach(b => b.setAttribute('aria-pressed', b.dataset.bview === st.view));
        grid.classList.toggle('bgrid--list', st.view === 'list');
        grid.innerHTML = vis.map(card).join('');
        $('[data-bcount]', root).innerHTML = `<b class="num">${r.length}</b> ${r.length === 1 ? 'مقال' : 'مقالات'}${st.q ? ` عن «${esc(st.q)}»` : ''}`;
        const filtered = st.q || st.cat !== 'all' || st.year !== 'all';
        $$('[data-breset]', root).forEach(b => b.hidden = !filtered && b.closest('[data-bempty]') == null);
        $('[data-bempty]', root).hidden = r.length > 0;
        $('[data-bmore]', root).hidden = r.length <= shown;
        $('[data-bclear-q]', root).hidden = !st.q;
        window.DR3.watchImages(grid);
        sync();
      }
      let t;
      q.addEventListener('input', () => { clearTimeout(t); t = setTimeout(() => { st.q = q.value; render(true); }, 160); });
      $('[data-bsearch]', root).addEventListener('submit', e => { e.preventDefault(); st.q = q.value; render(true); track('use_blog_search'); });
      $('[data-bclear-q]', root).addEventListener('click', () => { st.q = ''; render(true); q.focus(); });
      year.addEventListener('change', () => { st.year = year.value; render(true); });
      sort.addEventListener('change', () => { st.sort = sort.value; render(true); });
      root.addEventListener('click', e => {
        const c = e.target.closest('[data-bcat]'); if (c) { st.cat = c.dataset.bcat; render(true); return; }
        const v = e.target.closest('[data-bview]'); if (v) { st.view = v.dataset.bview; render(false); return; }
        if (e.target.closest('[data-breset]')) { Object.assign(st, { q: '', cat: 'all', year: 'all' }); render(true); return; }
        if (e.target.closest('[data-bmore]')) { const before = shown; shown += PAGE; render(false); const first = grid.children[before]; if (first) first.querySelector('a').focus({ preventScroll: true }); }
      });
      render(true);
    }

    /* ---------------- single article ---------------- */
    const body = $('.post-body');
    if (body) {
      /* reading time from the body text (≈180 words/min for Arabic) */
      const words = body.innerText.trim().split(/\s+/).length;
      const mins = Math.max(1, Math.round(words / 180));
      const rt = $('[data-read-time]'); if (rt) rt.textContent = `${mins} ${mins <= 10 && mins > 2 ? 'دقايق' : 'دقيقة'} قراءة`;

      /* TOC from h2 */
      const hs = $$('h2[id]', body), tl = $('[data-toc-list]');
      if (tl) {
        tl.innerHTML = hs.map((h, i) => `<li><a href="#${h.id}" data-toc="${h.id}"><span class="num">${String(i + 1).padStart(2, '0')}</span>${h.textContent}</a></li>`).join('');
        const tog = $('[data-toc-toggle]');
        tog.addEventListener('click', () => { const o = tog.getAttribute('aria-expanded') !== 'true'; tog.setAttribute('aria-expanded', o); });
        tl.addEventListener('click', e => { if (e.target.closest('a') && matchMedia('(max-width:1023px)').matches) tog.setAttribute('aria-expanded', 'false'); });
        const io = new IntersectionObserver(es => es.forEach(en => {
          if (!en.isIntersecting) return;
          $$('[data-toc]', tl).forEach(a => a.classList.toggle('is-on', a.dataset.toc === en.target.id));
          const on = $(`[data-toc="${en.target.id}"]`, tl); if (on && matchMedia('(min-width:1024px)').matches) on.scrollIntoView({ block: 'nearest', behavior: 'auto' });
        }), { rootMargin: '-20% 0px -70% 0px' });
        hs.forEach(h => io.observe(h));
      }

      /* reading progress */
      const bar = $('[data-read-progress]');
      if (bar) {
        let raf = 0;
        const upd = () => { raf = 0; const r = body.getBoundingClientRect(), total = r.height - innerHeight * 0.6; bar.style.transform = `scaleX(${Math.min(1, Math.max(0, -r.top / Math.max(1, total)))})`; };
        addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(upd); }, { passive: true }); upd();
      }

      /* prev / next by date */
      const nav = $('[data-post-nav]');
      if (nav && POSTS.length > 1) {
        const sorted = [...POSTS].sort((a, b) => b.d - a.d);
        const cur = sorted.findIndex(p => p.title === $('.post-head__title').textContent.trim());
        const newer = sorted[cur - 1], older = sorted[cur + 1];
        nav.innerHTML = [older && `<a class="post-nav__a" href="${href(older)}" rel="prev"><span class="post-nav__k">${'<svg aria-hidden="true"><use href="#icon-arrow-r"/></svg>'} المقال الأقدم</span><span class="post-nav__t">${older.title}</span></a>`,
          newer && `<a class="post-nav__a post-nav__a--next" href="${href(newer)}" rel="next"><span class="post-nav__k">المقال الأحدث <svg aria-hidden="true"><use href="#icon-arrow"/></svg></span><span class="post-nav__t">${newer.title}</span></a>`].filter(Boolean).join('');
      }
    }

    /* related (same category, newest first, not the current one) */
    $$('[data-related-posts]').forEach(ul => {
      const cur = ($('.post-head__title') || {}).textContent;
      const r = POSTS.filter(p => p.cat === ul.dataset.cat && p.title !== (cur || '').trim()).sort((a, b) => b.d - a.d).slice(0, 3);
      if (!r.length) { (ul.closest('[data-hide-if-empty]') || ul).remove(); return; }
      ul.innerHTML = r.map(card).join(''); window.DR3.watchImages(ul);
    });

    /* share links */
    const url = location.href.split('#')[0], title = document.querySelector('h1')?.textContent.trim() || document.title;
    const enc = encodeURIComponent;
    const SH = {
      wa: `https://wa.me/?text=${enc(title + '\n' + url)}`,
      fb: `https://www.facebook.com/sharer/sharer.php?u=${enc(url)}`,
      x: `https://twitter.com/intent/tweet?text=${enc(title)}&url=${enc(url)}`,
      in: `https://www.linkedin.com/sharing/share-offsite/?url=${enc(url)}`,
      tg: `https://t.me/share/url?url=${enc(url)}&text=${enc(title)}`
    };
    $$('[data-share]').forEach(a => {
      const k = a.dataset.share;
      if (SH[k]) { a.href = SH[k]; return; }
      if (k === 'copy') a.addEventListener('click', async () => {
        const ok = a.querySelector('.share__ok');
        try { await navigator.clipboard.writeText(url); ok.textContent = 'اتنسخ'; } catch (e) { ok.textContent = 'انسخ من شريط العنوان'; }
        a.classList.add('is-done'); setTimeout(() => { a.classList.remove('is-done'); ok.textContent = ''; }, 1800);
      });
    });
    const fab = $('[data-share-fab]');
    if (fab) {
      fab.addEventListener('click', async () => {
        if (navigator.share) { try { await navigator.share({ title, url }); } catch (e) { /* dismissed */ } }
        else $('.share--end')?.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'center' });
      });
      const head = $('.share--head');
      if (head) new IntersectionObserver(([e]) => fab.classList.toggle('is-on', !e.isIntersecting && e.boundingClientRect.top < 0)).observe(head);
    }
    $$('[data-roof-art]').forEach(el => { if (!el.innerHTML && window.DR3.roofDrawing) el.innerHTML = window.DR3.roofDrawing(el.dataset.roofArt, el.dataset.mat || 'sheet', null, false); });
  });
})();
