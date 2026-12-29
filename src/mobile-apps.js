/* ══════════════════════════════════════
    TELEFONE — lista dos apps que vieram do Windows e das pastas
    O código deles fica em mobile-xp.js e mobile-cartas.js, baixados só quando a pessoa abre um.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { APPS, G } = F, S = 'src/img/system/';
    const img = f => `<img src="${S + f}" alt="" loading="lazy">`, white = G('#fdfdfd', '#c3cbd8');
    const got = {};
    F.need = files => files.reduce((p, f) => p.then(() => got[f] = got[f] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'src/' + f + '.js'; s.onload = ok; s.onerror = () => { got[f] = null; s.remove(); no(); }; document.head.appendChild(s); })), Promise.resolve());
    F.XP = {};
    const lazy = (name, files) => (el, sub) => {
        let dead = false, clean = null; el.innerHTML = '<p class="f-wait">Carregando…</p>';
        const run = () => F.need(files).then(() => { if (!dead) { el.innerHTML = ''; clean = F.XP[name](el, sub) || null; el.scrollTop = 0; } }, () => { if (!dead) { el.innerHTML = '<div class="f-wait"><p>Não deu para carregar.</p><button class="f-btn">Tentar de novo</button></div>'; el.querySelector('button').onclick = run; } });
        run(); return () => { dead = true; if (clean) clean(); el.onclick = null; };
    };
    const xp = ['dados', 'mobile-xp'], add = (id, name, icon, color, o) => { APPS[id] = Object.assign({ name, icon, color, needsDom: true, open: lazy(id, xp) }, o || {}); };

    add('twitter', 'Twitter', F.svg('<path d="M22 5.900c-.700.300-1.500.500-2.300.600.800-.500 1.500-1.300 1.800-2.200-.800.500-1.700.800-2.600 1a4.100 4.100 0 0 0-7 3.700A11.600 11.600 0 0 1 3.400 4.700a4.100 4.100 0 0 0 1.300 5.500c-.700 0-1.300-.200-1.900-.500 0 2 1.400 3.700 3.300 4-.600.200-1.200.200-1.900.100.500 1.600 2 2.800 3.800 2.800A8.300 8.300 0 0 1 2 18.300a11.600 11.600 0 0 0 17.900-10.300c.800-.600 1.500-1.300 2.100-2.100z"/>'), G('#7ed1f5', '#1a8fc9'));
    add('email', 'E-mail', F.svg('<path d="M2 4h20v16h-3V9l-7 5.500L5 9v11H2z"/>'), G('#f5716a', '#b3201b'));
    add('navegador', 'Navegador', img('chrome-icon.png'), white);
    add('youtube', 'YouTube', F.svg('<path fill-rule="evenodd" d="M4 5h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm6 3.500v7l6-3.500z"/>'), G('#f2635b', '#a80f0f'), { quiet: true });
    add('musica', 'Música', img('media-player-icon.png'), white);
    add('fotos', 'Fotos', img('minhas-imagens.ico'), white, { title: s => ({ fundos: 'Papéis de parede', site: 'Do site', familia: 'Família', edmundo: 'Edmundo', palestras: 'Palestras' }[s]) });
    add('camera', 'Câmera', F.svg('<path fill-rule="evenodd" d="M8 4h8l1.500 3H22v13H2V7h4.500zm4 4.500a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/>'), G('#b9c0ca', '#4a525e'), { quiet: true });
    add('documentos', 'Documentos', img('meus-documentos-icon.ico'), white, { title: s => (F.docTitle ? F.docTitle(s) : ''), up: s => (/^(dl|pen)-/.test(s) ? 'documentos/' + (s[0] === 'd' ? 'downloads' : 'pendrive') : 'documentos') });
    add('blog', 'Blog', F.svg('<path d="M4 4a16 16 0 0 1 16 16h-4A12 12 0 0 0 4 8zm0 7a9 9 0 0 1 9 9H9a5 5 0 0 0-5-5zm2.500 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/>'), G('#ffb04d', '#d25d00'));
    add('notas', 'Notas', img('bloco-de-notas-icon.png'), G('#fff3a8', '#e0c34a'));
    add('relogio', 'Relógio', F.svg('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.500a7.500 7.500 0 1 1 0 15 7.500 7.500 0 0 1 0-15zM11 7h2v4.500l3.500 2-1 1.700L11 12.700z"/>'), G('#6b7482', '#1e232b'));
    /* internet */
    add('baixaki', 'Baixaki', img('download.png'), G('#ffd76a', '#e08a00'));
    add('limewire', 'LimeWire', img('limewire.png'), white);
    /* utilitários */
    add('paint', 'Paint', img('paint.webp'), white, { quiet: true });
    add('gravador', 'Gravador', img('sound-recorder.png'), white, { quiet: true });
    add('caracteres', 'Caracteres', img('charmap.png'), white);
    add('terminal', 'Prompt', F.svg('<path d="M3 5.500L5 4l7 7.500L5 19l-2-1.500 5.500-6zM12 17h9v2.500h-9z"/>'), G('#4a4a4a', '#000'), { title: () => 'Prompt de Comando', quiet: true });
    add('tarefas', 'Tarefas', img('task-manager.png'), white);
    add('defrag', 'Desfrag.', img('desfragmentador.ico'), white, { title: () => 'Desfragmentador' });
    add('antivirus', 'Antivírus', img('avast-icon.svg'), white);
    add('lixeira', 'Lixeira', img('lixeira-icon.webp'), white);
    add('clippy', 'Clippy', '<span class="f-clip"></span>', G('#fffbe0', '#e8d98a'));
    /* jogos */
    const cards = ['mobile-cartas'], game = (id, name, icon, color, files, o) => add(id, name, icon, color, Object.assign({ quiet: true, open: lazy(id, files) }, o || {}));
    game('paciencia', 'Paciência', img('solitaire.png'), white, cards);
    game('freecell', 'FreeCell', img('freecell.png'), white, cards);
    game('pinball', 'Pinball', img('pinball.png'), G('#4a4f9c', '#14163f'), ['pinball', 'mobile-cartas']);
    game('minecraft', 'Minecraft', '<img src="src/img/minecfrat.webp" alt="" loading="lazy">', G('#a9d977', '#4d8a26'), ['minecraft', 'mobile-cartas']);

    /* ── pastas ── */
    const folder = (id, name, list) => {
        list = list.filter(k => APPS[k]); list.forEach(k => { APPS[k].folder = id; });
        APPS[id] = { name, folderOf: list, icon: `<span class="f-minis">${list.slice(0, 9).map(k => `<i style="--c:${APPS[k].color}">${APPS[k].icon}</i>`).join('')}</span>`, color: 'linear-gradient(180deg,rgba(255,255,255,.55),rgba(40,50,70,.55))',
            open: el => { el.innerHTML = `<nav class="f-folder" aria-label="${name}">${list.map(F.iconOf).join('')}</nav>`; el.onclick = e => { const i = e.target.closest('[data-app]'); if (i && APPS[i.dataset.app].run) { e.preventDefault(); APPS[i.dataset.app].run(); } }; return () => { el.onclick = null; }; } };
    };
    folder('jogos', 'Jogos', ['mergulho', 'minado', 'cobrinha', 'pinball', 'minecraft', 'paciencia', 'freecell']);
    folder('internet', 'Internet', ['navegador', 'youtube', 'baixaki', 'limewire', 'linkedin', 'github']);
    folder('utilitarios', 'Utilitários', ['calculadora', 'listas', 'paint', 'gravador', 'caracteres', 'terminal', 'tarefas', 'defrag', 'antivirus', 'lixeira', 'clippy', 'xp']);

    /* ── telas extras de apps que já existiam ── */
    const orkut = APPS.orkut.open, comm = lazy('comunidade', xp); APPS.orkut.open = (el, s) => (s ? comm(el, s) : orkut(el));
    APPS.orkut.title = s => (s ? 'Comunidade' : ''); APPS.orkut.up = s => (s.includes('~') ? 'orkut/' + s.split('~')[0] : 'orkut');
    const set = APPS.ajustes.open, more = lazy('ajuste', xp); APPS.ajustes.needsDom = true; APPS.ajustes.open = (el, s) => (s ? more(el, s) : set(el)); APPS.ajustes.title = s => ({ sistema: 'Sobre o telefone', impressora: 'Impressora' }[s]);
})();
