/* Every component: init(root) works on data-component, runs once per element,
   works with many copies on a page, and can be called again (Elementor editor). */
(() => {
  const once = (el, key) => {
    const flag = `ready${key}`;
    if (el.dataset[flag]) return false;
    el.dataset[flag] = '1';
    return true;
  };
  const all = (root, sel) => [...(root.matches?.(sel) ? [root] : []), ...root.querySelectorAll(sel)];

  /** Mobile menu: opens, closes with Escape or a link, returns focus. */
  const initNav = (nav) => {
    if (!once(nav, 'Nav')) return;
    const toggle = nav.querySelector('.nav__toggle');
    const panel = nav.querySelector('.nav__panel');
    if (!toggle || !panel) return;
    const set = (open) => {
      panel.toggleAttribute('data-open', open);
      toggle.setAttribute('aria-expanded', String(open));
    };
    toggle.addEventListener('click', () => set(!panel.hasAttribute('data-open')));
    nav.addEventListener('keydown', (e) => {
      if (e.key !== 'Escape' || !panel.hasAttribute('data-open')) return;
      set(false);
      toggle.focus();
    });
    panel.addEventListener('click', (e) => e.target.closest('a') && set(false));
    // dropdowns and mega menus: click on touch, hover on desktop, Escape or outside click closes
    const drops = [...nav.querySelectorAll('.nav__drop')];
    const openDrop = (btn, open) => {
      drops.forEach((b) => { if (b !== btn || !open) { b.setAttribute('aria-expanded', 'false'); b.nextElementSibling.hidden = true; } });
      if (open) { btn.setAttribute('aria-expanded', 'true'); btn.nextElementSibling.hidden = false; }
    };
    const wide = matchMedia('(min-width: 1024px) and (hover: hover)');
    drops.forEach((btn) => {
      const item = btn.parentElement;
      btn.addEventListener('click', () => openDrop(btn, btn.getAttribute('aria-expanded') !== 'true'));
      item.addEventListener('pointerenter', () => wide.matches && openDrop(btn, true));
      item.addEventListener('pointerleave', () => wide.matches && openDrop(btn, false));
    });
    document.addEventListener('click', (e) => !nav.contains(e.target) && drops.forEach((b) => openDrop(b, false)));
    nav.addEventListener('keydown', (e) => { const open = drops.find((b) => b.getAttribute('aria-expanded') === 'true'); if (e.key === 'Escape' && open) { openDrop(open, false); open.focus(); } });
  };

  /** Accordion: answers are open without JavaScript, closed after it runs. */
  const initAccordion = (box) => {
    if (!once(box, 'Accordion')) return;
    box.querySelectorAll('.accordion__trigger').forEach((btn, i) => {
      const panel = btn.closest('.accordion__item').querySelector('.accordion__panel');
      panel.id ||= `acc-${Math.random().toString(36).slice(2, 8)}-${i}`;
      btn.setAttribute('aria-controls', panel.id);
      const set = (open) => {
        btn.setAttribute('aria-expanded', String(open));
        panel.hidden = !open;
      };
      set(btn.hasAttribute('data-start-open'));
      btn.addEventListener('click', () => set(btn.getAttribute('aria-expanded') !== 'true'));
    });
  };

  /** Form: messages come from data-error on each field, success block stays in the HTML. */
  const initForm = (form) => {
    if (!once(form, 'Form')) return;
    form.noValidate = true;
    const check = (input) => {
      const box = input.closest('.field')?.querySelector('.field__error');
      const phone = input.type === 'tel' && input.value && !/^\+?[\d\s()-]{8,16}$/.test(input.value.trim());
      const ok = input.checkValidity() && !phone;
      input.setAttribute('aria-invalid', String(!ok));
      if (box) box.hidden = ok;
      return ok;
    };
    const inputs = () => [...form.querySelectorAll('.field__input')];
    // Clears while typing, and never on the way to the button: a moving layout would swallow the click.
    form.addEventListener('input', (e) => e.target.getAttribute('aria-invalid') === 'true' && check(e.target));
    form.addEventListener('focusout', (e) => e.relatedTarget?.type !== 'submit' && e.target.matches('.field__input') && e.target.value && check(e.target));
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const bad = inputs().filter((i) => !check(i));
      if (bad.length) return bad[0].focus();
      const done = form.querySelector('.form__success');
      if (done) { done.hidden = false; done.focus(); }
      form.reset();
      inputs().forEach((i) => i.removeAttribute('aria-invalid'));
    });
  };


  /** Tabs: buttons with data-tab show the panel with that id and hide its siblings. Arrow keys move. */
  const initTabs = (list) => {
    if (!once(list, 'Tabs')) return;
    const tabs = [...list.querySelectorAll('[data-tab]')];
    const show = (tab) => {
      tabs.forEach((t) => {
        const on = t === tab;
        t.setAttribute('aria-selected', String(on));
        t.tabIndex = on ? 0 : -1;
        const panel = document.getElementById(t.dataset.tab);
        if (panel) panel.hidden = !on;
      });
      list.dispatchEvent(new CustomEvent('tabchange', { bubbles: true, detail: { id: tab.dataset.tab } }));
    };
    tabs.forEach((t, i) => {
      t.addEventListener('click', () => show(t));
      t.addEventListener('keydown', (e) => {
        const step = { ArrowLeft: 1, ArrowRight: -1 }[e.key];
        if (!step) return;
        const next = tabs[(i + step + tabs.length) % tabs.length];
        next.focus(); show(next);
      });
    });
  };

  /** Radio-like button group: one aria-checked="true" at a time; returns a setter. */
  const radioGroup = (root, sel, onPick) => {
    const btns = [...root.querySelectorAll(sel)];
    btns.forEach((b) => b.addEventListener('click', () => {
      btns.forEach((x) => x.setAttribute('aria-checked', String(x === b)));
      onPick(b);
    }));
    return btns;
  };

  /** Project filter: chips with data-filter show items whose data-cat matches. */
  const initFilter = (bar) => {
    if (!once(bar, 'Filter')) return;
    const grid = document.getElementById(bar.dataset.filterTarget);
    if (!grid) return;
    const empty = grid.parentElement.querySelector('.projects__empty');
    const chips = [...bar.querySelectorAll('[data-filter]')];
    const apply = (cat) => {
      chips.forEach((c) => c.setAttribute('aria-pressed', String(c.dataset.filter === cat)));
      let shown = 0;
      grid.querySelectorAll('[data-cat]').forEach((it) => {
        const on = cat === 'all' || it.dataset.cat === cat;
        it.hidden = !on; shown += on;
      });
      if (empty) empty.hidden = shown > 0;
    };
    chips.forEach((c) => c.addEventListener('click', () => apply(c.dataset.filter)));
    empty?.querySelector('[data-filter-reset]')?.addEventListener('click', () => apply('all'));
  };

  /** Before / after: a native range input drives --pos; tabs switch the photo pair. */
  const initBeforeAfter = (frame) => {
    if (!once(frame, 'BA')) return;
    const range = frame.querySelector('.ba__range');
    const set = (v) => frame.style.setProperty('--pos', `${v}%`);
    range.addEventListener('input', () => { set(range.value); frame.setAttribute('data-touched', ''); });
    set(range.value);
    const section = frame.closest('section');
    const tabs = [...(section?.querySelectorAll('[data-ba-tab]') || [])];
    tabs.forEach((t) => t.addEventListener('click', () => {
      tabs.forEach((x) => x.setAttribute('aria-selected', String(x === t)));
      frame.querySelectorAll('[data-ba-pair]').forEach((p) => { p.hidden = p.dataset.baPair !== t.dataset.baTab; });
      range.value = 50; set(50);
    }));
    // a light hint the first time it is seen
    if (matchMedia('(prefers-reduced-motion: no-preference)').matches && 'IntersectionObserver' in window) {
      const io = new IntersectionObserver(([en]) => {
        if (!en.isIntersecting) return;
        io.disconnect();
        let t0; const run = (t) => { t0 ??= t; const k = Math.min((t - t0) / 1400, 1); const v = 50 + Math.sin(k * Math.PI * 2) * 14 * (1 - k); set(v); range.value = v; if (k < 1) requestAnimationFrame(run); };
        requestAnimationFrame(run);
      }, { threshold: 0.6 });
      io.observe(frame);
    }
  };

  /** Reviews slider: people list, prev/next, counter. */
  const initSlider = (root) => {
    if (!once(root, 'Slider')) return;
    const panels = [...root.querySelectorAll('[data-slide-panel]')];
    const people = [...root.querySelectorAll('[data-slide]')];
    const count = root.querySelector('[data-slide-count]');
    let i = 0;
    const pad = (n) => String(n).padStart(2, '0');
    const go = (n) => {
      i = (n + panels.length) % panels.length;
      panels.forEach((p, k) => { p.hidden = k !== i; });
      people.forEach((b, k) => b.setAttribute('aria-selected', String(k === i)));
      if (count) count.textContent = `${pad(i + 1)} / ${pad(panels.length)}`;
    };
    people.forEach((b, k) => b.addEventListener('click', () => go(k)));
    root.querySelector('[data-slide-prev]')?.addEventListener('click', () => go(i - 1));
    root.querySelector('[data-slide-next]')?.addEventListener('click', () => go(i + 1));
    go(0);
  };

  /** Mini calculator: reads the choices and says what will be sent; the full calculator page takes over. */
  const initCalc = (form) => {
    if (!once(form, 'Calc')) return;
    const out = form.querySelector('[data-calc-summary]');
    const label = (name) => form.querySelector(`input[name="${name}"]:checked`)?.closest('label')?.textContent.trim() || '';
    const steps = [...(form.closest('section')?.querySelectorAll('.calc__steps-list li') || [])];
    let touched = new Set();
    const say = (e) => { if (out) out.textContent = `${label('material')} · ${label('shape')} · ${label('who')}`; if (e?.target?.name) touched.add(e.target.name); if (steps[0]) steps[0].toggleAttribute('data-done', touched.has('shape') || touched.has('material')); if (steps[1]) steps[1].toggleAttribute('data-done', touched.has('who')); };
    form.addEventListener('change', say);
    form.addEventListener('submit', (e) => {
      e.preventDefault();
      const btn = form.querySelector('[type="submit"]');
      btn.setAttribute('data-loading', '');
      steps[2]?.setAttribute('data-done', '');
      setTimeout(() => { btn.removeAttribute('data-loading'); if (out) out.textContent = `تمام: ${label('material')} · ${label('shape')}. صفحة الحاسبة الكاملة هتفتح هنا.`; }, 700);
    });
    say();
  };

  /** Rain demo: two synthetic rain sounds made with Web Audio, no files. One plays at a time. */
  const initRain = (box) => {
    if (!once(box, 'Rain')) return;
    let ctx, current;
    const stop = () => { if (!current) return; current.nodes.forEach((n) => { try { n.stop?.(); n.disconnect(); } catch (_) {} }); clearInterval(current.timer); current.btn.setAttribute('aria-pressed', 'false'); current.btn.querySelector('use').setAttribute('href', '#icon-play'); current = null; };
    const play = (btn) => {
      ctx ||= new (window.AudioContext || window.webkitAudioContext)();
      const metal = btn.dataset.rain === 'metal';
      const len = ctx.sampleRate * 2;
      const buf = ctx.createBuffer(1, len, ctx.sampleRate);
      const d = buf.getChannelData(0);
      for (let k = 0; k < len; k++) d[k] = Math.random() * 2 - 1;
      const src = ctx.createBufferSource(); src.buffer = buf; src.loop = true;
      const filt = ctx.createBiquadFilter(); filt.type = metal ? 'highpass' : 'lowpass'; filt.frequency.value = metal ? 1800 : 700;
      const gain = ctx.createGain(); gain.gain.value = metal ? 0.42 : 0.16;
      src.connect(filt).connect(gain).connect(ctx.destination); src.start();
      const nodes = [src, filt, gain];
      // drops hitting the surface: bright pings on metal, soft taps on UPVC
      const timer = setInterval(() => {
        const o = ctx.createOscillator(); const g = ctx.createGain(); const t = ctx.currentTime;
        o.type = metal ? 'triangle' : 'sine';
        o.frequency.value = metal ? 2400 + Math.random() * 2600 : 300 + Math.random() * 300;
        g.gain.setValueAtTime(metal ? 0.18 : 0.04, t); g.gain.exponentialRampToValueAtTime(0.0001, t + (metal ? 0.12 : 0.06));
        o.connect(g).connect(ctx.destination); o.start(t); o.stop(t + 0.15);
      }, metal ? 45 : 110);
      current = { btn, nodes, timer };
      btn.setAttribute('aria-pressed', 'true');
      btn.querySelector('use').setAttribute('href', '#icon-pause');
    };
    box.querySelectorAll('[data-rain]').forEach((btn) => btn.addEventListener('click', () => {
      const same = current?.btn === btn; stop(); if (!same) play(btn);
    }));
    document.addEventListener('visibilitychange', () => document.hidden && stop());
  };

  /** Marquee: duplicates the track once for a seamless loop; the pause button and reduced motion stop it. */
  const initMarquee = (box) => {
    if (!once(box, 'Marquee')) return;
    const track = box.querySelector('.marquee__track');
    [...track.children].forEach((li) => { const c = li.cloneNode(true); c.setAttribute('aria-hidden', 'true'); c.querySelectorAll('img').forEach((im) => { im.alt = ''; }); track.append(c); });
    box.setAttribute('data-run', '');
    const btn = box.closest('section')?.querySelector('[data-marquee-toggle]');
    btn?.addEventListener('click', () => {
      const paused = box.toggleAttribute('data-paused');
      btn.setAttribute('aria-pressed', String(paused));
      btn.querySelector('use').setAttribute('href', paused ? '#icon-play' : '#icon-pause');
      btn.querySelector('span').textContent = paused ? 'تشغيل الحركة' : 'إيقاف الحركة';
    });
  };

  /** WhatsApp menu: opens a small panel of three chats; Escape and outside clicks close it. */
  const initWa = (box) => {
    if (!once(box, 'Wa')) return;
    const btn = box.querySelector('.wa-float__btn');
    const panel = box.querySelector('.wa-float__panel');
    const set = (open) => { panel.hidden = !open; btn.setAttribute('aria-expanded', String(open)); };
    btn.addEventListener('click', () => set(panel.hidden));
    document.addEventListener('click', (e) => !box.contains(e.target) && set(false));
    box.addEventListener('keydown', (e) => { if (e.key === 'Escape') { set(false); btn.focus(); } });
  };

  /** Layers viewer: shows how many layers the chosen type has (sheet or tile follows the compare tabs). */
  const initLayers = (box) => {
    if (!once(box, 'Layers')) return;
    const sheets = [...box.querySelectorAll('.layers__sheet')];
    const count = box.querySelector('[data-layers-count]');
    const word = box.querySelector('[data-layers-word]');
    let mode = 'sheet', picked;
    const render = () => {
      const n = Number(mode === 'tile' ? picked.dataset.layersTile : picked.dataset.layers);
      sheets.forEach((s, k) => s.toggleAttribute('data-off', k >= n));
      count.textContent = n; word.textContent = n === 2 ? 'طبقة' : 'طبقات';
    };
    const btns = radioGroup(box, '[data-layers]', (b) => { picked = b; render(); });
    picked = btns[0];
    box.closest('section')?.addEventListener('tabchange', (e) => { mode = e.detail.id === 'cmp-tile' ? 'tile' : 'sheet'; render(); });
    render();
  };

  /** Hero picker: tells the 3D scene which roof type and color to show (scene-roof.js listens). */
  const initPicker = (root) => {
    const picker = root.querySelector?.('.hero__picker');
    if (!picker || !once(picker, 'Picker')) return;
    const scene = root.querySelector('[data-component="scene-roof"]');
    const send = (detail) => scene?.dispatchEvent(new CustomEvent('roof:set', { detail }));
    radioGroup(picker, '[data-roof-type]', (b) => send({ type: b.dataset.roofType }));
    radioGroup(picker, '[data-roof-color]', (b) => send({ color: b.dataset.roofColor }));
  };


  /** Story: the step in the middle of the screen lights up and swaps the sticky photo. */
  const initStory = (box) => {
    if (!once(box, 'Story')) return;
    const steps = [...box.querySelectorAll('[data-story-step]')];
    const imgs = [...box.querySelectorAll('[data-story-img]')];
    const num = box.querySelector('[data-story-num]');
    const show = (k) => {
      steps.forEach((s) => s.toggleAttribute('data-on', s.dataset.storyStep === k));
      imgs.forEach((im) => im.toggleAttribute('data-on', im.dataset.storyImg === k));
      if (num) num.textContent = String(Number(k) + 1).padStart(2, '0');
    };
    show('0');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((en) => en.forEach((e) => e.isIntersecting && show(e.target.dataset.storyStep)), { rootMargin: '-45% 0px -45% 0px' });
    steps.forEach((s) => io.observe(s));
  };

  /** Calculator preview: draws the chosen roof shape in the chosen material's color. */
  const initCalcPreview = (form) => {
    const prev = form.closest('section')?.querySelector('[data-calc-preview]');
    const lab = prev?.querySelector('[data-calc-label]');
    if (!prev) return;
    const draw = () => {
      const shape = form.querySelector('input[name="shape"]:checked')?.value;
      const tile = form.querySelector('input[name="material"]:checked')?.value === 'tile';
      prev.querySelectorAll('[data-shape]').forEach((g) => g.toggleAttribute('data-on', g.dataset.shape === shape));
      prev.style.setProperty('--roof', tile ? '#b5532a' : '#ecebe4');
      if (lab) lab.textContent = [form.querySelector('input[name="material"]:checked'), form.querySelector('input[name="shape"]:checked')].map((i) => i?.closest('label')?.textContent.trim()).join(' · ');
    };
    form.addEventListener('change', draw);
    draw();
  };

  /** Lightbox: each project photo opens large in a native dialog; arrows move, Escape closes. */
  const initLightbox = (grid) => {
    if (!once(grid, 'Lightbox')) return;
    const dlg = document.getElementById('lightbox');
    if (!dlg || !dlg.showModal) return;
    const img = dlg.querySelector('img'), cap = dlg.querySelector('[data-lb-caption]');
    const items = () => [...grid.querySelectorAll('figure:not([hidden])')];
    let i = 0;
    const open = (k) => {
      const list = items(); i = (k + list.length) % list.length;
      const src = list[i].querySelector('img');
      img.src = src.currentSrc || src.src; img.alt = src.alt; cap.textContent = src.alt;
      if (!dlg.open) dlg.showModal();
    };
    grid.querySelectorAll('figure').forEach((fig) => {
      const b = document.createElement('button');
      b.type = 'button'; b.className = 'project__zoom'; b.setAttribute('aria-label', `كبّر الصورة: ${fig.querySelector('img').alt}`);
      b.dataset.event = 'project_zoom';
      b.addEventListener('click', () => open(items().indexOf(fig)));
      fig.prepend(b);
    });
    dlg.querySelector('[data-lb-prev]').addEventListener('click', () => open(i - 1));
    dlg.querySelector('[data-lb-next]').addEventListener('click', () => open(i + 1));
    dlg.querySelector('[data-lb-close]').addEventListener('click', () => dlg.close());
    dlg.addEventListener('click', (e) => e.target === dlg && dlg.close());
    dlg.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') open(i + 1); if (e.key === 'ArrowRight') open(i - 1); });
  };


  /** Adds entrance motion to groups of cards and big photos, staggered inside each group. */
  const autoReveal = (root) => {
    const groups = { '.cover-card, .plan, .feat__item, .project, .post, .branch, .step, .person, .pro__list li, .accordion__item': 'up', '.ba__frame, .pro__media, .feat__visual, .faq__media, .quote-card, .pop': 'clip' };
    Object.entries(groups).forEach(([sel, kind]) => all(root, sel).forEach((el) => {
      if (el.hasAttribute('data-reveal') || el.closest('.hero')) return;
      el.setAttribute('data-reveal', kind === 'clip' ? 'clip' : '');
      const sibs = [...el.parentElement.children].filter((x) => x.matches(sel));
      el.style.setProperty('--i', Math.min(sibs.indexOf(el), 5));
    }));
    all(root, '.head__title').forEach((h) => !h.closest('.hero') && !h.hasAttribute('data-reveal') && h.setAttribute('data-reveal', ''));
  };

  /** Prices count up from zero the first time they are seen; the final text is the original. */
  const countUp = (root) => {
    if (!matchMedia('(prefers-reduced-motion: no-preference)').matches || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((en) => en.forEach((e) => {
      if (!e.isIntersecting) return;
      io.unobserve(e.target);
      const el = e.target, final = el.textContent, n = Number(final.replace(/[^\d]/g, ''));
      if (!n) return;
      const fmt = (v) => (final.includes(',') ? Math.round(v).toLocaleString('en-US') : String(Math.round(v)));
      let t0; const run = (t) => { t0 ??= t; const k = Math.min((t - t0) / 1100, 1); el.textContent = fmt(n * (1 - Math.pow(1 - k, 3))); if (k < 1) requestAnimationFrame(run); else el.textContent = final; };
      requestAnimationFrame(run);
    }), { threshold: 0.6 });
    all(root, '.plan__price b, .product__price strong, .warranty__badge strong').forEach((el) => el.getBoundingClientRect().top > innerHeight && io.observe(el));
  };

  /** Cards lean a little toward the pointer (mouse only). */
  const tilt = (root) => {
    if (!matchMedia('(hover: hover) and (prefers-reduced-motion: no-preference)').matches) return;
    all(root, '.product, .plan').forEach((card) => {
      if (!once(card, 'Tilt')) return;
      card.addEventListener('pointermove', (e) => {
        const b = card.getBoundingClientRect();
        card.style.setProperty('--ry', `${((e.clientX - b.left) / b.width - 0.5) * 6}deg`);
        card.style.setProperty('--rx', `${-((e.clientY - b.top) / b.height - 0.5) * 6}deg`);
      });
      card.addEventListener('pointerleave', () => { card.style.removeProperty('--rx'); card.style.removeProperty('--ry'); });
    });
  };


  /** Carousel: native scroll with snap; arrows, mouse drag, keyboard, progress bar and a filter. RTL-aware. */
  const initCarousel = (box) => {
    if (!once(box, 'Carousel')) return;
    const track = box.querySelector('.carousel__track');
    const section = box.closest('section');
    const prev = section.querySelector('[data-carousel-prev]'), next = section.querySelector('[data-carousel-next]');
    const bar = section.querySelector('[data-carousel-bar]');
    const rtl = getComputedStyle(track).direction === 'rtl';
    const step = () => (track.querySelector('.carousel__slide:not([hidden])')?.offsetWidth || 300) + 24;
    const go = (dir) => track.scrollBy({ left: (rtl ? -1 : 1) * dir * step(), behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth' });
    const update = () => {
      const max = track.scrollWidth - track.clientWidth;
      const pos = Math.abs(track.scrollLeft);
      if (prev) prev.disabled = pos < 4;
      if (next) next.disabled = pos > max - 4;
      if (bar) { const size = max > 0 ? track.clientWidth / track.scrollWidth : 1; bar.style.setProperty('--size', `${size * 100}%`); bar.style.setProperty('--start', `${max > 0 ? (pos / max) * (1 - size) * 100 : 0}%`); }
    };
    prev?.addEventListener('click', () => go(-1));
    next?.addEventListener('click', () => go(1));
    track.addEventListener('scroll', update, { passive: true });
    addEventListener('resize', update);
    track.addEventListener('keydown', (e) => { if (e.key === 'ArrowLeft') { e.preventDefault(); go(rtl ? 1 : -1); } if (e.key === 'ArrowRight') { e.preventDefault(); go(rtl ? -1 : 1); } });
    // mouse drag (touch already scrolls natively)
    let down = null;
    track.addEventListener('pointerdown', (e) => { if (e.pointerType !== 'mouse') return; down = { x: e.clientX, left: track.scrollLeft, moved: false }; });
    addEventListener('pointermove', (e) => { if (!down) return; const dx = e.clientX - down.x; if (Math.abs(dx) > 5) { down.moved = true; track.setAttribute('data-drag', ''); } track.scrollLeft = down.left - dx; });
    addEventListener('pointerup', () => { if (!down) return; const moved = down.moved; down = null; track.removeAttribute('data-drag'); if (moved) { const w = step(); track.scrollTo({ left: Math.round(track.scrollLeft / w) * w, behavior: 'smooth' }); } });
    track.addEventListener('click', (e) => { if (track.hasAttribute('data-drag')) e.preventDefault(); }, true);
    // filter chips
    const chips = [...section.querySelectorAll('[data-carousel-filter]')];
    chips.forEach((c) => c.addEventListener('click', () => {
      chips.forEach((x) => x.setAttribute('aria-pressed', String(x === c)));
      track.querySelectorAll('.carousel__slide').forEach((sl) => { sl.hidden = c.dataset.carouselFilter !== 'all' && sl.dataset.cat !== c.dataset.carouselFilter; });
      track.scrollTo({ left: 0 }); update();
    }));
    update();
  };

  /** Feature switcher: one benefit open at a time, the photo follows; advances by itself until touched. */
  const initFeatures = (box) => {
    if (!once(box, 'Features')) return;
    const tabs = [...box.querySelectorAll('[data-feat]')];
    const imgs = [...box.querySelectorAll('[data-feat-img]')];
    const num = box.querySelector('[data-feat-num]');
    const auto = false;
    let cur = 0, t0 = 0, stopped = !auto, raf = 0, seen = false;
    const DUR = 7000;
    const show = (k) => {
      cur = k; t0 = performance.now();
      tabs.forEach((t, i) => { t.setAttribute('aria-expanded', String(i === k)); t.nextElementSibling.hidden = i !== k; t.style.setProperty('--t', '0%'); });
      imgs.forEach((im, i) => im.toggleAttribute('data-on', i === k));
      if (num) num.textContent = String(k + 1).padStart(2, '0');
    };
    const loop = (now) => {
      if (stopped || !seen) { raf = 0; return; }
      const k = Math.min((now - t0) / DUR, 1);
      tabs[cur].style.setProperty('--t', `${k * 100}%`);
      if (k >= 1) show((cur + 1) % tabs.length);
      raf = requestAnimationFrame(loop);
    };
    box._show = (k, pct) => { stopped = true; if (k !== cur) show(k); tabs[k].style.setProperty('--t', `${pct}%`); };
    tabs.forEach((t, i) => t.addEventListener('click', () => { if (!matchMedia('(min-width: 1024px)').matches) return; stopped = true; tabs[cur].style.setProperty('--t', '100%'); show(i); tabs[i].style.setProperty('--t', '100%'); }));
    box.addEventListener('click', (e) => e.target.closest('[data-rain]') && (stopped = true));
    show(0);
    // phones: every benefit stays open, one after the other
    if (!matchMedia('(min-width: 1024px)').matches) { tabs.forEach((t) => { t.setAttribute('aria-expanded', 'true'); t.nextElementSibling.hidden = false; }); box._show = () => {}; }
    if ('IntersectionObserver' in window && auto) new IntersectionObserver(([e]) => { seen = e.isIntersecting; if (seen && !raf && !stopped) { t0 = performance.now(); raf = requestAnimationFrame(loop); } }, { threshold: 0.4 }).observe(box);
  };


  /** Pin: holds a section while the page scrolls through extra height, and reports progress 0–1. Wide screens only. */
  const pin = (section, extraFor, onProgress) => {
    const mq = matchMedia('(min-width: 1024px) and (prefers-reduced-motion: no-preference)');
    let extra = 0, raf = 0;
    const headerH = () => parseFloat(getComputedStyle(document.documentElement).getPropertyValue('--header-h')) * 16 || 116;
    const measure = () => {
      if (!mq.matches) { section.removeAttribute('data-pinned'); section.style.removeProperty('--pin-extra'); extra = 0; onProgress(-1); return; }
      extra = Math.max(extraFor(), 0);
      section.style.setProperty('--pin-extra', `${extra}px`);
      section.toggleAttribute('data-pinned', extra > 0);
      tick();
    };
    const tick = () => {
      raf = 0;
      if (!extra) return;
      const top = section.getBoundingClientRect().top - headerH();
      onProgress(Math.min(Math.max(-top / extra, 0), 1));
    };
    addEventListener('scroll', () => { if (!raf) raf = requestAnimationFrame(tick); }, { passive: true });
    addEventListener('resize', measure);
    mq.addEventListener?.('change', measure);
    measure();
    return { measure, scrollTo: (p) => scrollTo({ top: section.getBoundingClientRect().top + scrollY - headerH() + p * extra, behavior: 'smooth' }), get extra() { return extra; } };
  };

  /** Products: the carousel moves sideways as the page scrolls down. */
  const initPinProducts = (section) => {
    if (!once(section, 'PinP')) return;
    const track = section.querySelector('.carousel__track');
    if (!track) return;
    const rtl = getComputedStyle(track).direction === 'rtl';
    let last = 0;
    const p = pin(section, () => track.scrollWidth - track.clientWidth, (k) => {
      if (k < 0) return;
      last = k;
      const max = track.scrollWidth - track.clientWidth;
      track.scrollLeft = (rtl ? -1 : 1) * k * max;
    });
    section._pin = p;
    section.querySelectorAll('[data-carousel-filter]').forEach((c) => c.addEventListener('click', () => setTimeout(p.measure, 30)));
    const step = () => (track.querySelector('.carousel__slide:not([hidden])')?.offsetWidth || 300) + 24;
    section.querySelectorAll('[data-carousel-prev],[data-carousel-next]').forEach((b) => b.addEventListener('click', (e) => {
      if (!section.hasAttribute('data-pinned')) return;
      e.stopImmediatePropagation();
      const dir = b.hasAttribute('data-carousel-next') ? 1 : -1;
      const max = track.scrollWidth - track.clientWidth;
      p.scrollTo(Math.min(Math.max(last + dir * step() / max, 0), 1));
    }, true));
  };

  /** Benefits: scrolling through the section opens each benefit in turn (clicks still work). */
  const initPinBenefits = (section) => {
    if (!once(section, 'PinB')) return;
    const box = section.querySelector('[data-component="features"]');
    if (!box) return;
    const tabs = [...box.querySelectorAll('[data-feat]')];
    const p = pin(section, () => innerHeight * 0.55 * tabs.length, (k) => {
      if (k < 0) return;
      const n = tabs.length, idx = Math.min(Math.floor(k * n), n - 1);
      box._show?.(idx, (k * n - idx) * 100);
    });
    tabs.forEach((t, i) => t.addEventListener('click', (e) => { if (!section.hasAttribute('data-pinned')) return; e.stopImmediatePropagation(); p.scrollTo((i + 0.05) / tabs.length); }, true));
  };

  /** Entrance: once per element, below the first screen only, so nothing visible ever waits. */
  const initReveal = (root) => {
    const items = all(root, '[data-reveal]:not([data-in])');
    if (!('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver((entries) => entries.forEach((en) => {
      if (!en.isIntersecting) return;
      en.target.setAttribute('data-in', '');
      io.unobserve(en.target);
    }), { rootMargin: '0px 0px -10% 0px' });
    items.forEach((el) => (el.getBoundingClientRect().top < innerHeight ? el.removeAttribute('data-reveal') : io.observe(el)));
    document.documentElement.classList.add('motion');
  };

  const components = { nav: initNav, 'faq-accordion': initAccordion, form: initForm, tabs: initTabs, filter: initFilter, 'before-after': initBeforeAfter, slider: initSlider, calc: (f) => { initCalc(f); initCalcPreview(f); }, story: initStory, carousel: initCarousel, features: initFeatures, 'pin-products': initPinProducts, lightbox: initLightbox, 'rain-sound': initRain, marquee: initMarquee, 'wa-menu': initWa, layers: initLayers };
  const init = (root = document.body) => {
    Object.entries(components).forEach(([name, fn]) => all(root, `[data-component="${name}"]`).forEach(fn));
    all(root, '.hero').forEach(initPicker);
    all(root, '#benefits').forEach(initPinBenefits);
    autoReveal(root);
    initReveal(root);
    countUp(root);
    tilt(root);
  };
  window.SiteUI = { init, components };
  document.readyState === 'loading' ? document.addEventListener('DOMContentLoaded', () => init()) : init();
})();
