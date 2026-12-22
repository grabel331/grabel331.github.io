/* Carregar da biblioteca de músicas (mesma API do player/DJ):
   lista as faixas de https://github.com/0x00g4b/musicas (pasta musicas/)
   e carrega a escolhida no editor (ou na faixa selecionada do multitrack). */
(function ( w, d, PKAE ) {
'use strict';

var GITHUB_OWNER = '0x00g4b';
var GITHUB_REPO = 'musicas';
var GITHUB_BRANCH = 'main';
var MUSIC_FOLDER = 'https://raw.githubusercontent.com/0x00g4b/musicas/main/musicas/';
var CACHE_KEY = 'gp_editor_tracks_cache_v1';
var CACHE_TTL_MS = 6 * 60 * 60 * 1000;

function formatTitle ( file ) {
	return file.replace (/\.[^.]+$/, '').replace (/[-_]+/g, ' ').replace (/\s+/g, ' ').trim ();
}

function readCache () {
	try {
		var raw = w.localStorage && w.localStorage.getItem (CACHE_KEY);
		if (!raw) return null;
		var data = JSON.parse (raw);
		if (!data || !data.tracks || !data.savedAt) return null;
		if (Date.now () - data.savedAt > CACHE_TTL_MS) return null;
		return data.tracks;
	} catch ( e ) { return null; }
}

function writeCache ( tracks ) {
	try { w.localStorage && w.localStorage.setItem (CACHE_KEY, JSON.stringify ({ tracks: tracks, savedAt: Date.now () })); } catch ( e ) {}
}

function fetchTracks () {
	var apiUrl = 'https://api.github.com/repos/' + GITHUB_OWNER + '/' + GITHUB_REPO + '/contents/musicas?ref=' + GITHUB_BRANCH;
	return fetch (apiUrl, { cache: 'no-store' }).then (function ( res ) {
		if (!res.ok) throw new Error ('GitHub API indisponível');
		return res.json ();
	}).then (function ( items ) {
		if (!Array.isArray (items)) throw new Error ('Resposta inválida');
		var tracks = items
			.filter (function ( it ) { return it && it.type === 'file' && typeof it.name === 'string' && /\.(mp3|ogg|wav|m4a|flac)$/i.test (it.name); })
			.map (function ( it, i ) { return { id: 'gh-' + i + '-' + it.name, title: formatTitle (it.name), file: it.name }; });
		if (tracks.length) writeCache (tracks);
		return tracks;
	});
}

function loadTrack ( file, title, modal ) {
	var url = MUSIC_FOLDER + encodeURIComponent (file);
	if (PKAE.fireEvent ('RequestLoadURL', url) !== true)
		PKAE.engine.LoadURL (url);
	if (modal) modal.Destroy ();
}

function openLibrary () {
	var allTracks = [];
	var modal = new PKSimpleModal ({
		title: 'Carregar da biblioteca',
		ondestroy: function ( q ) {
			PKAE.ui.InteractionHandler.on = false;
			PKAE.ui.KeyHandler.removeCallback ('modalTemp');
		},
		buttons: [],
		body:
			'<div style="max-width:560px;width:calc(100vw - 60px);">' +
			'<input class="pk_txt" id="gp-lib-search" type="text" placeholder="Buscar música..." style="width:100%;margin-bottom:8px" />' +
			'<div id="gp-lib-status" style="font-size:12px;color:#95c6c6;margin-bottom:6px">Carregando músicas...</div>' +
			'<div id="gp-lib-list" style="max-height:calc(100vh - 340px);min-height:120px;overflow:auto;-webkit-overflow-scrolling:touch"></div>' +
			'</div>',
		setup: function ( q ) {
			PKAE.ui.InteractionHandler.checkAndSet ('modal');
			PKAE.ui.KeyHandler.addCallback ('modalTemp', function ( e ) {
				q.Destroy ();
			}, [27]);

			var listEl = q.el_body.querySelector ('#gp-lib-list');
			var statusEl = q.el_body.querySelector ('#gp-lib-status');
			var searchEl = q.el_body.querySelector ('#gp-lib-search');

			function render ( filter ) {
				var query = (filter || '').trim ().toLowerCase ();
				var shown = allTracks.filter (function ( t ) {
					return !query || t.title.toLowerCase ().indexOf (query) !== -1 || t.file.toLowerCase ().indexOf (query) !== -1;
				});
				listEl.innerHTML = '';
				statusEl.textContent = shown.length + ' músicas' + (query ? ' (filtradas de ' + allTracks.length + ')' : '');
				shown.slice (0, 200).forEach (function ( t ) {
					var row = d.createElement ('div');
					row.style.cssText = 'display:flex;align-items:center;gap:8px;padding:7px 4px;border-bottom:1px solid rgba(255,255,255,.07);cursor:pointer';
					var span = d.createElement ('span');
					span.style.cssText = 'flex:1;overflow:hidden;text-overflow:ellipsis;white-space:nowrap';
					span.textContent = t.title;
					row.appendChild (span);
					row.addEventListener ('click', function () { loadTrack (t.file, t.title, q); });
					listEl.appendChild (row);
				});
				if (shown.length > 200) statusEl.textContent += ' — mostrando as 200 primeiras, refine a busca.';
				if (!shown.length) statusEl.textContent = 'Nenhuma música encontrada.';
			}

			searchEl.addEventListener ('input', function ( e ) { render (e.target.value); });
			setTimeout (function () { searchEl.focus (); }, 60);

			var cached = readCache ();
			if (cached && cached.length) {
				allTracks = cached;
				render ('');
			}
			fetchTracks ().then (function ( tracks ) {
				allTracks = tracks;
				render (searchEl.value);
			}).catch (function ( err ) {
				if (!allTracks.length) {
					statusEl.textContent = 'Não foi possível carregar a biblioteca (' + (err && err.message ? err.message : 'erro de rede') + '). Tente de novo mais tarde.';
				}
			});
		}
	});
	modal.Show ();
}

PKAE.listenFor ('RequestOpenLibrary', openLibrary);

})( window, document, PKAudioEditor );
