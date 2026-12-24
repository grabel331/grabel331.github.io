/* Tema do site gabrielpereira.net.eu.org — modo escuro / cores.
   Carregado em todas as páginas com <script src="/tema.js" defer></script>.
   - Lê o tema salvo em localStorage ("gp-tema") e aplica ao carregar.
   - Injeta um botão de engrenagem (⚙️) na barra de navegação, depois de "Sobre".
   - O botão abre um painel com as opções de tema; a escolha aplica na hora
     e é salva em localStorage, valendo em todas as páginas.
   - O tema muda o fundo, o texto, a barra de navegação, os títulos, os links
     e os cartões do site. Páginas muito customizadas (player de Músicas,
     jogos) mantêm o estilo próprio dos seus conteúdos.
   - Temas espaciais: além do Estrelas (o padrão), há Galáxia, Nebulosa,
     Marte, Órbita e Buraco Negro — cada um com a sua própria cena animada
     num canvas fixo atrás do conteúdo (uma galáxia girando, uma nebulosa
     à deriva, o planeta Marte girando, a Terra vista da órbita, um buraco
     negro com o disco girando). Nada de estrelinhas voando nesses cinco —
     isso é só do Estrelas.
   - Os temas do painel são TODOS juntos: os 10 que já estavam (Claro, Preto
     total, Cinza escuro, Cinza, Amarelo bege, Areia, Azul escuro, Mar, Verde
     escuro e Roxo) mais os do Lab (/sobre/seguranca/l, inspirado no
     Invisible Things Lab), com os mesmos nomes, cores e padrões exatos de
     lá: Neon (pontilhado verde-limão #b5e853 + azul-céu #63c0f5), Verde e
     Azul (grade quadriculada) e Grafite (listras diagonais). O Roxo do Lab
     já é o Roxo que estava no painel. Os padrões são feitos com gradientes
     e rgba transparente, nunca cor sólida chapada. As superfícies (barra,
     cartões, painéis) são translúcidas (rgba com opacidade ~0.72) com
     backdrop-filter: blur, para o padrão aparecer através delas — nada
     opaco. A prévia de cada tema no painel é um retângulo grande (72x48)
     que mostra o fundo + o padrão de verdade, para dar para ver o tema
     antes de escolher.
   - Rádio (r1): a página pode marcar <body data-gp-tema="barra"> para o
     tema valer SÓ na barra de navegação; o app da rádio embaixo mantém o
     visual próprio (sempre verde/escuro) e não muda com o tema.
   - Contraste: o tema nunca muda a cor do texto sem mudar junto o fundo
     onde ele está. Painéis claros dos jogos viram cartão do tema, e telas
     de menu/fim de jogo sobre fundo escuro mantêm o título claro. Textos
     com cor fixa escura (barra fina dos jogos, placar, status, regras,
     posts) herdam a cor do tema, senão somem no fundo escuro.
   - O tema cobre a página INTEIRA: o padrão vai no <html> também e o body
     tem min-height 100vh — antes o padrão parava no meio porque o body era
     mais curto que a janela e abaixo só aparecia o fundo do <html>.
   - A barra de navegação mostra o fundo do tema (cor + padrão), igual ao
     resto da página, não só uma cor sólida.
   - Trocar de tema tem uma transição suave e rápida (0.3s) nas cores. */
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
  /* Temas do painel: TODOS juntos.
     - Os 10 que já estavam (Claro, Preto total, Cinza escuro, Cinza, Amarelo
       bege, Areia, Azul escuro, Mar, Verde escuro, Roxo).
     - Mais os do Lab (/sobre/seguranca/l, inspirado no Invisible Things Lab),
       com os mesmos nomes, cores de fundo e padrões exatos de lá: Neon,
       Verde, Azul e Grafite (o Roxo do Lab já é o Roxo que estava no painel).
       Os padrões do Lab são os originais (pontilhado, grade, listras, brilho,
       feitos com rgba transparente). A prévia de cada tema no painel é um
       retângulo grande (72x48) que mostra o fundo + o padrão de verdade. */
  var THEMES = {
    claro: {
      nome: 'Claro', bg: '#ffffff', text: '#111111', navbg: '#ffffff',
      navlink: '#0b2545', navborder: '#0b2545', navhover: '#e8eef5',
      heading: '#111111', link: '#0b2545', muted: '#555555',
      card: '#ffffff', cardborder: '#dfe4ea', accent: '#0b2545', scheme: 'light',
      pattern: 'none', patternSize: 'auto'
    },
    preto: {
      /* Preto total — Lab "Neon" com o pontilhado mais forte para dar para ver. */
      nome: 'Preto total', bg: '#0d0f12', text: '#eaeaea', navbg: 'rgba(13,15,18,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(13,15,18,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'radial-gradient(circle at 6px 6px, rgba(181,232,83,0.28) 2px, transparent 2.5px), radial-gradient(circle at 19px 19px, rgba(104,182,255,0.22) 2px, transparent 2.5px)',
      patternSize: '25px 25px'
    },
    'cinza-escuro': {
      /* Cinza escuro — Lab "Grafite" com listras diagonais cruzadas (losango). */
      nome: 'Cinza escuro', bg: '#0a0a0f', text: '#e8e8e8', navbg: 'rgba(16,16,22,0.72)',
      navlink: '#ffffff', navborder: 'rgba(255,255,255,0.16)', navhover: 'rgba(255,255,255,0.10)',
      heading: '#ffffff', link: '#b0b0b0', muted: '#9a9a9a',
      card: 'rgba(20,20,26,0.72)', cardborder: 'rgba(255,255,255,0.14)', accent: '#ffffff', scheme: 'dark',
      pattern: 'repeating-linear-gradient(45deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 16px), repeating-linear-gradient(-45deg, rgba(255,255,255,0.06) 0, rgba(255,255,255,0.06) 1px, transparent 1px, transparent 16px)',
      patternSize: 'auto'
    },
    cinza: {
      /* Cinza — cinza quente (tom de pedra) com xadrez (conic-gradient). */
      nome: 'Cinza', bg: '#57534e', text: '#f5f2ec', navbg: 'rgba(68,64,58,0.72)',
      navlink: '#ffffff', navborder: 'rgba(255,255,255,0.20)', navhover: 'rgba(255,255,255,0.12)',
      heading: '#ffffff', link: '#d6e4ff', muted: '#d8d2c4',
      card: 'rgba(88,84,76,0.72)', cardborder: 'rgba(255,255,255,0.18)', accent: '#f5f2ec', scheme: 'dark',
      pattern: 'conic-gradient(rgba(255,255,255,0.09) 25%, transparent 0 50%, rgba(255,255,255,0.09) 0 75%, transparent 0)',
      patternSize: '36px 36px'
    },
    bege: {
      /* Amarelo bege — creme quente, cor de sol suave. Pontilhado suave. */
      nome: 'Amarelo bege', bg: '#f7ead0', text: '#4a3f28', navbg: 'rgba(249,238,203,0.72)',
      navlink: '#5a4310', navborder: 'rgba(201,169,79,0.55)', navhover: 'rgba(201,169,79,0.16)',
      heading: '#3a2f14', link: '#7a5c00', muted: '#6b5d3a',
      card: 'rgba(255,243,196,0.75)', cardborder: 'rgba(217,194,122,0.65)', accent: '#7a5c00', scheme: 'light',
      pattern: 'radial-gradient(circle at 7px 7px, rgba(160,120,60,0.12) 1.5px, transparent 2px)',
      patternSize: '26px 26px'
    },
    areia: {
      /* Areia — tons terrosos de areia e pêssego. Pontilhado de duas cores. */
      nome: 'Areia', bg: '#f6e8d8', text: '#4a3428', navbg: 'rgba(250,235,214,0.72)',
      navlink: '#8a5a2e', navborder: 'rgba(194,144,90,0.50)', navhover: 'rgba(194,144,90,0.16)',
      heading: '#3a2a1c', link: '#a0522d', muted: '#6b5744',
      card: 'rgba(255,244,230,0.75)', cardborder: 'rgba(194,144,90,0.55)', accent: '#8a4a1f', scheme: 'light',
      pattern: 'radial-gradient(circle at 7px 7px, rgba(194,112,61,0.14) 1.5px, transparent 2px), radial-gradient(circle at 20px 20px, rgba(160,120,60,0.10) 1.5px, transparent 2px)',
      patternSize: '26px 26px'
    },
    azul: {
      /* Azul escuro — Lab "Azul": grade quadriculada azul-céu, azulejo 30px. */
      nome: 'Azul escuro', bg: '#030712', text: '#dbeafe', navbg: 'rgba(8,20,38,0.72)',
      navlink: '#63c0f5', navborder: 'rgba(99,192,245,0.40)', navhover: 'rgba(99,192,245,0.14)',
      heading: '#ffffff', link: '#b5e853', muted: '#93c5fd',
      card: 'rgba(10,25,47,0.72)', cardborder: 'rgba(99,192,245,0.35)', accent: '#63c0f5', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(99,192,245,0.16) 50%, transparent 50%), linear-gradient(90deg, rgba(99,192,245,0.16) 50%, transparent 50%)',
      patternSize: '30px 30px'
    },
    mar: {
      /* Mar — verde-azulado do oceano com grade quadriculada, azulejo 32px. */
      nome: 'Mar', bg: '#0b2e2e', text: '#e0f2f1', navbg: 'rgba(14,52,52,0.72)',
      navlink: '#5eead4', navborder: 'rgba(94,234,212,0.35)', navhover: 'rgba(94,234,212,0.12)',
      heading: '#ffffff', link: '#7dd3fc', muted: '#a7d8d3',
      card: 'rgba(17,62,62,0.72)', cardborder: 'rgba(94,234,212,0.32)', accent: '#5eead4', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(94,234,212,0.15) 50%, transparent 50%), linear-gradient(90deg, rgba(94,234,212,0.15) 50%, transparent 50%)',
      patternSize: '32px 32px'
    },
    verde: {
      /* Verde escuro — verde-sálvia da mata com grade em verde-limão, azulejo 40px. */
      nome: 'Verde escuro', bg: '#14261c', text: '#e6f2e8', navbg: 'rgba(26,45,32,0.72)',
      navlink: '#c8e6c9', navborder: 'rgba(167,196,160,0.40)', navhover: 'rgba(167,196,160,0.14)',
      heading: '#ffffff', link: '#b5e853', muted: '#b8d0b8',
      card: 'rgba(29,58,38,0.72)', cardborder: 'rgba(167,196,160,0.35)', accent: '#a7c4a0', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(181,232,83,0.18) 50%, transparent 50%), linear-gradient(90deg, rgba(181,232,83,0.18) 50%, transparent 50%)',
      patternSize: '40px 40px'
    },
    roxo: {
      /* Roxo — o Roxo do Lab: brilho lilás no topo + pontilhado violeta. */
      nome: 'Roxo', bg: '#12081c', text: '#f3e8ff', navbg: 'rgba(28,16,40,0.72)',
      navlink: '#c084fc', navborder: 'rgba(192,132,252,0.40)', navhover: 'rgba(192,132,252,0.14)',
      heading: '#ffffff', link: '#f472b6', muted: '#d8c8ee',
      card: 'rgba(38,26,58,0.72)', cardborder: 'rgba(192,132,252,0.35)', accent: '#c084fc', scheme: 'dark',
      pattern: 'radial-gradient(circle at 50% 20%, rgba(168,85,247,0.30) 0%, transparent 60%), radial-gradient(circle at 7px 7px, rgba(192,132,252,0.18) 1.5px, transparent 2px)',
      patternSize: '100% 100%, 28px 28px'
    },
    /* ---- Temas do Lab (os exatos da pasta /sobre/seguranca/l) ---- */
    neon: {
      /* Lab "Neon" (exato): fundo #0d0f12, pontilhado neon verde-limão
         #b5e853 + azul #63c0f5, azulejo 25px. */
      nome: 'Neon', bg: '#0d0f12', text: '#eaeaea', navbg: 'rgba(13,15,18,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(13,15,18,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'radial-gradient(rgba(181, 232, 83, 0.1) 1px, transparent 1px), radial-gradient(rgba(104, 182, 255, 0.07) 1px, transparent 1px)',
      patternSize: '25px 25px'
    },
    'verde-lab': {
      /* Lab "Verde" (exato): fundo #050508, grade verde-limão, azulejo 40px. */
      nome: 'Verde', bg: '#050508', text: '#eaeaea', navbg: 'rgba(5,5,8,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(5,5,8,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(181, 232, 83, 0.04) 50%, transparent 50%), linear-gradient(90deg, rgba(181, 232, 83, 0.04) 50%, transparent 50%)',
      patternSize: '40px 40px'
    },
    'azul-lab': {
      /* Lab "Azul" (exato): fundo #030712, grade azul-céu, azulejo 30px. */
      nome: 'Azul', bg: '#030712', text: '#dbeafe', navbg: 'rgba(3,7,18,0.72)',
      navlink: '#63c0f5', navborder: 'rgba(99,192,245,0.40)', navhover: 'rgba(99,192,245,0.14)',
      heading: '#ffffff', link: '#b5e853', muted: '#93c5fd',
      card: 'rgba(3,7,18,0.72)', cardborder: 'rgba(99,192,245,0.35)', accent: '#63c0f5', scheme: 'dark',
      pattern: 'linear-gradient(0deg, rgba(99, 192, 245, 0.05) 50%, transparent 50%), linear-gradient(90deg, rgba(99, 192, 245, 0.05) 50%, transparent 50%)',
      patternSize: '30px 30px'
    },
    grafite: {
      /* Lab "Grafite" (exato): fundo #0a0a0f, listras diagonais (45°), azulejo 30px. */
      nome: 'Grafite', bg: '#0a0a0f', text: '#e8e8e8', navbg: 'rgba(10,10,15,0.72)',
      navlink: '#ffffff', navborder: 'rgba(255,255,255,0.16)', navhover: 'rgba(255,255,255,0.10)',
      heading: '#ffffff', link: '#aaaaaa', muted: '#9a9a9a',
      card: 'rgba(10,10,15,0.72)', cardborder: 'rgba(255,255,255,0.14)', accent: '#ffffff', scheme: 'dark',
      pattern: 'repeating-linear-gradient(45deg, rgba(255, 255, 255, 0.025) 0, rgba(255, 255, 255, 0.025) 1px, transparent 0, transparent 20px)',
      patternSize: '30px 30px'
    },
    /* ---- Cores sólidas (sem padrão, cor chapada) ---- */
    'preto-solido': {
      /* Preto sólido — as mesmas cores do Preto total, sem o pontilhado. */
      nome: 'Preto sólido', bg: '#0d0f12', text: '#eaeaea', navbg: 'rgba(13,15,18,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(13,15,18,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'none', patternSize: 'auto'
    },
    'azul-solido': {
      /* Azul sólido — as mesmas cores do Azul do Lab, sem a grade. */
      nome: 'Azul sólido', bg: '#030712', text: '#dbeafe', navbg: 'rgba(3,7,18,0.72)',
      navlink: '#63c0f5', navborder: 'rgba(99,192,245,0.40)', navhover: 'rgba(99,192,245,0.14)',
      heading: '#ffffff', link: '#b5e853', muted: '#93c5fd',
      card: 'rgba(3,7,18,0.72)', cardborder: 'rgba(99,192,245,0.35)', accent: '#63c0f5', scheme: 'dark',
      pattern: 'none', patternSize: 'auto'
    },
    'verde-solido': {
      /* Verde sólido — as mesmas cores do Verde do Lab, sem a grade. */
      nome: 'Verde sólido', bg: '#050508', text: '#eaeaea', navbg: 'rgba(5,5,8,0.72)',
      navlink: '#b5e853', navborder: 'rgba(181,232,83,0.40)', navhover: 'rgba(181,232,83,0.14)',
      heading: '#ffffff', link: '#63c0f5', muted: '#a8b0a8',
      card: 'rgba(5,5,8,0.72)', cardborder: 'rgba(181,232,83,0.35)', accent: '#b5e853', scheme: 'dark',
      pattern: 'none', patternSize: 'auto'
    },
    'vermelho-solido': {
      /* Vermelho sólido — vermelho escuro, cor chapada. */
      nome: 'Vermelho sólido', bg: '#1c0808', text: '#fee2e2', navbg: 'rgba(28,8,8,0.72)',
      navlink: '#f87171', navborder: 'rgba(248,113,113,0.40)', navhover: 'rgba(248,113,113,0.14)',
      heading: '#ffffff', link: '#fca5a5', muted: '#e8b0b0',
      card: 'rgba(28,8,8,0.72)', cardborder: 'rgba(248,113,113,0.35)', accent: '#f87171', scheme: 'dark',
      pattern: 'none', patternSize: 'auto'
    },
    'roxo-solido': {
      /* Roxo sólido — as mesmas cores do Roxo, sem o brilho e o pontilhado. */
      nome: 'Roxo sólido', bg: '#12081c', text: '#f3e8ff', navbg: 'rgba(28,16,40,0.72)',
      navlink: '#c084fc', navborder: 'rgba(192,132,252,0.40)', navhover: 'rgba(192,132,252,0.14)',
      heading: '#ffffff', link: '#f472b6', muted: '#d8c8ee',
      card: 'rgba(38,26,58,0.72)', cardborder: 'rgba(192,132,252,0.35)', accent: '#c084fc', scheme: 'dark',
      pattern: 'none', patternSize: 'auto'
    },
    'cinza-solido': {
      /* Cinza sólido — as mesmas cores do Cinza, sem o xadrez. */
      nome: 'Cinza sólido', bg: '#57534e', text: '#f5f2ec', navbg: 'rgba(68,64,58,0.72)',
      navlink: '#ffffff', navborder: 'rgba(255,255,255,0.20)', navhover: 'rgba(255,255,255,0.12)',
      heading: '#ffffff', link: '#d6e4ff', muted: '#d8d2c4',
      card: 'rgba(88,84,76,0.72)', cardborder: 'rgba(255,255,255,0.18)', accent: '#f5f2ec', scheme: 'dark',
      pattern: 'none', patternSize: 'auto'
    },
    estrelas: {
      /* Estrelas — céu 3D animado, igual ao modo Estrelas do visualizador de
         Músicas: as estrelas voam em direção a você. O fundo é transparente
         para o canvas de estrelas aparecer; sem ele, a página seria preta.
         A barrinha também é transparente, para as estrelas passarem por cima
         dela (antes ela ficava preta no topo e tapava as estrelas). */
      nome: 'Estrelas', bg: 'transparent', text: '#f4f4f5', navbg: 'transparent',
      navlink: '#ffffff', navborder: 'rgba(255,255,255,0.25)', navhover: 'rgba(255,255,255,0.12)',
      heading: '#ffffff', link: '#93c5fd', muted: '#c8c8d0',
      card: 'rgba(10,10,16,0.78)', cardborder: 'rgba(255,255,255,0.20)', accent: '#ffffff', scheme: 'dark',
      pattern: 'none', patternSize: 'auto',
      sky: { bg: '#000', colors: ['#ffffff'], count: 120, speed: 0.0035, nebula: [] }
    },
    /* ---- Temas espaciais: cada um é UMA cena animada no canvas (um
       objeto girando), não o céu de estrelas do Estrelas. ---- */
    galaxia: {
      /* Galáxia — UMA galáxia espiral no fundo, girando devagar: núcleo
         brilhante + 2 braços em espiral. Nada de estrelinhas voando. */
      nome: 'Galáxia', bg: 'transparent', text: '#f5f3ff', navbg: 'transparent',
      navlink: '#e9d5ff', navborder: 'rgba(216,180,254,0.35)', navhover: 'rgba(216,180,254,0.12)',
      heading: '#ffffff', link: '#f0abfc', muted: '#c4b5fd',
      card: 'rgba(24,10,44,0.78)', cardborder: 'rgba(216,180,254,0.25)', accent: '#d8b4fe', scheme: 'dark',
      pattern: 'none', patternSize: 'auto',
      preview: 'radial-gradient(circle at 50% 50%, rgba(255,255,255,0.95) 0 3%, rgba(253,230,138,0.9) 5%, rgba(168,85,247,0.55) 18%, transparent 45%), conic-gradient(from 0deg at 50% 50%, rgba(168,85,247,0.6) 0deg, rgba(236,72,153,0.5) 90deg, rgba(56,189,248,0.55) 180deg, rgba(196,181,253,0.5) 270deg, rgba(168,85,247,0.6) 360deg), #05010d',
      sky: { scene: 'galaxy', bg: '#05010d', bgStars: 55, colors: ['#ffffff', '#a5f3fc', '#f0abfc', '#fde68a', '#c4b5fd'] }
    },
    nebulosa: {
      /* Nebulosa — UMA nebulosa só, nuvens grandes de gás colorido à
         deriva, girando devagar ao redor do centro, com estrelas
         embutidas nas nuvens. */
      nome: 'Nebulosa', bg: 'transparent', text: '#ecfeff', navbg: 'transparent',
      navlink: '#67e8f9', navborder: 'rgba(103,232,249,0.35)', navhover: 'rgba(103,232,249,0.12)',
      heading: '#ffffff', link: '#f0abfc', muted: '#99f6e4',
      card: 'rgba(8,20,32,0.78)', cardborder: 'rgba(103,232,249,0.25)', accent: '#22d3ee', scheme: 'dark',
      pattern: 'none', patternSize: 'auto',
      preview: 'radial-gradient(circle at 70% 25%, rgba(217,70,239,0.75) 0%, transparent 45%), radial-gradient(circle at 25% 70%, rgba(34,211,238,0.7) 0%, transparent 45%), radial-gradient(circle at 55% 55%, rgba(251,191,36,0.45) 0%, transparent 40%), #031018',
      sky: { scene: 'nebula', bg: '#031018', bgStars: 70, colors: ['#ffffff', '#a5f3fc', '#fbcfe8', '#fde68a', '#99f6e4'],
        clouds: [
          { a0: 0.3, d: 0.10, r: 0.42, color: 'rgba(217,70,239,0.34)', sp: 0.00035, ph: 0 },
          { a0: 2.2, d: 0.13, r: 0.38, color: 'rgba(34,211,238,0.30)', sp: -0.00028, ph: 1.5 },
          { a0: 4.0, d: 0.08, r: 0.34, color: 'rgba(168,85,247,0.30)', sp: 0.0004, ph: 3.0 },
          { a0: 5.3, d: 0.15, r: 0.30, color: 'rgba(251,191,36,0.20)', sp: -0.00032, ph: 4.5 },
          { a0: 1.2, d: 0.05, r: 0.30, color: 'rgba(236,72,153,0.26)', sp: 0.0003, ph: 2.2 }
        ] }
    },
    marte: {
      /* Marte — UM planeta só no fundo: a esfera vermelha/laranja com
         as marcas da superfície girando devagar, céu empoeirado e um sol
         pequeno. Não é só um fundo vermelho — o planeta está lá. */
      nome: 'Marte', bg: 'transparent', text: '#fff7ed', navbg: 'transparent',
      navlink: '#fdba74', navborder: 'rgba(253,186,116,0.35)', navhover: 'rgba(253,186,116,0.12)',
      heading: '#ffffff', link: '#fca5a5', muted: '#fecaca',
      card: 'rgba(46,16,8,0.78)', cardborder: 'rgba(253,186,116,0.30)', accent: '#fb923c', scheme: 'dark',
      pattern: 'none', patternSize: 'auto',
      preview: 'radial-gradient(circle at 50% 62%, #f97316 0%, #c2410c 34%, #7c2d12 48%, transparent 49%), linear-gradient(180deg, #2a130c 0%, #4a1f10 70%, #1a0b08 100%)',
      sky: { scene: 'mars', bg: '#140806', bgStars: 22, colors: ['#ffffff', '#fdba74', '#fde68a'],
        marks: [
          { a0: 0.5, y: -0.25, r: 0.16, color: 'rgba(90,30,8,0.55)' },
          { a0: 2.0, y: 0.15, r: 0.12, color: 'rgba(120,45,15,0.5)' },
          { a0: 3.4, y: -0.45, r: 0.10, color: 'rgba(70,22,6,0.5)' },
          { a0: 4.6, y: 0.4, r: 0.13, color: 'rgba(140,60,20,0.45)' },
          { a0: 5.6, y: 0.0, r: 0.09, color: 'rgba(200,110,50,0.4)' }
        ] }
    },
    orbita: {
      /* Órbita — UMA Terra só no fundo: a esfera azul com continentes
         e nuvens girando devagar, e o brilho fino azul da atmosfera na
         borda. O resto é espaço preto. */
      nome: 'Órbita', bg: 'transparent', text: '#eff6ff', navbg: 'transparent',
      navlink: '#7dd3fc', navborder: 'rgba(125,211,252,0.35)', navhover: 'rgba(125,211,252,0.12)',
      heading: '#ffffff', link: '#93c5fd', muted: '#bfdbfe',
      card: 'rgba(6,18,38,0.78)', cardborder: 'rgba(125,211,252,0.30)', accent: '#38bdf8', scheme: 'dark',
      pattern: 'none', patternSize: 'auto',
      preview: 'radial-gradient(circle at 50% 55%, #60a5fa 0%, #2563eb 38%, #1e3a8a 48%, transparent 49%), radial-gradient(circle at 50% 55%, transparent 48%, rgba(125,211,252,0.9) 50%, transparent 55%), #01040a',
      sky: { scene: 'earth', bg: '#01040a', bgStars: 65, colors: ['#ffffff', '#7dd3fc', '#dbeafe'],
        feats: [
          { a0: 0.4, y: -0.2, d: 0.8, r: 0.20, color: 'rgba(74,124,44,0.85)', sp: 1, rot: 0.5 },
          { a0: 2.4, y: 0.25, d: 0.8, r: 0.16, color: 'rgba(101,90,40,0.8)', sp: 1, rot: -0.3 },
          { a0: 4.2, y: -0.05, d: 0.8, r: 0.13, color: 'rgba(74,124,44,0.8)', sp: 1, rot: 0.9 },
          { a0: 1.1, y: -0.4, d: 0.8, r: 0.22, color: 'rgba(255,255,255,0.55)', sp: 1.35, rot: 0.2 },
          { a0: 3.0, y: 0.35, d: 0.8, r: 0.18, color: 'rgba(255,255,255,0.5)', sp: 1.35, rot: -0.5 },
          { a0: 5.2, y: 0.05, d: 0.8, r: 0.15, color: 'rgba(255,255,255,0.45)', sp: 1.35, rot: 0.7 }
        ] }
    },
    'buraco-negro': {
      /* Buraco Negro — UM buraco negro só no fundo: a sombra preta com
         um anel laranja fino e contido, e o ponto mais brilhante do disco
         girando devagar. O anel é pequeno — não domina a tela. */
      nome: 'Buraco Negro', bg: 'transparent', text: '#fafaf9', navbg: 'transparent',
      navlink: '#fbbf24', navborder: 'rgba(251,191,36,0.35)', navhover: 'rgba(251,191,36,0.12)',
      heading: '#ffffff', link: '#fcd34d', muted: '#d6d3d1',
      card: 'rgba(8,6,6,0.78)', cardborder: 'rgba(251,191,36,0.28)', accent: '#f59e0b', scheme: 'dark',
      pattern: 'none', patternSize: 'auto',
      preview: 'radial-gradient(circle at 50% 50%, #000 0 30%, rgba(249,115,22,0.95) 33%, rgba(234,88,12,0.55) 40%, transparent 48%), #000',
      sky: { scene: 'blackhole', bg: '#000000', bgStars: 26, colors: ['#ffffff', '#fde68a'] }
    }
  };

  var ORDER = ['claro', 'preto', 'cinza-escuro', 'cinza', 'bege', 'areia', 'azul', 'mar', 'verde', 'roxo', 'neon', 'verde-lab', 'azul-lab', 'grafite', 'preto-solido', 'azul-solido', 'verde-solido', 'vermelho-solido', 'roxo-solido', 'cinza-solido', 'estrelas', 'galaxia', 'nebulosa', 'marte', 'orbita', 'buraco-negro'];

  var CSS = [
    '/* Tema do site (injetado por tema.js): vale quando <html> tem data-tema */',
    '/* O fundo é cor + padrão separados (background-color, nunca o atalho background, para o atalho não apagar o padrão) */',
    'html[data-tema]:not(.gp-somente-barra) { background-color: var(--gp-bg) !important; background-image: var(--gp-pattern) !important; background-size: var(--gp-pattern-size) !important; background-repeat: repeat !important; color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) body { background-color: var(--gp-bg) !important; background-image: var(--gp-pattern) !important; background-size: var(--gp-pattern-size) !important; background-repeat: repeat !important; color: var(--gp-text) !important; min-height: 100vh !important; }',
    '/* Animaçãozinha ao trocar de tema: as cores mudam com uma transição suave e rápida (0.3s) em vez de trocar de repente. O padrão não anima (gradiente não tem transição), só a cor — o efeito é um fade suave. */',
    'body, nav, .topbar, .std-bar, .tempo-head, .menu-bar, h1, h2, h3, h4, h5, h6, a, .card, .post, aside.panel, select, input, textarea, .gp-tema-panel, .gp-tema-opt { transition: background-color .3s ease, color .3s ease, border-color .3s ease; }',
    '/* A barra mostra o fundo do tema (cor + padrão: pontilhado, quadriculado, listras), igual ao resto da página — não só uma cor sólida */',
    'html[data-tema] nav, html[data-tema] .topbar, html[data-tema] .std-bar { background-color: var(--gp-navbg) !important; background-image: var(--gp-pattern) !important; background-size: var(--gp-pattern-size) !important; background-repeat: repeat !important; border-bottom-color: var(--gp-navborder) !important; backdrop-filter: blur(8px) !important; -webkit-backdrop-filter: blur(8px) !important; }',
    'html[data-tema] nav a, html[data-tema] .topbar a, html[data-tema] .std-bar a, html[data-tema] .header-left a, html[data-tema]:not(.gp-somente-barra) nav a, html[data-tema]:not(.gp-somente-barra) .topbar a, html[data-tema]:not(.gp-somente-barra) .std-bar a, html[data-tema]:not(.gp-somente-barra) .header-left a { color: var(--gp-navlink) !important; }',
    '/* Temas de céu animado (Estrelas, Galáxia, Nebulosa, Marte, Órbita, Buraco Negro): a barrinha não borra as estrelas atrás dela (sem backdrop-filter), para o céu passar também no topo da página */',
    'html[data-tema="estrelas"] nav, html[data-tema="estrelas"] .topbar, html[data-tema="estrelas"] .std-bar, html[data-tema="estrelas"] .tempo-head, html[data-tema="estrelas"] .header-left, html[data-tema="galaxia"] nav, html[data-tema="galaxia"] .topbar, html[data-tema="galaxia"] .std-bar, html[data-tema="galaxia"] .tempo-head, html[data-tema="galaxia"] .header-left, html[data-tema="nebulosa"] nav, html[data-tema="nebulosa"] .topbar, html[data-tema="nebulosa"] .std-bar, html[data-tema="nebulosa"] .tempo-head, html[data-tema="nebulosa"] .header-left, html[data-tema="marte"] nav, html[data-tema="marte"] .topbar, html[data-tema="marte"] .std-bar, html[data-tema="marte"] .tempo-head, html[data-tema="marte"] .header-left, html[data-tema="orbita"] nav, html[data-tema="orbita"] .topbar, html[data-tema="orbita"] .std-bar, html[data-tema="orbita"] .tempo-head, html[data-tema="orbita"] .header-left, html[data-tema="buraco-negro"] nav, html[data-tema="buraco-negro"] .topbar, html[data-tema="buraco-negro"] .std-bar, html[data-tema="buraco-negro"] .tempo-head, html[data-tema="buraco-negro"] .header-left { backdrop-filter: none !important; -webkit-backdrop-filter: none !important; }',
    'html[data-tema] nav a:hover, html[data-tema] .topbar a:hover, html[data-tema] .std-bar a:hover, html[data-tema] .header-left a:hover { background: var(--gp-navhover) !important; }',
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
    'html[data-tema]:not(.gp-somente-barra) .tempo-head { background-color: var(--gp-navbg) !important; background-image: var(--gp-pattern) !important; background-size: var(--gp-pattern-size) !important; background-repeat: repeat !important; border-bottom-color: var(--gp-navborder) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .day-cell .day-lbl, html[data-tema]:not(.gp-somente-barra) .day-cell .min { color: var(--gp-muted) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .day-cell .temps { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .city-name { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .current-temp { color: var(--gp-link) !important; }',
    '/* Notícias: a barra escura de sites ("Sites Litoral Norte") acompanha o tema; os botões do meio não mudam de tamanho */',
    'html[data-tema]:not(.gp-somente-barra) .menu-bar { background-color: var(--gp-navbg) !important; background-image: var(--gp-pattern) !important; background-size: var(--gp-pattern-size) !important; background-repeat: repeat !important; border-bottom-color: var(--gp-navborder) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .menu-bar ul li a { color: var(--gp-navlink) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .menu-bar ul li a:hover { background: var(--gp-navhover) !important; }',
    '',
    '/* Contraste: textos com cor fixa escura na página (barra fina dos jogos, placar, status de vitória, regras, ícone do Tempo, posts) herdam a cor do tema, senão somem no fundo escuro */',
    'html[data-tema]:not(.gp-somente-barra) .toolbar { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .toolbar .hud b { color: var(--gp-heading) !important; }',
    'html[data-tema]:not(.gp-somente-barra) #score { color: var(--gp-text) !important; }',
    'html[data-tema]:not(.gp-somente-barra) #status.win { color: var(--gp-accent) !important; }',
    'html[data-tema]:not(.gp-somente-barra) aside.panel .rules { color: var(--gp-muted) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .day-cell i { color: var(--gp-accent) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .post { background: var(--gp-card) !important; border-color: var(--gp-cardborder) !important; color: var(--gp-text) !important; backdrop-filter: blur(6px) !important; -webkit-backdrop-filter: blur(6px) !important; }',
    'html[data-tema]:not(.gp-somente-barra) .post-date { color: var(--gp-muted) !important; }',
    '',
    '/* Botão da engrenagem na barra (herda o estilo dos links da barra) */',
    '.gp-tema-btn { cursor: pointer; }',
    '',
    '/* Painel de temas */',
    '.gp-tema-overlay { position: fixed; inset: 0; background: rgba(0,0,0,0.55); z-index: 10000; display: flex; align-items: center; justify-content: center; padding: 16px; }',
    '.gp-tema-overlay[hidden] { display: none; }',
    '.gp-tema-panel { background: var(--gp-card); color: var(--gp-text); border: 1px solid var(--gp-cardborder); border-radius: 14px; width: 100%; max-width: 400px; max-height: 92vh; overflow-y: auto; padding: 16px 16px 12px; box-shadow: 0 12px 40px rgba(0,0,0,0.4); font-family: "Segoe UI", Arial, sans-serif; backdrop-filter: blur(10px); -webkit-backdrop-filter: blur(10px); }',
    '/* A lista de temas é uma grade de 2 colunas, para todos os temas caberem ',
    '   no painel sem rolar (eram 14 e agora são 26; numa coluna só, os últimos ',
    '   ficavam escondidos e parecia que só havia poucos temas). */',
    '.gp-tema-list { display: grid; grid-template-columns: 1fr 1fr; gap: 6px; margin-top: 10px; }',
    '.gp-tema-head { display: flex; align-items: center; justify-content: space-between; margin-bottom: 10px; }',
    '.gp-tema-head strong { font-size: 17px; }',
    '.gp-tema-close { border: 1px solid var(--gp-cardborder); background: transparent; color: var(--gp-text); border-radius: 8px; width: 32px; height: 32px; font-size: 16px; cursor: pointer; flex-shrink: 0; }',
    '.gp-tema-opt { display: flex; align-items: center; gap: 8px; width: 100%; padding: 6px 8px; margin: 0; border: 1px solid var(--gp-cardborder); border-radius: 10px; background: transparent; color: var(--gp-text); font: inherit; font-size: 13px; cursor: pointer; text-align: left; min-width: 0; }',
    '.gp-tema-opt:hover { border-color: var(--gp-accent); }',
    '.gp-tema-opt.ativo { border: 2px solid var(--gp-accent); padding: 5px 7px; }',
    '.gp-tema-swatch { width: 40px; height: 28px; border-radius: 6px; flex-shrink: 0; border: 1px solid rgba(0,0,0,0.25); background-repeat: repeat; }',
    '.gp-tema-nome { overflow: hidden; text-overflow: ellipsis; white-space: nowrap; min-width: 0; flex: 1; }',
    '.gp-tema-nome { flex: 1; }',
    '.gp-tema-check { font-weight: bold; width: 20px; text-align: center; }'
  ].join('\n');

  function saved() {
    try { return localStorage.getItem(KEY) || 'estrelas'; } catch (e) { return 'estrelas'; }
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

  /* Céu animado do Estrelas + cenas dos 5 temas espaciais novos.
     O Estrelas usa o céu 3D original (estrelas voando em direção a você,
     igual ao modo Estrelas do visualizador de Músicas) — sem mudar nada.
     Cada tema novo tem a sua cena (propriedade `sky.scene`): 'galaxy'
     (uma galáxia espiral girando), 'nebula' (nuvens à deriva), 'mars'
     (o planeta Marte girando), 'earth' (a Terra vista da órbita) e
     'blackhole' (o disco de acreção girando). Um canvas fixo atrás do
     conteúdo desenha a cena; as estrelas de fundo das cenas são poucas,
     paradas e fracas — nada de estrelinhas voando. */
  var SKY_ESTRELAS = { bg: '#000', colors: ['#ffffff'], count: 120, speed: 0.0035, nebula: [] };
  var starCanvas = null, starCtx = null, starRaf = 0, starStars = [], starSky = null, starT = 0;
  function hexA(hex, a) {
    /* '#rrggbb' + alfa -> 'rgba(r,g,b,a)', para pintar a estrela com a sua
       cor e o brilho do momento. */
    var r = parseInt(hex.slice(1, 3), 16), g = parseInt(hex.slice(3, 5), 16), b = parseInt(hex.slice(5, 7), 16);
    return 'rgba(' + r + ',' + g + ',' + b + ',' + a + ')';
  }
  function starSize() {
    if (!starCanvas) return;
    var dpr = Math.min(window.devicePixelRatio || 1, 2);
    var w = Math.floor(window.innerWidth * dpr);
    var h = Math.floor(window.innerHeight * dpr);
    if (starCanvas.width !== w || starCanvas.height !== h) {
      starCanvas.width = w; starCanvas.height = h;
    }
  }
  /* Cenas dos 5 temas espaciais: cada uma desenha UM objeto no canvas,
     girando devagar, sobre fundo limpo. O objeto é o tema. As estrelas de
     fundo são poucas, paradas e fracas (só para o céu não ficar chapado). */
  function drawBgStars(w, h) {
    for (var i = 0; i < starStars.length; i++) {
      var s = starStars[i];
      var a = s.a * (0.7 + 0.3 * Math.sin(starT * 0.02 + s.ph));
      starCtx.fillStyle = hexA(s.c, a);
      starCtx.beginPath();
      starCtx.arc(s.x * w, s.y * h, s.r, 0, Math.PI * 2);
      starCtx.fill();
    }
  }
  function drawGalaxy(sky, w, h) {
    var min = Math.min(w, h);
    var cx = w / 2, cy = h * 0.46, R = min * 0.36;
    var rot = starT * 0.0011; // rotação lenta
    starCtx.fillStyle = sky.bg; starCtx.fillRect(0, 0, w, h);
    drawBgStars(w, h);
    /* Núcleo brilhante. */
    var cg = starCtx.createRadialGradient(cx, cy, 0, cx, cy, R * 0.22);
    cg.addColorStop(0, 'rgba(255,255,255,0.95)');
    cg.addColorStop(0.25, 'rgba(253,230,138,0.75)');
    cg.addColorStop(0.6, 'rgba(216,180,254,0.28)');
    cg.addColorStop(1, 'rgba(216,180,254,0)');
    starCtx.fillStyle = cg;
    starCtx.fillRect(cx - R * 0.25, cy - R * 0.25, R * 0.5, R * 0.5);
    /* Braços em espiral: pontos ao longo de 2 braços logarítmicos. */
    var palette = ['#ffffff', '#a5f3fc', '#f0abfc', '#fde68a', '#c4b5fd'];
    for (var arm = 0; arm < 2; arm++) {
      var off = arm * Math.PI;
      for (var i = 0; i < 260; i++) {
        var t = i / 260; // 0 no núcleo, 1 na ponta
        var ang = t * 4.6 + off + rot;
        var r = R * 0.08 + t * R * 0.92;
        var x = cx + Math.cos(ang) * r;
        var y = cy + Math.sin(ang) * r * 0.62; // achatada (vista de lado)
        var size = Math.max(0.6, (1 - t) * 2.4);
        var alpha = 0.25 + (1 - t) * 0.65;
        starCtx.fillStyle = hexA(palette[(i + arm * 7) % palette.length], alpha);
        starCtx.beginPath();
        starCtx.arc(x, y, size, 0, Math.PI * 2);
        starCtx.fill();
      }
    }
    /* Poeira suave entre os braços (brilho violeta). */
    starCtx.globalCompositeOperation = 'lighter';
    var dg = starCtx.createRadialGradient(cx, cy, 0, cx, cy, R);
    dg.addColorStop(0, 'rgba(139,92,246,0.20)');
    dg.addColorStop(0.6, 'rgba(168,85,247,0.10)');
    dg.addColorStop(1, 'rgba(168,85,247,0)');
    starCtx.fillStyle = dg;
    starCtx.fillRect(cx - R, cy - R, R * 2, R * 2);
    starCtx.globalCompositeOperation = 'source-over';
  }
  function drawNebula(sky, w, h) {
    var min = Math.min(w, h);
    var cx = w / 2, cy = h / 2;
    starCtx.fillStyle = sky.bg; starCtx.fillRect(0, 0, w, h);
    /* Nuvens grandes que giram devagar ao redor do centro. */
    var clouds = sky.clouds;
    starCtx.globalCompositeOperation = 'lighter';
    for (var i = 0; i < clouds.length; i++) {
      var c = clouds[i];
      var a = c.a0 + starT * c.sp;
      var x = cx + Math.cos(a) * c.d * min;
      var y = cy + Math.sin(a) * c.d * min;
      var r = c.r * min * (1 + 0.06 * Math.sin(starT * 0.004 + c.ph));
      var g = starCtx.createRadialGradient(x, y, 0, x, y, r);
      g.addColorStop(0, c.color);
      g.addColorStop(1, 'rgba(0,0,0,0)');
      starCtx.fillStyle = g;
      starCtx.fillRect(x - r, y - r, r * 2, r * 2);
    }
    starCtx.globalCompositeOperation = 'source-over';
    drawBgStars(w, h); // estrelas embutidas nas nuvens
  }
  function drawPlanetFeatures(sky, list, cx, cy, R, rot) {
    /* Marcas da superfície que giram com o planeta: longitude gira,
       latitude fixa, com encurtamento na borda (some no lado de trás). */
    for (var i = 0; i < list.length; i++) {
      var f = list[i];
      var lon = f.a0 + rot * (f.sp || 1);
      var c = Math.cos(lon);
      if (c < -0.05) continue; // lado de trás
      var x = cx + Math.sin(lon) * (f.d || 0.8) * R;
      var y = cy + f.y * R * 0.85;
      starCtx.fillStyle = f.color;
      starCtx.beginPath();
      starCtx.ellipse(x, y, f.r * R * Math.max(0.18, c), f.r * R * 0.6, f.rot || 0, 0, Math.PI * 2);
      starCtx.fill();
    }
  }
  function drawMars(sky, w, h) {
    var min = Math.min(w, h);
    /* Céu empoeirado: gradiente vertical. */
    var g = starCtx.createLinearGradient(0, 0, 0, h);
    g.addColorStop(0, '#1c0b07');
    g.addColorStop(0.55, '#33150c');
    g.addColorStop(1, '#120705');
    starCtx.fillStyle = g; starCtx.fillRect(0, 0, w, h);
    /* Sol pequeno e pálido no alto. */
    var sx = w * 0.78, sy = h * 0.16, sr = min * 0.028;
    var sg = starCtx.createRadialGradient(sx, sy, 0, sx, sy, sr * 4);
    sg.addColorStop(0, 'rgba(255,236,200,0.95)');
    sg.addColorStop(0.25, 'rgba(255,200,140,0.45)');
    sg.addColorStop(1, 'rgba(255,200,140,0)');
    starCtx.fillStyle = sg;
    starCtx.fillRect(sx - sr * 4, sy - sr * 4, sr * 8, sr * 8);
    drawBgStars(w, h);
    /* O planeta, girando devagar. */
    var cx = w * 0.5, cy = h * 0.56, R = min * 0.27;
    var rot = starT * 0.0012;
    var pg = starCtx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    pg.addColorStop(0, '#f08a4b');
    pg.addColorStop(0.45, '#c85a24');
    pg.addColorStop(0.8, '#7c2f12');
    pg.addColorStop(1, '#4a1a08');
    starCtx.fillStyle = pg;
    starCtx.beginPath(); starCtx.arc(cx, cy, R, 0, Math.PI * 2); starCtx.fill();
    starCtx.save();
    starCtx.beginPath(); starCtx.arc(cx, cy, R, 0, Math.PI * 2); starCtx.clip();
    drawPlanetFeatures(sky, sky.marks, cx, cy, R, rot);
    /* Sombra do terminador (lado escuro, embaixo-direita). */
    var tg = starCtx.createRadialGradient(cx + R * 0.5, cy + R * 0.55, R * 0.1, cx, cy, R * 1.15);
    tg.addColorStop(0, 'rgba(20,5,2,0.55)');
    tg.addColorStop(1, 'rgba(20,5,2,0)');
    starCtx.fillStyle = tg;
    starCtx.fillRect(cx - R, cy - R, R * 2, R * 2);
    starCtx.restore();
    /* Borda fina clara no lado iluminado. */
    starCtx.strokeStyle = 'rgba(255,190,140,0.5)';
    starCtx.lineWidth = Math.max(1, min * 0.004);
    starCtx.beginPath(); starCtx.arc(cx, cy, R, Math.PI * 0.9, Math.PI * 1.9); starCtx.stroke();
  }
  function drawEarth(sky, w, h) {
    var min = Math.min(w, h);
    starCtx.fillStyle = sky.bg; starCtx.fillRect(0, 0, w, h);
    drawBgStars(w, h);
    var cx = w * 0.5, cy = h * 0.52, R = min * 0.28;
    var rot = starT * 0.001;
    /* Oceano, luz do alto-esquerda. */
    var og = starCtx.createRadialGradient(cx - R * 0.35, cy - R * 0.4, R * 0.1, cx, cy, R);
    og.addColorStop(0, '#5aa9ff');
    og.addColorStop(0.45, '#2563eb');
    og.addColorStop(0.8, '#123a8f');
    og.addColorStop(1, '#0a2158');
    starCtx.fillStyle = og;
    starCtx.beginPath(); starCtx.arc(cx, cy, R, 0, Math.PI * 2); starCtx.fill();
    starCtx.save();
    starCtx.beginPath(); starCtx.arc(cx, cy, R, 0, Math.PI * 2); starCtx.clip();
    drawPlanetFeatures(sky, sky.feats, cx, cy, R, rot);
    /* Terminador. */
    var tg = starCtx.createRadialGradient(cx + R * 0.55, cy + R * 0.5, R * 0.1, cx, cy, R * 1.2);
    tg.addColorStop(0, 'rgba(2,6,23,0.5)');
    tg.addColorStop(1, 'rgba(2,6,23,0)');
    starCtx.fillStyle = tg;
    starCtx.fillRect(cx - R, cy - R, R * 2, R * 2);
    starCtx.restore();
    /* Atmosfera: brilho azul fino na borda. */
    starCtx.globalCompositeOperation = 'lighter';
    var ag = starCtx.createRadialGradient(cx, cy, R * 0.92, cx, cy, R * 1.12);
    ag.addColorStop(0, 'rgba(125,211,252,0)');
    ag.addColorStop(0.5, 'rgba(125,211,252,0.55)');
    ag.addColorStop(1, 'rgba(125,211,252,0)');
    starCtx.fillStyle = ag;
    starCtx.beginPath(); starCtx.arc(cx, cy, R * 1.12, 0, Math.PI * 2); starCtx.fill();
    starCtx.globalCompositeOperation = 'source-over';
    starCtx.strokeStyle = 'rgba(186,230,253,0.85)';
    starCtx.lineWidth = Math.max(1, min * 0.003);
    starCtx.beginPath(); starCtx.arc(cx, cy, R, 0, Math.PI * 2); starCtx.stroke();
  }
  function drawBlackHole(sky, w, h) {
    var min = Math.min(w, h);
    starCtx.fillStyle = sky.bg; starCtx.fillRect(0, 0, w, h);
    drawBgStars(w, h);
    var cx = w / 2, cy = h * 0.46;
    var R = min * 0.17; // anel contido, bem menor que o antigo
    var rot = starT * 0.002;
    /* Disco de acreção: anel laranja fino e uniforme. */
    starCtx.globalCompositeOperation = 'lighter';
    var rg = starCtx.createRadialGradient(cx, cy, R * 0.5, cx, cy, R);
    rg.addColorStop(0, 'rgba(0,0,0,0)');
    rg.addColorStop(0.6, 'rgba(249,115,22,0.55)');
    rg.addColorStop(0.78, 'rgba(234,88,12,0.35)');
    rg.addColorStop(1, 'rgba(0,0,0,0)');
    starCtx.fillStyle = rg;
    starCtx.beginPath(); starCtx.arc(cx, cy, R, 0, Math.PI * 2); starCtx.fill();
    /* Ponto mais brilhante do disco, girando. */
    starCtx.strokeStyle = 'rgba(253,200,90,0.95)';
    starCtx.lineWidth = R * 0.14;
    starCtx.lineCap = 'round';
    starCtx.beginPath(); starCtx.arc(cx, cy, R * 0.72, rot, rot + 1.9); starCtx.stroke();
    starCtx.globalCompositeOperation = 'source-over';
    /* Anel de fótons + a sombra (o buraco em si). */
    starCtx.strokeStyle = 'rgba(253,230,138,0.9)';
    starCtx.lineWidth = Math.max(1, min * 0.003);
    starCtx.beginPath(); starCtx.arc(cx, cy, R * 0.56, 0, Math.PI * 2); starCtx.stroke();
    starCtx.fillStyle = '#000';
    starCtx.beginPath(); starCtx.arc(cx, cy, R * 0.54, 0, Math.PI * 2); starCtx.fill();
  }
  function drawScene(sky, w, h) {
    if (sky.scene === 'galaxy') drawGalaxy(sky, w, h);
    else if (sky.scene === 'nebula') drawNebula(sky, w, h);
    else if (sky.scene === 'mars') drawMars(sky, w, h);
    else if (sky.scene === 'earth') drawEarth(sky, w, h);
    else if (sky.scene === 'blackhole') drawBlackHole(sky, w, h);
    else { starCtx.fillStyle = sky.bg; starCtx.fillRect(0, 0, w, h); drawBgStars(w, h); }
  }
  function starDraw() {
    if (!starCanvas || !starCtx) return;
    starSize();
    var sky = starSky || SKY_ESTRELAS;
    var w = starCanvas.width, h = starCanvas.height;
    var min = Math.min(w, h);
    starT++;
    /* Cenas dos 5 temas novos: cada uma desenha o seu objeto. O Estrelas
       (sem `scene`) cai no caminho antigo das estrelinhas voando. */
    if (sky.scene && sky.scene !== 'stars') {
      drawScene(sky, w, h);
      starRaf = requestAnimationFrame(starDraw);
      return;
    }
    starCtx.fillStyle = sky.bg;
    starCtx.fillRect(0, 0, w, h);
    /* Nebulosas: manchas suaves de cor (ou um anel, no Buraco Negro),
       somadas por cima do fundo com 'lighter' para brilharem. */
    if (sky.nebula && sky.nebula.length) {
      starCtx.globalCompositeOperation = 'lighter';
      for (var n = 0; n < sky.nebula.length; n++) {
        var nb = sky.nebula[n];
        var nx = nb.x * w, ny = nb.y * h, nr = nb.r * min;
        var g = starCtx.createRadialGradient(nx, ny, 0, nx, ny, nr);
        if (nb.ring) {
          g.addColorStop(0, 'rgba(0,0,0,0)');
          g.addColorStop(0.55, 'rgba(0,0,0,0)');
          g.addColorStop(0.72, nb.color);
          g.addColorStop(1, 'rgba(0,0,0,0)');
        } else {
          g.addColorStop(0, nb.color);
          g.addColorStop(1, 'rgba(0,0,0,0)');
        }
        starCtx.fillStyle = g;
        starCtx.fillRect(nx - nr, ny - nr, nr * 2, nr * 2);
      }
      starCtx.globalCompositeOperation = 'source-over';
    }
    var cx = w / 2, cy = h / 2;
    var speed = sky.speed; // devagar e suave
    for (var i = 0; i < starStars.length; i++) {
      var s = starStars[i];
      s.z -= speed;
      if (s.z <= 0.01) { s.z = 1; s.x = Math.random() - 0.5; s.y = Math.random() - 0.5; }
      var scale = 1 / s.z;
      var x = cx + s.x * scale * min * 0.5;
      var y = cy + s.y * scale * min * 0.5;
      var size = Math.max(0.5, (1 - s.z) * 3);
      var alpha = Math.min(1, (1 - s.z) * 1.2);
      if (sky.twinkle) alpha *= 1 - sky.twinkle + sky.twinkle * (0.5 + 0.5 * Math.sin(starT * 0.05 + s.ph));
      starCtx.fillStyle = hexA(s.c, alpha);
      starCtx.beginPath();
      starCtx.arc(x, y, size, 0, Math.PI * 2);
      starCtx.fill();
    }
    starRaf = requestAnimationFrame(starDraw);
  }
  function startStars(sky) {
    stopStars();
    starSky = sky || SKY_ESTRELAS;
    starCanvas = document.createElement('canvas');
    starCanvas.id = 'gp-estrelas-canvas';
    starCanvas.style.cssText = 'position:fixed;inset:0;width:100vw;height:100vh;z-index:-1;pointer-events:none;';
    document.body.appendChild(starCanvas);
    starCtx = starCanvas.getContext('2d');
    starStars = [];
    if (starSky.scene && starSky.scene !== 'stars') {
      /* Cenas: estrelas de fundo paradas e fracas (não voam). */
      var n = starSky.bgStars || 40;
      for (var i = 0; i < n; i++) starStars.push({ x: Math.random(), y: Math.random(), r: 0.6 + Math.random() * 1.1, c: starSky.colors[Math.floor(Math.random() * starSky.colors.length)], a: 0.25 + Math.random() * 0.45, ph: Math.random() * Math.PI * 2 });
    } else {
      for (var j = 0; j < starSky.count; j++) starStars.push({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random(), c: starSky.colors[Math.floor(Math.random() * starSky.colors.length)], ph: Math.random() * Math.PI * 2 });
    }
    starSize();
    starRaf = requestAnimationFrame(starDraw);
  }
  function stopStars() {
    if (starRaf) { cancelAnimationFrame(starRaf); starRaf = 0; }
    if (starCanvas && starCanvas.parentNode) starCanvas.parentNode.removeChild(starCanvas);
    starCanvas = null; starCtx = null; starStars = []; starSky = null; starT = 0;
  }

  function apply(name) {
    if (!THEMES[name]) name = 'estrelas';
    var t = THEMES[name];
    if (t.sky && !somenteBarra()) { startStars(t.sky); } else { stopStars(); }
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

    var list = document.createElement('div');
    list.className = 'gp-tema-list';
    panel.appendChild(list);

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
         do padrão (25–40px), senão o padrão não aparece e só se vê cor chapada.
         Os 5 temas espaciais novos trazem `preview`: uma miniatura estática
         da cena (galáxia, nebulosa, planeta, anel), porque o fundo deles é
         o canvas animado e não um padrão CSS. */
      if (t.preview) {
        sw.style.background = t.preview;
        sw.style.backgroundSize = 'cover';
      } else {
        sw.style.backgroundColor = t.bg;
        sw.style.backgroundImage = t.pattern;
        sw.style.backgroundSize = t.patternSize;
        sw.style.backgroundRepeat = 'repeat';
      }
      var nm = document.createElement('span');
      nm.className = 'gp-tema-nome';
      nm.textContent = t.nome;
      var chk = document.createElement('span');
      chk.className = 'gp-tema-check';
      opt.appendChild(sw);
      opt.appendChild(nm);
      opt.appendChild(chk);
      opt.addEventListener('click', function () { apply(key); });
      list.appendChild(opt);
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
    /* A barra pode ser <nav>, .topbar, .std-bar (rádio) ou .header-left
       (Tempo: a barra é <header class="tempo-head"><div class="header-left">).
       Sem o .header-left, o Tempo ficava sem engrenagem. */
    var nav = document.querySelector('nav') || document.querySelector('.topbar') || document.querySelector('.std-bar') || document.querySelector('.header-left');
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
    if (sobre) {
      /* "Sobre" pode estar dentro de um <li> (ex.: Notícias usa <ul><li><a>):
         nesse caso a engrenagem vai num <li> novo, logo depois do <li> do
         "Sobre", dentro do mesmo <ul> — senão ela cai para baixo da barra,
         fora da lista, com tamanho diferente. */
      var li = sobre.closest ? sobre.closest('li') : null;
      if (li && li.parentNode) {
        var gearLi = document.createElement('li');
        gearLi.className = 'gp-tema-gear-li';
        gearLi.appendChild(btn);
        li.parentNode.insertBefore(gearLi, li.nextSibling);
      } else if (sobre.parentNode === nav) {
        nav.insertBefore(btn, sobre.nextSibling);
      } else {
        nav.appendChild(btn);
      }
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
