/* LITORAL EVERYWHERE — tema Shopify (rodada 2, estilo Mith)
   Sacola lateral (Ajax Cart API), visualização rápida e busca preditiva (Section Rendering API),
   carrossel horizontal com trilho, card com frente/costas. Sem dependências. */
(() => {
  const L = window.Litoral || { routes: { root: '/', cart: '/cart', cartAdd: '/cart/add', cartChange: '/cart/change' }, strings: {} };
  const $ = (s, r = document) => r.querySelector(s);
  const $$ = (s, r = document) => [...r.querySelectorAll(s)];
  const json = { 'Content-Type': 'application/json', Accept: 'application/json' };
  const parse = (html) => new DOMParser().parseFromString(html, 'text/html');

  /* ---------- toast ---------- */
  function toast(msg) {
    const t = $('.toast'); if (!t || !msg) return;
    t.textContent = msg; t.classList.add('is-on');
    clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-on'), 2400);
  }

  /* ---------- menu mobile ---------- */
  const openMenu = () => { document.body.classList.add('mnav-open'); $('.mnav')?.setAttribute('aria-hidden', 'false'); $('.menu-toggle')?.setAttribute('aria-expanded', 'true'); };
  const closeMenu = () => { document.body.classList.remove('mnav-open'); $('.mnav')?.setAttribute('aria-hidden', 'true'); $('.menu-toggle')?.setAttribute('aria-expanded', 'false'); };
  document.addEventListener('click', (e) => {
    if (e.target.closest('.menu-toggle')) { openMenu(); return; }
    if (e.target.closest('[data-close-mnav]')) { closeMenu(); return; }
    if (e.target.closest('.mnav a')) closeMenu();
  });
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') closeMenu(); });

  /* ---------- barra de aviso rotativa ---------- */
  $$('[data-rotator]').forEach((r) => {
    const msgs = $$('.announcement__msg', r); if (msgs.length < 2) return;
    let i = 0;
    setInterval(() => { msgs[i].classList.remove('is-active'); i = (i + 1) % msgs.length; msgs[i].classList.add('is-active'); }, 4500);
  });

  /* ---------- slideshow ---------- */
  $$('[data-slideshow]').forEach((hero) => {
    const slides = $$('.hero__slide', hero); const dots = $('.hero__dots', hero);
    if (slides.length < 2 || !dots) return;
    const delay = (+hero.dataset.autoplay || 6) * 1000;
    dots.innerHTML = slides.map((_, n) => `<button type="button" class="hero__dot${n ? '' : ' is-active'}" aria-label="Slide ${n + 1}"></button>`).join('');
    let i = 0, timer;
    const go = (n) => {
      slides[i].classList.remove('is-active'); dots.children[i].classList.remove('is-active');
      i = (n + slides.length) % slides.length;
      slides[i].classList.add('is-active'); dots.children[i].classList.add('is-active');
    };
    const play = () => { clearInterval(timer); timer = setInterval(() => go(i + 1), delay); };
    [...dots.children].forEach((d, n) => d.addEventListener('click', () => { go(n); play(); }));
    document.addEventListener('shopify:block:select', (e) => { const n = slides.indexOf(e.target); if (n > -1) { go(n); clearInterval(timer); } });
    play();
  });

  /* ---------- aparecer ao rolar ---------- */
  const io = 'IntersectionObserver' in window
    ? new IntersectionObserver((es) => es.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }), { rootMargin: '0px 0px -40px' })
    : null;
  const observe = (root = document) => $$('.reveal:not(.is-in)', root).forEach((el) => (io && !(window.Shopify && Shopify.designMode) ? io.observe(el) : el.classList.add('is-in')));
  observe();

  /* ---------- carrossel horizontal (rail) ---------- */
  function initRail(section) {
    const rail = $('.rail', section); if (!rail || rail._init) return; rail._init = true;
    const bar = $('.rail-progress i', section);
    const prev = $('[data-rail-prev]', section), next = $('[data-rail-next]', section);
    const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const touch = matchMedia('(hover: none)').matches;
    const hintText = (window.Litoral && Litoral.strings && Litoral.strings.railHint) || 'Shift + roda do mouse para navegar';
    rail.tabIndex = 0;
    if (!rail.hasAttribute('aria-label')) rail.setAttribute('aria-label', 'Produtos: use as setas do teclado ou Shift + roda do mouse');

    const max = () => rail.scrollWidth - rail.clientWidth;
    const clamp = (v) => Math.max(0, Math.min(max(), v));
    const step = () => (rail.firstElementChild?.getBoundingClientRect().width || 300) + (parseFloat(getComputedStyle(rail).columnGap) || 14);
    const update = () => {
      const m = max(), w = Math.min(100, (rail.clientWidth / Math.max(1, rail.scrollWidth)) * 100);
      if (bar) { bar.style.width = w + '%'; bar.style.left = (m > 0 ? (rail.scrollLeft / m) * (100 - w) : 0) + '%'; }
      if (prev) prev.disabled = rail.scrollLeft <= 2;
      if (next) next.disabled = rail.scrollLeft >= m - 2;
    };

    /* motor de rolagem: um alvo + interpolação por frame (deslizar contínuo, sem recomeçar a cada evento) */
    let pos = 0, target = null, raf = 0, settleT = 0;
    const run = () => {
      const diff = target - pos;
      if (Math.abs(diff) < 0.5) {
        pos = target; rail.scrollLeft = pos; raf = 0;
        if (!settleT) { target = null; rail.classList.remove('is-wheeling'); }
        return;
      }
      pos += diff * 0.16; rail.scrollLeft = pos; raf = requestAnimationFrame(run);
    };
    const glide = (to) => {
      if (!raf) pos = rail.scrollLeft;
      target = clamp(to);
      rail.classList.add('is-wheeling');
      if (reduce) { pos = target; rail.scrollLeft = target; target = null; rail.classList.remove('is-wheeling'); return; }
      if (!raf) raf = requestAnimationFrame(run);
    };
    const base = () => (target ?? rail.scrollLeft);
    const snapNearest = () => { settleT = 0; const s = step(); glide(Math.round(base() / s) * s); };
    const nudge = (d) => { glide(base() + d); clearTimeout(settleT); settleT = setTimeout(snapNearest, 140); };
    const byCards = (n) => { const s = step(); glide(Math.round(base() / s) * s + n * s); };

    prev?.addEventListener('click', () => byCards(-2));
    next?.addEventListener('click', () => byCards(2));
    rail.addEventListener('scroll', update, { passive: true });
    window.addEventListener('resize', update);

    /* dica "Shift + roda" (some depois de usada ou de 3 exibições) */
    const HINT = 'litoral-rail-hint';
    let hintEl, hintT, hoverT;
    const hintOff = () => { const v = localStorage.getItem(HINT); return v === 'done' || +v >= 3; };
    const hint = () => {
      if (touch || hintOff() || max() < 10) return;
      const host = rail.parentElement;
      if (!hintEl) {
        if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
        hintEl = document.createElement('div'); hintEl.className = 'rail-hint'; hintEl.setAttribute('aria-hidden', 'true');
        hintEl.innerHTML = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><rect x="7" y="3" width="10" height="18" rx="5"/><path d="M12 7v3"/></svg><span>' + hintText.replace('Shift', '<kbd>⇧ Shift</kbd>') + '</span>';
        host.appendChild(hintEl);
      }
      if (hintEl.classList.contains('is-on')) return;
      hintEl.style.top = (rail.offsetTop + 16) + 'px';
      hintEl.classList.add('is-on');
      localStorage.setItem(HINT, String((+localStorage.getItem(HINT) || 0) + 1));
      clearTimeout(hintT); hintT = setTimeout(() => hintEl.classList.remove('is-on'), 2500);
    };
    const hintDone = () => { localStorage.setItem(HINT, 'done'); hintEl?.classList.remove('is-on'); };
    rail.addEventListener('mouseenter', () => { hoverT = setTimeout(hint, 600); });
    rail.addEventListener('mouseleave', () => clearTimeout(hoverT));

    /* Shift + roda (proporcional) e gesto horizontal do trackpad; roda vertical sem Shift rola a página */
    rail.addEventListener('wheel', (e) => {
      if (e.ctrlKey) return;
      const k = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? rail.clientWidth : 1;
      const horiz = Math.abs(e.deltaX) > Math.abs(e.deltaY);
      if (!e.shiftKey && !horiz) { hint(); return; }
      const d = (horiz ? e.deltaX : e.deltaY) * k * (e.shiftKey ? 1.4 : 1);
      if (!d) return;
      const b = base();
      if ((d > 0 && b >= max() - 1) || (d < 0 && b <= 1)) return; // nas bordas, deixa o navegador seguir
      e.preventDefault();
      if (e.shiftKey) hintDone();
      nudge(d);
    }, { passive: false });

    /* teclado: ← → um card, Home/End */
    rail.addEventListener('keydown', (e) => {
      if (e.target.matches('input, select, textarea')) return;
      if (e.key === 'ArrowRight') { e.preventDefault(); byCards(1); }
      else if (e.key === 'ArrowLeft') { e.preventDefault(); byCards(-1); }
      else if (e.key === 'Home') { e.preventDefault(); glide(0); }
      else if (e.key === 'End') { e.preventDefault(); glide(max()); }
    });

    /* arrastar com o mouse (1:1) e inércia ao soltar */
    let down = false, startX = 0, startL = 0, moved = false, lastX = 0, lastT = 0, vel = 0;
    rail.addEventListener('pointerdown', (e) => {
      if (e.pointerType !== 'mouse' || e.button !== 0) return;
      cancelAnimationFrame(raf); raf = 0; clearTimeout(settleT); settleT = 0; target = null;
      down = true; moved = false; startX = lastX = e.clientX; startL = rail.scrollLeft; lastT = performance.now(); vel = 0;
    });
    window.addEventListener('pointermove', (e) => {
      if (!down) return;
      const dx = e.clientX - startX;
      if (!moved && Math.abs(dx) > 5) { moved = true; rail.classList.add('is-dragging', 'is-wheeling'); }
      if (!moved) return;
      rail.scrollLeft = startL - dx;
      const now = performance.now(); vel = (e.clientX - lastX) / Math.max(1, now - lastT); lastX = e.clientX; lastT = now;
    });
    window.addEventListener('pointerup', () => {
      if (!down) return; down = false;
      if (!moved) return;
      setTimeout(() => rail.classList.remove('is-dragging'), 0);
      const s = step();
      glide(Math.round(clamp(rail.scrollLeft - vel * 260) / s) * s);
    });
    rail.addEventListener('click', (e) => { if (moved) { e.preventDefault(); e.stopPropagation(); moved = false; } }, true);
    rail.addEventListener('dragstart', (e) => e.preventDefault());
    update();
  }

  $$('[data-rail-sec]').forEach(initRail);

  /* ---------- sacola lateral ---------- */
  const drawerSection = () => $('#CartDrawer')?.closest('.shopify-section');
  const sectionId = () => drawerSection()?.id.replace('shopify-section-', '') || 'cart-drawer';
  const openCart = () => { if (!$('#CartDrawer')) return false; closeSearch(); closeQV(); document.body.classList.add('drawer-open'); $('#CartDrawer').focus({ preventScroll: true }); return true; };
  const closeCart = () => document.body.classList.remove('drawer-open', 'filters-open');

  function renderDrawer(html) {
    const sec = drawerSection(); if (!html || !sec) return;
    const fresh = parse(html).querySelector('.shopify-section') || parse(html).body;
    sec.innerHTML = fresh.innerHTML;
    const count = +($('#CartDrawer')?.dataset.itemCount || 0);
    $$('[data-cart-count]').forEach((el) => { el.textContent = count; el.hidden = !count; });
  }
  async function addToCart(items) {
    const res = await fetch(L.routes.cartAdd + '.js', { method: 'POST', headers: json, body: JSON.stringify({ items, sections: sectionId() }) });
    const data = await res.json();
    if (!res.ok) throw new Error(data.description || data.message || 'Erro');
    renderDrawer(data.sections?.[sectionId()]);
    return data;
  }
  async function changeLine(line, quantity) {
    $('#CartDrawer')?.classList.add('is-loading');
    const res = await fetch(L.routes.cartChange + '.js', { method: 'POST', headers: json, body: JSON.stringify({ line, quantity, sections: sectionId() }) });
    const data = await res.json();
    if (!res.ok) { toast(data.description || data.message); $('#CartDrawer')?.classList.remove('is-loading'); return; }
    renderDrawer(data.sections?.[sectionId()]);
  }

  /* ---------- formulário de produto (página e visualização rápida) ---------- */
  function initProductForm(root) {
    if (!root || root._init) return; root._init = true;
    const dataEl = $('[data-product-json]', root); if (!dataEl) return;
    const product = JSON.parse(dataEl.textContent);
    const form = $('[data-product-form]', root);
    const idInput = $('[data-variant-id]', root);
    const addBtn = $('[data-add-button]', root);
    const errorEl = $('[data-form-error]', root);
    const radios = $$('.variant-picker input[type=radio]', root);
    const isQV = root.hasAttribute('data-qv-root');

    const selected = () => product.options.map((_, i) => radios.find((r) => +r.dataset.optionIndex === i && r.checked)?.value);
    const findVariant = (opts) => product.variants.find((v) => v.options.every((o, i) => o === opts[i]));

    function markAvailability() {
      const opts = selected();
      radios.forEach((r) => {
        const test = [...opts]; test[+r.dataset.optionIndex] = r.value;
        const v = findVariant(test); const label = r.nextElementSibling;
        if (label?.classList.contains('sz')) label.classList.toggle('out', !v || !v.available);
      });
    }
    function showMedia(id) {
      if (isQV) { qvShow(root, id); return; }
      const img = $(`[data-media-id="${id}"]`, root);
      img?.scrollIntoView({ behavior: 'smooth', block: 'nearest', inline: 'start' });
    }
    async function onChange() {
      const opts = selected(); const v = findVariant(opts);
      opts.forEach((val, i) => { const el = $(`[data-option-value="${i}"]`, root); if (el) el.textContent = val || ''; });
      markAvailability();
      if (!v) { addBtn.disabled = true; addBtn.textContent = L.strings.unavailable; return; }
      idInput.value = v.id;
      addBtn.disabled = !v.available;
      addBtn.textContent = v.available ? L.strings.addToCart : L.strings.soldOut;
      if (!isQV) { const url = new URL(location.href); url.searchParams.set('variant', v.id); history.replaceState({}, '', url); }
      if (v.featured_media) showMedia(v.featured_media.id);
      try { // preço e parcelas renderizados pelo Liquid
        const html = await (await fetch(`${root.dataset.url}?variant=${v.id}&section_id=${root.dataset.section}`)).text();
        const fresh = parse(html).querySelector('[data-price-block]');
        const cur = $('[data-price-block]', root); if (fresh && cur) cur.replaceWith(fresh);
      } catch (_) {}
    }
    radios.forEach((r) => r.addEventListener('change', onChange));
    markAvailability();

    $$('.qty [data-step]', root).forEach((b) => b.addEventListener('click', () => {
      const q = $('input[name=quantity]', root); q.value = Math.max(1, (+q.value || 1) + +b.dataset.step);
    }));

    form?.addEventListener('submit', async (e) => {
      if (!$('#CartDrawer')) return; // sem sacola lateral: envio normal
      e.preventDefault();
      errorEl.hidden = true; addBtn.disabled = true;
      try {
        await addToCart([{ id: +idInput.value, quantity: +$('input[name=quantity]', form).value || 1 }]);
        toast(L.strings.added); openCart();
      } catch (err) { errorEl.textContent = err.message; errorEl.hidden = false; }
      addBtn.disabled = false;
    });
  }
  $$('[data-product-root]').forEach(initProductForm);

  /* ---------- visualização rápida ---------- */
  let qvDialog;
  const qvEl = () => (qvDialog ??= (() => { const d = document.createElement('dialog'); d.className = 'qv'; d.setAttribute('aria-label', L.strings.quickView || 'Visualização rápida'); document.body.appendChild(d); return d; })());
  function closeQV() { if (qvDialog?.open) qvDialog.close(); }
  function qvShow(root, mediaId) {
    const imgs = $$('.qv__media img', root); if (!imgs.length) return;
    let idx = imgs.findIndex((i) => i.dataset.mediaId == mediaId);
    if (idx < 0) idx = 0;
    imgs.forEach((im, n) => im.classList.toggle('is-active', n === idx));
    const dots = $('[data-qv-dots]', root);
    if (dots) dots.innerHTML = imgs.map((_, n) => `<i class="${n === idx ? 'is-active' : ''}"></i>`).join('');
  }
  async function openQuickView(url) {
    const d = qvEl();
    d.innerHTML = '<div class="qv__loading"></div>';
    if (!d.open) d.showModal();
    try {
      const u = new URL(url, location.origin); u.searchParams.set('section_id', 'quick-view');
      const res = await fetch(u); if (!res.ok) throw new Error();
      const root = parse(await res.text()).querySelector('[data-qv-root]');
      d.innerHTML = ''; d.appendChild(root);
      const active = $('.qv__media img.is-active', root);
      qvShow(root, active?.dataset.mediaId);
      initProductForm(root);
    } catch (_) { location.href = url; }
  }

  /* ---------- busca preditiva ---------- */
  const ov = $('[data-search-ov]');
  const searchInput = ov && $('[data-search-input]', ov);
  const searchResults = ov && $('[data-search-results]', ov);
  const initialResults = searchResults?.innerHTML;
  let searchTimer, searchCtrl;
  function openSearch() { if (!ov) return false; closeCart(); document.body.classList.add('search-open'); setTimeout(() => searchInput.focus(), 60); return true; }
  function closeSearch() { document.body.classList.remove('search-open'); }
  async function runSearch(q) {
    if (!q.trim()) { searchResults.innerHTML = initialResults; observe(searchResults); return; }
    searchCtrl?.abort(); searchCtrl = new AbortController();
    const params = new URLSearchParams({ q, 'resources[type]': 'product,query,collection', 'resources[limit]': '10', 'resources[options][unavailable_products]': 'last', section_id: 'predictive-search' });
    try {
      const res = await fetch(`${ov.dataset.url}?${params}`, { signal: searchCtrl.signal });
      const body = parse(await res.text()).querySelector('[data-predictive]');
      searchResults.innerHTML = body ? body.outerHTML : '';
      $$('.reveal', searchResults).forEach((el) => el.classList.add('is-in'));
    } catch (_) {}
  }
  searchInput?.addEventListener('input', () => { clearTimeout(searchTimer); searchTimer = setTimeout(() => runSearch(searchInput.value), 220); });

  /* ---------- cliques globais ---------- */
  document.addEventListener('click', async (e) => {
    const t = e.target;
    // sacola e filtros: clique fora fecha
    if (document.body.matches('.drawer-open, .filters-open') && !t.closest('.drawer, .panel, [data-open-cart], [data-open-filters]')) {
      closeCart();
      if (!t.closest('button, a')) return;
    }
    if (t.closest('[data-open-cart]') && !document.body.classList.contains('template-cart')) { if (openCart()) { e.preventDefault(); return; } }
    if (t.closest('[data-close-cart]')) { closeCart(); return; }
    if (t.closest('[data-open-search]')) { if (openSearch()) { e.preventDefault(); return; } }
    if (t.closest('[data-close-search]')) { closeSearch(); return; }
    const term = t.closest('[data-search-term]');
    if (term) { searchInput.value = term.dataset.searchTerm; runSearch(searchInput.value); searchInput.focus(); return; }
    if (t.closest('[data-open-filters]')) { document.body.classList.add('filters-open'); return; }
    if (t.closest('[data-close-filters]')) { closeCart(); return; }

    const lineBtn = t.closest('#CartDrawer [data-line]');
    if (lineBtn) { changeLine(+lineBtn.dataset.line, +lineBtn.dataset.qty); return; }

    const card = t.closest('[data-card]');
    if (t.closest('[data-flip]') && card) { card.classList.toggle('is-flipped'); return; }
    if (t.closest('[data-plus]') && card) { card.classList.toggle('qa-open'); return; }
    const sw = t.closest('[data-swatch]');
    if (sw && card) {
      const main = $('img.main', card), alt = $('img.alt', card);
      if (sw.dataset.img1 && main) { main.removeAttribute('srcset'); main.src = sw.dataset.img1; }
      if (sw.dataset.img2 && alt) { alt.removeAttribute('srcset'); alt.src = sw.dataset.img2; }
      $$('[data-card-link]', card).forEach((a) => (a.href = sw.dataset.url));
      const cn = $('[data-color-name]', card); if (cn) cn.textContent = sw.dataset.swatch;
      $$('[data-swatch]', card).forEach((b) => b.classList.toggle('is-active', b === sw));
      $$('.qa__sizes[data-for-color]', card).forEach((g) => (g.hidden = g.dataset.forColor !== sw.dataset.swatch));
      card.dataset.color = sw.dataset.swatch;
      return;
    }
    const qvBtn = t.closest('[data-qv]');
    if (qvBtn) { e.preventDefault(); closeSearch(); const url = card?.querySelector('[data-card-link]')?.getAttribute('href') || qvBtn.dataset.qv; openQuickView(url); return; }
    const quick = t.closest('[data-quick-add]');
    if (quick) {
      quick.disabled = true;
      try { await addToCart([{ id: +quick.dataset.quickAdd, quantity: 1 }]); closeSearch(); toast(L.strings.added); openCart(); }
      catch (err) { toast(err.message); }
      quick.disabled = false; return;
    }
    // visualização rápida
    const qv = t.closest('.qv');
    if (qv) {
      if (t === qv) { closeQV(); return; } // clique no fundo escuro
      if (t.closest('[data-qv-close]')) { closeQV(); return; }
      const st = t.closest('[data-qv-step]');
      if (st) {
        const root = t.closest('[data-qv-root]'); const imgs = $$('.qv__media img', root);
        const cur = imgs.findIndex((i) => i.classList.contains('is-active'));
        const n = (cur + +st.dataset.qvStep + imgs.length) % imgs.length;
        qvShow(root, imgs[n].dataset.mediaId);
      }
    }
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') { closeCart(); closeSearch(); }
    if (e.key === '/' && !e.target.matches('input, textarea, select')) { if (openSearch()) e.preventDefault(); }
  });

  /* ---------- recomendações ---------- */
  $$('[data-recommendations]').forEach(async (el) => {
    try {
      const fresh = parse(await (await fetch(el.dataset.url)).text()).querySelector('[data-recommendations]');
      if (fresh && fresh.innerHTML.trim()) { el.innerHTML = fresh.innerHTML; el._init = false; const r = $('.rail', el); if (r) r._init = false; initRail(el); observe(el); }
    } catch (_) {}
  });

  /* ---------- coleção: filtros enviam o formulário; sacola: quantidade ---------- */
  document.addEventListener('change', (e) => {
    if (e.target.matches('[data-autosubmit], [data-autosubmit-cart]')) e.target.form?.submit();
    if (e.target.closest('.panel') && e.target.matches('input[type=radio], input[type=checkbox]')) e.target.form?.submit();
  });

  /* ---------- editor de temas ---------- */
  document.addEventListener('shopify:section:load', (e) => { observe(e.target); $$('[data-rail-sec]', e.target).forEach(initRail); if (e.target.querySelector('[data-rail-sec]') === null && e.target.matches?.('[data-rail-sec]')) initRail(e.target); $$('[data-product-root]', e.target).forEach(initProductForm); });
})();
