/* LITORAL EVERYWHERE — protótipo estático (rodada 2, estilo Mith)
   Dados dos produtos: js/products.js (gerado por ferramentas/gerar-imagens.mjs) */

const PRODUCTS = window.LITORAL_PRODUCTS || [];
const FREE_SHIP = 299;
const KIT_MIN = 3, KIT_PRICE = 99.9;
const KIT_TYPES = ['Camisetas', 'Oversized', 'Regatas'];
const INSTALLMENTS = 3;
const PIX_OFF = 5;
const TYPES = ['Camisetas', 'Oversized', 'Regatas', 'Bermudas', 'Bonés', 'Acessórios'];
const LINES = ['Essenciais', 'Coordenadas', 'Restinga', 'Surf', 'Frases'];

const brl = (v) => v.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });
const img = (file) => `img/p/${file}`;
const byHandle = (h) => PRODUCTS.find((p) => p.handle === h);
const colorOf = (p, slug) => p.colors.find((c) => c.slug === slug) || p.colors[0];
const norm = (s) => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '').toLowerCase();
const esc = (s) => String(s).replace(/[&<>"]/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

const ICON = {
  search: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="11" cy="11" r="7"/><path d="m20 20-4-4"/></svg>',
  user: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><circle cx="12" cy="8" r="4"/><path d="M4 21c1.5-4 4.5-6 8-6s6.5 2 8 6"/></svg>',
  bag: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M5 8h14l-1 13H6L5 8Z"/><path d="M9 8V6a3 3 0 0 1 6 0v2"/></svg>',
  menu: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M3 7h18M3 12h18M3 17h18"/></svg>',
  close: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="m6 6 12 12M18 6 6 18"/></svg>',
  prev: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m15 6-6 6 6 6"/></svg>',
  next: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m9 6 6 6-6 6"/></svg>',
  plus: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M12 5v14M5 12h14"/></svg>',
  flip: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4.5 12a7.5 7.5 0 0 1 13.2-4.9M19.5 12a7.5 7.5 0 0 1-13.2 4.9"/><path d="M18 3.5v3.8h-3.8M6 20.5v-3.8h3.8"/></svg>',
  expand: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M14 4h6v6M10 20H4v-6M20 4l-6.5 6.5M4 20l6.5-6.5"/></svg>',
  eye: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/></svg>',
  filter: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M4 6h10M18 6h2M4 12h4M12 12h8M4 18h12"/><circle cx="16" cy="6" r="2"/><circle cx="10" cy="12" r="2"/><circle cx="18" cy="18" r="2"/></svg>',
  waves: '<svg viewBox="0 0 60 12" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"><path d="M1 3q3.5-3 7 0t7 0 7 0 7 0 7 0 7 0 7 0 7 0"/><path d="M1 8q3.5-3 7 0t7 0 7 0 7 0 7 0 7 0 7 0 7 0"/></svg>',
  truck: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M3 8h16v13H3zM19 13h6l4 4v4h-10"/><circle cx="9" cy="23" r="2.5"/><circle cx="24" cy="23" r="2.5"/></svg>',
  swap: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="M6 11h19l-4-4M26 21H7l4 4"/></svg>',
  pix: '<svg viewBox="0 0 32 32" fill="none" stroke="currentColor" stroke-width="1.6"><path d="m16 4 12 12-12 12L4 16z"/></svg>',
  insta: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><rect x="3" y="3" width="18" height="18" rx="5"/><circle cx="12" cy="12" r="4"/><circle cx="17.5" cy="6.5" r=".8" fill="currentColor"/></svg>',
  tiktok: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M14 3v11.5a3.5 3.5 0 1 1-3.5-3.5M14 3c.5 3 2.5 5 5.5 5"/></svg>',
  whats: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5"><path d="M4 20l1.3-4A8 8 0 1 1 8 18.7z"/></svg>',
};

/* Logos das formas de pagamento (mesmos SVGs do snippet payment-icons.liquid do tema) */
const PAY = {
  visa: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="Visa"><rect width="46" height="30" rx="4" fill="#fff"/><text x="23" y="20" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-style="italic" font-size="12.5" fill="#1A1F71">VISA</text></svg>',
  master: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="Mastercard"><rect width="46" height="30" rx="4" fill="#fff"/><circle cx="18.5" cy="15" r="8" fill="#EB001B"/><circle cx="27.5" cy="15" r="8" fill="#F79E1B"/><path d="M23 8.4a8 8 0 0 1 0 13.2 8 8 0 0 1 0-13.2z" fill="#FF5F00"/></svg>',
  elo: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="Elo"><rect width="46" height="30" rx="4" fill="#000"/><circle cx="12" cy="15" r="2.4" fill="#FFCB05"/><circle cx="12" cy="9.5" r="1.6" fill="#00A4E0"/><circle cx="12" cy="20.5" r="1.6" fill="#EF4123"/><text x="27" y="19.5" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="12" fill="#fff">elo</text></svg>',
  amex: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="American Express"><rect width="46" height="30" rx="4" fill="#2E77BC"/><text x="23" y="18.5" text-anchor="middle" font-family="Arial Black,Arial,sans-serif" font-weight="900" font-size="9" fill="#fff">AMEX</text></svg>',
  hiper: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="Hipercard"><rect width="46" height="30" rx="4" fill="#B3131B"/><text x="23" y="18" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-style="italic" font-size="7.4" fill="#fff">Hipercard</text></svg>',
  pix: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="Pix"><rect width="46" height="30" rx="4" fill="#fff"/><g transform="translate(9 8)" fill="#32BCAD"><path d="M7 0l7 7-7 7-7-7z"/><path d="M7 3.4 10.6 7 7 10.6 3.4 7z" fill="#fff"/></g><text x="31" y="19" text-anchor="middle" font-family="Arial,sans-serif" font-weight="700" font-size="10" fill="#32BCAD">pix</text></svg>',
  boleto: '<svg class="pay" viewBox="0 0 46 30" role="img" aria-label="Boleto"><rect width="46" height="30" rx="4" fill="#fff"/><g fill="#141414"><rect x="8" y="7" width="1.6" height="12"/><rect x="11" y="7" width="0.8" height="12"/><rect x="13" y="7" width="2.4" height="12"/><rect x="17" y="7" width="0.8" height="12"/><rect x="19" y="7" width="1.6" height="12"/><rect x="22" y="7" width="2.4" height="12"/><rect x="26" y="7" width="0.8" height="12"/><rect x="28" y="7" width="1.6" height="12"/><rect x="31" y="7" width="0.8" height="12"/><rect x="33" y="7" width="2.4" height="12"/><rect x="37" y="7" width="0.8" height="12"/></g><text x="23" y="25.5" text-anchor="middle" font-family="Arial,sans-serif" font-size="4.6" fill="#141414">BOLETO</text></svg>',
};

const logo = () => `<a href="index.html" class="logo" aria-label="Litoral Everywhere — início">
  <span class="logo__word">LITORAL</span><span class="logo__waves">${ICON.waves}</span><span class="logo__sub">EVERYWHERE</span></a>`;
const countType = (t) => PRODUCTS.filter((p) => p.type === t).length;
const firstImg = (filter) => { const p = PRODUCTS.find(filter); return p ? img(p.colors[0].images[0]) : ''; };

/* ---------- partes compartilhadas ---------- */
function renderChrome() {
  const header = document.getElementById('site-header');
  if (header) header.outerHTML = `
  <div class="announcement">Frete grátis acima de R$ 299<span class="hide-mobile"> · <a href="colecao.html?tipo=Camisetas">Kit 3 camisetas por R$ 99,90 cada</a></span></div>
  <header class="header">
    <div class="wrap header__inner">
      <div class="header__left">
        <button class="icon-btn menu-toggle" aria-label="Abrir menu" aria-expanded="false">${ICON.menu}</button>
        <nav class="nav" aria-label="Principal">
          <div class="nav__item"><a class="nav__link" href="colecao.html">Shop</a>
            <div class="mega"><div class="mega__inner">
              <div><h4>Categorias</h4><ul>
                <li><a href="colecao.html">Ver tudo <span>${PRODUCTS.length}</span></a></li>
                ${TYPES.map((t) => `<li><a href="colecao.html?tipo=${encodeURIComponent(t)}">${t} <span>${countType(t)}</span></a></li>`).join('')}
                <li><a href="colecoes.html">Todas as coleções</a></li></ul></div>
              <div><h4>Linhas</h4><ul>
                ${LINES.map((l) => `<li><a href="colecao.html?linha=${l}">${l} <span>${PRODUCTS.filter((p) => p.line === l).length}</span></a></li>`).join('')}</ul></div>
              <div class="mega__tiles">
                <a class="tile" href="colecao.html?linha=Coordenadas"><img src="img/banner-por-do-sol-mobile.jpg" alt=""><span class="tile__label">Coordenadas<small>A partir de R$ 119,90</small></span></a>
                <a class="tile" href="colecao.html?linha=Restinga"><img src="img/banner-restinga-mobile.jpg" alt=""><span class="tile__label">Restinga<small>Nova linha</small></span></a>
              </div></div></div></div>
          <div class="nav__item"><a class="nav__link" href="colecao.html?tipo=Bermudas">Bermudas</a></div>
          <div class="nav__item"><a class="nav__link" href="colecao.html?tipo=Acess%C3%B3rios">Acessórios</a></div>
          <div class="nav__item"><a class="nav__link" href="index.html#historia">A Litoral</a></div>
        </nav>
      </div>
      ${logo()}
      <div class="header__icons">
        <button class="icon-btn" data-open-search aria-label="Buscar">${ICON.search}</button>
        <a class="icon-btn hide-mobile" href="#" aria-label="Minha conta">${ICON.user}</a>
        <button class="icon-btn" data-open-cart aria-label="Abrir sacola">${ICON.bag}<span class="cart-count" hidden>0</span></button>
      </div>
    </div>
  </header>
  <div class="mnav" aria-hidden="true" aria-label="Menu">
    <div class="mnav__head">${logo()}<button class="ibtn" type="button" data-close-mnav aria-label="Fechar menu">${ICON.close}</button></div>
    <nav class="mnav__body">
      <details class="mnav__group" open><summary>Shop</summary><ul>
        <li><a href="colecao.html">Ver tudo <span>${PRODUCTS.length}</span></a></li>
        ${TYPES.map((t) => `<li><a href="colecao.html?tipo=${encodeURIComponent(t)}">${t} <span>${countType(t)}</span></a></li>`).join('')}
        <li><a href="colecoes.html">Todas as coleções</a></li></ul></details>
      <details class="mnav__group"><summary>Linhas</summary><ul>
        ${LINES.map((l) => `<li><a href="colecao.html?linha=${l}">${l} <span>${PRODUCTS.filter((p) => p.line === l).length}</span></a></li>`).join('')}</ul></details>
      <a class="mnav__link" href="colecao.html?tipo=Bermudas">Bermudas</a>
      <a class="mnav__link" href="colecao.html?tipo=Acess%C3%B3rios">Acessórios</a>
      <a class="mnav__link" href="index.html#historia">A Litoral</a>
      <div class="mnav__tiles">
        <a class="tile" href="colecao.html?linha=Coordenadas"><img src="img/banner-por-do-sol-mobile.jpg" alt="" loading="lazy"><span class="tile__label">Coordenadas<small>A partir de R$ 119,90</small></span></a>
        <a class="tile" href="colecao.html?linha=Restinga"><img src="img/banner-restinga-mobile.jpg" alt="" loading="lazy"><span class="tile__label">Restinga<small>Nova linha</small></span></a>
      </div>
    </nav>
    <div class="mnav__foot">
      <button type="button" data-open-search>${ICON.search}Buscar</button>
      <a href="#">${ICON.user}Conta</a>
      <button type="button" data-open-cart>${ICON.bag}Sacola</button>
    </div>
  </div>`;

  const footer = document.getElementById('site-footer');
  if (footer) footer.outerHTML = `
  <footer class="footer">
    <div class="wrap">
      <div class="footer__top">
        <div class="footer__brand">${logo()}
          <p class="footer__about">Roupas pra quem leva a praia no peito — na areia, na cidade, em qualquer lugar. Litoral everywhere.</p>
          <div class="socials"><a href="#" aria-label="Instagram">${ICON.insta}</a><a href="#" aria-label="TikTok">${ICON.tiktok}</a><a href="#" aria-label="WhatsApp">${ICON.whats}</a></div>
        </div>
        <div><h4>Comprar</h4><ul><li><a href="colecao.html">Ver tudo</a></li>${TYPES.slice(0, 5).map((t) => `<li><a href="colecao.html?tipo=${encodeURIComponent(t)}">${t}</a></li>`).join('')}</ul></div>
        <div><h4>Ajuda</h4><ul><li><a href="#">Trocas e devoluções</a></li><li><a href="#">Prazos de entrega</a></li><li><a href="#">Tabela de medidas</a></li><li><a href="#">Rastrear pedido</a></li></ul></div>
        <div><h4>A Litoral</h4><ul><li><a href="index.html#historia">Nossa história</a></li><li><a href="colecoes.html">Coleções</a></li><li><a href="#">Sustentabilidade</a></li></ul></div>
        <div><h4>Atendimento</h4><ul><li>Seg a sex, 9h às 18h</li><li><a href="#">WhatsApp</a></li><li><a href="#">contato@uselitoral.com.br</a></li></ul></div>
      </div>
      <ul class="payments" aria-label="Formas de pagamento">${Object.values(PAY).map((s) => `<li>${s}</li>`).join('')}</ul>
      <div class="footer__legal"><span>© 2026 Litoral Everywhere · Todos os direitos reservados</span><span>Pagamento protegido pelo checkout Shopify</span></div>
    </div>
  </footer>
  <div class="drawer-overlay" data-close-cart></div>
  <aside class="drawer" aria-label="Sacola">
    <div class="drawer__head"><h3>Sua sacola</h3><button class="icon-btn" data-close-cart aria-label="Fechar">${ICON.close}</button></div>
    <div class="drawer__body"><div class="ship-bar" data-ship></div><div data-lines></div></div>
    <div class="drawer__foot"><div class="totals" data-totals></div><a href="carrinho.html" class="btn btn--block">Finalizar compra</a></div>
  </aside>
  <dialog class="qv" aria-label="Visualização rápida"></dialog>
  <div class="search-ov" role="dialog" aria-modal="true" aria-label="Buscar">
    <div class="search-ov__bar">
      <label class="search-ov__field">${ICON.search}<input type="search" placeholder="O que você procura hoje?" aria-label="Buscar produtos" autocomplete="off"></label>
      <button class="ibtn" data-close-search aria-label="Fechar busca">${ICON.close}</button>
    </div>
    <div class="search-ov__body"><aside class="search-ov__side"></aside><div class="search-ov__results"></div></div>
  </div>
  <div class="toast" role="status" aria-live="polite"></div>`;

}
function openMenu() { document.body.classList.add('mnav-open'); $('.mnav')?.setAttribute('aria-hidden', 'false'); $('.menu-toggle')?.setAttribute('aria-expanded', 'true'); }
function closeMenu() { document.body.classList.remove('mnav-open'); $('.mnav')?.setAttribute('aria-hidden', 'true'); $('.menu-toggle')?.setAttribute('aria-expanded', 'false'); }

/* ---------- card de produto ---------- */
const stockClass = (p, s) => (p.stock[s] === 'out' ? ' out' : p.stock[s] === 'low' ? ' low' : '');
const tagClass = (b) => (/últimas/i.test(b) ? ' card__tag--green' : /novo/i.test(b) ? ' card__tag--sea' : /kit/i.test(b) ? ' card__tag--ink' : '');
function card(p, colorSlug) {
  const c = colorOf(p, colorSlug);
  const url = `produto.html?p=${p.handle}&cor=${c.slug}`;
  return `<article class="card reveal" data-handle="${p.handle}" data-color="${c.slug}">
    <div class="card__media">
      <a class="card__link" href="${url}" aria-label="${esc(p.title)}, ${c.name}, ${brl(p.price)}">
        <img class="main" src="${img(c.images[0])}" alt="${esc(p.title)} ${c.name}, frente" loading="lazy" width="1000" height="1250">
        <img class="alt" src="${img(c.images[1])}" alt="" loading="lazy" width="1000" height="1250">
      </a>
      ${p.badge ? `<span class="card__tag${tagClass(p.badge)}">${p.badge}</span>` : ''}
      <button class="card__flip" type="button" data-flip aria-label="Virar a peça">${ICON.flip}<span class="s-main">Costas</span><span class="s-alt">Frente</span></button>
      <div class="card__pg" role="group" aria-label="Fotos da peça"><button type="button" data-flip aria-label="Foto anterior">${ICON.prev}</button><span class="n"><span class="s-main">1/2</span><span class="s-alt">2/2</span></span><button type="button" data-flip aria-label="Próxima foto">${ICON.next}</button><i class="sep"></i><button type="button" data-qv="${p.handle}" aria-label="Ver detalhes">${ICON.expand}</button></div>
      <button class="card__plus" type="button" data-plus aria-label="Compra rápida">${ICON.plus}</button>
      <div class="qa">
        <button class="qa__qv" type="button" data-qv="${p.handle}">${ICON.eye}Visualização rápida</button>
        <div class="qa__sizes">${p.sizes.map((s) => `<button class="sz${stockClass(p, s)}" type="button" ${p.stock[s] === 'out' ? `data-qv="${p.handle}"` : `data-quick="${p.handle}"`} data-size="${s}" aria-label="Adicionar ${s}">${s}</button>`).join('')}</div>
      </div>
    </div>
    <div class="card__info">
      <a href="${url}" class="card__title">${p.title}</a>
      <span class="card__color" data-color-name>${c.name}</span>
      ${p.colors.length > 1 ? `<div class="card__swatches">${p.colors.map((x) => `<button type="button" class="${x.slug === c.slug ? 'is-active' : ''}" style="background:${x.hex}" data-swatch="${x.slug}" aria-label="${x.name}" title="${x.name}"></button>`).join('')}</div>` : ''}
      <div class="price">${p.compare ? `<s>${brl(p.compare)}</s>` : ''}${brl(p.price)}</div>
      <div class="installments">ou ${INSTALLMENTS}x de ${brl(p.price / INSTALLMENTS)} sem juros</div>
    </div>
  </article>`;
}
function setCardColor(cardEl, slug) {
  const p = byHandle(cardEl.dataset.handle); const c = colorOf(p, slug);
  cardEl.dataset.color = c.slug;
  $('img.main', cardEl).src = img(c.images[0]); $('img.alt', cardEl).src = img(c.images[1]);
  $('[data-color-name]', cardEl).textContent = c.name;
  $$('.card__link, .card__title', cardEl).forEach((a) => (a.href = `produto.html?p=${p.handle}&cor=${c.slug}`));
  $$('[data-swatch]', cardEl).forEach((b) => b.classList.toggle('is-active', b.dataset.swatch === c.slug));
}

/* ---------- rail horizontal ---------- */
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

function railSection({ eyebrow, title, link, items, tone = '' }) {
  return `<section class="section ${tone}" data-rail-sec><div class="wrap">
    <div class="section__head"><div>${eyebrow ? `<span class="eyebrow">${eyebrow}</span>` : ''}<h2 class="display display--md">${title}</h2></div>
      <div class="section__ctl">${link ? `<a class="link-arrow" href="${link}">Ver tudo</a>` : ''}<div class="arrows hide-mobile">
        <button class="ibtn" type="button" data-rail-prev aria-label="Anteriores">${ICON.prev}</button><button class="ibtn" type="button" data-rail-next aria-label="Próximos">${ICON.next}</button></div></div></div>
    <div class="rail">${items.map((p) => card(p)).join('')}</div>
    <div class="rail-progress" aria-hidden="true"><i></i></div>
  </div></section>`;
}

/* ---------- carrinho ---------- */
const Cart = {
  get items() { try { return (JSON.parse(localStorage.getItem('litoral-cart-v2')) || []).filter((i) => byHandle(i.handle)); } catch { return []; } },
  save(items) { localStorage.setItem('litoral-cart-v2', JSON.stringify(items)); renderCart(); },
  add(handle, color, size, qty = 1) {
    const items = this.items; const f = items.find((i) => i.handle === handle && i.size === size && i.color === color);
    f ? (f.qty += qty) : items.push({ handle, color, size, qty });
    this.save(items);
  },
  set(idx, qty) { const items = this.items; qty <= 0 ? items.splice(idx, 1) : (items[idx].qty = qty); this.save(items); },
  calc() {
    const lines = this.items.map((i) => ({ ...i, p: byHandle(i.handle), c: colorOf(byHandle(i.handle), i.color) }));
    const count = lines.reduce((a, l) => a + l.qty, 0);
    const kitLines = lines.filter((l) => KIT_TYPES.includes(l.p.type));
    const kitCount = kitLines.reduce((a, l) => a + l.qty, 0);
    const subtotal = lines.reduce((a, l) => a + l.p.price * l.qty, 0);
    const kit = kitCount >= KIT_MIN ? kitLines.reduce((a, l) => a + Math.max(0, l.p.price - KIT_PRICE) * l.qty, 0) : 0;
    return { lines, count, kitCount, subtotal, kit, total: subtotal - kit };
  },
};
function linesHTML(c) {
  if (!c.lines.length) return `<div class="empty"><p>Sua sacola está vazia.</p><a href="colecao.html" class="btn btn--ghost">Ver produtos</a></div>`;
  return c.lines.map((l, i) => `<div class="line">
    <a href="produto.html?p=${l.handle}&cor=${l.c.slug}"><img src="${img(l.c.images[0])}" alt=""></a>
    <div><a class="line__title" href="produto.html?p=${l.handle}&cor=${l.c.slug}">${l.p.title}</a><div class="line__meta">${l.c.name} · Tam. ${l.size}</div>
      <div class="qty"><button data-q="${i}" data-d="-1" aria-label="Diminuir">−</button><input value="${l.qty}" readonly aria-label="Quantidade"><button data-q="${i}" data-d="1" aria-label="Aumentar">+</button></div></div>
    <div class="line__end"><div class="price">${brl(l.p.price * l.qty)}</div><button class="line__remove" data-rm="${i}">Remover</button></div>
  </div>`).join('');
}
function totalsHTML(c) {
  const kitHint = c.kitCount > 0 && c.kitCount < KIT_MIN ? `<div class="muted small">Leve mais ${KIT_MIN - c.kitCount} camiseta(s) e cada uma sai por ${brl(KIT_PRICE)}</div>` : '';
  return `<div><span>Subtotal</span><span>${brl(c.subtotal)}</span></div>
    ${c.kit ? `<div class="discount"><span>Kit Litoral (${c.kitCount} peças)</span><span>− ${brl(c.kit)}</span></div>` : kitHint}
    <div><span>Frete</span><span>${c.total >= FREE_SHIP ? 'Grátis' : 'Calculado no checkout'}</span></div>
    <div class="total"><span>Total</span><span>${brl(c.total)}</span></div>
    <div class="pix" style="justify-content:flex-end">ou ${brl(c.total * (1 - PIX_OFF / 100))} no Pix</div>`;
}
function shipHTML(c) {
  const left = FREE_SHIP - c.total; const pct = Math.min(100, (c.total / FREE_SHIP) * 100);
  return `${left > 0 ? `Faltam <strong>${brl(left)}</strong> para o frete grátis` : '<strong>Você ganhou frete grátis!</strong>'}
    <div class="ship-bar__track"><div class="ship-bar__fill" style="width:${pct}%"></div></div>`;
}
function renderCart() {
  const c = Cart.calc();
  $$('.cart-count').forEach((el) => { el.textContent = c.count; el.hidden = !c.count; });
  $$('[data-lines]').forEach((el) => (el.innerHTML = linesHTML(c)));
  $$('[data-totals]').forEach((el) => (el.innerHTML = totalsHTML(c)));
  $$('[data-ship]').forEach((el) => (el.innerHTML = c.count ? shipHTML(c) : ''));
}
function openCart() { closeSearch(); closeMenu(); const d = $('.qv'); if (d?.open) d.close(); document.body.classList.add('drawer-open'); }
function closeCart() { document.body.classList.remove('drawer-open', 'filters-open'); }
function toast(msg) {
  const t = $('.toast'); if (!t) return;
  t.textContent = msg; t.classList.add('is-on'); clearTimeout(t._t); t._t = setTimeout(() => t.classList.remove('is-on'), 2200);
}

/* ---------- visualização rápida ---------- */
const QV = { p: null, color: null, size: null, i: 0 };
function openQuickView(handle, colorSlug) {
  const p = byHandle(handle); if (!p) return;
  QV.p = p; QV.color = colorOf(p, colorSlug).slug; QV.i = 0;
  QV.size = p.sizes.length === 1 && p.stock[p.sizes[0]] !== 'out' ? p.sizes[0] : null;
  renderQuickView();
  const d = $('.qv'); if (!d.open) d.showModal();
}
function renderQuickView() {
  const { p } = QV; const c = colorOf(p, QV.color);
  $('.qv').innerHTML = `
    <div class="qv__media">
      ${c.images.map((f, n) => `<img src="${img(f)}" alt="${esc(p.title)} ${n ? 'costas' : 'frente'}" class="${n === QV.i ? 'is-active' : ''}">`).join('')}
      <button class="ibtn qv__nav qv__nav--prev" type="button" data-qv-step="-1" aria-label="Foto anterior">${ICON.prev}</button>
      <button class="ibtn qv__nav qv__nav--next" type="button" data-qv-step="1" aria-label="Próxima foto">${ICON.next}</button>
      <button class="qv__flip" type="button" data-qv-step="1">${ICON.flip}${QV.i ? 'Frente' : 'Costas'} · virar a peça</button>
      <div class="qv__dots">${c.images.map((_, n) => `<i class="${n === QV.i ? 'is-active' : ''}"></i>`).join('')}</div>
    </div>
    <div class="qv__body">
      <button class="ibtn qv__close" type="button" data-qv-close aria-label="Fechar">${ICON.close}</button>
      <h2 class="qv__title">${p.title}</h2>
      <p class="qv__sub">${c.name} · Linha ${p.line}</p>
      <div class="price-block"><div class="price">${p.compare ? `<s>${brl(p.compare)}</s>` : ''}${brl(p.price)}</div>
        <div class="installments">ou ${INSTALLMENTS}x de ${brl(p.price / INSTALLMENTS)} sem juros</div><div class="pix">${brl(p.price * (1 - PIX_OFF / 100))} no Pix</div></div>
      <div class="option"><div class="option__label"><span>Cor <span style="font-weight:400">${c.name}</span></span></div>
        <div class="colors">${p.colors.map((x) => `<button type="button" class="color-dot${x.slug === c.slug ? ' is-active' : ''}" style="background:${x.hex}" data-qv-color="${x.slug}" aria-label="${x.name}" title="${x.name}"></button>`).join('')}</div></div>
      <div class="option"><div class="option__label"><span>Tamanho ${QV.size ? `<span style="font-weight:400">${QV.size}</span>` : ''}</span>${p.sizes.length > 1 ? '<a href="produto.html?p=' + p.handle + '#medidas">Guia de medidas</a>' : ''}</div>
        <div class="sizes">${p.sizes.map((s) => `<button type="button" class="sz${stockClass(p, s)}${QV.size === s ? ' is-active' : ''}" data-qv-size="${s}">${s}</button>`).join('')}</div>
        <div class="legend"><span><i></i>poucas unidades</span><span><s>XX</s>esgotado: avise-me</span></div></div>
      <button class="btn" type="button" data-qv-add ${QV.size ? '' : 'disabled'}>${QV.size ? `Adicionar à sacola · ${brl(p.price)}` : 'Escolha o tamanho'}</button>
      <div class="perks"><div>${ICON.truck}Frete grátis acima de R$ 299</div><div>${ICON.swap}Não serviu? A 1ª troca é por nossa conta.</div>${KIT_TYPES.includes(p.type) ? `<div>${ICON.pix}Leve 3 ou mais por R$ 99,90 cada</div>` : ''}</div>
      <a class="qv__more" href="produto.html?p=${p.handle}&cor=${c.slug}">Ver detalhes do produto</a>
    </div>`;
}

/* ---------- busca ---------- */
function openSearch() {
  closeMenu();
  document.body.classList.add('search-open');
  const input = $('.search-ov input'); renderSearch(input.value); setTimeout(() => input.focus(), 60);
}
function closeSearch() { document.body.classList.remove('search-open'); }
function searchProducts(q) {
  const terms = norm(q).split(/\s+/).filter(Boolean);
  if (!terms.length) return [];
  return PRODUCTS.filter((p) => {
    const hay = norm([p.title, p.type, p.line, p.desc, ...p.colors.map((c) => c.name)].join(' '));
    return terms.every((t) => hay.includes(t) || (t.length > 3 && t.endsWith('s') && hay.includes(t.slice(0, -1))));
  });
}
function renderSearch(q) {
  const side = $('.search-ov__side'), res = $('.search-ov__results'); if (!side) return;
  if (!q.trim()) {
    side.innerHTML = `<h4>Mais buscados</h4><div class="search-ov__chips">${['Camiseta', 'Oversized', 'Regata', 'Bermuda', 'Boné', 'Chaveiro', 'Onda', 'Coordenadas'].map((t) => `<button class="chip" type="button" data-search-term="${t}">${t}</button>`).join('')}</div>
      <h4>Categorias</h4><ul>${TYPES.map((t) => `<li><a href="colecao.html?tipo=${encodeURIComponent(t)}">${t} <span class="muted">${countType(t)}</span></a></li>`).join('')}</ul>`;
    const best = PRODUCTS.filter((p) => /vendid|novo/i.test(p.badge || '')).slice(0, 10);
    res.innerHTML = `<div class="search-ov__head">Em alta agora</div><div class="grid">${best.map((p) => card(p)).join('')}</div>`;
  } else {
    const list = searchProducts(q);
    const t = norm(q).trim().split(/\s+/)[0];
    const hl = (s) => { const i = norm(s).indexOf(t); return `<span>${i < 0 ? s : `${s.slice(0, i)}<mark>${s.slice(i, i + t.length)}</mark>${s.slice(i + t.length)}`}</span>`; };
    const lines = {}; list.forEach((p) => (lines[p.line] = (lines[p.line] || 0) + 1));
    side.innerHTML = list.length ? `<h4>Sugestões</h4><ul>${list.slice(0, 6).map((p) => `<li><a href="produto.html?p=${p.handle}">${hl(p.title)}</a></li>`).join('')}</ul>
      <h4>Nas linhas</h4><ul>${Object.entries(lines).map(([l, n]) => `<li><a href="colecao.html?linha=${l}&q=${encodeURIComponent(q)}">${l} <span class="muted">${n}</span></a></li>`).join('')}</ul>
      <a class="btn btn--block" href="colecao.html?q=${encodeURIComponent(q)}">Ver as ${list.length} peças</a>` : '';
    res.innerHTML = list.length
      ? `<div class="search-ov__head">${list.length} ${list.length === 1 ? 'peça' : 'peças'} para “${esc(q)}”</div><div class="grid">${list.slice(0, 15).map((p) => card(p)).join('')}</div>`
      : `<p class="empty-search">Nada encontrado para “${esc(q)}”. Tente “camiseta”, “boné” ou “onda”.</p>`;
  }
  $$('.reveal', res).forEach((el) => el.classList.add('is-in'));
}

/* ---------- eventos globais ---------- */
document.addEventListener('click', (e) => {
  const t = e.target;
  // menu mobile em tela cheia
  if (t.closest('.menu-toggle')) { openMenu(); return; }
  if (t.closest('[data-close-mnav]')) { closeMenu(); return; }
  if (t.closest('.mnav a')) closeMenu();
  // sacola / filtros: clique fora fecha
  if (document.body.matches('.drawer-open, .filters-open') && !t.closest('.drawer, .panel, [data-open-cart], [data-open-filters]')) {
    closeCart();
    if (!t.closest('button, a')) return;
  }
  if (t.closest('[data-open-cart]')) { e.preventDefault(); openCart(); return; }
  if (t.closest('[data-close-cart]')) { closeCart(); return; }
  if (t.closest('[data-open-search]')) { openSearch(); return; }
  if (t.closest('[data-close-search]')) { closeSearch(); return; }
  const term = t.closest('[data-search-term]');
  if (term) { const i = $('.search-ov input'); i.value = term.dataset.searchTerm; renderSearch(i.value); i.focus(); return; }

  const cardEl = t.closest('.card');
  if (t.closest('[data-flip]') && cardEl) { cardEl.classList.toggle('is-flipped'); return; }
  if (t.closest('[data-plus]') && cardEl) { cardEl.classList.toggle('qa-open'); return; }
  const sw = t.closest('[data-swatch]'); if (sw && cardEl) { setCardColor(cardEl, sw.dataset.swatch); return; }
  const qvBtn = t.closest('[data-qv]');
  if (qvBtn) { closeSearch(); openQuickView(qvBtn.dataset.qv, cardEl?.dataset.color); return; }
  const quick = t.closest('[data-quick]');
  if (quick) {
    const p = byHandle(quick.dataset.quick); const color = cardEl?.dataset.color || p.colors[0].slug;
    Cart.add(p.handle, color, quick.dataset.size); closeSearch(); toast(`Adicionado: ${p.title} (${quick.dataset.size})`); openCart(); return;
  }
  // visualização rápida
  const qv = t.closest('.qv');
  if (qv) {
    if (t === qv) { qv.close(); return; } // clique no fundo escuro
    if (t.closest('[data-qv-close]')) { qv.close(); return; }
    const st = t.closest('[data-qv-step]'); if (st) { QV.i = (QV.i + 1) % 2; renderQuickView(); return; }
    const qc = t.closest('[data-qv-color]'); if (qc) { QV.color = qc.dataset.qvColor; renderQuickView(); return; }
    const qs = t.closest('[data-qv-size]');
    if (qs) { if (QV.p.stock[qs.dataset.qvSize] === 'out') { toast('Esgotado — avisaremos quando voltar'); return; } QV.size = qs.dataset.qvSize; renderQuickView(); return; }
    if (t.closest('[data-qv-add]') && QV.size) { Cart.add(QV.p.handle, QV.color, QV.size); qv.close(); toast('Adicionado à sacola'); openCart(); return; }
  }
  const qbtn = t.closest('.qty [data-q]'); if (qbtn) { const i = +qbtn.dataset.q; Cart.set(i, Cart.items[i].qty + +qbtn.dataset.d); return; }
  const rm = t.closest('[data-rm]'); if (rm) Cart.set(+rm.dataset.rm, 0);
});
document.addEventListener('input', (e) => { if (e.target.matches('.search-ov input')) renderSearch(e.target.value); });
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { closeCart(); closeSearch(); closeMenu(); }
  if (e.key === 'Enter' && e.target.matches('.search-ov input') && e.target.value.trim()) location.href = `colecao.html?q=${encodeURIComponent(e.target.value.trim())}`;
  if (e.key === '/' && !e.target.matches('input, textarea')) { e.preventDefault(); openSearch(); }
});

