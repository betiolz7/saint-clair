// Número do WhatsApp da loja (DDI + DDD + número, só dígitos) — (16) 99751-6125
const WHATSAPP = '5516997516125';

const $ = (sel, root = document) => root.querySelector(sel);
const $$ = (sel, root = document) => [...root.querySelectorAll(sel)];

const esc = s => String(s ?? '').replace(/[&<>"']/g, c => (
  { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]
));
// "Calçados" → "calcados" (usado nas URLs dos filtros)
const slug = s => String(s).normalize('NFD').replace(/[̀-ͯ]/g, '')
  .toLowerCase().trim().replace(/\s+/g, '-');
const formatPreco = p => p == null ? '' :
  p.toLocaleString('pt-BR', { style: 'currency', currency: 'BRL' });

// ---------- Ajudantes de produto ----------
// Uma foto pode ser 'caminho.jpg' ou { src: 'caminho.jpg', foco: '80% center' }
// (foco = qual parte da foto aparece quando ela é cortada)
const foto = f => typeof f === 'string' ? { src: f, foco: '' } : f;
const imgAttrs = f => `src="${esc(foto(f).src)}"${foto(f).foco ? ` style="object-position:${esc(foto(f).foco)}"` : ''}`;
const coresDe = p => p.cores?.length ? p.cores : [{ nome: '', hex: '', fotos: [p.img].filter(Boolean) }];
const indiceCor = (p, corSlug) => Math.max(0, coresDe(p).findIndex(c => slug(c.nome) === corSlug));
const altFoto = (p, cor, i) => `${p.marca} ${p.nome}${cor.nome ? ` — ${cor.nome}` : ''}${i ? ` (foto ${i + 1})` : ''}`;
const linkProduto = (p, cor) => `produto.html?id=${encodeURIComponent(p.id)}` +
  (cor && coresDe(p).length > 1 ? `&cor=${slug(cor.nome)}` : '');

// ---------- WhatsApp ----------
// data-whats="Nome da peça" já preenche a mensagem
function whatsUrl(peca) {
  const msg = peca
    ? `Olá, Saint Clair! Gostaria de saber mais sobre: ${peca}.`
    : 'Olá, Saint Clair!';
  return `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(msg)}`;
}
function bindWhats(root = document) {
  const els = root.matches?.('[data-whats]') ? [root] : $$('[data-whats]', root);
  els.forEach(a => {
    a.href = whatsUrl(a.dataset.whats);
    a.target = '_blank';
    a.rel = 'noopener';
  });
}

// ---------- Fade suave nas fotos ----------
// ---------- Fotos em fundo branco ----------
// Fotos de produto com fundo branco (packshot) aparecem inteiras, centralizadas
// e com respiro na moldura branca. Fotos com cenário continuam preenchendo o card.
// A detecção é automática: olha a borda da foto e vê se ela é quase toda branca.
const FOTOS_PRODUTO = '.product__img img, .gallery__slide img, .thumb img';
const cachePackshot = new Map();

// Devolve a cor do fundo (ex.: 'rgb(240,240,240)') se for foto de estúdio, ou '' se não for.
// O fundo pode ser branco ou cinza bem claro; a moldura assume a mesma cor da foto.
function ehPackshot(img) {
  if (cachePackshot.has(img.src)) return cachePackshot.get(img.src);
  let res = '';
  try {
    const n = 32;
    const c = document.createElement('canvas');
    c.width = c.height = n;
    const ctx = c.getContext('2d', { willReadFrequently: true });
    ctx.drawImage(img, 0, 0, n, n);
    const px = ctx.getImageData(0, 0, n, n).data;
    let total = 0, claros = 0, soma = [0, 0, 0];
    for (let y = 0; y < n; y++) {
      for (let x = 0; x < n; x++) {
        // só as bordas de cima e dos lados (embaixo costuma ter a sombra da peça)
        if ((x > 0 && x < n - 1 && y > 0) || y > n - 3) continue;
        const i = (y * n + x) * 4;
        const r = px[i], g = px[i + 1], b = px[i + 2];
        total++;
        if (Math.min(r, g, b) > 220 && Math.max(r, g, b) - Math.min(r, g, b) < 18) {
          claros++; soma[0] += r; soma[1] += g; soma[2] += b;
        }
      }
    }
    if (claros / total > 0.8) res = `rgb(${soma.map(v => Math.round(v / claros)).join(',')})`;
  } catch { /* imagem de outro domínio: deixa como está */ }
  cachePackshot.set(img.src, res);
  return res;
}

