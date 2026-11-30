// =====================================================================
// MÚSICA AMBIENTE
// ---------------------------------------------------------------------
// Duas opções (use uma):
//
// 1) PLAYLIST DO SPOTIFY — cole o link da playlist abaixo.
//    Quem está logado no Spotify ouve as faixas completas; quem não está
//    ouve trechos de 30 segundos (regra do Spotify).
//
// 2) ARQUIVOS MP3 — coloque os arquivos na pasta musica/ e liste em
//    MUSICAS. Toca completo para todo mundo. Se houver MP3s, eles têm
//    prioridade sobre o Spotify.
//
// Os navegadores não deixam o som começar sozinho: a música só toca
// depois que a pessoa clica no botão "Música". Com a música ligada, o site
// troca de página sem recarregar, para a música não parar.
// =====================================================================

const MUSICA_SPOTIFY = 'https://open.spotify.com/playlist/71dSr5WJXzZICGVGQdYf0Y';

const MUSICAS = [
  // { arquivo: 'musica/01.mp3', titulo: 'Nome da faixa', artista: 'Artista' },
];

const MUSICA_VOLUME = 0.35; // 0 a 1 (só para MP3; no Spotify o volume é do player)

(() => {
  const spotifyUri = (MUSICA_SPOTIFY.match(/open\.spotify\.com\/(playlist|album|track)\/([A-Za-z0-9]+)/) || [])
    .slice(1).join(':');
  const modo = MUSICAS.length ? 'mp3' : spotifyUri ? 'spotify' : '';
  if (!modo) return;

  // ----- memória (pode falhar em aba anônima: tudo protegido) -----
  const CHAVE = 'saintclair-musica';
  const ler = () => { try { return JSON.parse(localStorage.getItem(CHAVE)) || {}; } catch { return {}; } };
  const salvar = s => { try { localStorage.setItem(CHAVE, JSON.stringify(s)); } catch {} };
  const memoria = ler();

  // ----- estado comum -----
  let ligada = false;   // a pessoa quer música
  let tocando = false;  // está saindo som de fato (anima as barrinhas)

  const btn = document.createElement('button');
  btn.type = 'button';
  btn.className = 'sound';
  const barras = '<span class="sound__bars" aria-hidden="true"><i></i><i></i><i></i><i></i></span>';
  // Logo oficial do Spotify (Simple Icons, CC0)
  const logoSpotify = '<svg class="sound__logo" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 0C5.4 0 0 5.4 0 12s5.4 12 12 12 12-5.4 12-12S18.66 0 12 0zm5.521 17.34c-.24.359-.66.48-1.021.24-2.82-1.74-6.36-2.101-10.561-1.141-.418.122-.779-.179-.899-.539-.12-.421.18-.78.54-.9 4.56-1.021 8.52-.6 11.64 1.32.42.18.479.659.301 1.02zm1.44-3.3c-.301.42-.841.6-1.262.3-3.239-1.98-8.159-2.58-11.939-1.38-.479.12-1.02-.12-1.14-.6-.12-.48.12-1.021.6-1.141C9.6 9.9 15 10.561 18.72 12.84c.361.181.54.78.241 1.2zm.12-3.36C15.24 8.4 8.82 8.16 5.16 9.301c-.6.179-1.2-.181-1.38-.721-.18-.601.18-1.2.72-1.381 4.26-1.26 11.28-1.02 15.721 1.621.539.3.719 1.02.419 1.56-.299.421-1.02.599-1.559.3z"/></svg>';
  btn.innerHTML = modo === 'spotify'
    ? `${logoSpotify}<span class="sound__eq" aria-hidden="true"><i></i><i></i><i></i></span><span class="sound__label">Música</span>`
    : `${barras}<span class="sound__label">Música</span>`;
  if (modo === 'spotify') btn.classList.add('sound--spotify');
  document.querySelector('.header__right')?.prepend(btn);

  function render() {
    btn.setAttribute('aria-pressed', String(ligada));
    btn.setAttribute('aria-label', ligada ? 'Desligar música' : 'Ligar música');
    btn.title = ligada ? 'Desligar música' : 'Ligar música';
    btn.classList.toggle('is-playing', tocando);
    document.body.classList.toggle('musica-on', ligada);
  }

  const motor = modo === 'mp3' ? criarMp3() : criarSpotify();

  function ligar() { ligada = true; render(); motor.ligar(); guardar(); }
  function desligar() { ligada = false; tocando = false; render(); motor.desligar(); guardar(); }
  function guardar() { salvar({ ligada, ...motor.posicao() }); }

  btn.addEventListener('click', () => (ligada ? desligar() : ligar()));
  addEventListener('pagehide', guardar);

  // Estava ligada na visita anterior? Volta no primeiro clique/toque/tecla.
  if (memoria.ligada) {
    const retomar = e => {
      if (ligada || e.target.closest?.('.sound, .player')) return;
      ligar();
    };
    ['pointerdown', 'keydown'].forEach(ev =>
      document.addEventListener(ev, retomar, { once: true, capture: true }));
  }
  render();

  // ===================================================================
  // MP3
  // ===================================================================
  function criarMp3() {
    let faixa = Number.isInteger(memoria.faixa) && memoria.faixa < MUSICAS.length ? memoria.faixa : 0;
    const audio = new Audio();
    audio.preload = 'none';
    audio.volume = 0;

    let fadeRaf;
    function fade(alvo, ms = 900, fim) {
      cancelAnimationFrame(fadeRaf);
      const ini = audio.volume, t0 = performance.now();
      const passo = t => {
        const k = Math.min(1, (t - t0) / ms);
        audio.volume = Math.min(1, Math.max(0, ini + (alvo - ini) * k));
        if (k < 1) fadeRaf = requestAnimationFrame(passo); else fim?.();
      };
      fadeRaf = requestAnimationFrame(passo);
    }

    function carregar(i, tempo = 0) {
      faixa = (i + MUSICAS.length) % MUSICAS.length;
      audio.src = MUSICAS[faixa].arquivo;
      if (tempo) audio.addEventListener('loadedmetadata', () => { audio.currentTime = tempo; }, { once: true });
      if ('mediaSession' in navigator) {
        navigator.mediaSession.metadata = new MediaMetadata({
          title: MUSICAS[faixa].titulo || 'Saint Clair',
          artist: MUSICAS[faixa].artista || 'Saint Clair',
          artwork: [{ src: 'img/brand/monograma-navy.png', sizes: '420x335', type: 'image/png' }],
        });
      }
    }
    const proxima = () => { carregar(faixa + 1); if (ligada) audio.play().catch(() => {}); };

    audio.addEventListener('playing', () => { tocando = true; erros = 0; render(); });
    audio.addEventListener('pause', () => { tocando = false; render(); });
    audio.addEventListener('ended', proxima);
    let erros = 0;
    audio.addEventListener('error', () => {
      if (!audio.src || !ligada) return;
      if (++erros >= MUSICAS.length) { desligar(); return; } // nenhum arquivo funciona
      proxima();
    });
    setInterval(() => { if (ligada) guardar(); }, 5000);

    if ('mediaSession' in navigator) {
      navigator.mediaSession.setActionHandler('play', ligar);
      navigator.mediaSession.setActionHandler('pause', desligar);
      navigator.mediaSession.setActionHandler('nexttrack', proxima);
    }

    return {
      ligar() {
        if (!audio.src) carregar(faixa, memoria.tempo || 0);
        audio.play().then(() => fade(MUSICA_VOLUME)).catch(() => {});
      },
      desligar() { fade(0, 400, () => audio.pause()); },
      posicao: () => ({ faixa, tempo: Math.floor(audio.currentTime || 0) }),
    };
  }

  // ===================================================================
  // SPOTIFY (player oficial incorporado)
  // ===================================================================
  function criarSpotify() {
    let controller = null;
    let api = null;

    // Painel pequeno com o player (fica fora do <main>, sobrevive à navegação)
    const painel = document.createElement('div');
    painel.className = 'player';
    painel.hidden = true;
    painel.setAttribute('role', 'region');
    painel.setAttribute('aria-label', 'Música');
    painel.innerHTML = `
      <div class="player__head">
        <span>Trilha Saint Clair</span>
        <span class="player__hint">Toque no ▶ para começar</span>
        <button type="button" class="player__close" aria-label="Desligar música">&times;</button>
      </div>
      <div class="player__embed"><div class="player__loading">Carregando…</div><div id="sc-spotify"></div></div>`;
    document.body.append(painel);
    painel.querySelector('.player__close').addEventListener('click', desligar);

    function carregarApi() {
      if (api) return api;
      api = new Promise((resolve, reject) => {
        window.onSpotifyIframeApiReady = resolve;
        const s = document.createElement('script');
        s.src = 'https://open.spotify.com/embed/iframe-api/v1';
        s.async = true;
        s.onerror = reject;
        document.head.append(s);
      });
      return api;
    }

    function criarPlayer() {
      return carregarApi().then(IFrameAPI => new Promise(resolve => {
        IFrameAPI.createController(
          document.getElementById('sc-spotify'),
          { uri: `spotify:${spotifyUri}`, width: '100%', height: 80 },
          c => {
            c.addListener('ready', () => {
              painel.classList.add('is-ready');
              resolve(c);
            });
            c.addListener('playback_update', e => {
              tocando = !e.data.isPaused && !e.data.isBuffering;
              if (tocando) painel.classList.remove('precisa-toque');
              render();
            });
          });
      }));
    }

    // Alguns navegadores (principalmente no celular) só deixam o Spotify
    // começar com um toque no próprio player: mostramos uma dica.
    let dicaTimer;
    function conferirSeTocou() {
      clearTimeout(dicaTimer);
      dicaTimer = setTimeout(() => {
        if (ligada && !tocando) painel.classList.add('precisa-toque');
      }, 3000);
    }

    return {
      ligar() {
        painel.hidden = false;
        if (controller) { controller.resume(); conferirSeTocou(); return; }
        criarPlayer()
          .then(c => { controller = c; if (ligada) { c.play(); conferirSeTocou(); } })
          .catch(() => {
            painel.querySelector('.player__loading').textContent = 'Não foi possível carregar o Spotify.';
          });
      },
      desligar() {
        controller?.pause();
        clearTimeout(dicaTimer);
        painel.classList.remove('precisa-toque');
        painel.hidden = true;
      },
      posicao: () => ({}),
    };
  }
})();