/* ---------- páginas ---------- */
function initHero() {
  const slides = $$('.hero__slide'); if (slides.length < 2) return;
  const dots = $('.hero__dots');
  dots.innerHTML = slides.map((_, i) => `<button class="hero__dot${i ? '' : ' is-active'}" aria-label="Slide ${i + 1}"></button>`).join('');
  let i = 0; const go = (n) => {
    slides[i].classList.remove('is-active'); dots.children[i].classList.remove('is-active');
    i = (n + slides.length) % slides.length; slides[i].classList.add('is-active'); dots.children[i].classList.add('is-active');
  };
  let timer = setInterval(() => go(i + 1), 6000);
  [...dots.children].forEach((d, n) => d.addEventListener('click', () => { clearInterval(timer); go(n); timer = setInterval(() => go(i + 1), 6000); }));
}

function initRails() {
  $$('[data-rail-slot]').forEach((slot) => {
    const kind = slot.dataset.railSlot;
    let items = PRODUCTS, opts = {};
    if (kind === 'novos') { items = PRODUCTS.filter((p) => KIT_TYPES.includes(p.type)).sort((a, b) => (b.badge === 'Novo') - (a.badge === 'Novo')).slice(0, 14); opts = { eyebrow: 'Verão 26 · recém-chegados', title: 'Últimos<br>lançamentos.', link: 'colecao.html' }; }
    if (kind === 'praia') { items = PRODUCTS.filter((p) => ['Bermudas', 'Bonés', 'Acessórios'].includes(p.type)); opts = { eyebrow: 'Bermudas, bonés e acessórios', title: 'Pronto pra<br>areia.', link: 'colecao.html?tipo=Bermudas', tone: 'section--sep' }; }
    slot.outerHTML = railSection({ ...opts, items });
  });
  const kitRail = $('[data-kit-rail]');
  if (kitRail) kitRail.innerHTML = PRODUCTS.filter((p) => KIT_TYPES.includes(p.type)).slice(0, 12).map((p) => card(p)).join('');
  $$('[data-rail-sec]').forEach(initRail);
}

