/* ══════════════════════════════════════
    TOCADOR — player oficial do YouTube, usado pelo app Música (telefone) e pelo Windows Media Player
    Os botões são do site; o vídeo fica sempre à vista, como o YouTube pede.
══════════════════════════════════════ */
function tocador(host, on) {
    let p = null, ready = false, next = null, dead = false, state = -1;
    const api = tocador.api = tocador.api || new Promise((ok, no) => {
        if (window.YT && YT.Player) return ok(); const old = window.onYouTubeIframeAPIReady; window.onYouTubeIframeAPIReady = () => { if (old) old(); ok(); };
        const s = document.createElement('script'); s.src = 'https://www.youtube.com/iframe_api'; s.onerror = () => { tocador.api = null; s.remove(); no(); }; document.head.appendChild(s);
    });
    const slot = document.createElement('div'); host.appendChild(slot);
    api.then(() => {
        if (dead) return;
        p = new YT.Player(slot, { host: 'https://www.youtube-nocookie.com', width: '100%', height: '100%', ...(next ? { videoId: next.id } : {}), playerVars: { playsinline: 1, controls: 0, disablekb: 1, fs: 0, rel: 0, origin: location.origin },
            events: { onReady: () => { ready = true; if (dead) return; on('pronto'); if (next && next.go) p.loadVideoById(next.id); }, onStateChange: e => { state = e.data; if (state === 5 && next) solta(next); if (!dead) on('estado', e.data); }, onError: e => { if (!dead) on('erro', e.data); } } });
    }, () => { if (!dead) on('semrede'); });
    /* play pedido enquanto o YouTube ainda prepara o vídeo: espera ficar pronto */
    const solta = n => { if (n !== next || !n.wait || dead) return; n.wait = false; if (n.go) p.playVideo(); };
    const has = f => ready && p && typeof p[f] === 'function';
    return {
        prepara(id) { next = { id }; if (has('cueVideoById')) { next.wait = true; p.cueVideoById(id); } }, toca(id) { next = { id, go: true }; if (has('loadVideoById')) p.loadVideoById(id); },
        segue() { if (next) next.go = true; if (!has('playVideo')) return; if (next && next.wait) setTimeout(solta, 1200, next); else p.playVideo(); }, pausa() { if (next) next.go = false; if (has('pauseVideo')) p.pauseVideo(); },
        vai(s) { if (has('seekTo')) p.seekTo(s, true); }, volume(v) { if (has('setVolume')) p.setVolume(v); },
        tempo: () => (has('getCurrentTime') && p.getCurrentTime()) || 0, dura: () => (has('getDuration') && p.getDuration()) || 0, tocando: () => state === 1 || state === 3,
        fim() { dead = true; if (p && p.destroy) try { p.destroy(); } catch (e) { } host.textContent = ''; }
    };
}
