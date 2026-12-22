(function ( w, d, PKAE ) {
'use strict';

setTimeout(function () {
	if (/(^|[?&])skipintro=1(&|$)/.test (w.location.search)) return ;
	var scroll_hint = 0;
	var showScrollHint = function () {
		var tbc, el, r;
		if (!PKAE.isMobile || scroll_hint) return ;
		scroll_hint = 1;
		tbc = PKAE.ui.el.getElementsByClassName ('pk_tbc')[0];
		if (!tbc || tbc.scrollWidth <= tbc.clientWidth + 2) return ;
		el = d.createElement ('i');
		r = tbc.getBoundingClientRect ();
		el.className = 'pk_tbhint';
		el.innerHTML = '&#8250;';
		el.style.top = ((r.top + r.height / 2 - 12) >> 0) + 'px';
		PKAE.ui.el.appendChild ( el );
		setTimeout (function () {
			el.parentNode && el.parentNode.removeChild ( el );
		}, 3000);
	};

	PKAudioEditor._deps.Wlc = function () {
			var body_str = '';
			var body_str2 = '';
			var mobile_note = '';

			if (PKAE.isMobile) {
				mobile_note = '(Otimizado para computador — no celular algumas funções podem ficar apertadas)<br/><br/>';
				body_str = 'Dicas:<br/>Confira se o celular não está no modo silencioso, senão você não ouve o áudio.'+
				'<br/><br/>';
			}
			else {
				body_str = 'Dicas:<br/>A maioria dos atalhos usa <strong>Shift + <u>tecla</u></strong>. (ex.: Shift+Z desfaz, Shift+C copia, Shift+X recorta... etc )<br/><br/>';
				body_str2 = 'Código-fonte no <a href="https://github.com/pkalogiros/audiomass" target="_blank">Github</a> (projeto AudioMass, licença MIT)<br/><br/>';
			}

			// Bem-vindo ao Editor de Áudio,
			var md = new PKSimpleModal({
				title: '<font style="font-size:15px">Bem-vindo ao Editor de Áudio</font>',
				ondestroy: function( q ) {
					PKAE.ui.InteractionHandler.on = false;
					PKAE.ui.KeyHandler.removeCallback ('modalTemp');
					showScrollHint ();
			},
			body:'<div style="overflow:auto;-webkit-overflow-scrolling:touch;max-width:580px;width:calc(100vw - 40px);max-height:calc(100vh - 340px);min-height:110px;font-size:13px; color:#95c6c6;padding-top:7px;">'+
				mobile_note+
				'O Editor de Áudio é uma ferramenta gratuita e de código aberto para editar áudio e ondas sonoras direto no navegador.<br />Roda tudo no navegador, sem servidor e sem instalar nada!'+
				'<br/><br/>'+
				body_str+
				'Você pode carregar qualquer áudio que o navegador suporte — do computador, de uma URL ou da biblioteca de músicas — e fazer operações como fade in, cortar, recortar, mudar o volume '+
				'e aplicar vários efeitos de áudio.<br/><br/>'+
				body_str2+
				'</div>',
			setup:function( q ) {
					PKAE.ui.InteractionHandler.checkAndSet ('modal');
					PKAE.ui.KeyHandler.addCallback ('modalTemp', function ( e ) {
						q.Destroy ();
					}, [27]);

					// ------
					var scroll = q.el_body.getElementsByTagName('div')[0];
					scroll.addEventListener ('touchstart', function(e){
						e.stopPropagation ();
					}, false);
					scroll.addEventListener ('touchmove', function(e){
						e.stopPropagation ();
					}, false);

					// ------
				}
			});
			md.Show ();
			document.getElementsByClassName('pk_modal_cancel')[0].innerHTML = '&nbsp; &nbsp; &nbsp; OK &nbsp; &nbsp; &nbsp;';
	};

	var change = 99;
	var exists = w.localStorage && w.localStorage.getItem ('k');

	if (!exists) {
		change = 0;
		w.localStorage && w.localStorage.setItem ('k', 1);
	}

	if ( ((Math.random () * 100) >> 0) < change) return ;
	PKAudioEditor._deps.Wlc ();

}, 320);

})( window, document, PKAudioEditor );