function initCollection() {
  const root = $('[data-collection]'); if (!root) return;
  const params = new URLSearchParams(location.search);
  const tipo = params.get('tipo'), linha = params.get('linha'), q = params.get('q') || '';
  const base = (q ? searchProducts(q) : PRODUCTS).filter((p) => !linha || p.line === linha);
  const title = q ? `Busca: “${esc(q)}”` : tipo || (linha ? `Linha ${linha}` : 'Shop');
  document.title = `${q ? 'Busca' : tipo || linha || 'Shop'} | Litoral Everywhere`;
  $('[data-col-title]').innerHTML = `${title}<sup>${base.filter((p) => !tipo || p.type === tipo).length} peças</sup>`;
  $('[data-col-crumb]').textContent = q ? 'Busca' : tipo || linha || 'Shop';
  const keep = (k, v) => { const u = new URLSearchParams(); if (q) u.set('q', q); if (linha) u.set('linha', linha); if (v) u.set(k, v); return 'colecao.html' + (u.toString() ? '?' + u : ''); };
  $('[data-chips]').innerHTML = `<a class="chip${!tipo ? ' is-active' : ''}" href="${keep('tipo', '')}">Tudo <span>${base.length}</span></a>` +
    TYPES.map((t) => [t, base.filter((p) => p.type === t).length]).filter(([, n]) => n).map(([t, n]) => `<a class="chip${tipo === t ? ' is-active' : ''}" href="${keep('tipo', t)}">${t} <span>${n}</span></a>`).join('');
  const scoped = base.filter((p) => !tipo || p.type === tipo);
  const sizes = [...new Set(scoped.flatMap((p) => p.sizes))];
  $('[data-my-size]').innerHTML = sizes.map((s) => `<button class="sz" type="button" data-my="${s}">${s}</button>`).join('');
  const colors = [...new Map(scoped.flatMap((p) => p.colors).map((c) => [c.slug, c])).values()];
  $('[data-f-colors]').innerHTML = colors.map((c) => `<label><input type="checkbox" name="cor" value="${c.slug}"><i class="swatch" style="background:${c.hex}"></i>${c.name}<span>${scoped.filter((p) => p.colors.some((x) => x.slug === c.slug)).length}</span></label>`).join('');
  const lines = [...new Set(scoped.map((p) => p.line))];
  $('[data-f-lines]').innerHTML = lines.map((l) => `<label><input type="checkbox" name="linha" value="${l}">${l}<span>${scoped.filter((p) => p.line === l).length}</span></label>`).join('');
  let mySize = null;
  const grid = $('.grid', root);
  const draw = () => {
    const cs = $$('input[name=cor]:checked', root).map((i) => i.value);
    const ls = $$('input[name=linha]:checked', root).map((i) => i.value);
    const price = $('input[name=preco]:checked', root)?.value;
    const list = scoped.filter((p) => (!ls.length || ls.includes(p.line)) && (!cs.length || p.colors.some((c) => cs.includes(c.slug))))
      .filter((p) => !mySize || (p.sizes.includes(mySize) && p.stock[mySize] !== 'out'))
      .filter((p) => !price || (price === 'a' ? p.price < 100 : price === 'b' ? p.price >= 100 && p.price < 140 : p.price >= 140));
    const sort = $('input[name=ordem]:checked', root)?.value;
    if (sort === 'asc') list.sort((a, b) => a.price - b.price);
    if (sort === 'desc') list.sort((a, b) => b.price - a.price);
    if (sort === 'az') list.sort((a, b) => a.title.localeCompare(b.title));
    grid.innerHTML = list.map((p) => card(p, cs.length ? p.colors.find((c) => cs.includes(c.slug))?.slug : undefined)).join('') || '<p class="empty">Nenhum produto encontrado com esses filtros.</p>';
    $$('[data-count]').forEach((el) => (el.textContent = `${list.length} ${list.length === 1 ? 'peça' : 'peças'}`));
    const n = cs.length + ls.length + (price ? 1 : 0) + (sort ? 1 : 0);
    $('[data-f-n]').textContent = n ? `(${n})` : '';
    observe();
  };
  root.addEventListener('change', draw);
  root.addEventListener('click', (e) => {
    const my = e.target.closest('[data-my]');
    if (my) { mySize = mySize === my.dataset.my ? null : my.dataset.my; $$('[data-my]').forEach((b) => b.classList.toggle('is-active', b.dataset.my === mySize)); draw(); }
    if (e.target.closest('[data-open-filters]')) document.body.classList.add('filters-open');
    if (e.target.closest('[data-close-filters]')) closeCart();
    if (e.target.closest('[data-clear-filters]')) { $$('.panel input', root).forEach((i) => (i.checked = false)); draw(); }
  });
  draw();
}

