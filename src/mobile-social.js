/* ══════════════════════════════════════
    TELEFONE — mensagens, notificações, chamada e conquistas (ver src/mobile.js)
    Os textos dos amigos ficam em src/conversas.js, os mesmos do MSN do desktop.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { APPS, ICON, G, svg, esc, pad, store, session, local, EMAIL, LINKEDIN } = F, CONV = window.CONVERSAS;
    let root;

    /* ══ conquistas ══ */
    const WINS = [
        ['matheus', '💬', 'Puxou assunto', 'Fez uma pergunta pro Matheus'], ['galera', '🎮', 'Leu a briga toda', 'Ficou até o fim na conversa da Galera'],
        ['kris', '📞', 'Atendeu a Kris', 'E ouviu a história do banco de dados'], ['pou', '🤎', 'Pai de Pou', 'Deixou o Pou limpo, cheio e feliz'],
        ['cobra', '🐍', 'Cobra criada', 'Fez 20 pontos na Cobrinha'], ['minado', '🚩', 'Terreno limpo', 'Venceu o Campo Minado'],
        ['mergulho', '🤿', 'Fôlego de mergulhador', 'Voltou à superfície com 60 pontos'], ['curriculo', '📄', 'Leu até o fim', 'Chegou ao final do currículo'],
        ['xp', '🪟', 'Voltou no tempo', 'Abriu o Windows XP completo'], ['paciencia', '🃏', 'Muita paciência', 'Venceu a Paciência'], ['freecell', '♠️', 'Tudo nas casas', 'Venceu o FreeCell'], ['pinball', '🕹️', 'Cadete espacial', 'Fez 5.000 pontos no Pinball'], ['minecraft', '⛏️', 'Mestre de obras', 'Mexeu em 20 blocos no Minecraft'],
        ['virus', '💀', 'Hacker de Nova Iguaçu', 'Viu o virus.bat até o fim'], ['hacker', '🟢', 'Pílula vermelha', 'Digitou matrix no Prompt'], ['musica', '🎸', 'O rock acabou?', 'Deu play na música'], ['instalador', '☑️', 'Leu antes de avançar', 'Desmarcou a barra de ferramentas'],
        ['tudo', '🧭', 'Explorador', 'Abriu todos os aplicativos']
    ];
    const read = k => { try { const v = JSON.parse(store(local, k)); return Array.isArray(v) ? v : []; } catch (e) { return []; } };
    const queue = [];
    F.win = id => {
        const have = read('mt_fone_conquistas'), w = WINS.find(x => x[0] === id); if (!w || have.includes(id)) return;
        store(local, 'mt_fone_conquistas', JSON.stringify([...have, id])); queue.push(w); showWin();
    };
    function showWin() {
        if (!root || !queue.length) return;
        if (root.querySelector('.f-banner, .f-call, .f-over, .f-central')) { setTimeout(showWin, 1500); return; }
        const w = queue.shift(); F.sfx('conquista'); F.buzz(80); banner(`<span class="f-emo">${w[1]}</span>`, 'Conquista: ' + w[2], w[3], 'conquistas'); if (queue.length) setTimeout(showWin, 1500);
    }
    F.opened = id => {
        F.recent = [id, ...F.recent.filter(k => k !== id)].slice(0, 12);
        const seen = read('mt_fone_vistos'); if (!seen.includes(id)) { seen.push(id); store(local, 'mt_fone_vistos', JSON.stringify(seen)); }
        if (F.openable().every(k => APPS[k].folderOf || seen.includes(k))) F.win('tudo');
    };
    APPS.conquistas = { name: 'Conquistas', icon: svg('<path d="M6 2h12v2h4v3c0 3-2 5-4.500 5.300A6 6 0 0 1 13 15.900V19h4v3H7v-3h4v-3.100a6 6 0 0 1-4.500-3.600C4 12 2 10 2 7V4h4zm-2 4v1c0 1.600.800 2.700 2 3.100V6zm14 0v4.100c1.200-.400 2-1.500 2-3.100V6z"/>'), color: G('#ffcf5a', '#c97a00'), open: el => {
        const have = read('mt_fone_conquistas');
        el.innerHTML = pad(`<h2>${WINS.filter(w => have.includes(w[0])).length} de ${WINS.length}</h2><div class="f-group">${WINS.map(w => { const ok = have.includes(w[0]); return `<div class="f-row${ok ? '' : ' is-off'}"><span class="f-emo">${w[1]}</span><span><b>${w[2]}${ok ? ' ✓' : ''}</b><small>${w[3]}</small></span></div>`; }).join('')}</div>`);
    } };

    /* ══ notificação no topo ══ */
    function banner(icon, title, text, hash) {
        if (typeof hash === 'string') { F.log.unshift({ icon, title, text, hash, time: new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) }); F.log.length = Math.min(F.log.length, 20); }
        const old = root.querySelector('.f-banner'); if (old) old.remove();
        if (root.querySelector('.f-central')) return;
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
    /* Pepe, Velha e a Galera atendem na mesma chamada */
    const callKey = n => (n === 'Velha' || n === 'Galera' ? 'pepe' : id(n));
    const badge = () => F.badge('mensagens', Object.values(state).filter(s => s.unread).length);

    function openMessages(el, sub) {
        if (sub !== 'matheus' && !byId(sub)) return openList(el);
        const s = state[sub], name = byId(sub), c = CONV[name], group = name === 'Galera';
        s.unread = false; badge();
        el.innerHTML = `<div class="f-chat"><div class="f-log" aria-live="polite">${c ? (LIGACOES[callKey(name)] ? `<button class="f-pill">📞 Ligar${group ? ' pra Pepe e Velha' : ''}</button>` : '') : '<small>Respostas automáticas. Pra falar comigo de verdade, toca em "Bora conversar?"</small>'}</div>
            ${c ? `<form class="f-send"><input placeholder="Mensagem" aria-label="Mensagem" maxlength="200" autocomplete="off"><button>Enviar</button></form>` : `<div class="f-asks">${ASK.map((a, i) => `<button data-i="${i}">${a[0]}</button>`).join('')}</div>`}</div>`;
        const log = el.querySelector('.f-log'); let timer = 0, wait = [];
        const add = (cls, html) => { const b = document.createElement('div'); b.className = 'f-bub ' + cls; b.innerHTML = html; log.appendChild(b); log.scrollTop = log.scrollHeight; return b; };
        const show = m => add(m.from === 'me' ? 'me' : '', (group && m.who ? `<strong>${esc(m.who)}</strong>` : '') + (m.html || esc(m.text)));
        const push = m => { s.log.push(m); show(m); };
        const quiet = () => { clearTimeout(timer); timer = 0; const t = log.querySelector('.f-dots'); if (t) t.remove(); };
        const say = (m, ms, then) => { if (m.from !== 'me') add('f-dots', '<i></i><i></i><i></i>').setAttribute('aria-hidden', 'true'); timer = setTimeout(() => { quiet(); push(m); if (m.from !== 'me') F.sfx('mensagem'); then(); }, ms); };
        const script = () => {
            if (!F.online()) return; /* sem rede ninguém digita */
            const m = c.roteiro[s.i]; if (!m) { if (group && s.i === c.roteiro.length) F.win('galera'); return; }
            say(m, Math.min(1900, m.d) * .8, () => { s.i++; script(); });
        };
        const answers = () => { if (wait.length) say({ from: 'them', html: wait.shift() }, 850, answers); };
        s.log.forEach(show);
        if (c) {
            timer = setTimeout(script, 900);
            const call = log.querySelector('.f-pill'); if (call) call.onclick = () => ring(callKey(name), true);
            el.querySelector('form').onsubmit = e => {
                e.preventDefault(); const f = e.target.querySelector('input'), t = f.value.trim(); if (!t) return; f.value = '';
                quiet(); s.i = Infinity; push({ from: 'me', text: t }); if (!F.online()) { s.late = true; return note(); } /* a pessoa assumiu a conversa: o roteiro para */
                reply();
            };
            const reply = () => {
                s.late = false; const a = c.respostas[s.r++ % c.respostas.length]; say(typeof a === 'string' ? { from: 'them', text: a } : { from: 'them', who: a.who, text: a.text }, 700 + Math.random() * 700, () => { });
            };
            const note = () => { let n = log.querySelector('.f-nonet'); if (F.online()) { if (n) n.remove(); return; } if (!n) { n = document.createElement('small'); n.className = 'f-nonet'; } n.textContent = s.late ? 'Sem conexão. Sua mensagem vai quando a rede voltar.' : 'Sem conexão. ' + name + ' aparece offline.'; log.appendChild(n); log.scrollTop = log.scrollHeight; };
            const onNet = () => { quiet(); note(); if (!F.online()) return; if (s.late) reply(); else timer = setTimeout(script, 900); };
            document.addEventListener('fone-rede', onNet); note(); if (s.late && F.online()) { quiet(); reply(); }
            return () => { quiet(); document.removeEventListener('fone-rede', onNet); };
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
        F.sfx('mensagem'); F.buzz([120, 80, 120]); banner(av(CONV[name]), m.who ? `${m.who} (${name})` : name, m.text, 'mensagens/' + k);
    }

    /* ══ chamada da Kris ══ (falas tiradas da conversa dela e do Orkut) */
    /* k: chave em LIGACOES; mine: foi o visitante que ligou */
    function ring(k, mine) {
        if (root.querySelector('.f-call')) return;
        if (!F.online()) { banner('<span class="f-emo">📵</span>', 'Sem conexão', 'Ligue a rede para telefonar', F.central); return; }
        const L = LIGACOES[k], name = byId(k), title = k === 'pepe' ? 'Pepe e Velha' : name; if (k === 'kris') store(session, 'mt_fone_ligou', '1');
        const c = document.createElement('div'), stage = root.querySelector('.f-stage'), before = document.activeElement; let t = 0, clock = 0; c.className = 'f-call'; c.setAttribute('role', 'dialog'); c.setAttribute('aria-label', 'Chamada: ' + title);
        c.innerHTML = `<header><b>${title}</b><span class="f-cstat">chamando…</span></header><div class="f-cmid">${av(CONV[name])}<p aria-live="polite"></p></div><footer>${mine ? '<button class="f-no">Desligar</button>' : '<button class="f-no">Recusar</button><button class="f-yes">Atender</button>'}</footer>`;
        const au = new Audio(); au.preload = 'auto'; let bad = false; au.onerror = () => { bad = true; }; au.src = `src/sounds/ligacoes/${k}.mp3`;
        const tone = () => { F.sfx('toque'); if (!mine) F.buzz([400, 200, 400]); }, tones = setInterval(tone, 2400); tone();
        const $ = s => c.querySelector(s), hide = () => { if (document.hidden) end(); };
        const end = msg => { clearTimeout(t); clearInterval(tones); clearInterval(clock); au.onerror = null; au.pause(); au.removeAttribute('src'); document.removeEventListener('visibilitychange', hide); document.removeEventListener('fone-rede', drop); if (!mine && F.vibra()) navigator.vibrate(0); c.remove(); stage.inert = false; if (before && before.isConnected) before.focus({ preventScroll: true }); if (msg) setTimeout(() => receive(name, { text: msg }), 900); };
        const drop = e => { if (!e.detail) end(); };
        const talk = () => {
            clearTimeout(t); clearInterval(tones); const yes = $('.f-yes'); if (yes) yes.remove(); $('.f-no').textContent = 'Desligar'; $('.f-no').onclick = () => end(); $('.f-no').focus({ preventScroll: true });
            const mute = document.createElement('button'); mute.className = 'f-mute'; mute.textContent = 'Mudo'; mute.setAttribute('aria-pressed', 'false'); mute.onclick = () => { au.muted = !au.muted; mute.setAttribute('aria-pressed', au.muted); }; $('footer').prepend(mute);
            document.addEventListener('visibilitychange', hide); au.muted = false; try { au.currentTime = 0; } catch (e) { } const p = au.play(); if (p) p.catch(() => { bad = true; });
            /* a legenda segue o áudio; sem áudio (bloqueado ou rede ruim) ela anda sozinha */
            let pos = 0, idle = 0, last = -1, prev = performance.now();
            const tick = () => {
                const now = performance.now(), dt = (now - prev) / 1000; prev = now; if (!bad && au.currentTime > pos) { pos = au.currentTime; idle = 0; } else if (bad || (idle += dt) > 4) { pos += dt; if (!bad) { bad = true; au.pause(); } }
                let i = 0; while (i + 1 < L.falas.length && L.falas[i + 1][2] <= pos + .1) i++; if (i !== last) { last = i; $('p').innerHTML = `<small>${L.falas[i][0]}</small>${esc(L.falas[i][1])}`; }
                $('.f-cstat').textContent = '00:' + String(pos | 0).padStart(2, '0'); if (pos >= L.dura - .15) { if (k === 'kris') F.win('kris'); end(L.fim); }
            }; clock = setInterval(tick, 100); tick();
        };
        root.appendChild(c); stage.inert = true; document.addEventListener('fone-rede', drop);
        if (mine) { /* o iPhone só deixa tocar depois se o áudio começar no toque */ au.muted = true; const p = au.play(); if (p) p.then(() => { if ($('.f-cstat').textContent === 'chamando…') au.pause(); }, () => { }); $('.f-no').onclick = () => end(); $('.f-no').focus({ preventScroll: true }); t = setTimeout(talk, 2600); }
        else { $('.f-yes').focus({ preventScroll: true }); t = setTimeout(() => end('te liguei e vc não atendeu 😤'), 20000); $('.f-no').onclick = () => end('recusou minha ligação?? 😤'); $('.f-yes').onclick = talk; }
    }

    /* ══ coisas que acontecem sozinhas, uma vez por visita ══ [segundos depois da anterior, ação] */
    const EVENTS = [
        [14, () => receive('Edmundo', { text: 'te extraño mucho 🥺' })],
        [35, () => receive('Galera', { who: 'Velha', text: 'bora jogar antes q eu te reporte de vdd Pepe' })],
        [40, () => { if (store(session, 'mt_fone_ligou') !== '1') ring('kris'); }],
        [50, () => receive('Carla', { text: 'mãe perguntou de vc' })],
        [45, () => { const n = F.pouNeeds && F.pouNeeds(); if (n && F.current()[0] !== 'pou') { F.sfx('mensagem'); banner('<span class="f-emo">🤎</span>', 'Pou', n, 'pou'); } }]
    ];
    function events() {
        const n = parseInt(store(session, 'mt_fone_evento'), 10) || 0, e = EVENTS[n]; if (!e) return;
        setTimeout(function fire() { if (!F.free()) { setTimeout(fire, 4000); return; } store(session, 'mt_fone_evento', String(n + 1)); e[1](); events(); }, e[0] * 1000);
    }
    /* oferece os sons uma única vez, na tela inicial */
    function offerSound() {
        if (F.soundAsked()) return;
        if (!F.free() || F.current()[0]) { setTimeout(offerSound, 2500); return; }
        F.sound(false); banner('<span class="f-emo">🔈</span>', F.canBuzz ? 'Este telefone toca e vibra' : 'Este telefone tem sons', 'Toque aqui para ligar', () => F.sound(true));
    }
    F.start = r => {
        root = r; badge(); showWin(); events(); setTimeout(offerSound, 2500);
        /* voltou do modo avião: chega o que ficou esperando */
        let gone = 0; document.addEventListener('fone-rede', e => { if (!e.detail) { gone = Date.now(); return; } if (Date.now() - gone < 2500 || store(session, 'mt_fone_voltou') === '1' || store(local, 'mt_fone_quieto') === '1') return; store(session, 'mt_fone_voltou', '1'); setTimeout(() => { receive('Pepe', { text: 'MATILDA cadê vc?? caiu a net??' }); setTimeout(() => receive('Kris', { text: 'tava onde?? te liguei 😤' }), 1600); }, 900); });
        if (!F.pouWalker) return;
        const w = document.createElement('a'); w.className = 'f-walker'; w.href = '#pou'; w.tabIndex = -1; w.setAttribute('aria-hidden', 'true'); w.innerHTML = '<i>' + F.pouWalker() + '</i>'; root.querySelector('.f-dockwrap').prepend(w);
    };
})();
