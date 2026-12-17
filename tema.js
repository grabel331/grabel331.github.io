/* Tema do site gabrielpereira.net.eu.org — modo escuro / cores.
   Carregado em todas as páginas com <script src="/tema.js" defer></script>.
   - Lê o tema salvo em localStorage ("gp-tema") e aplica ao carregar.
   - Injeta um botão de engrenagem (⚙️) na barra de navegação, depois de "Sobre".
   - O botão abre um painel com as opções de tema; a escolha aplica na hora
     e é salva em localStorage, valendo em todas as páginas.
   - O tema muda o fundo, o texto, a barra de navegação, os títulos, os links
     e os cartões do site. Páginas muito customizadas (player de Músicas,
     jogos) mantêm o estilo próprio dos seus conteúdos.
   - Os temas do painel são os temas do Lab (/sobre/seguranca/l, inspirado no
     Invisible Things Lab), com os mesmos nomes, cores e padrões de lá:
     Neon (pontilhado verde-limão #b5e853 + azul-céu #63c0f5), Verde e Azul
     (grade quadriculada), Grafite (listras diagonais) e Roxo (brilho lilás).
     "Claro" volta ao visual normal do site e "Amarelo bege" é o tema claro
     quente. Os padrões são feitos com gradientes e rgba transparente, nunca
     cor sólida chapada. As superfícies (barra, cartões, painéis) são
     translúcidas (rgba com opacidade ~0.72) com backdrop-filter: blur, para
     o padrão aparecer através delas — nada opaco. A prévia de cada tema no
     painel é um retângulo grande (72x48) que mostra o fundo + o padrão de
     verdade, para dar para ver o tema antes de escolher.
   - Rádio (r1): a página pode marcar <body data-gp-tema="barra"> para o
     tema valer SÓ na barra de navegação; o app da rádio embaixo mantém o
     visual próprio (sempre verde/escuro) e não muda com o tema.
   - Contraste: o tema nunca muda a cor do texto sem mudar junto o fundo
     onde ele está. Painéis claros dos jogos viram cartão do tema, e telas
     de menu/fim de jogo sobre fundo escuro mantêm o título claro. */