function marcarPackshots(root = document) {
  $$(FOTOS_PRODUTO, root).forEach(img => {
    const aplicar = () => {
      if (!img.naturalWidth) return;
      const fundo = ehPackshot(img);
      img.classList.toggle('is-packshot', !!fundo);
      img.style.backgroundColor = fundo;
    };
    if (img.complete) aplicar();
    else img.addEventListener('load', aplicar, { once: true });
  });
}

function fadeImages(root = document) {
  marcarPackshots(root);
  $$('img', root).forEach(img => {
    if (img.complete || img.closest('.header, .footer')) return;
    img.classList.add('fade');
    const show = () => img.classList.add('is-loaded');
    img.addEventListener('load', show, { once: true });
    img.addEventListener('error', show, { once: true });
  });
}

// ---------- Menu (celular) ----------
function initMenu() {
  const btn = $('.header__menu');
  if (!btn) return;
  const set = open => {
    document.body.classList.toggle('menu-open', open);
    btn.setAttribute('aria-expanded', String(open));
    btn.setAttribute('aria-label', open ? 'Fechar menu' : 'Abrir menu');
  };
  btn.addEventListener('click', () => set(!document.body.classList.contains('menu-open')));
  // delegado: continua funcionando quando o menu é trocado na navegação suave
  $('#menu')?.addEventListener('click', e => { if (e.target.closest('a')) set(false); });
  addEventListener('sc:navegou', () => set(false));
  document.addEventListener('keydown', e => { if (e.key === 'Escape') set(false); });
}

// ---------- Cabeçalho: transparente sobre a foto, sólido ao rolar ----------
function initHeader() {
  const header = $('.header');
  if (!header) return;
  const atualiza = () => header.classList.toggle('is-solid', scrollY > 40);
  addEventListener('scroll', atualiza, { passive: true });
  addEventListener('sc:navegou', atualiza);
  atualiza();
}

// ---------- Cards de produto ----------
// corSlug: mostra a foto daquela cor (usado quando o catálogo filtra por cor)
function cardHTML(p, corSlug = '') {
  const cores = coresDe(p);
  const cor = cores[indiceCor(p, corSlug)];
  const [f1, f2] = cor.fotos;
  return `
    <a class="product${p.esgotado ? ' is-soldout' : ''}${f2 ? ' has-alt' : ''}" href="${linkProduto(p, cor)}">
      <div class="product__img">
        <img ${imgAttrs(f1)} alt="${esc(altFoto(p, cor, 0))}" loading="lazy">
        ${f2 ? `<img class="product__alt" ${imgAttrs(f2)} alt="" loading="lazy">` : ''}
        ${p.esgotado ? '<span class="product__tag">Esgotado</span>' : ''}
      </div>
      <p class="product__brand">${esc(p.marca)}</p>
      <p class="product__name">${esc(p.nome)}</p>
      ${p.preco != null ? `<p class="product__price">${formatPreco(p.preco)}</p>` : ''}
      ${cores.length > 1 ? `
        <p class="product__colors" aria-label="${cores.length} cores">
          ${cores.slice(0, 5).map(c => `<span class="dot" style="--c:${esc(c.hex)}" title="${esc(c.nome)}"></span>`).join('')}
          <span>${cores.length} cores</span>
        </p>` : ''}
    </a>`;
}
function renderGrid(el, lista, corSlug = '') {
  el.innerHTML = lista.map(p => cardHTML(p, corSlug)).join('');
  fadeImages(el);
}

// ---------- Página inicial: novidades ----------
function initNovidades() {
  const el = $('[data-novidades]');
  if (!el) return;
  renderGrid(el, PRODUTOS.filter(p => p.novo).slice(0, 8));
}

