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
     Marte, Órbita e Buraco Negro — todos com o mesmo céu 3D animado do
     Estrelas (canvas fixo atrás do conteúdo), cada um com seu céu próprio
     (cor de fundo, cores das estrelas, quantidade, velocidade, brilho e
     nebulosas, e um anel no Buraco Negro).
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
    /* ---- Temas espaciais (mesmo céu 3D animado do Estrelas, com céu,
       cores de estrelas, densidade, velocidade e nebulosas próprios) ---- */
    galaxia: {
      /* Galáxia — voando dentro de uma galáxia: céu violeta profundo,
         estrelas coloridas (branca, ciano, rosa, dourada, lilás) e nuvens
         de nebulosa roxa, rosa e azul. */
      nome: 'Galáxia', bg: 'transparent', text: '#f5f3ff', navbg: 'transparent',
      navlink: '#e9d5ff', navborder: 'rgba(216,180,254,0.35)', navhover: 'rgba(216,180,254,0.12)',
      heading: '#ffffff', link: '#f0abfc', muted: '#c4b5fd',
      card: 'rgba(24,10,44,0.78)', cardborder: 'rgba(216,180,254,0.25)', accent: '#d8b4fe', scheme: 'dark',
      pattern: 'radial-gradient(circle at 20% 25%, rgba(168,85,247,0.45) 0%, transparent 45%), radial-gradient(circle at 80% 70%, rgba(236,72,153,0.40) 0%, transparent 45%), radial-gradient(circle at 65% 20%, rgba(56,189,248,0.35) 0%, transparent 40%), radial-gradient(circle at 8px 8px, rgba(255,255,255,0.8) 1px, transparent 1.5px), radial-gradient(circle at 22px 20px, rgba(165,243,252,0.7) 1px, transparent 1.5px)',
      patternSize: '100% 100%, 100% 100%, 100% 100%, 28px 28px, 28px 28px',
      sky: { bg: '#070312', colors: ['#ffffff', '#a5f3fc', '#f0abfc', '#fde68a', '#c4b5fd'], count: 170, speed: 0.0045, twinkle: 0.35,
        nebula: [
          { x: 0.18, y: 0.22, r: 0.55, color: 'rgba(168,85,247,0.30)' },
          { x: 0.82, y: 0.68, r: 0.5, color: 'rgba(236,72,153,0.25)' },
          { x: 0.62, y: 0.15, r: 0.4, color: 'rgba(56,189,248,0.22)' }
        ] }
    },
    nebulosa: {
      /* Nebulosa — nuvens coloridas no espaço: magenta, ciano e âmbar
         sobre céu azul-petróleo escuro, estrelas em tons pastéis, voo
         mais lento e calmo que o da Galáxia. */
      nome: 'Nebulosa', bg: 'transparent', text: '#ecfeff', navbg: 'transparent',
      navlink: '#67e8f9', navborder: 'rgba(103,232,249,0.35)', navhover: 'rgba(103,232,249,0.12)',
      heading: '#ffffff', link: '#f0abfc', muted: '#99f6e4',
      card: 'rgba(8,20,32,0.78)', cardborder: 'rgba(103,232,249,0.25)', accent: '#22d3ee', scheme: 'dark',
      pattern: 'radial-gradient(circle at 75% 20%, rgba(217,70,239,0.45) 0%, transparent 50%), radial-gradient(circle at 20% 75%, rgba(34,211,238,0.40) 0%, transparent 50%), radial-gradient(circle at 60% 85%, rgba(251,191,36,0.30) 0%, transparent 45%), radial-gradient(circle at 9px 9px, rgba(255,255,255,0.8) 1px, transparent 1.5px)',
      patternSize: '100% 100%, 100% 100%, 100% 100%, 30px 30px',
      sky: { bg: '#040d16', colors: ['#ffffff', '#a5f3fc', '#fbcfe8', '#fde68a', '#99f6e4'], count: 140, speed: 0.0025, twinkle: 0.4,
        nebula: [
          { x: 0.78, y: 0.18, r: 0.6, color: 'rgba(217,70,239,0.30)' },
          { x: 0.15, y: 0.72, r: 0.55, color: 'rgba(34,211,238,0.25)' },
          { x: 0.6, y: 0.9, r: 0.45, color: 'rgba(251,191,36,0.18)' }
        ] }
    },
    marte: {
      /* Marte — em pé em outro planeta: céu avermelhado e empoeirado,
         brilho quente do horizonte lá embaixo, estrelas em tons quentes
         (branca, laranja, amarelo pálido, rosa). */
      nome: 'Marte', bg: 'transparent', text: '#fff7ed', navbg: 'transparent',
      navlink: '#fdba74', navborder: 'rgba(253,186,116,0.35)', navhover: 'rgba(253,186,116,0.12)',
      heading: '#ffffff', link: '#fca5a5', muted: '#fecaca',
      card: 'rgba(46,16,8,0.78)', cardborder: 'rgba(253,186,116,0.30)', accent: '#fb923c', scheme: 'dark',
      pattern: 'radial-gradient(ellipse at 50% 110%, rgba(249,115,22,0.55) 0%, transparent 60%), linear-gradient(180deg, rgba(69,10,10,0.9) 0%, rgba(124,45,18,0.9) 100%), radial-gradient(circle at 10px 10px, rgba(255,255,255,0.7) 1px, transparent 1.5px)',
      patternSize: '100% 100%, 100% 100%, 30px 30px',
      sky: { bg: '#160806', colors: ['#ffffff', '#fdba74', '#fde68a', '#fca5a5'], count: 110, speed: 0.003, twinkle: 0.25,
        nebula: [
          { x: 0.5, y: 1.08, r: 0.95, color: 'rgba(249,115,22,0.35)' },
          { x: 0.12, y: 0.1, r: 0.4, color: 'rgba(220,38,38,0.20)' }
        ] }
    },
    orbita: {
      /* Órbita — a Terra vista do espaço: o brilho azul da atmosfera
         lá embaixo, céu quase preto e estrelas brancas e azuis. */
      nome: 'Órbita', bg: 'transparent', text: '#eff6ff', navbg: 'transparent',
      navlink: '#7dd3fc', navborder: 'rgba(125,211,252,0.35)', navhover: 'rgba(125,211,252,0.12)',
      heading: '#ffffff', link: '#93c5fd', muted: '#bfdbfe',
      card: 'rgba(6,18,38,0.78)', cardborder: 'rgba(125,211,252,0.30)', accent: '#38bdf8', scheme: 'dark',
      pattern: 'radial-gradient(ellipse at 50% 115%, rgba(37,99,235,0.65) 0%, transparent 55%), radial-gradient(circle at 50% 115%, rgba(125,211,252,0.5) 0%, transparent 35%), radial-gradient(circle at 8px 8px, rgba(255,255,255,0.85) 1px, transparent 1.5px)',
      patternSize: '100% 100%, 100% 100%, 26px 26px',
      sky: { bg: '#010610', colors: ['#ffffff', '#7dd3fc', '#dbeafe'], count: 130, speed: 0.0035, twinkle: 0.3,
        nebula: [
          { x: 0.5, y: 1.12, r: 1.05, color: 'rgba(37,99,235,0.45)' },
          { x: 0.5, y: 1.12, r: 0.7, color: 'rgba(125,211,252,0.30)' },
          { x: 0.88, y: 0.12, r: 0.35, color: 'rgba(34,211,238,0.18)' }
        ] }
    },
    'buraco-negro': {
      /* Buraco Negro — o disco de acreção: um anel laranja brilhante
         no meio do céu quase preto, com poucas estrelas brancas e
         douradas ao redor. */
      nome: 'Buraco Negro', bg: 'transparent', text: '#fafaf9', navbg: 'transparent',
      navlink: '#fbbf24', navborder: 'rgba(251,191,36,0.35)', navhover: 'rgba(251,191,36,0.12)',
      heading: '#ffffff', link: '#fcd34d', muted: '#d6d3d1',
      card: 'rgba(8,6,6,0.78)', cardborder: 'rgba(251,191,36,0.28)', accent: '#f59e0b', scheme: 'dark',
      pattern: 'radial-gradient(circle at 50% 45%, transparent 0%, transparent 28%, rgba(249,115,22,0.55) 36%, transparent 52%), radial-gradient(circle at 8px 8px, rgba(255,255,255,0.8) 1px, transparent 1.5px)',
      patternSize: '100% 100%, 28px 28px',
      sky: { bg: '#000000', colors: ['#ffffff', '#fde68a'], count: 90, speed: 0.002, twinkle: 0.2,
        nebula: [
          { x: 0.5, y: 0.45, r: 0.55, color: 'rgba(249,115,22,0.5)', ring: true },
          { x: 0.5, y: 0.45, r: 0.3, color: 'rgba(234,88,12,0.35)' }
        ] }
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

  /* Céu 3D animado dos temas espaciais (Estrelas e os novos Galáxia,
     Nebulosa, Marte, Órbita e Buraco Negro): as estrelas voam em direção a
     você, igual ao modo Estrelas do visualizador de Músicas. Um canvas fixo
     atrás do conteúdo desenha o céu; cada tema espacial traz o seu próprio
     céu (cor de fundo, paleta de estrelas, quantidade, velocidade, brilho
     e nebulosas) na propriedade `sky` do tema. O Estrelas usa o céu
     original, sem mudar nada: fundo preto, 120 estrelas brancas, 0.0035. */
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
  function starDraw() {
    if (!starCanvas || !starCtx) return;
    starSize();
    var sky = starSky || SKY_ESTRELAS;
    var w = starCanvas.width, h = starCanvas.height;
    var min = Math.min(w, h);
    starT++;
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
    for (var i = 0; i < starSky.count; i++) starStars.push({ x: Math.random() - 0.5, y: Math.random() - 0.5, z: Math.random(), c: starSky.colors[Math.floor(Math.random() * starSky.colors.length)], ph: Math.random() * Math.PI * 2 });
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