(function () {
  'use strict';

  var KEY = 'gp-tema';

  /* Os temas do painel são os temas do Lab (/sobre/seguranca/l, inspirado no
     Invisible Things Lab), com os mesmos nomes, as mesmas cores de fundo e os
     mesmos padrões do Lab — Neon, Verde, Azul, Grafite e Roxo. "Claro" volta
     ao visual normal do site e "Amarelo bege" é o tema claro quente que o
     usuário pediu no início. Nada de temas inventados. Os padrões do Lab são
     sutis por natureza (pontilhado, grade, listras, brilho, feitos com rgba
     transparente), então as bolinhas/linhas são um pouco maiores e mais
     fortes que o original do Lab para dar para ver na prévia e na página —
     mas o tipo de padrão, as cores e o azulejo são os do Lab. */
  var THEMES = {
    claro: {
      nome: 'Claro', bg: '#ffffff', text: '#111111', navbg: '#ffffff',
      navlink: '#0b2545', navborder: '#0b2545', navhover: '#e8eef5',
      heading: '#111111', link: '#0b2545', muted: '#555555',
      card: '#ffffff', cardborder: '#dfe4ea', accent: '#0b2545', scheme: 'light',
      pattern: 'none', patternSize: 'auto'
    },
    neon: {
      /* Lab "Neon": fundo #0d0f12, pontilhado neon de DUAS cores (bolinhas
         verde-limão #b5e853 e azul #63c0f5), azulejo 25px. */
      nome: 'Neon', bg: '#0d0f12', text: '#eaeaea', navbg: 'rgba(13,15,18,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(13,15,18,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'radial-gradient(circle at 6px 6px, rgba(181,232,83,0.28) 2px, transparent 2.5px), radial-gradient(circle at 19px 19px, rgba(104,182,255,0.22) 2px, transparent 2.5px)',
      patternSize: '25px 25px'
    },
    verde: {
      /* Lab "Verde": fundo #050508, grade quadriculada verde-limão, azulejo 40px. */
      nome: 'Verde', bg: '#050508', text: '#eaeaea', navbg: 'rgba(5,5,8,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(5,5,8,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(181,232,83,0.18) 50%, transparent 50%), linear-gradient(90deg, rgba(181,232,83,0.18) 50%, transparent 50%)',
      patternSize: '40px 40px'
    },
    azul: {
      /* Lab "Azul": fundo #030712, grade quadriculada azul-céu, azulejo 30px. */
      nome: 'Azul', bg: '#030712', text: '#dbeafe', navbg: 'rgba(3,7,18,0.72)',
      navlink: '#63c0f5', navborder: 'rgba(99,192,245,0.40)', navhover: 'rgba(99,192,245,0.14)',
      heading: '#ffffff', link: '#b5e853', muted: '#93c5fd',
      card: 'rgba(3,7,18,0.72)', cardborder: 'rgba(99,192,245,0.35)', accent: '#63c0f5', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(99,192,245,0.16) 50%, transparent 50%), linear-gradient(90deg, rgba(99,192,245,0.16) 50%, transparent 50%)',
      patternSize: '30px 30px'
    },
    grafite: {
      /* Lab "Grafite": fundo #0a0a0f, listras diagonais (45°), azulejo 30px. */
      nome: 'Grafite', bg: '#0a0a0f', text: '#e8e8e8', navbg: 'rgba(10,10,15,0.72)',
      navlink: '#ffffff', navborder: 'rgba(255,255,255,0.16)', navhover: 'rgba(255,255,255,0.10)',
      heading: '#ffffff', link: '#aaaaaa', muted: '#9a9a9a',
      card: 'rgba(10,10,15,0.72)', cardborder: 'rgba(255,255,255,0.14)', accent: '#ffffff', scheme: 'dark',
      pattern: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 20px)',
      patternSize: '30px 30px'
    },
    roxo: {
      /* Lab "Roxo": fundo #12081c, brilho lilás no topo. */
      nome: 'Roxo', bg: '#12081c', text: '#f3e8ff', navbg: 'rgba(18,8,28,0.72)',
      navlink: '#c084fc', navborder: 'rgba(192,132,252,0.40)', navhover: 'rgba(192,132,252,0.14)',
      heading: '#ffffff', link: '#f472b6', muted: '#d8c8ee',
      card: 'rgba(18,8,28,0.72)', cardborder: 'rgba(192,132,252,0.35)', accent: '#c084fc', scheme: 'dark',
      pattern: 'radial-gradient(circle at 50% 20%, rgba(168,85,247,0.30) 0%, transparent 60%)',
      patternSize: '100% 100%'
    },
    bege: {
      /* Amarelo bege — creme quente, cor de sol suave: conforto, otimismo e
         aconchego. Pontilhado bem suave em tom quente. */
      nome: 'Amarelo bege', bg: '#f7ead0', text: '#4a3f28', navbg: 'rgba(249,238,203,0.72)',
      navlink: '#5a4310', navborder: 'rgba(201,169,79,0.55)', navhover: 'rgba(201,169,79,0.16)',
      heading: '#3a2f14', link: '#7a5c00', muted: '#6b5d3a',
      card: 'rgba(255,243,196,0.75)', cardborder: 'rgba(217,194,122,0.65)', accent: '#7a5c00', scheme: 'light',
      pattern: 'radial-gradient(circle at 7px 7px, rgba(160,120,60,0.12) 1.5px, transparent 2px)',
      patternSize: '26px 26px'
    }
  };

  var ORDER = ['claro', 'neon', 'verde', 'azul', 'grafite', 'roxo', 'bege'];

  var CSS = [
    '/* Tema do site (injetado por tema.js): vale quando <html> tem data-tema */',
    '/* O fundo é cor + padrão separados (background-color, nunca o atalho background, para o atalho não apagar o padrão) */',
    'html[data-tema]:not(.gp-somente-barra) { background-color: var(--gp-bg) !important; color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) body { background-color: var(--gp-bg) !important; background-image: var(--gp-pattern) !important; background-size: var(--gp-pattern-size) !important; background-repeat: repeat !important; color: var(--gp-text) !important; }',
    'html[data-tema] nav, html[data-tema] .topbar, html[data-tema] .std-bar { background: var(--gp-navbg) !important; border-bottom-color: var(--gp-navborder) !important; backdrop-filter: blur(8px) !important; -webkit-backdrop-filter: blur(8px) !important; }',
    'html[data-tema] nav a, html[data-tema] .topbar a, html[data-tema] .std-bar a { color: var(--gp-navlink) !important; }',
    'html[data-tema] nav a:hover, html[data-tema] .topbar a:hover, html[data-tema] .std-bar a:hover { background: var(--gp-navhover) !important; }',
    'html[data-tema]:not(.gp-somente-barra) h1, html[data-tema]:not(.gp-somente-barra) h2, html[data-tema]:not(.gp-somente-barra) h3, html[data-tema]:not(.gp-somente-barra) h4, html[data-tema]:not(.gp-somente-barra) h5, html[data-tema]:not(.gp-somente-barra) h6 { color: var(--gp-heading) !important; }',
    'html[data-tema]:not(.gp-somente-barra) a { color: var(--gp-link) !important; }',
    'html[data-tema]:not(.gp-somente-barra) a.top-btn { color: #0b2545 !important; }',
    'html[data-tema]:not(.gp-somente-barra) .card { background: var(--gp-card) !important; border-color: var(--gp-cardborder) !important; color: var(--gp-text) !important; backdrop-filter: blur(6px) !important; -webkit-backdrop-filter: blur(6px) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .card h3, html[data-tema]:not(.gp-somente-barra) .card p { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) select, html[data-tema]:not(.gp-somente-barra) input, html[data-tema]:not(.gp-somente-barra) textarea { background: var(--gp-card) !important; color: var(--gp-text) !important; border-color: var(--gp-cardborder) !important; }',
    '',
    '/* Contraste nos jogos: o painel claro vira cartão do tema (fundo e texto juntos, nunca texto claro sobre painel branco) */',
    'html[data-tema]:not(.gp-somente-barra) aside.panel { background: var(--gp-card) !important; border-color: var(--gp-cardborder) !important; color: var(--gp-text) !important; backdrop-filter: blur(6px) !important; -webkit-backdrop-filter: blur(6px) !important; }',
    'html[data-tema]:not(.gp-somente-barra) aside.panel h2 { color: var(--gp-heading) !important; }',
    'html[data-tema]:not(.gp-somente-barra) aside.panel .captured small { color: var(--gp-muted) !important; }',
    '/* Telas de menu e fim de jogo sobre fundo escuro: o título fica sempre claro */',
    'html[data-tema]:not(.gp-somente-barra) .overlay > h1, html[data-tema]:not(.gp-somente-barra) .overlay > h2 { color: #ffffff !important; }',
    '/* Paciência: o placar (Tempo/Pontos/Lances) acompanha o tema, pois a mesa muda de cor com ele */',
    'html[data-tema]:not(.gp-somente-barra) .scorebar { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .scorebar b { color: var(--gp-heading) !important; }',
    '/* Tempo: o cabeçalho escuro da previsão acompanha o tema, e os textos da previsão também */',
    'html[data-tema]:not(.gp-somente-barra) .tempo-head { background: var(--gp-navbg) !important; border-bottom-color: var(--gp-navborder) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .day-cell .day-lbl, html[data-tema]:not(.gp-somente-barra) .day-cell .min { color: var(--gp-muted) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .day-cell .temps { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .city-name { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .current-temp { color: var(--gp-link) !important; }',
    '/* Notícias: a barra escura de sites ("Sites Litoral Norte") acompanha o tema; os botões do meio não mudam de tamanho */',
    'html[data-tema]:not(.gp-somente-barra) .menu-bar { background: var(--gp-navbg) !important; border-bottom-color: var(--gp-navborder) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .menu-bar ul li a { color: var(--gp-navlink) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .menu-bar ul li a:hover { background: var(--gp-navhover) !important; }',
    '',
    '/* Botão da engrenagem na barra (herda o estilo dos links da barra) */',
    '.gp-tema-btn { cursor: pointer; }',
    '',
    '/* Painel de temas */',
    '.gp-tema-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 16px; }',
    '.gp-tema-overlay[hidden] { display: none; }',
    '.gp-tema-panel { background: var(--gp-card); color: var(--gp-text); border: 1px solid var(--gp-cardborder); border-radius: 14px; width: 100%; max-width: 360px; max-height: 85vh; overflow-y: auto; padding: 16px 16px 12px; box-shadow: 0 12px 40px rgba(0,0,0,0.4); font-family: "Segoe UI", Arial, sans-serif; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }',
    '.gp-tema-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }',
    '.gp-tema-head strong { font-size: 17px; }',
    '.gp-tema-close { border: 1px solid var(--gp-cardborder); background: transparent; color: var(--gp-text); border-radius: 8px; width: 32px; height: 32px; font-size: 16px; cursor: pointer; flex-shrink: 0; }',
    '.gp-tema-opt { display: flex; align-items: center; gap: 12px; width: 100%; padding: 10px 12px; margin: 6px 0; border: 1px solid var(--gp-cardborder); border-radius: 10px; background: transparent; color: var(--gp-text); font: inherit; font-size: 15px; cursor: pointer; text-align: left; }',
    '.gp-tema-opt:hover { border-color: var(--gp-accent); }',
    '.gp-tema-opt.ativo { border: 2px solid var(--gp-accent); padding: 9px 11px; }',
    '.gp-tema-swatch { width: 72px; height: 48px; border-radius: 8px; flex-shrink: 0; border: 1px solid rgba(0,0,0,0.25); background-repeat: repeat; }',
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

  function somenteBarra() {
    try {
      return document.body && document.body.getAttribute('data-gp-tema') === 'barra';
    } catch (e) { return false; }
  }

  function apply(name) {
    if (!THEMES[name]) name = 'claro';
    var t = THEMES[name];
    var root = document.documentElement;
    if (somenteBarra()) { root.classList.add('gp-somente-barra'); }
    else { root.classList.remove('gp-somente-barra'); }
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
    s.setProperty('--gp-pattern', t.pattern);
    s.setProperty('--gp-pattern-size', t.patternSize);
    try { s.colorScheme = t.scheme; } catch (e) {}
    try { localStorage.setItem(KEY, name); } catch (e) {}
    markActive(name);
    try { document.dispatchEvent(new CustomEvent('gp-tema', { detail: name })); } catch (e) {}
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
      /* A prévia mostra o padrão de verdade (fundo + arte), não só a cor sólida.
         O retângulo é grande o bastante (72x48) para caberem 2 ou mais azulejos
         do padrão (25–40px), senão o padrão não aparece e só se vê cor chapada. */
      sw.style.backgroundColor = t.bg;
      sw.style.backgroundImage = t.pattern;
      sw.style.backgroundSize = t.patternSize;
      sw.style.backgroundRepeat = 'repeat';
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
    var nav = document.querySelector('nav') || document.querySelector('.topbar') || document.querySelector('.std-bar');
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