// ---------- Catálogo (produtos.html) ----------
function initCatalogo() {
  const grid = $('[data-catalogo]');
  if (!grid) return;

  const params = new URLSearchParams(location.search);
  const state = {
    categoria: params.get('categoria') || '',
    marca: params.get('marca') || '',
    cor: params.get('cor') || '',
    colecao: params.get('colecao') || '',
    ordem: params.get('ordem') || '',
  };

  const todasCategorias = [...CATEGORIAS, ...PRODUTOS.map(p => p.categoria)]
    .filter((c, i, arr) => arr.indexOf(c) === i);
  // nos botões: categorias com peças + a que veio no link (mesmo vazia)
  const categorias = todasCategorias.filter(c =>
    PRODUTOS.some(p => p.categoria === c) || slug(c) === state.categoria);
  const marcas = [...new Set(PRODUTOS.map(p => p.marca))].sort((a, b) => a.localeCompare(b, 'pt-BR'));
  const cores = [...new Map(PRODUTOS.flatMap(coresDe).filter(c => c.nome)
    .map(c => [slug(c.nome), c])).values()].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));

  // Botões de categoria
  const chips = $('[data-filtro-categoria]');
  chips.innerHTML = [['', 'Todos'], ...categorias.map(c => [slug(c), c])]
    .map(([v, label]) => `<button type="button" class="chip" data-value="${v}">${esc(label)}</button>`)
    .join('');
  chips.addEventListener('click', e => {
    const b = e.target.closest('.chip');
    if (!b) return;
    state.categoria = b.dataset.value;
    update();
  });

  // Selects
  const fill = (el, vazio, itens) => {
    if (!el) return;
    el.innerHTML = `<option value="">${vazio}</option>` +
      itens.map(([v, label]) => `<option value="${esc(v)}">${esc(label)}</option>`).join('');
  };
  const selMarca = $('[data-filtro-marca]');
  const selCor = $('[data-filtro-cor]');
  const selColecao = $('[data-filtro-colecao]');
  const selOrdem = $('[data-filtro-ordem]');
  fill(selMarca, 'Todas as marcas', marcas.map(m => [slug(m), m]));
  fill(selCor, 'Todas as cores', cores.map(c => [slug(c.nome), c.nome]));
  fill(selColecao, 'Todas as coleções', Object.entries(COLECOES));

  [[selMarca, 'marca'], [selCor, 'cor'], [selColecao, 'colecao'], [selOrdem, 'ordem']].forEach(([el, k]) =>
    el?.addEventListener('change', () => { state[k] = el.value; update(); }));

  $('[data-limpar]')?.addEventListener('click', () => {
    Object.keys(state).forEach(k => { state[k] = ''; });
    update();
  });

  const titulo = $('[data-catalogo-titulo]');
  const kicker = $('[data-catalogo-kicker]');
  const total = $('[data-catalogo-total]');
  const vazio = $('[data-catalogo-vazio]');

  function update() {
    let lista = PRODUTOS.filter(p =>
      (!state.categoria || slug(p.categoria) === state.categoria) &&
      (!state.marca || slug(p.marca) === state.marca) &&
      (!state.cor || coresDe(p).some(c => slug(c.nome) === state.cor)) &&
      (!state.colecao || p.colecao === state.colecao)
    );
    if (state.ordem === 'az') lista = [...lista].sort((a, b) => a.nome.localeCompare(b.nome, 'pt-BR'));
    if (state.ordem === 'marca') lista = [...lista].sort((a, b) => a.marca.localeCompare(b.marca, 'pt-BR'));

    renderGrid(grid, lista, state.cor);

    // Controles refletem o estado
    $$('.chip', chips).forEach(b => b.setAttribute('aria-pressed', String(b.dataset.value === state.categoria)));
    if (selMarca) selMarca.value = state.marca;
    if (selCor) selCor.value = state.cor;
    if (selColecao) selColecao.value = state.colecao;
    if (selOrdem) selOrdem.value = state.ordem;

    // Título
    const cat = categorias.find(c => slug(c) === state.categoria);
    const marca = marcas.find(m => slug(m) === state.marca);
    const col = COLECOES[state.colecao];
    titulo.textContent = col || cat || marca || 'Todos os produtos';
    kicker.textContent = col ? 'Coleção' : 'Loja';
    document.title = `${titulo.textContent} — Saint Clair`;
    total.textContent = `${lista.length} ${lista.length === 1 ? 'peça' : 'peças'}`;
    vazio.hidden = lista.length > 0;

    // URL compartilhável
    const q = new URLSearchParams(Object.entries(state).filter(([, v]) => v));
    history.replaceState(history.state, '', q.toString() ? `?${q}` : location.pathname);
  }

  update();
}

