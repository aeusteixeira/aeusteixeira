/* ══════════════════════════════════════
    TELEFONE — Paciência, FreeCell e os controles de toque do Pinball e do Minecraft
    Nas cartas não se arrasta: toque na carta e ela vai para o melhor lugar.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { XP } = F, SU = '♠♥♣♦', RK = ['A', '2', '3', '4', '5', '6', '7', '8', '9', '10', 'J', 'Q', 'K'];
    const red = c => c.s % 2 === 1, deck = () => { const d = []; for (let s = 0; s < 4; s++) for (let n = 0; n < 13; n++) d.push({ s, n, up: true }); for (let i = 51; i; i--) { const j = Math.random() * (i + 1) | 0; [d[i], d[j]] = [d[j], d[i]]; } return d; };
    const face = (c, at, extra) => `<button class="f-card${c.up ? red(c) ? ' red' : '' : ' down'}" data-at="${at}" ${extra || ''} aria-label="${c.up ? RK[c.n] + ' de ' + ['espadas', 'copas', 'paus', 'ouros'][c.s] : 'Carta virada'}">${c.up ? `<b>${RK[c.n]}<i>${SU[c.s]}</i></b><u>${SU[c.s]}</u>` : ''}</button>`;
    const slot = (at, t) => `<button class="f-card f-slot" data-at="${at}" aria-label="Espaço vazio">${t || ''}</button>`;
    const fits = (c, on) => on && on.up && red(c) !== red(on) && on.n === c.n + 1;

    function table(el, game) {
        const free = game === 'freecell', COLS = free ? 8 : 7, WINS = 'mt_fone_' + game; let g, undo = [], over = false;
        el.innerHTML = `<div class="f-cards" style="--n:${COLS}"><p><button data-a="new">Novo jogo</button><button data-a="undo">Desfazer</button><span></span></p><div class="f-top"></div><div class="f-tab"></div><div class="f-msg" role="status"></div></div>`;
        const $ = s => el.querySelector(s), say = t => { $('.f-msg').textContent = t || ''; }, top = p => p[p.length - 1];
        const start = () => {
            const d = deck(); g = { found: [[], [], [], []], cells: [null, null, null, null], tab: Array.from({ length: COLS }, () => []), stock: [], waste: [], moves: 0 }; undo = []; over = false;
            if (free) d.forEach((c, i) => g.tab[i % 8].push(c)); else { for (let i = 0; i < 7; i++) for (let j = i; j < 7; j++) { const c = d.pop(); c.up = j === i; g.tab[j].push(c); } d.forEach(c => { c.up = false; }); g.stock = d; }
            say(free ? 'Toque na carta para mover. As 4 casas da esquerda são livres.' : 'Toque no monte para virar e na carta para mover.'); draw();
        };
        const draw = () => {
            $('p span').textContent = g.moves + ' jogadas';
            const f = g.found.map((p, i) => (p.length ? face(top(p), 'f' + i) : slot('f' + i, SU[i]))).join('');
            $('.f-top').innerHTML = (free ? g.cells.map((c, i) => (c ? face(c, 'c' + i) : slot('c' + i))).join('') : (g.stock.length ? face(g.stock[0], 's') : slot('s', '↻')) + (g.waste.length ? face(top(g.waste), 'w') : slot('w')) + '<span></span>') + f;
            const box = $('.f-tab'), h = Math.max(120, el.clientHeight - box.offsetTop - (innerHeight < 500 ? 8 : 40)), w = box.clientWidth / COLS, ch = w * 1.35;
            box.innerHTML = g.tab.map((p, i) => { const dn = p.filter(c => !c.up).length, up = p.length - dn, a = Math.min(w * .22, 12), b = Math.min(w * .52, (h - ch - dn * a) / Math.max(1, up - 1)); let y = 0; return `<div>${p.length ? p.map((c, j) => { const s = face(c, `t${i}.${j}`, `style="top:${y}px"`); y += c.up ? b : a; return s; }).join('') : slot('t' + i + '.0', free ? '' : 'K')}</div>`; }).join('');
        };
        const keep = () => { undo.push(JSON.stringify(g)); if (undo.length > 200) undo.shift(); };
        /* quantas cartas dá para levar juntas no FreeCell */
        const room = toEmpty => (g.cells.filter(c => !c).length + 1) * 2 ** Math.max(0, g.tab.filter(p => !p.length).length - (toEmpty ? 1 : 0));
        const best = (run, from) => {
            const c = run[0];
            if (run.length === 1) { if (g.found[c.s].length === c.n) return g.found[c.s]; }
            const t = g.tab.filter(p => p !== from && p.length && fits(c, top(p))); if (t.length && (!free || run.length <= room(false))) return t[0];
            const e = g.tab.find(p => p !== from && !p.length); if (e && (free ? run.length <= room(true) && from && from.length > run.length : c.n === 12 && !(from && from.length === run.length))) return e;
            if (free && run.length === 1 && from) { const k = g.cells.indexOf(null); if (k >= 0) return { push: x => { g.cells[k] = x; } }; }
            if (free && !from && e) return e;
            return null;
        };
        const done = () => { g.moves++; g.tab.forEach(p => { if (p.length && !top(p).up) top(p).up = true; }); F.sfx('tecla'); draw(); if (!over && g.found.every(p => p.length === 13)) { over = true; say('Você venceu! 🎉'); F.sfx('venceu'); F.win(game); } };
        const tap = at => {
            if (over) return; say('');
            if (at === 's') { keep(); if (g.stock.length) { const c = g.stock.pop(); c.up = true; g.waste.push(c); } else { g.stock = g.waste.reverse(); g.stock.forEach(c => { c.up = false; }); g.waste = []; } return done(); }
            let run, from = null, take;
            if (at === 'w') { if (!g.waste.length) return; run = [top(g.waste)]; take = () => g.waste.pop(); }
            else if (at[0] === 'c') { const i = +at[1]; if (!g.cells[i]) return; run = [g.cells[i]]; take = () => { g.cells[i] = null; }; }
            else if (at[0] === 't') { const [i, j] = at.slice(1).split('.').map(Number); from = g.tab[i]; if (!from[j] || !from[j].up) return; run = from.slice(j); if (!run.every((c, k) => !k || fits(c, run[k - 1]))) return say('Essas cartas não estão em sequência.'); take = () => from.splice(j); }
            else return;
            const to = best(run, from); if (!to) return say('Não há lugar para essa carta agora.');
            keep(); take(); run.forEach(c => to.push(c)); done();
        };
        el.onclick = e => { const c = e.target.closest('[data-at]'), a = e.target.closest('[data-a]'); if (c) tap(c.dataset.at); else if (a) { if (a.dataset.a === 'new') start(); else if (undo.length && !over) { g = JSON.parse(undo.pop()); draw(); } } };
        start(); const t = setTimeout(draw, 320); addEventListener('resize', draw); return () => { clearTimeout(t); removeEventListener('resize', draw); };
    }
    XP.paciencia = el => table(el, 'paciencia'); XP.freecell = el => table(el, 'freecell');

    /* pega emprestada a janela do jogo do desktop e devolve ao fechar */
    const borrow = (win, box) => { const n = document.querySelector('#' + win + ' .xp-body'), m = document.createComment(''); n.before(m); box.appendChild(n); return () => m.replaceWith(n); };
    const hold = (b, on, off) => { b.onpointerdown = e => { e.preventDefault(); b.setPointerCapture(e.pointerId); on(); }; b.onpointerup = b.onpointercancel = off; b.oncontextmenu = e => e.preventDefault(); };

    XP.pinball = el => {
        el.innerHTML = '<div class="f-pin"><div class="f-screen"></div><div class="f-keys3"><button data-k="l" aria-label="Palheta esquerda">◀</button><button data-k="s">Segure<br>e solte</button><button data-k="r" aria-label="Palheta direita">▶</button></div></div>';
        const back = borrow('win-pinball', el.querySelector('.f-screen')), b = k => el.querySelector(`[data-k=${k}]`);
        hold(b('l'), () => { _pbFlipL = 1; }, () => { _pbFlipL = 0; }); hold(b('r'), () => { _pbFlipR = 1; }, () => { _pbFlipR = 0; });
        hold(b('s'), () => { if (_pbBall && !_pbBall.active) _pbLaunching = true; }, () => document.dispatchEvent(new KeyboardEvent('keyup', { key: ' ' })));
        pinballInit(); const t = setInterval(() => { if (_pbScore >= 5000) F.win('pinball'); }, 1000);
        return () => { clearInterval(t); pinballStop(); _pbFlipL = _pbFlipR = 0; back(); };
    };
    XP.minecraft = el => {
        el.innerHTML = '<div class="f-mc"><div class="f-screen"></div><p>Arraste na tela para olhar</p><div class="f-mcpad"><div class="f-pad4"><button data-k="KeyW" aria-label="Frente">▲</button><button data-k="KeyA" aria-label="Esquerda">◀</button><button data-k="KeyS" aria-label="Trás">▼</button><button data-k="KeyD" aria-label="Direita">▶</button></div><div class="f-mcact"><button data-b="0">⛏ Quebrar</button><button data-b="2">🧱 Colocar</button><button data-k="Space">Subir</button><button data-k="KeyC">Descer</button></div></div></div>';
        const back = borrow('win-minecraft', el.querySelector('.f-screen')), T = window.mc3dTouch, c = document.getElementById('mc3d-canvas'); mc3dInit();
        c.onmousedown = c.onmousemove = null; let p = null, used = 0;
        c.onpointerdown = e => { c.setPointerCapture(e.pointerId); p = [e.clientX, e.clientY]; }; c.onpointermove = e => { if (p) { T.look(p[0] - e.clientX, p[1] - e.clientY); p = [e.clientX, e.clientY]; } }; c.onpointerup = c.onpointercancel = () => { p = null; };
        el.querySelectorAll('[data-k]').forEach(b => hold(b, () => T.key(b.dataset.k, true), () => T.key(b.dataset.k, false)));
        el.querySelectorAll('[data-b]').forEach(b => { b.onclick = () => { T.act(+b.dataset.b); F.sfx('tecla'); if (++used === 20) F.win('minecraft'); }; });
        return () => { mc3dStop(); c.onpointerdown = c.onpointermove = c.onpointerup = c.onpointercancel = null; back(); };
    };
})();