function initCollectionsList() {
  const g = $('[data-collections]'); if (!g) return;
  const tiles = [['Ver tudo', 'colecao.html', PRODUCTS.length, null],
    ...TYPES.map((t) => [t, `colecao.html?tipo=${encodeURIComponent(t)}`, countType(t), (p) => p.type === t]),
    ...LINES.map((l) => [`Linha ${l}`, `colecao.html?linha=${l}`, PRODUCTS.filter((p) => p.line === l).length, (p) => p.line === l])];
  g.innerHTML = tiles.map(([name, href, n, f]) => `<a class="ctile reveal" href="${href}"><div class="ctile__media"><img src="${f ? firstImg(f) : 'img/banner-surf-mobile.jpg'}" alt="" loading="lazy"></div><strong>${name}</strong><span>${n} ${n === 1 ? 'peça' : 'peças'}</span></a>`).join('');
}

function initProduct() {
  const root = $('[data-product]'); if (!root) return;
  const params = new URLSearchParams(location.search);
  const p = byHandle(params.get('p')) || PRODUCTS[0];
  let color = colorOf(p, params.get('cor')).slug, size = p.sizes.length === 1 ? p.sizes[0] : null;
  document.title = `${p.title} | Litoral Everywhere`;
  $('[data-crumb]', root).innerHTML = `<a href="colecao.html?tipo=${encodeURIComponent(p.type)}">${p.type}</a> / ${p.title}`;
  $('.pdp__title', root).textContent = p.title;
  $('[data-type]', root).textContent = `${p.type} · Linha ${p.line}`;
  $('.pdp__price', root).innerHTML = (p.compare ? `<s style="font-size:16px;color:var(--muted);font-weight:400">${brl(p.compare)}</s> ` : '') + brl(p.price);
  $('[data-inst]', root).textContent = `ou ${INSTALLMENTS}x de ${brl(p.price / INSTALLMENTS)} sem juros`;
  $('[data-pix]', root).textContent = `${brl(p.price * (1 - PIX_OFF / 100))} no Pix (${PIX_OFF}% off)`;
  $('[data-desc]', root).textContent = p.desc;
  const draw = () => {
    const c = colorOf(p, color);
    $('.pdp__gallery', root).innerHTML = c.images.map((f, n) => `<img src="${img(f)}" alt="${esc(p.title)} ${c.name} — ${n ? 'costas' : 'frente'}">`).join('');
    $('[data-color-name]', root).textContent = c.name;
    $('.colors', root).innerHTML = p.colors.map((x) => `<button type="button" class="color-dot${x.slug === color ? ' is-active' : ''}" style="background:${x.hex}" data-c="${x.slug}" title="${x.name}" aria-label="${x.name}"></button>`).join('');
    $('.sizes', root).innerHTML = p.sizes.map((s) => `<button type="button" class="sz${stockClass(p, s)}${size === s ? ' is-active' : ''}" data-s="${s}">${s}</button>`).join('');
    $('[data-size-name]', root).textContent = size || '—';
    const add = $('[data-add]', root); add.disabled = !size; add.textContent = size ? 'Adicionar à sacola' : 'Escolha o tamanho';
    history.replaceState({}, '', `produto.html?p=${p.handle}&cor=${color}`);
  };
  root.addEventListener('click', (e) => {
    const c = e.target.closest('[data-c]'); if (c) { color = c.dataset.c; draw(); }
    const s = e.target.closest('[data-s]');
    if (s) { if (p.stock[s.dataset.s] === 'out') { toast('Esgotado — avisaremos quando voltar'); return; } size = s.dataset.s; draw(); }
  });
  const qty = $('.buy input', root);
  $$('.buy .qty button', root).forEach((b) => b.addEventListener('click', () => (qty.value = Math.max(1, +qty.value + +b.dataset.step))));
  $('[data-add]', root).addEventListener('click', () => { if (!size) return; Cart.add(p.handle, color, size, +qty.value); toast('Adicionado à sacola'); openCart(); });
  draw();
  const others = PRODUCTS.filter((x) => x !== p);
  $('[data-related]').outerHTML = railSection({ eyebrow: 'Você também vai curtir', title: 'Combina<br>com.', items: others.filter((x) => x.line === p.line).concat(others.filter((x) => x.line !== p.line)).slice(0, 10) });
  initRail($$('[data-rail-sec]').pop());
}

/* aparecer ao rolar */
let io;
function observe() {
  io ??= new IntersectionObserver((es) => es.forEach((e) => e.isIntersecting && (e.target.classList.add('is-in'), io.unobserve(e.target))), { rootMargin: '0px 0px -40px' });
  $$('.reveal:not(.is-in)').forEach((el) => io.observe(el));
}

renderChrome();
initHero();
initRails();
initCollection();
initCollectionsList();
initProduct();
renderCart();
observe();