// ---------- Página da peça (produto.html?id=...&cor=...) ----------
function initProduto() {
  const el = $('[data-produto]');
  if (!el) return;

  const params = new URLSearchParams(location.search);
  const p = PRODUTOS.find(x => x.id === params.get('id'));

  if (!p) {
    el.innerHTML = `
      <div class="notfound">
        <p class="kicker">Peça não encontrada</p>
        <h1>Essa peça não está mais aqui.</h1>
        <p>Ela pode ter sido vendida ou retirada do catálogo.</p>
        <a href="produtos.html" class="btn">Ver todos os produtos</a>
      </div>`;
    return;
  }

  const cores = coresDe(p);
  let corAtual = indiceCor(p, params.get('cor'));
  let tamanho = '';
  const pecaNome = `${p.marca} ${p.nome}`;
  document.title = `${pecaNome} — Saint Clair`;

  el.innerHTML = `
    <nav class="crumbs" aria-label="Você está em">
      <a href="produtos.html">Produtos</a><span>/</span>
      <a href="produtos.html?categoria=${slug(p.categoria)}">${esc(p.categoria)}</a><span>/</span>
      <span aria-current="page">${esc(p.nome)}</span>
    </nav>
    <div class="pdp">
      <div class="gallery" data-galeria></div>
      <div class="pdp__info">
        <a class="pdp__brand" href="produtos.html?marca=${slug(p.marca)}">${esc(p.marca)}</a>
        <h1 class="pdp__name">${esc(p.nome)}</h1>
        <p class="pdp__price">${p.preco != null ? formatPreco(p.preco) : 'Valor sob consulta'}</p>

        ${cores[0].nome ? `
          <fieldset class="opts">
            <legend>Cor: <span data-cor-nome></span></legend>
            ${cores.length > 1 ? `
              <div class="swatches">
                ${cores.map((c, i) => `
                  <button type="button" class="swatch" data-cor="${i}" aria-pressed="false" aria-label="${esc(c.nome)}" title="${esc(c.nome)}">
                    <span style="--c:${esc(c.hex)}"></span>
                  </button>`).join('')}
              </div>` : ''}
          </fieldset>` : ''}

        ${p.tamanhos?.length ? `
          <fieldset class="opts">
            <legend>Tamanho</legend>
            <div class="sizes__list">
              ${p.tamanhos.map(t => `<button type="button" class="size" aria-pressed="false">${esc(t)}</button>`).join('')}
            </div>
          </fieldset>` : ''}

        ${p.esgotado
          ? `<a href="#" class="btn btn--block btn--line" data-cta data-sufixo=" (avisar quando chegar)">Avise-me quando chegar</a>`
          : `<a href="#" class="btn btn--block" data-cta>Comprar pelo WhatsApp</a>`}
        <p class="pdp__note">Atendimento pessoal: confirmamos tamanho, disponibilidade e envio com você.</p>

        <div class="acc">
          <details open>
            <summary>Descrição</summary>
            <p>${esc(p.descricao)}</p>
          </details>
          <details>
            <summary>Envio e retirada</summary>
            <!-- EDITAR: política de envio -->
            <p>Retire na loja ou receba em casa. Prazo e frete são combinados pelo WhatsApp.</p>
          </details>
          <details>
            <summary>Trocas</summary>
            <!-- EDITAR: política de trocas -->
            <p>Consulte nossa política de trocas no <a href="atendimento.html#faq">atendimento</a>.</p>
          </details>
        </div>
      </div>
    </div>`;

  const galeria = $('[data-galeria]', el);
  const cta = $('[data-cta]', el);

  function atualizaCta() {
    const detalhes = [
      cores.length > 1 && `cor ${cores[corAtual].nome}`,
      tamanho && `tamanho ${tamanho}`,
    ].filter(Boolean).join(', ');
    cta.dataset.whats = pecaNome + (detalhes ? ` — ${detalhes}` : '') + (cta.dataset.sufixo || '');
    bindWhats(cta);
  }

  function renderGaleria() {
    const cor = cores[corAtual];
    const fotos = cor.fotos;
    galeria.innerHTML = `
      <div class="gallery__track" tabindex="0" aria-label="Fotos da peça">
        ${fotos.map((f, i) => `
          <div class="gallery__slide"><img ${imgAttrs(f)} alt="${esc(altFoto(p, cor, i))}" ${i ? 'loading="lazy"' : ''}></div>`).join('')}
      </div>
      ${fotos.length > 1 ? `
        <p class="gallery__count"><span data-n>1</span> / ${fotos.length}</p>
        <div class="gallery__thumbs">
          ${fotos.map((f, i) => `
            <button type="button" class="thumb" data-i="${i}" aria-label="Ver foto ${i + 1}" aria-current="${i === 0}">
              <img ${imgAttrs(f)} alt="" loading="lazy">
            </button>`).join('')}
        </div>` : ''}`;
    fadeImages(galeria);

    const track = $('.gallery__track', galeria);
    const marca = i => {
      $$('.thumb', galeria).forEach(t => t.setAttribute('aria-current', String(+t.dataset.i === i)));
      const n = $('[data-n]', galeria);
      if (n) n.textContent = i + 1;
    };
    $$('.thumb', galeria).forEach(t => t.addEventListener('click', () => {
      track.scrollTo({ left: track.clientWidth * +t.dataset.i, behavior: 'smooth' });
    }));
    let raf;
    track.addEventListener('scroll', () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => marca(Math.round(track.scrollLeft / track.clientWidth)));
    });
    track.addEventListener('keydown', e => {
      const d = e.key === 'ArrowRight' ? 1 : e.key === 'ArrowLeft' ? -1 : 0;
      if (d) track.scrollBy({ left: d * track.clientWidth, behavior: 'smooth' });
    });

    // Cor selecionada
    const nome = $('[data-cor-nome]', el);
    if (nome) nome.textContent = cor.nome;
    $$('.swatch', el).forEach(s => s.setAttribute('aria-pressed', String(+s.dataset.cor === corAtual)));
  }

  $$('.swatch', el).forEach(s => s.addEventListener('click', () => {
    corAtual = +s.dataset.cor;
    renderGaleria();
    atualizaCta();
    history.replaceState(history.state, '', linkProduto(p, cores[corAtual]));
  }));

  // Tamanho escolhido vai junto na mensagem do WhatsApp
  $$('.size', el).forEach(b => b.addEventListener('click', () => {
    const ativo = b.getAttribute('aria-pressed') === 'true';
    $$('.size', el).forEach(x => x.setAttribute('aria-pressed', 'false'));
    b.setAttribute('aria-pressed', String(!ativo));
    tamanho = ativo ? '' : b.textContent;
    atualizaCta();
  }));

  renderGaleria();
  atualizaCta();

  // Você também pode gostar
  const rel = $('[data-relacionados]');
  if (rel) {
    const outros = PRODUTOS.filter(x => x.id !== p.id);
    const lista = [
      ...outros.filter(x => x.categoria === p.categoria),
      ...outros.filter(x => x.categoria !== p.categoria && x.marca === p.marca),
      ...outros.filter(x => x.categoria !== p.categoria && x.marca !== p.marca),
    ].slice(0, 4);
    renderGrid($('.shop__grid', rel), lista);
    rel.hidden = lista.length === 0;
  }
}

