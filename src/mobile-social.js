/* ══════════════════════════════════════
    TELEFONE — mensagens, notificações, chamada, conquistas e Rocky (ver src/mobile.js)
    Os textos dos amigos ficam em src/conversas.js, os mesmos do MSN do desktop.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { APPS, ICON, G, svg, esc, pad, store, session, local, EMAIL, LINKEDIN } = F, CONV = window.CONVERSAS;
    let root;

    /* ══ conquistas ══ */
    const WINS = [
        ['matheus', '💬', 'Puxou assunto', 'Fez uma pergunta pro Matheus'], ['galera', '🎮', 'Leu a briga toda', 'Ficou até o fim na conversa da Galera'],
        ['kris', '📞', 'Atendeu a Kris', 'E ouviu a história do banco de dados'], ['rocky', '🐶', 'Melhor amigo', 'Deixou o Rocky feliz da vida'],
        ['cobra', '🐍', 'Cobra criada', 'Fez 20 pontos na Cobrinha'], ['minado', '🚩', 'Terreno limpo', 'Venceu o Campo Minado'],
        ['mergulho', '🤿', 'Fôlego de mergulhador', 'Voltou à superfície com 60 pontos'], ['curriculo', '📄', 'Leu até o fim', 'Chegou ao final do currículo'],
        ['xp', '🪟', 'Voltou no tempo', 'Abriu o Windows XP completo'], ['tudo', '🧭', 'Explorador', 'Abriu todos os aplicativos']
    ];
    const read = k => { try { const v = JSON.parse(store(local, k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
    const queue = [];
    F.win = id => {
        const have = read('mt_fone_conquistas'), w = WINS.find(x => x[0] === id); if (!w || have.includes(id)) return;
        store(local, 'mt_fone_conquistas', JSON.stringify([...have, id])); queue.push(w); showWin();
    };
    function showWin() {
        if (!root || !queue.length) return;
        if (root.querySelector('.f-banner, .f-call')) { setTimeout(showWin, 1500); return; }
        const w = queue.shift(); F.sfx('conquista'); banner(`<span class="f-emo">${w[1]}</span>`, 'Conquista: ' + w[2], w[3], 'conquistas'); if (queue.length) setTimeout(showWin, 1500);
    }
    F.opened = id => {
        const seen = read('mt_fone_vistos'); if (!seen.includes(id)) { seen.push(id); store(local, 'mt_fone_vistos', JSON.stringify(seen)); }
        if (F.openable().every(k => seen.includes(k))) F.win('tudo');
    };
    APPS.conquistas = { name: 'Conquistas', icon: svg('<path d="M6 2h12v2h4v3c0 3-2 5-4.500 5.300A6 6 0 0 1 13 15.900V19h4v3H7v-3h4v-3.100a6 6 0 0 1-4.500-3.600C4 12 2 10 2 7V4h4zm-2 4v1c0 1.600.800 2.700 2 3.100V6zm14 0v4.100c1.200-.400 2-1.500 2-3.100V6z"/>'), color: G('#ffcf5a', '#c97a00'), open: el => {
        const have = read('mt_fone_conquistas');
        el.innerHTML = pad(`<h2>${WINS.filter(w => have.includes(w[0])).length} de ${WINS.length}</h2><div class="f-group">${WINS.map(w => { const ok = have.includes(w[0]); return `<div class="f-row${ok ? '' : ' is-off'}"><span class="f-emo">${w[1]}</span><span><b>${w[2]}${ok ? ' ✓' : ''}</b><small>${w[3]}</small></span></div>`; }).join('')}</div>`);
    } };

    /* ══ notificação no topo ══ */
    function banner(icon, title, text, hash) {
        const old = root.querySelector('.f-banner'); if (old) old.remove();
        const b = document.createElement('div'); b.className = 'f-banner'; b.setAttribute('role', 'status');
        b.innerHTML = `<button class="f-bopen">${icon}<span><b>${esc(title)}</b><small>${esc(text)}</small></span></button><button class="f-bx" aria-label="Fechar notificação">×</button>`;
        const end = () => { if (!b.isConnected || b.classList.contains('is-out')) return; b.classList.add('is-out'); setTimeout(() => b.remove(), 260); };
        b.querySelector('.f-bopen').onclick = () => { b.remove(); typeof hash === 'function' ? hash() : F.go(hash); }; b.querySelector('.f-bx').onclick = end;
        root.appendChild(b); setTimeout(end, 5200);
    }

    /* ══ mensagens ══ */
    const av = c => `<span class="f-emo" style="background:${c.cor}">${c.ico}</span>`;
    const ASK = [
        ['O que você faz?', ['Sou fundador e CTO do Mestre Oficina, um SaaS para oficinas automotivas.', 'Também faço projetos e consultoria em PHP e Laravel.']],
        ['Há quanto tempo programa?', ['Trabalho com desenvolvimento há mais de 8 anos. O Laravel eu estudo desde 2016.', 'Mas a culpa é da Carly: aos 12 anos vi ela fazer um site no iCarly e quis fazer também.']],
        ['Em que pode me ajudar?', ['Back-end PHP e Laravel, APIs e integrações, automação com n8n, IA em processos e revisão de arquitetura.']],
        ['Por que um celular de 2007?', ['Porque no computador este site é um Windows XP. O telefone tinha que combinar 😄']],
        ['Bora conversar?', [`Bora! Me escreve: <a href="mailto:${EMAIL}">${EMAIL}</a>`, `Ou me chama no <a href="${LINKEDIN}" ${F.ext}>LinkedIn</a>.`]]
    ];
    const id = n => n.toLowerCase(), byId = k => Object.keys(CONV).find(n => id(n) === k);
    /* i: próxima fala do roteiro; r: próxima resposta */
    const state = { matheus: { log: [{ from: 'them', html: 'Oi! Aqui é o Matheus 👋' }, { from: 'them', html: 'Escolhe uma pergunta aí embaixo.' }], unread: true } };
    Object.keys(CONV).forEach(n => { state[id(n)] = { log: [CONV[n].roteiro[0]], i: 1, r: 0, unread: n === 'Galera' || n === 'Edmundo' }; });
    const badge = () => F.badge('mensagens', Object.values(state).filter(s => s.unread).length);

    function openMessages(el, sub) {
        if (sub !== 'matheus' && !byId(sub)) return openList(el);
        const s = state[sub], name = byId(sub), c = CONV[name], group = name === 'Galera';
        s.unread = false; badge();
        el.innerHTML = `<div class="f-chat"><div class="f-log" aria-live="polite">${c ? (name === 'Kris' ? '<button class="f-pill">📞 Ligar pra Kris</button>' : '') : '<small>Respostas automáticas. Pra falar comigo de verdade, toca em "Bora conversar?"</small>'}</div>
            ${c ? `<form class="f-send"><input placeholder="Mensagem" aria-label="Mensagem" maxlength="200" autocomplete="off"><button>Enviar</button></form>` : `<div class="f-asks">${ASK.map((a, i) => `<button data-i="${i}">${a[0]}</button>`).join('')}</div>`}</div>`;
        const log = el.querySelector('.f-log'); let timer = 0, wait = [];
        const add = (cls, html) => { const b = document.createElement('div'); b.className = 'f-bub ' + cls; b.innerHTML = html; log.appendChild(b); log.scrollTop = log.scrollHeight; return b; };
        const show = m => add(m.from === 'me' ? 'me' : '', (group && m.who ? `<strong>${esc(m.who)}</strong>` : '') + (m.html || esc(m.text)));
        const push = m => { s.log.push(m); show(m); };
        const quiet = () => { clearTimeout(timer); timer = 0; const t = log.querySelector('.f-dots'); if (t) t.remove(); };
        const say = (m, ms, then) => { if (m.from !== 'me') add('f-dots', '<i></i><i></i><i></i>').setAttribute('aria-hidden', 'true'); timer = setTimeout(() => { quiet(); push(m); if (m.from !== 'me') F.sfx('mensagem'); then(); }, ms); };
        const script = () => {
            const m = c.roteiro[s.i]; if (!m) { if (group && s.i === c.roteiro.length) F.win('galera'); return; }
            say(m, Math.min(1900, m.d) * .8, () => { s.i++; script(); });
        };
        const answers = () => { if (wait.length) say({ from: 'them', html: wait.shift() }, 850, answers); };
        s.log.forEach(show);
        if (c) {
            timer = setTimeout(script, 900);
            const call = log.querySelector('.f-pill'); if (call) call.onclick = ringKris;
            el.querySelector('form').onsubmit = e => {
                e.preventDefault(); const f = e.target.querySelector('input'), t = f.value.trim(); if (!t) return; f.value = '';
                quiet(); s.i = Infinity; push({ from: 'me', text: t }); /* a pessoa assumiu a conversa: o roteiro para */
                const a = c.respostas[s.r++ % c.respostas.length]; say(typeof a === 'string' ? { from: 'them', text: a } : { from: 'them', who: a.who, text: a.text }, 700 + Math.random() * 700, () => { });
            };
            return quiet;
        }
        el.querySelector('.f-asks').onclick = e => {
            const b = e.target.closest('button'); if (!b) return;
            quiet(); wait.splice(0).forEach(t => push({ from: 'them', html: t })); const a = ASK[b.dataset.i]; push({ from: 'me', text: a[0] }); wait = a[1].slice(); answers(); F.win('matheus');
        };
        return () => { quiet(); wait.forEach(t => s.log.push({ from: 'them', html: t })); };
    }
    function openList(el) {
        const line = (k, icon, name) => { const s = state[k], m = s.log[s.log.length - 1]; return `<a class="f-row${s.unread ? ' is-new' : ''}" href="#mensagens/${k}">${icon}<span><b>${esc(name)}</b><small class="f-last">${esc((m.from === 'me' ? 'Você: ' : m.who ? m.who + ': ' : '') + (m.text || m.html.replace(/<[^>]*>/g, '')))}</small></span></a>`; };
        el.innerHTML = pad(`<h2>Fale comigo</h2><div class="f-group">${line('matheus', '<img class="f-emo" src="src/img/matheus-240.webp" alt="">', 'Matheus Teixeira')}</div>
            <h2>Meus amigos</h2><div class="f-group">${Object.keys(CONV).map(n => line(id(n), av(CONV[n]), CONV[n].nome)).join('')}</div>`);
    }
    APPS.mensagens = { name: 'Mensagens', icon: ICON.balao, color: G('#8fe36a', '#2f9a14'), title: s => (s === 'matheus' ? 'Matheus' : byId(s)), open: openMessages };

    /* chega mensagem de um amigo */
    function receive(name, m) {
        const k = id(name), s = state[k], [a, b] = F.current(); if (a === 'mensagens' && b === k) return;
        if (s.i !== Infinity) { s.log.push({ from: 'them', ...m }); s.unread = true; badge(); if (a === 'mensagens' && !b) openList(root.querySelector('.f-main')); }
        F.sfx('mensagem'); banner(av(CONV[name]), m.who ? `${m.who} (${name})` : name, m.text, 'mensagens/' + k);
    }

    /* ══ chamada da Kris ══ (falas tiradas da conversa dela e do Orkut) */
    const VOICE = ['ESTAGIÁRIO!! Tá vivo??', 'Lembra do teu segundo dia de estágio, quando vc derrubou o banco de dev?', 'KKKKK eu quase te mandei embora naquele dia.', 'Vc era o pior estagiário do mundo.', 'Agora é o melhor dev que eu conheço. Orgulho de vc, garoto. ♥'];
    function ringKris() {
        if (root.querySelector('.f-call')) return;
        store(session, 'mt_fone_ligou', '1');
        const c = document.createElement('div'), stage = root.querySelector('.f-stage'), before = document.activeElement; let t = 0, clock = 0, sec = 0; c.className = 'f-call'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Chamada da Kris');
        c.innerHTML = `<header><b>Kris</b><span class="f-cstat">chamando…</span></header><div class="f-cmid"><span class="f-emo">🐍</span><p aria-live="polite"></p></div><footer><button class="f-no">Recusar</button><button class="f-yes">Atender</button></footer>`;
        const ring = setInterval(() => F.sfx('toque'), 2400); F.sfx('toque');
        const $ = s => c.querySelector(s), end = msg => { clearTimeout(t); clearInterval(ring); clearInterval(clock); c.remove(); stage.inert = false; if (before && before.isConnected) before.focus({ preventScroll: true }); if (msg) setTimeout(() => receive('Kris', { text: msg }), 900); };
        root.appendChild(c); stage.inert = true; $('.f-yes').focus({ preventScroll: true });
        t = setTimeout(() => end('te liguei e vc não atendeu 😤'), 20000);
        $('.f-no').onclick = () => end('recusou minha ligação?? 😤');
        $('.f-yes').onclick = () => {
            clearTimeout(t); clearInterval(ring); $('.f-yes').remove(); $('.f-no').textContent = 'Desligar'; $('.f-no').onclick = () => end(); $('.f-no').focus({ preventScroll: true }); $('.f-cstat').textContent = '00:00';
            clock = setInterval(() => { sec++; $('.f-cstat').textContent = '00:' + String(sec).padStart(2, '0'); }, 1000);
            let i = 0; const next = () => { if (i === VOICE.length) { F.win('kris'); return end('beijo garoto, bom trabalho aí 🥹'); } $('p').textContent = VOICE[i++]; t = setTimeout(next, 2800); }; next();
        };
    }

    /* ══ Rocky ══ quadros tirados do Microsoft Agent: [célula, ms] */
    const RK = {"parado":[[0,1450],[1,130],[2,130],[3,130],[4,130],[5,130],[2,130],[6,330],[0,330]],"olha":[[7,90],[8,100],[9,100],[10,100],[11,600],[12,100],[13,100],[14,100],[7,90]],"come":[[7,90],[15,100],[16,100],[17,100],[18,100],[19,100],[20,100],[21,100],[22,100],[23,130],[24,100],[25,100],[26,130],[27,160],[28,130],[29,130],[30,90],[31,100],[32,90],[33,130],[34,90],[35,100],[36,500],[37,100],[38,100],[39,100],[40,100],[41,100],[42,100],[43,100],[44,160],[45,100],[46,130],[47,100],[48,130],[25,100],[26,130],[27,160],[49,130],[50,100],[51,100],[52,160],[53,130],[54,130],[55,100],[56,100],[57,100],[58,100],[7,90]],"carinho":[[7,80],[59,100],[60,100],[61,100],[62,100],[63,100],[64,100],[65,100],[66,100],[67,100],[68,100],[69,100],[70,100],[61,100],[60,100],[59,100],[71,100],[72,100],[73,100],[74,100],[75,100],[76,100],[77,100],[78,100],[79,100],[80,100],[81,100],[82,100],[83,100],[84,100],[85,100],[86,100],[87,100],[88,100],[7,100]],"dorme":[[7,90],[89,130],[90,130],[91,130],[92,100],[93,100],[94,100],[95,100],[96,1600],[97,130],[98,130],[96,1600],[99,130],[100,130],[98,130],[99,130],[100,130],[98,130],[99,130],[100,130],[98,130],[99,130],[100,130],[96,1600],[97,200],[101,130],[102,1600],[97,200],[102,1600],[97,200],[103,130],[104,1600],[97,200],[96,1600],[97,130],[105,130],[106,130],[91,130],[90,130],[89,130],[7,90]]};
    const PET = 'mt_fone_rocky', NEED = [['c', 'Comida', '🦴 Dar comida'], ['k', 'Carinho', '❤️ Fazer carinho'], ['p', 'Passeio', '🐾 Passear']];
    const pet = () => {
        let p; try { p = JSON.parse(store(local, PET)); } catch (e) { }
        if (!p || !(p.t > 0) || NEED.some(n => typeof p[n[0]] !== 'number')) p = { c: 40, k: 45, p: 35, t: Date.now() };
        const h = Math.max(0, Date.now() - p.t) / 36e5; NEED.forEach(n => { p[n[0]] = Math.max(5, p[n[0]] - h * 5); }); p.t = Date.now(); return p; /* cai 5 por hora */
    };
    APPS.rocky = { name: 'Rocky', icon: svg('<ellipse cx="6" cy="10" rx="2.300" ry="3"/><ellipse cx="18" cy="10" rx="2.300" ry="3"/><ellipse cx="9.500" cy="5.500" rx="2.200" ry="3"/><ellipse cx="14.500" cy="5.500" rx="2.200" ry="3"/><path d="M12 11c-3 0-6 3.500-6 6.500 0 2 1.500 3 3 3 1.200 0 2-.500 3-.500s1.800.500 3 .500c1.500 0 3-1 3-3 0-3-3-6.500-6-6.500z"/>'), color: G('#ffb866', '#b85a12'), open: el => {
        el.innerHTML = `<div class="f-rocky"><div class="f-yard"><p role="status"></p><div class="f-dog"></div></div><div class="f-care">${NEED.map(n => `<div class="f-need"><span>${n[1]}</span><div role="img"><i></i></div></div>`).join('')}<div class="f-acts">${NEED.map((n, i) => `<button data-i="${i}">${n[2]}</button>`).join('')}</div></div></div>`;
        const $ = s => el.querySelector(s), dog = $('.f-dog'); let t = 0, busy = false, calm = 0;
        const say = x => { $('.f-yard p').textContent = x; };
        const bars = () => { const p = pet(); el.querySelectorAll('.f-need [role=img]').forEach((b, i) => { const v = Math.round(p[NEED[i][0]]); b.setAttribute('aria-label', v + '%'); b.firstChild.style.width = v + '%'; b.firstChild.style.background = v < 35 ? '#e0563f' : v < 70 ? '#f0b429' : '#5cb531'; }); return p; };
        const cell = n => { dog.style.backgroundPosition = `${-(n % 12) * 124}px ${-(n / 12 | 0) * 93}px`; };
        const run = (name, then) => { let i = 0; (function step() { const f = RK[name][i++]; if (!f) return then(); cell(f[0]); t = setTimeout(step, f[1]); })(); };
        const idle = () => { busy = false; el.querySelectorAll('.f-acts button').forEach(b => { b.disabled = false; }); cell(RK.parado[0][0]); t = setTimeout(() => { calm++; if (calm > 5) { calm = 0; say('Zzz...'); run('dorme', () => { say('Bocejo... oi!'); idle(); }); } else run(calm % 2 ? 'parado' : 'olha', idle); }, 1600); };
        const DO = [() => { say('Nham! Disquete é meu favorito.'); run('come', done); }, () => { say('Au au! Mais, mais!'); run('carinho', done); }, () => { say('Bora! Bora! Bora!'); el.firstChild.classList.add('is-walk'); t = setTimeout(() => { el.firstChild.classList.remove('is-walk'); done(); }, 4200); }];
        let act = 0;
        const done = () => { const p = pet(); p[NEED[act][0]] = Math.min(100, p[NEED[act][0]] + 32); store(local, PET, JSON.stringify(p)); bars(); if (NEED.every(n => p[n[0]] >= 85)) { say('Melhor dia da minha vida! 🐾'); F.win('rocky'); } idle(); };
        $('.f-acts').onclick = e => { const b = e.target.closest('button'); if (!b || busy) return; busy = true; calm = 0; act = +b.dataset.i; clearTimeout(t); el.querySelectorAll('.f-acts button').forEach(x => { x.disabled = true; }); DO[act](); };
        const p = bars(); store(local, PET, JSON.stringify(p)); const low = NEED.slice().sort((a, b) => p[a[0]] - p[b[0]])[0];
        /* os botões só liberam com o desenho carregado; em rede lenta o Rocky não some no meio da ação */
        const acts = el.querySelectorAll('.f-acts button'), img = new Image(); let gone = false;
        busy = true; acts.forEach(b => { b.disabled = true; }); say('Peraí, tô chegando...');
        img.onload = img.onerror = () => { if (gone) return; hello(); idle(); }; img.src = 'src/img/rocky-fone.png';
        const hello = () => say(p[low[0]] < 60 ? { c: 'Tô com fome... 🦴', k: 'Cadê meu carinho?', p: 'Bora dar uma volta?' }[low[0]] : 'Au au! Que bom te ver!');
        return () => { gone = true; clearTimeout(t); };
    } };

    /* ══ coisas que acontecem sozinhas, uma vez por visita ══ [segundos depois da anterior, ação] */
    const EVENTS = [
        [14, () => receive('Edmundo', { text: 'te extraño mucho 🥺' })],
        [35, () => receive('Galera', { who: 'Velha', text: 'bora jogar antes q eu te reporte de vdd Pepe' })],
        [40, () => { if (store(session, 'mt_fone_ligou') !== '1') ringKris(); }],
        [50, () => receive('Carla', { text: 'mãe perguntou de vc' })],
        [45, () => { if (F.current()[0] !== 'rocky' && pet().c < 60) banner('<span class="f-emo">🐶</span>', 'Rocky', 'Tô com fome... 🦴', 'rocky'); }]
    ];
    function events() {
        const n = parseInt(store(session, 'mt_fone_evento'), 10) || 0, e = EVENTS[n]; if (!e) return;
        setTimeout(function fire() { if (!F.free()) { setTimeout(fire, 4000); return; } store(session, 'mt_fone_evento', String(n + 1)); e[1](); events(); }, e[0] * 1000);
    }
    /* oferece os sons uma única vez, na tela inicial */
    function offerSound() {
        if (F.soundAsked()) return;
        if (!F.free() || F.current()[0]) { setTimeout(offerSound, 2500); return; }
        F.sound(false); banner('<span class="f-emo">🔈</span>', 'Este telefone tem sons', 'Toque aqui para ligar', () => F.sound(true));
    }
    F.start = r => {
        root = r; badge(); showWin(); events(); setTimeout(offerSound, 2500);
        const w = document.createElement('a'); w.className = 'f-walker'; w.href = '#rocky'; w.tabIndex = -1; w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<i></i>'; root.querySelector('.f-dockwrap').prepend(w);
    };
})();
