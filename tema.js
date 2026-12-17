/* Tema do site gabrielpereira.net.eu.org — modo escuro / cores.
   Carregado em todas as páginas com <script src="/tema.js" defer></script>.
   - Lê o tema salvo em localStorage ("gp-tema") e aplica ao carregar.
   - Injeta um botão de engrenagem (⚙️) na barra de navegação, depois de "Sobre".
   - O botão abre um painel com as opções de tema; a escolha aplica na hora
     e é salva em localStorage, valendo em todas as páginas.
   - O tema muda o fundo, o texto, a barra de navegação, os títulos, os links
     e os cartões do site. Páginas muito customizadas (player de Músicas,
     jogos) mantêm o estilo próprio dos seus conteúdos. */
(function () {
  'use strict';

  var KEY = 'gp-tema';

  var THEMES = {
    claro: {
      nome: 'Claro', bg: '#ffffff', text: '#111111', navbg: '#ffffff',
      navlink: '#0b2545', navborder: '#0b2545', navhover: '#e8eef5',
      heading: '#111111', link: '#0b2545', muted: '#555555',
      card: '#ffffff', cardborder: '#dfe4ea', accent: '#0b2545', scheme: 'light'
    },
    preto: {
      nome: 'Preto total', bg: '#000000', text: '#f5f5f5', navbg: '#0a0a0a',
      navlink: '#ffffff', navborder: '#2e2e2e', navhover: '#1c1c1c',
      heading: '#ffffff', link: '#8ab4ff', muted: '#b0b0b0',
      card: '#111111', cardborder: '#2e2e2e', accent: '#ffffff', scheme: 'dark'
    },
    'cinza-escuro': {
      nome: 'Cinza escuro', bg: '#1a1a1a', text: '#eeeeee', navbg: '#222222',
      navlink: '#ffffff', navborder: '#3d3d3d', navhover: '#2c2c2c',
      heading: '#ffffff', link: '#8ab4ff', muted: '#b5b5b5',
      card: '#242424', cardborder: '#3d3d3d', accent: '#e0e0e0', scheme: 'dark'
    },
    cinza: {
      nome: 'Cinza', bg: '#4a4a4a', text: '#f2f2f2', navbg: '#3d3d3d',
      navlink: '#ffffff', navborder: '#5c5c5c', navhover: '#525252',
      heading: '#ffffff', link: '#a8c8ff', muted: '#d0d0d0',
      card: '#555555', cardborder: '#666666', accent: '#ffffff', scheme: 'dark'
    },
    bege: {
      nome: 'Amarelo bege', bg: '#f5e6b8', text: '#3a2f14', navbg: '#f9eecb',
      navlink: '#5a4310', navborder: '#c9a94f', navhover: '#efe0a8',
      heading: '#3a2f14', link: '#7a5c00', muted: '#6b5d3a',
      card: '#fff3c4', cardborder: '#d9c27a', accent: '#7a5c00', scheme: 'light'
    },
    azul: {
      nome: 'Azul escuro', bg: '#0b2545', text: '#eaf1f8', navbg: '#0e2f57',
      navlink: '#ffffff', navborder: '#2a4a73', navhover: '#143a66',
      heading: '#ffffff', link: '#9cc3ff', muted: '#b9cbe0',
      card: '#123a66', cardborder: '#2a4a73', accent: '#ffffff', scheme: 'dark'
    },
    verde: {
      nome: 'Verde escuro', bg: '#14301c', text: '#e8f5e9', navbg: '#1a3d24',
      navlink: '#ffffff', navborder: '#2f5a3c', navhover: '#21492c',
      heading: '#ffffff', link: '#a5d6a7', muted: '#c8e6c9',
      card: '#1d4429', cardborder: '#2f5a3c', accent: '#ffffff', scheme: 'dark'
    },
    roxo: {
      nome: 'Roxo', bg: '#2a1a3a', text: '#f3e8ff', navbg: '#35224a',
      navlink: '#ffffff', navborder: '#4d3a66', navhover: '#402a58',
      heading: '#ffffff', link: '#d0a2ff', muted: '#d8c8ee',
      card: '#3a2a52', cardborder: '#4d3a66', accent: '#ffffff', scheme: 'dark'
    }
  };

  var ORDER = ['claro', 'preto', 'cinza-escuro', 'cinza', 'bege', 'azul', 'verde', 'roxo'];

  var CSS = [
    '/* Tema do site (injetado por tema.js): vale quando <html> tem data-tema */',
    'html[data-tema], html[data-tema] body { background: var(--gp-bg) !important; color: var(--gp-text) !important; }',
    'html[data-tema] nav, html[data-tema] .topbar { background: var(--gp-navbg) !important; border-bottom-color: var(--gp-navborder) !important; }',
    'html[data-tema] nav a, html[data-tema] .topbar a { color: var(--gp-navlink) !important; }',
    'html[data-tema] nav a:hover, html[data-tema] .topbar a:hover { background: var(--gp-navhover) !important; }',
    'html[data-tema] h1, html[data-tema] h2, html[data-tema] h3, html[data-tema] h4, html[data-tema] h5, html[data-tema] h6 { color: var(--gp-heading) !important; }',
    'html[data-tema] a { color: var(--gp-link) !important; }',
    'html[data-tema] .card { background: var(--gp-card) !important; border-color: var(--gp-cardborder) !important; color: var(--gp-text) !important; }',
    'html[data-tema] .card h3, html[data-tema] .card p { color: var(--gp-text) !important; }',
    'html[data-tema] select, html[data-tema] input, html[data-tema] textarea { background: var(--gp-card) !important; color: var(--gp-text) !important; border-color: var(--gp-cardborder) !important; }',
    '',
    '/* Botão da engrenagem na barra (herda o estilo dos links da barra) */',
    '.gp-tema-btn { cursor: pointer; }',
    '',
    '/* Painel de temas */',
    '.gp-tema-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 16px; }',
    '.gp-tema-overlay[hidden] { display: none; }',
    '.gp-tema-panel { background: var(--gp-card); color: var(--gp-text); border: 1px solid var(--gp-cardborder); border-radius: 14px; width: 100%; max-width: 360px; max-height: 85vh; overflow-y: auto; padding: 16px 16px 12px; box-shadow: 0 12px 40px rgba(0,0,0,0.4); font-family: "Segoe UI", Arial, sans-serif; }',
    '.gp-tema-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }',
    '.gp-tema-head strong { font-size: 17px; }',
    '.gp-tema-close { border: 1px solid var(--gp-cardborder); background: transparent; color: var(--gp-text); border-radius: 8px; width: 32px; height: 32px; font-size: 16px; cursor: pointer; flex-shrink: 0; }',
    '.gp-tema-opt { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; margin: 6px 0; border: 1px solid var(--gp-cardborder); border-radius: 10px; background: transparent; color: var(--gp-text); font: inherit; font-size: 15px; cursor: pointer; text-align: left; }',
    '.gp-tema-opt:hover { border-color: var(--gp-accent); }',
    '.gp-tema-opt.ativo { border: 2px solid var(--gp-accent); padding: 9px 11px; }',
    '.gp-tema-swatch { width: 34px; height: 34px; border-radius: 50%; flex-shrink: 0; border: 1px solid rgba(0,0,0,0.25); }',
    '.gp-tema-nome { flex: 1; }',
    '.gp-tema-check { font-weight: bold; width: 20px; text-align: center; }'
  ].join('\n');

  function saved() {
    try { return localStorage.getItem(KEY) || 'claro'; } catch (e) { return 'claro'; }
  }

  function markActive(name) {
    var opts = document.querySelectorAll('.gp-tema-opt');
    for (var i = 0; i < opts.length; i++) {
      var on = opts[i].getAttribute('data-tema-nome') === name;
      opts[i].classList.toggle('ativo', on);
      var chk = opts[i].querySelector('.gp-tema-check');
      if (chk) chk.textContent = on ? '\u2713' : '';
    }
  }

  function apply(name) {
    if (!THEMES[name]) name = 'claro';
    var t = THEMES[name];
    var root = document.documentElement;
    if (name === 'claro') {
      root.removeAttribute('data-tema');
    } else {
      root.setAttribute('data-tema', name);
    }
    var s = root.style;
    s.setProperty('--gp-bg', t.bg);
    s.setProperty('--gp-text', t.text);
    s.setProperty('--gp-navbg', t.navbg);
    s.setProperty('--gp-navlink', t.navlink);
    s.setProperty('--gp-navborder', t.navborder);
    s.setProperty('--gp-navhover', t.navhover);
    s.setProperty('--gp-heading', t.heading);
    s.setProperty('--gp-link', t.link);
    s.setProperty('--gp-muted', t.muted);
    s.setProperty('--gp-card', t.card);
    s.setProperty('--gp-cardborder', t.cardborder);
    s.setProperty('--gp-accent', t.accent);
    try { s.colorScheme = t.scheme; } catch (e) {}
    try { localStorage.setItem(KEY, name); } catch (e) {}
    markActive(name);
  }

  function injectCSS() {
    var st = document.createElement('style');
    st.setAttribute('data-gp-tema', '1');
    st.textContent = CSS;
    document.head.appendChild(st);
  }

  var overlay = null;

  function buildPanel() {
    overlay = document.createElement('div');
    overlay.className = 'gp-tema-overlay';
    overlay.hidden = true;

    var panel = document.createElement('div');
    panel.className = 'gp-tema-panel';
    panel.setAttribute('role', 'dialog');
    panel.setAttribute('aria-label', 'Tema do site');

    var head = document.createElement('div');
    head.className = 'gp-tema-head';
    var title = document.createElement('strong');
    title.textContent = '\u2699\uFE0F Tema do site';
    var close = document.createElement('button');
    close.type = 'button';
    close.className = 'gp-tema-close';
    close.textContent = '\u2715';
    close.setAttribute('aria-label', 'Fechar');
    close.addEventListener('click', function () { overlay.hidden = true; });
    head.appendChild(title);
    head.appendChild(close);
    panel.appendChild(head);

    ORDER.forEach(function (key) {
      var t = THEMES[key];
      var opt = document.createElement('button');
      opt.type = 'button';
      opt.className = 'gp-tema-opt';
      opt.setAttribute('data-tema-nome', key);
      var sw = document.createElement('span');
      sw.className = 'gp-tema-swatch';
      sw.style.background = t.bg;
      var nm = document.createElement('span');
      nm.className = 'gp-tema-nome';
      nm.textContent = t.nome;
      var chk = document.createElement('span');
      chk.className = 'gp-tema-check';
      opt.appendChild(sw);
      opt.appendChild(nm);
      opt.appendChild(chk);
      opt.addEventListener('click', function () { apply(key); });
      panel.appendChild(opt);
    });

    overlay.appendChild(panel);
    overlay.addEventListener('click', function (ev) {
      if (ev.target === overlay) overlay.hidden = true;
    });
    document.body.appendChild(overlay);
    document.addEventListener('keydown', function (ev) {
      if (ev.key === 'Escape' && overlay && !overlay.hidden) overlay.hidden = true;
    });
  }

  function injectGear() {
    var nav = document.querySelector('nav') || document.querySelector('.topbar');
    if (!nav) return;
    if (nav.querySelector('.gp-tema-btn')) return;
    var sobre = null;
    var links = nav.querySelectorAll('a');
    for (var i = 0; i < links.length; i++) {
      if (links[i].textContent.trim() === 'Sobre') { sobre = links[i]; break; }
    }
    var btn = document.createElement('a');
    btn.href = '#';
    btn.className = 'gp-tema-btn';
    if (sobre && sobre.className) btn.className += ' ' + sobre.className;
    btn.textContent = '\u2699\uFE0F';
    btn.setAttribute('title', 'Tema do site');
    btn.setAttribute('aria-label', 'Configurações de tema');
    btn.addEventListener('click', function (ev) {
      ev.preventDefault();
      if (overlay) overlay.hidden = !overlay.hidden;
    });
    if (sobre && sobre.parentNode === nav) {
      nav.insertBefore(btn, sobre.nextSibling);
    } else {
      nav.appendChild(btn);
    }
  }

  injectCSS();
  apply(saved());
  buildPanel();
  markActive(saved());
  injectGear();
})();