// ---------- Navegação suave ----------
// Com a música ligada, os links internos trocam só o <main> da página
// (sem recarregar), para a música não parar. Desligada, navegação normal.
const navegacaoSuave = () => document.body.classList.contains('musica-on');
const chaveUrl = u => { const x = new URL(u, location.href); return x.pathname + x.search; };
let urlAtual = chaveUrl(location.href);
let navId = 0;

async function navegar(href, { push = true, y = 0 } = {}) {
  const id = ++navId;
  document.body.classList.add('navegando');
  try {
    const r = await fetch(href, { headers: { Accept: 'text/html' } });
    if (!r.ok) throw new Error(r.status);
    const doc = new DOMParser().parseFromString(await r.text(), 'text/html');
    if (id !== navId) return; // outro clique chegou antes
    const novoMain = doc.querySelector('main');
    if (!novoMain) throw new Error('sem <main>');

    if (push) {
      history.replaceState({ ...history.state, sc: true, y: scrollY }, '');
      history.pushState({ sc: true }, '', href);
    }
    urlAtual = chaveUrl(href);
    document.title = doc.title;
    const desc = doc.querySelector('meta[name="description"]');
    if (desc) $('meta[name="description"]')?.setAttribute('content', desc.content);
    $('main').replaceWith(document.adoptNode(novoMain));
    ['.header__nav', '#menu'].forEach(sel => {
      const novo = doc.querySelector(sel);
      if (novo && $(sel)) $(sel).innerHTML = novo.innerHTML;
    });
    document.body.classList.toggle('has-hero', doc.body.classList.contains('has-hero'));

    iniciarPagina();
    dispatchEvent(new Event('sc:navegou'));

    const hash = new URL(href, location.href).hash;
    const alvo = hash && document.getElementById(decodeURIComponent(hash.slice(1)));
    if (alvo) alvo.scrollIntoView();
    else scrollTo({ top: y, behavior: 'instant' });
  } catch {
    location.href = href; // qualquer problema: navegação normal
  } finally {
    if (id === navId) document.body.classList.remove('navegando');
  }
}

