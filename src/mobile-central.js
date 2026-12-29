/* ══════════════════════════════════════
    TELEFONE — central (desce da barra do topo), rede de mentirinha, vibração, brilho, protetor de tela e desligar
    Ver src/mobile.js. O modo avião só muda o telefone do site: links de contato continuam funcionando.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { store, local, esc, svg } = F, KEY = 'mt_fone_rede', VIB = 'mt_fone_vibra';
    let root, panel = null, net, bat = null, light = 100;
    try { net = JSON.parse(store(local, KEY)); } catch (e) { }
    net = Object.assign({ aviao: false, wifi: true, dados: true }, net || {});
    F.log = []; /* notificações da visita */
    F.online = () => !net.aviao && (net.wifi || net.dados);

    /* ── vibração: só existe onde o navegador deixa (Android) ── */
    F.canBuzz = 'vibrate' in navigator;
    F.vibra = v => { if (v === undefined) return F.canBuzz && store(local, VIB) === '1'; store(local, VIB, v ? '1' : '0'); if (v) F.buzz(60); };
    F.vibraAsked = () => store(local, VIB) !== null;
    F.buzz = p => { if (F.vibra() && !document.hidden) try { navigator.vibrate(p); } catch (e) { } };

    const I = {
        aviao: svg('<path d="M10 9V4a2 2 0 0 1 4 0v5l8 5v2.500l-8-2.500v4.500l2.500 2V22L12 20.700 7.500 22v-1.500l2.500-2V14l-8 2.500V14z"/>'),
        wifi: svg('<path d="M12 21l3.200-4a5 5 0 0 0-6.400 0zM5.800 13.200l1.900 2.300a7 7 0 0 1 8.600 0l1.900-2.300a10 10 0 0 0-12.400 0zM1.500 8l1.900 2.300a13.500 13.500 0 0 1 17.200 0L22.500 8a16.500 16.500 0 0 0-21 0z"/>'),
        dados: svg('<path d="M3 17h3v4H3zm5-4h3v8H8zm5-5h3v13h-3zm5-5h3v18h-3z"/>'),
        som: svg('<path d="M3 9h4l6-5v16l-6-5H3zM15.500 8.500l1.500-1.500a7 7 0 0 1 0 10l-1.500-1.500a5 5 0 0 0 0-7zM18.500 5.500L20 4a11.500 11.500 0 0 1 0 16l-1.500-1.500a9.500 9.500 0 0 0 0-13z"/>'),
        vibra: svg('<path d="M8 3h8v18H8zM4.500 7H6v10H4.500zM18 7h1.500v10H18zM1.500 9.500H3v5H1.500zM21 9.500h1.500v5H21z"/>'),
        quieto: svg('<path d="M20 15.500A9 9 0 0 1 8.500 4 9 9 0 1 0 20 15.500z"/>'),
        luz: svg('<path d="M7 2h10v4l-2.500 4v12h-5V10L7 6z"/>'),
        cheia: svg('<path d="M3 3h7v2.500H5.500V10H3zm11 0h7v7h-2.500V5.500H14zM3 14h2.500v4.500H10V21H3zm15.500 0H21v7h-7v-2.500h4.500z"/>'),
        fora: svg('<path d="M10.700 2h2.600v10h-2.600zM7 5l1.300 2.200a7 7 0 1 0 7.400 0L17 5a9.500 9.500 0 1 1-10 0z"/>')
    };
    /* ── tela cheia: o Android deixa; no iPhone só abrindo pelo ícone da Tela de Início ── */
    const doc = document, el = doc.documentElement, req = el.requestFullscreen || el.webkitRequestFullscreen, exit = doc.exitFullscreen || doc.webkitExitFullscreen;
    F.canFull = !!req && (doc.fullscreenEnabled || doc.webkitFullscreenEnabled || false);
    F.isFull = () => !!(doc.fullscreenElement || doc.webkitFullscreenElement);
    F.installed = () => navigator.standalone === true || (!F.isFull() && matchMedia('(display-mode: standalone), (display-mode: fullscreen)').matches);
    F.full = () => {
        if (!F.canFull) return F.overlay('f-photo', '<span><b>Tela cheia no iPhone</b><br><br>1. Toque em Compartilhar no navegador<br>2. Escolha "Adicionar à Tela de Início"<br>3. Abra pelo ícone novo<br><br>O site abre sem a barra do navegador, como um app.<br><br><u>Toque para fechar</u></span>');
        const p = F.isFull() ? exit.call(doc) : req.call(el, { navigationUI: 'hide' }); if (p && p.catch) p.catch(() => { });
    };
    const quiet = () => store(local, 'mt_fone_quieto') === '1';
    const T = [
        ['aviao', 'Modo avião', () => net.aviao, () => setNet('aviao')], ['wifi', 'Wi-Fi', () => net.wifi && !net.aviao, () => setNet('wifi')], ['dados', 'Dados', () => net.dados && !net.aviao, () => setNet('dados')],
        ['som', 'Sons', () => !!F.sound(), () => F.sound(!F.sound())], ['vibra', 'Vibrar', () => F.vibra(), () => F.vibra(!F.vibra()), () => F.canBuzz], ['quieto', 'Não perturbe', quiet, () => store(local, 'mt_fone_quieto', quiet() ? null : '1')],
        ['cheia', 'Tela cheia', () => F.isFull(), () => { if (F.canFull) F.full(); else { close(); F.full(); } }, () => !F.installed()], ['luz', 'Lanterna', () => false, () => { close(); F.overlay('f-lamp', '<span>Toque para apagar</span>'); }], ['fora', 'Desligar', () => false, () => { close(); power(); }]
    ];
    function setNet(k) {
        const was = F.online();
        if (net.aviao && k !== 'aviao') { net.aviao = false; net[k] = true; } else net[k] = !net[k];
        store(local, KEY, JSON.stringify(net)); status();
        if (was !== F.online()) document.dispatchEvent(new CustomEvent('fone-rede', { detail: F.online() }));
    }
    function status() {
        const n = root.querySelector('.f-net');
        n.innerHTML = net.aviao ? I.aviao : F.online() ? 'MT ' + (net.wifi ? I.wifi : '3G') : 'Sem conexão';
        const b = root.querySelector('.f-bat'), v = bat ? Math.round(bat.level * 100) : 82;
        b.innerHTML = `${quiet() ? I.quieto : ''}${bat ? `<small>${v}%</small>` : ''}<i style="background:linear-gradient(90deg,${v < 20 ? '#ff5a4d' : '#9be35c'} ${v}%,transparent ${v}%)"></i>`;
    }

    /* ── painel ── */
    function open() {
        if (panel || root.querySelector('.f-lock, .f-call, .f-over')) return;
        const old = root.querySelector('.f-banner'); if (old) old.remove();
        panel = document.createElement('div'); panel.className = 'f-central'; panel.setAttribute('role', 'dialog'); panel.setAttribute('aria-label', 'Central');
        panel.innerHTML = `<div class="f-tog">${T.filter(t => !t[4] || t[4]()).map(t => `<button data-t="${t[0]}"><i>${I[t[0]]}</i>${t[1]}</button>`).join('')}</div>
            <label class="f-bright"><span aria-hidden="true">🔅</span><input type="range" min="25" max="100" value="${light}" aria-label="Brilho"><span aria-hidden="true">🔆</span></label>
            <div class="f-loghead"><b>Notificações</b><button class="f-clear">Limpar</button></div><div class="f-loglist"></div><button class="f-grab" aria-label="Fechar central"></button>`;
        const $ = s => panel.querySelector(s);
        const mark = () => { panel.querySelectorAll('[data-t]').forEach(b => { const t = T.find(x => x[0] === b.dataset.t); if (t[0] !== 'luz' && t[0] !== 'fora') b.setAttribute('aria-pressed', t[2]()); }); status(); };
        const list = () => { $('.f-clear').hidden = !F.log.length; $('.f-loglist').innerHTML = F.log.length ? F.log.map((n, i) => `<button data-n="${i}">${n.icon}<span><b>${esc(n.title)}</b><small>${esc(n.text)}</small></span><time>${n.time}</time></button>`).join('') : '<p>Nenhuma notificação por enquanto.</p>'; };
        $('.f-tog').onclick = e => { const b = e.target.closest('[data-t]'); if (b) { T.find(x => x[0] === b.dataset.t)[3](); if (panel) mark(); } };
        $('input').oninput = e => { light = +e.target.value; dim(); };
        $('.f-clear').onclick = () => { F.log.length = 0; list(); };
        $('.f-loglist').onclick = e => { const b = e.target.closest('[data-n]'); if (!b) return; const n = F.log.splice(b.dataset.n, 1)[0]; close(); F.go(n.hash); };
        $('.f-grab').onclick = close; let y0 = null;
        $('.f-grab').onpointerdown = e => { y0 = e.clientY; e.target.setPointerCapture(e.pointerId); }; $('.f-grab').onpointermove = e => { if (y0 !== null && y0 - e.clientY > 30) { y0 = null; close(); } };
        const fs = () => { if (panel) mark(); }; ['fullscreenchange', 'webkitfullscreenchange'].forEach(n => doc.addEventListener(n, fs, { once: true }));
        mark(); list(); root.querySelector('.f-stage').inert = true; root.appendChild(panel); $('.f-tog button').focus({ preventScroll: true });
    }
    function close() { if (!panel) return; const p = panel; panel = null; root.querySelector('.f-stage').inert = false; p.classList.add('is-out'); p.inert = true; setTimeout(() => p.remove(), 230); root.querySelector('.f-status').focus({ preventScroll: true }); }
    F.central = open;
    function dim() { let d = root.querySelector('.f-dim'); if (!d) { d = document.createElement('div'); d.className = 'f-dim'; root.appendChild(d); } d.style.opacity = (100 - light) / 100; }

    /* ── tela cheia por cima de tudo; toque fecha ── */
    F.overlay = (cls, html, then) => {
        const o = document.createElement('button'), st = root.querySelector('.f-stage'), wasInert = st.inert; o.className = 'f-over ' + cls; o.innerHTML = html; st.inert = true; root.appendChild(o); o.focus({ preventScroll: true });
        o.close = () => { if (!o.isConnected) return; o.remove(); st.inert = wasInert; if (then) then(); }; o.onclick = o.close; return o;
    };
    /* ── protetor de tela: estrelas, canos e matrix ── */
    F.saver = kind => {
        let raf = 0; const o = F.overlay('f-saver', '<canvas></canvas>', () => cancelAnimationFrame(raf)), c = o.firstChild, W = c.width = innerWidth, H = c.height = innerHeight, x = c.getContext('2d');
        const st = Array.from({ length: 160 }, () => [Math.random() - .5, Math.random() - .5, Math.random()]), drops = Array.from({ length: Math.ceil(W / 15) }, () => Math.random() * -40 | 0), S = 16;
        let pipes = [], n = 0, last = 0; const still = matchMedia('(prefers-reduced-motion: reduce)').matches;
        const step = t => {
            if (!still) raf = requestAnimationFrame(step); if (t - last < (kind === 'estrelas' ? 0 : 45)) return; last = t;
            if (kind === 'estrelas') { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); x.fillStyle = '#fff'; st.forEach(s => { s[2] -= .006; if (s[2] <= .02) { s[0] = Math.random() - .5; s[1] = Math.random() - .5; s[2] = 1; } const r = (1 - s[2]) * 3; x.fillRect(W / 2 + s[0] / s[2] * W, H / 2 + s[1] / s[2] * H, r, r); }); }
            else if (kind === 'matrix') { x.fillStyle = 'rgba(0,0,0,.09)'; x.fillRect(0, 0, W, H); x.font = '15px monospace'; drops.forEach((d, i) => { x.fillStyle = Math.random() < .1 ? '#cfc' : '#0f4'; x.fillText(String.fromCharCode(0x30a2 + Math.random() * 80), i * 15, d * 16); drops[i] = d * 16 > H && Math.random() > .96 ? 0 : d + 1; }); }
            else {
                if (n++ % 260 === 0) { x.fillStyle = '#000'; x.fillRect(0, 0, W, H); pipes = ['#e33', '#3c5', '#48f', '#fc3'].map(k => ({ k, x: Math.random() * W / S | 0, y: Math.random() * H / S | 0, d: Math.random() * 4 | 0 })); }
                pipes.forEach(p => { if (Math.random() < .2) { p.d = (p.d + (Math.random() < .5 ? 1 : 3)) % 4; x.fillStyle = p.k; x.beginPath(); x.arc(p.x * S + S / 2, p.y * S + S / 2, S * .6, 0, 7); x.fill(); } const v = [[1, 0], [0, 1], [-1, 0], [0, -1]][p.d], a = p.x * S + S / 2, b = p.y * S + S / 2; p.x += v[0]; p.y += v[1]; [[p.k, 10], ['rgba(255,255,255,.45)', 3]].forEach(l => { x.strokeStyle = l[0]; x.lineWidth = l[1]; x.beginPath(); x.moveTo(a, b); x.lineTo(p.x * S + S / 2, p.y * S + S / 2); x.stroke(); }); if (p.x < 0 || p.y < 0 || p.x * S > W || p.y * S > H) { p.x = Math.random() * W / S | 0; p.y = Math.random() * H / S | 0; } });
            }
        };
        if (still) { for (let i = 0; i < 60; i++) step(i * 50); } else raf = requestAnimationFrame(step);
    };
    /* ── desligar e ligar ── */
    function power() { F.go(''); F.play('src/sounds/windows-xp-desligando.mp3', .5); F.overlay('f-off', '<span>Telefone desligado<br><br><u>Toque para ligar</u></span>', boot); }
    function boot() { F.play('src/sounds/windows-xp-startup.mp3', .5); const o = F.overlay('f-boot', '<span><img src="src/img/system/win-xp-logo.png" alt=""><b>Matheus <i>phone</i></b><em></em></span>', F.lock); setTimeout(() => o.close(), 2600); }
    F.power = power;
    F.bsod = () => F.overlay('f-bsod', '<span>Foi detectado um problema e o telefone foi desligado para evitar danos.<br><br>SEXTA_FEIRA_DEPLOY_EM_PRODUCAO<br><br>Se esta for a primeira vez que você vê esta tela, reinicie. Se não for, pare de fazer deploy na sexta.<br><br>*** STOP: 0x000000PHP (0xDEADBEEF)<br><br><u>Toque para reiniciar</u></span>', boot);

    F.initCentral = r => {
        root = r; const s = root.querySelector('.f-status'); let y0 = null;
        s.onclick = () => (panel ? close() : open()); s.onkeydown = e => { if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); s.onclick(); } };
        s.onpointerdown = e => { y0 = e.clientY; s.setPointerCapture(e.pointerId); }; s.onpointermove = e => { if (y0 !== null && e.clientY - y0 > 24) { y0 = null; open(); } };
        document.addEventListener('keydown', e => { if (e.key === 'Escape') close(); });
        status(); if (navigator.getBattery) navigator.getBattery().then(b => { bat = b; status(); b.addEventListener('levelchange', status); }).catch(() => { });
    };
})();
