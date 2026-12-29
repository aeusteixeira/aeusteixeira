/* ══════════════════════════════════════
    TELEFONE — lista dos apps e das pastas. Só entra o que faz sentido num telefone;
    lixeira, antivírus, prompt e afins ficam no Windows do computador.
    O código deles fica em mobile-xp.js e mobile-cartas.js, baixados só quando a pessoa abre um.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { APPS, G } = F;
    const got = {};
    F.need = files => files.reduce((p, f) => p.then(() => got[f] = got[f] || new Promise((ok, no) => { const s = document.createElement('script'); s.src = 'src/' + f + '.js'; s.onload = ok; s.onerror = () => { got[f] = null; s.remove(); no(); }; document.head.appendChild(s); })), Promise.resolve());
    F.XP = {};
    const lazy = (name, files) => (el, sub) => {
        let dead = false, clean = null; el.innerHTML = '<p class="f-wait">Carregando…</p>';
        const run = () => F.need(files).then(() => { if (!dead) { el.innerHTML = ''; clean = F.XP[name](el, sub) || null; el.scrollTop = 0; const h = el.parentNode && el.parentNode.querySelector('.f-nav h1'), t = APPS[name] && APPS[name].title && APPS[name].title(sub); if (h && t) h.textContent = t; /* alguns títulos só existem depois de carregar */ } }, () => { if (!dead) { el.innerHTML = '<div class="f-wait"><p>Não deu para carregar.</p><button class="f-btn">Tentar de novo</button></div>'; el.querySelector('button').onclick = run; } });
        run(); return () => { dead = true; if (clean) clean(); el.onclick = null; };
    };
    const xp = ['dados', 'tocador', 'mobile-xp'], add = (id, name, icon, color, o) => { APPS[id] = Object.assign({ name, icon, color, needsDom: true, open: lazy(id, xp) }, o || {}); };

    add('twitter', 'Twitter', F.svg('<path d="M22 5.900c-.700.300-1.500.500-2.300.600.800-.500 1.500-1.300 1.800-2.200-.800.500-1.700.800-2.600 1a4.100 4.100 0 0 0-7 3.700A11.600 11.600 0 0 1 3.400 4.700a4.100 4.100 0 0 0 1.300 5.500c-.700 0-1.300-.200-1.900-.500 0 2 1.400 3.700 3.300 4-.600.200-1.200.200-1.900.100.500 1.600 2 2.800 3.800 2.800A8.300 8.300 0 0 1 2 18.300a11.600 11.600 0 0 0 17.900-10.300c.800-.600 1.500-1.300 2.100-2.100z"/>'), G('#7ed1f5', '#1a8fc9'));
    add('email', 'E-mail', F.svg('<path d="M2 4h20v16h-3V9l-7 5.500L5 9v11H2z"/>'), G('#f5716a', '#b3201b'));
    add('navegador', 'Navegador', F.svg('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2a8 8 0 1 1 0 16 8 8 0 0 1 0-16zm5 3l-7 3-3 7 7-3zm-5 4a1 1 0 1 1 0 2 1 1 0 0 1 0-2z"/>'), G('#6fb7f7', '#1a5fc4'));
    add('youtube', 'YouTube', F.svg('<path fill-rule="evenodd" d="M4 5h16a3 3 0 0 1 3 3v8a3 3 0 0 1-3 3H4a3 3 0 0 1-3-3V8a3 3 0 0 1 3-3zm6 3.500v7l6-3.500z"/>'), G('#f2635b', '#a80f0f'), { quiet: true });
    add('musica', 'Música', F.svg('<path d="M8 4l12-2v14a3.500 3 0 1 1-2.500-2.900V7L10.500 8.200V18.500A3.500 3 0 1 1 8 15.600z"/>'), G('#ffa14a', '#d9480f'), { quiet: true });
    add('fotos', 'Fotos', F.svg('<path fill-rule="evenodd" d="M2 4h20v16H2zm2 2v9.500l4.500-5 4 4.500 2.500-2.500 5 5V6zm12 1.500a1.800 1.800 0 1 1 0 3.600 1.800 1.800 0 0 1 0-3.600z"/>'), G('#8fd36b', '#2f8a2b'), { title: s => ({ rolo: 'Rolo da câmera', minhas: 'Minhas fotos', fundos: 'Papéis de parede' }[s]) });
    add('camera', 'Câmera', F.svg('<path fill-rule="evenodd" d="M8 4h8l1.500 3H22v13H2V7h4.500zm4 4.500a5 5 0 1 0 0 10 5 5 0 0 0 0-10zm0 2.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/>'), G('#b9c0ca', '#4a525e'), { quiet: true });
    add('blog', 'Blog', F.svg('<path d="M4 4a16 16 0 0 1 16 16h-4A12 12 0 0 0 4 8zm0 7a9 9 0 0 1 9 9H9a5 5 0 0 0-5-5zm2.500 4.500a2.500 2.500 0 1 1 0 5 2.500 2.500 0 0 1 0-5z"/>'), G('#ffb04d', '#d25d00'));
    add('notas', 'Notas', F.svg('<path fill-rule="evenodd" d="M4 2h16v20H4zm3 5v1.800h10V7zm0 4v1.800h10V11zm0 4v1.800h7V15z"/>'), G('#ffd84d', '#d19a00'), { title: s => (F.noteTitle ? F.noteTitle(s) : '') });
    add('relogio', 'Relógio', F.svg('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 2.500a7.500 7.500 0 1 1 0 15 7.500 7.500 0 0 1 0-15zM11 7h2v4.500l3.500 2-1 1.700L11 12.700z"/>'), G('#6b7482', '#1e232b'));
    /* utilitários */
    add('desenho', 'Desenho', F.svg('<path d="M20.500 2.500c1 1 1 2-.200 3.500l-8 9-3.300-3.300 9-8c1.500-1.200 1.500-1.200 2.500-1.200zM7.500 13l3.500 3.500c0 3-2.500 5-8.500 5 2-1.500 1.500-3 2-5 .400-2 1.500-3 3-3.500z"/>'), G('#f58ac0', '#b32a74'), { quiet: true });
    add('gravador', 'Gravador', F.svg('<path d="M12 2a3.500 3.500 0 0 1 3.500 3.500v6a3.500 3.500 0 0 1-7 0v-6A3.500 3.500 0 0 1 12 2zM5 11h2a5 5 0 0 0 10 0h2a7 7 0 0 1-6 6.900V20h3v2H8v-2h3v-2.100A7 7 0 0 1 5 11z"/>'), G('#f0625a', '#8f1410'), { quiet: true });
    /* jogos */
    const cards = ['mobile-cartas'], game = (id, name, icon, color, files, o) => add(id, name, icon, color, Object.assign({ quiet: true, open: lazy(id, files) }, o || {}));
    game('paciencia', 'Paciência', F.svg('<path fill-rule="evenodd" d="M6 2h12a2 2 0 0 1 2 2v16a2 2 0 0 1-2 2H6a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2zm6 4c-1 2.500-4.500 4-4.500 7a2.300 2.300 0 0 0 3.800 1.700L10.500 18h3l-.800-3.300a2.300 2.300 0 0 0 3.800-1.700c0-3-3.500-4.500-4.500-7z"/>'), G('#4fb56a', '#0f6a30'), cards);
    game('freecell', 'FreeCell', F.svg('<path d="M2 6l9-3 1 3H9.500L6 17.500z"/><path fill-rule="evenodd" d="M11 7h9a2 2 0 0 1 2 2v11a2 2 0 0 1-2 2h-9a2 2 0 0 1-2-2V9a2 2 0 0 1 2-2zm4.500 4L12 14.500l3.500 3.500 3.500-3.500z"/>'), G('#5aa0e8', '#1b4a9c'), cards);
    game('pinball', 'Pinball', F.svg('<circle cx="12" cy="6.500" r="4.500"/><path d="M2 15l8 4.500-1 2.500-8-4zM22 15l-8 4.500 1 2.500 8-4z"/>'), G('#4a4f9c', '#14163f'), ['pinball', 'mobile-cartas']);
    game('minecraft', 'Minecraft', '<img src="src/img/minecfrat.webp" alt="" loading="lazy">', G('#a9d977', '#4d8a26'), ['minecraft', 'mobile-cartas']);

    /* ── pastas ── */
    const folder = (id, name, list) => {
        list = list.filter(k => APPS[k]); list.forEach(k => { APPS[k].folder = id; });
        APPS[id] = { name, folderOf: list, icon: `<span class="f-minis">${list.slice(0, 9).map(k => `<i style="--c:${APPS[k].color}">${APPS[k].icon}</i>`).join('')}</span>`, color: 'linear-gradient(180deg,rgba(255,255,255,.55),rgba(40,50,70,.55))',
            open: el => { el.innerHTML = `<nav class="f-folder" aria-label="${name}">${list.map(F.iconOf).join('')}</nav>`; el.onclick = e => { const i = e.target.closest('[data-app]'); if (i && APPS[i.dataset.app].run) { e.preventDefault(); APPS[i.dataset.app].run(); } }; return () => { el.onclick = null; }; } };
    };
    folder('jogos', 'Jogos', ['mergulho', 'minado', 'cobrinha', 'pinball', 'minecraft', 'paciencia', 'freecell']);
    folder('internet', 'Internet', ['navegador', 'youtube', 'linkedin', 'github']);
    folder('utilitarios', 'Utilitários', ['calculadora', 'listas', 'desenho', 'gravador']);

    /* ── telas extras de apps que já existiam ── */
    const orkut = APPS.orkut.open, comm = lazy('comunidade', xp); APPS.orkut.open = (el, s) => (s ? comm(el, s) : orkut(el));
    APPS.orkut.title = s => (s ? 'Comunidade' : ''); APPS.orkut.up = s => (s.includes('~') ? 'orkut/' + s.split('~')[0] : 'orkut');
    const set = APPS.ajustes.open, more = lazy('ajuste', xp); APPS.ajustes.needsDom = true; APPS.ajustes.open = (el, s) => (s ? more(el, s) : set(el)); APPS.ajustes.title = s => ({ sistema: 'Sobre o telefone' }[s]);
})();