function initNavegacao() {
  history.replaceState({ ...history.state, sc: true }, '');

  document.addEventListener('click', e => {
    if (!navegacaoSuave() || e.defaultPrevented || e.button !== 0 ||
        e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return;
    const a = e.target.closest('a[href]');
    if (!a || a.target || a.hasAttribute('download') || a.hasAttribute('data-whats')) return;
    const url = new URL(a.href, location.href);
    if (url.origin !== location.origin || !/(\.html|\/)$/.test(url.pathname)) return;
    // âncora na própria página: o navegador cuida
    if (chaveUrl(url) === urlAtual && url.hash) return;
    e.preventDefault();
    navegar(url.href);
  });

  addEventListener('popstate', e => {
    if (!e.state?.sc || chaveUrl(location.href) === urlAtual) return;
    navegar(location.href, { push: false, y: e.state.y || 0 });
  });
}

// ---------- Início ----------
// ---------- Página inicial: vídeo e mapa ----------
function initVideo() {
  $$('.split__video video').forEach(v => {
    // respeita quem pediu menos movimento no sistema
    if (matchMedia('(prefers-reduced-motion: reduce)').matches) { v.removeAttribute('autoplay'); v.pause(); return; }
    v.muted = true;
    v.play().catch(() => {});
  });
}

function initMapa() {
  const sec = $('.visit');
  if (!sec) return;
  const end = (sec.dataset.endereco || '').trim();
  if (!end) { sec.hidden = true; return; }
  const q = encodeURIComponent(end);
  sec.hidden = false;
  const texto = $('[data-endereco-texto]', sec);
  if (!texto.textContent.trim()) texto.textContent = end;
  $('[data-como-chegar]', sec).href = `https://www.google.com/maps/dir/?api=1&destination=${q}`;
  $('iframe', sec).src = `https://www.google.com/maps?q=${q}&output=embed`;
}

function iniciarPagina() {
  initVideo();
  initMapa();
  initNovidades();
  initCatalogo();
  initProduto();
  bindWhats();
  fadeImages($('main') || document);
}

initMenu();
initHeader();
initNavegacao();
iniciarPagina();

const year = document.getElementById('year');
if (year) year.textContent = new Date().getFullYear();
