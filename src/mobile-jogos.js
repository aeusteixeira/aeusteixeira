/* ══════════════════════════════════════
    TELEFONE — jogos (ver src/mobile.js)
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { APPS, G, svg } = F;

    /* ── Cobrinha ── */
    function openSnake(el) {
        const N = 16, S = 20, BEST = 'mt_fone_cobra';
        el.innerHTML = `<div class="f-snake"><p><span>Pontos: <b class="f-pts">0</b></span><span>Recorde: <b class="f-best">${parseInt(F.store(F.local, BEST), 10) || 0}</b></span></p>
            <div class="f-board"><canvas width="${N * S}" height="${N * S}" aria-label="Tabuleiro da cobrinha"></canvas><button class="f-play">Toque para jogar</button></div>
            <div class="f-pad4"><button data-d="0,-1" aria-label="Cima">▲</button><button data-d="-1,0" aria-label="Esquerda">◀</button><button data-d="0,1" aria-label="Baixo">▼</button><button data-d="1,0" aria-label="Direita">▶</button></div></div>`;
        const $ = s => el.querySelector(s), ctx = $('canvas').getContext('2d'), play = $('.f-play');
        let body, dir, queue, food, pts, timer = 0, touch = null;
        const put = () => { do food = [Math.random() * N | 0, Math.random() * N | 0]; while (body.some(b => b[0] === food[0] && b[1] === food[1])); };
        const draw = () => {
            ctx.clearRect(0, 0, N * S, N * S); ctx.fillStyle = '#1d2e10';
            body.forEach(b => ctx.fillRect(b[0] * S + 1, b[1] * S + 1, S - 2, S - 2));
            ctx.fillStyle = '#a3141e'; ctx.beginPath(); ctx.arc((food[0] + .5) * S, (food[1] + .5) * S, S / 2 - 2, 0, 7); ctx.fill();
        };
        const reset = () => { body = [[6, 8], [5, 8], [4, 8]]; dir = [1, 0]; queue = []; pts = 0; put(); draw(); $('.f-pts').textContent = 0; };
        const stop = msg => { clearTimeout(timer); timer = 0; play.textContent = msg; play.hidden = false; };
        const step = () => {
            if (queue.length) dir = queue.shift();
            const h = [body[0][0] + dir[0], body[0][1] + dir[1]], ate = h[0] === food[0] && h[1] === food[1];
            const rest = ate ? body : body.slice(0, -1);
            if (h[0] < 0 || h[1] < 0 || h[0] >= N || h[1] >= N || rest.some(b => b[0] === h[0] && b[1] === h[1])) {
                F.sfx('fim'); if (pts >= 20) F.win('cobra');
                if (pts > (parseInt(F.store(F.local, BEST), 10) || 0)) { F.store(F.local, BEST, String(pts)); $('.f-best').textContent = pts; }
                return stop(`Fim! ${pts} ponto${pts === 1 ? '' : 's'}. Toque para jogar de novo`);
            }
            body = [h, ...rest]; if (ate) { F.sfx('ponto'); pts++; $('.f-pts').textContent = pts; put(); }
            draw(); timer = setTimeout(step, Math.max(80, 190 - pts * 4));
        };
        const turn = (x, y) => { const l = queue[queue.length - 1] || dir; if (timer && queue.length < 2 && l[0] !== -x && l[1] !== -y && (l[0] !== x || l[1] !== y)) queue.push([x, y]); };
        play.onclick = () => { reset(); play.hidden = true; timer = setTimeout(step, 250); };
        $('.f-pad4').onpointerdown = e => { const b = e.target.closest('button'); if (b) turn(...b.dataset.d.split(',').map(Number)); };
        const board = $('.f-board');
        board.onpointerdown = e => { touch = [e.clientX, e.clientY]; };
        board.onpointermove = e => {
            if (!touch) return; const x = e.clientX - touch[0], y = e.clientY - touch[1];
            if (Math.max(Math.abs(x), Math.abs(y)) < 22) return;
            Math.abs(x) > Math.abs(y) ? turn(Math.sign(x), 0) : turn(0, Math.sign(y)); touch = [e.clientX, e.clientY];
        };
        board.onpointerup = board.onpointercancel = () => { touch = null; };
        const key = e => { const d = { ArrowUp: [0, -1], ArrowDown: [0, 1], ArrowLeft: [-1, 0], ArrowRight: [1, 0] }[e.key]; if (d) { e.preventDefault(); turn(...d); } };
        const hide = () => { if (document.hidden && timer) stop('Pausou. Toque para jogar de novo'); };
        document.addEventListener('keydown', key); document.addEventListener('visibilitychange', hide);
        reset();
        return () => { clearTimeout(timer); document.removeEventListener('keydown', key); document.removeEventListener('visibilitychange', hide); };
    }

    /* ── Campo Minado ── toque abre; toque longo ou o botão da bandeira marca ── */
    function openMines(el) {
        const wide = innerWidth > innerHeight, W = wide ? 13 : 8, small = !wide && innerHeight < 640, H = wide ? 6 : small ? 7 : 10, M = small ? 8 : 11, BEST = 'mt_fone_minado';
        const best = () => { const b = parseInt(F.store(F.local, BEST), 10); return b ? b + 's' : '—'; };
        el.innerHTML = `<div class="f-mines"><p><span>💣 <b class="f-left"></b></span><button class="f-face" aria-label="Jogo novo"></button><span>⏱ <b class="f-time">0</b></span></p>
            <div class="f-field9" style="--w:${W};--h:${H}"></div>
            <div class="f-modes"><button data-m="0">Abrir</button><button data-m="1">🚩 Marcar</button></div><small>Recorde: <b class="f-mbest">${best()}</b></small></div>`;
        const $ = s => el.querySelector(s), board = $('.f-field9');
        let cells, state, t0, tick = 0, flag = false, press = 0, long = false;
        const near = i => { const x = i % W, y = i / W | 0, o = []; for (let a = -1; a < 2; a++) for (let b = -1; b < 2; b++) { const nx = x + a, ny = y + b; if ((a || b) && nx >= 0 && ny >= 0 && nx < W && ny < H) o.push(ny * W + nx); } return o; };
        const paint = i => {
            const c = cells[i], b = board.children[i], over = state === 'lost';
            b.className = c.open ? 'open n' + c.n : ''; b.textContent = c.open ? (c.mine ? '💥' : c.n || '') : c.flag ? '🚩' : over && c.mine ? '💣' : '';
            b.setAttribute('aria-label', `Linha ${(i / W | 0) + 1}, coluna ${i % W + 1}: ${c.open ? (c.mine ? 'mina' : c.n || 'vazia') : c.flag ? 'marcada' : 'fechada'}`);
        };
        const info = () => { $('.f-left').textContent = M - cells.filter(c => c.flag).length; $('.f-face').textContent = state === 'lost' ? '😵' : state === 'won' ? '😎' : '🙂'; };
        const reset = () => {
            clearInterval(tick); state = 'new'; $('.f-time').textContent = 0;
            cells = Array.from({ length: W * H }, () => ({ mine: false, open: false, flag: false, n: 0 }));
            board.innerHTML = cells.map((c, i) => `<button data-i="${i}"></button>`).join(''); cells.forEach((c, i) => paint(i)); info();
        };
        const plant = first => {
            const safe = [first, ...near(first)]; let left = M;
            while (left) { const i = Math.random() * W * H | 0; if (!cells[i].mine && !safe.includes(i)) { cells[i].mine = true; left--; } }
            cells.forEach((c, i) => { c.n = near(i).filter(k => cells[k].mine).length; });
            state = 'on'; t0 = Date.now(); tick = setInterval(() => { $('.f-time').textContent = Math.round((Date.now() - t0) / 1000); }, 500);
        };
        const end = s => {
            state = s; clearInterval(tick); F.sfx(s === 'won' ? 'venceu' : 'dano');
            if (s === 'won') {
                const t = Math.max(1, Math.round((Date.now() - t0) / 1000)), old = parseInt(F.store(F.local, BEST), 10); $('.f-time').textContent = t;
                if (!old || t < old) { F.store(F.local, BEST, String(t)); $('.f-mbest').textContent = best(); }
                cells.forEach(c => { if (c.mine) c.flag = true; }); F.win('minado');
            }
            cells.forEach((c, i) => paint(i)); info();
        };
        const open = i => {
            if (state === 'lost' || state === 'won' || cells[i].flag) return;
            if (state === 'new') plant(i);
            /* tocar num número com as bandeiras certas abre os vizinhos */
            const start = cells[i].open ? (cells[i].n && near(i).filter(k => cells[k].flag).length === cells[i].n ? near(i).filter(k => !cells[k].flag && !cells[k].open) : []) : [i];
            const todo = start.slice(); let boom = false;
            while (todo.length) { const k = todo.pop(), c = cells[k]; if (c.open || c.flag) continue; c.open = true; paint(k); if (c.mine) boom = true; else if (!c.n) todo.push(...near(k)); }
            if (!boom) F.sfx('tecla'); if (boom) end('lost'); else if (cells.every(c => c.open || c.mine)) end('won');
        };
        const mark = i => { if (state === 'lost' || state === 'won' || cells[i].open) return; cells[i].flag = !cells[i].flag; F.sfx('tecla'); paint(i); info(); };
        board.onpointerdown = e => { const b = e.target.closest('[data-i]'); long = false; clearTimeout(press); if (b) press = setTimeout(() => { long = true; mark(+b.dataset.i); if (navigator.vibrate) navigator.vibrate(30); }, 380); };
        board.onpointerup = board.onpointercancel = board.onpointerleave = () => clearTimeout(press);
        board.oncontextmenu = e => e.preventDefault();
        board.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || long) { long = false; return; } (flag && !cells[b.dataset.i].open ? mark : open)(+b.dataset.i); };
        const mode = f => { flag = f; el.querySelectorAll('.f-modes button').forEach(b => b.setAttribute('aria-pressed', (b.dataset.m === '1') === f)); };
        $('.f-modes').onclick = e => { const b = e.target.closest('button'); if (b) mode(b.dataset.m === '1'); };
        $('.f-face').onclick = reset; mode(false); reset();
        return () => { clearInterval(tick); clearTimeout(press); };
    }

    /* ── Mergulho ── segurar desce, soltar sobe; o que pegou só vale se voltar com ar ── */
    function openDive(el) {
        const BEST = 'mt_fone_mergulho', M = 40, TOP = 90; /* M: pixels por metro. TOP: linha d'água */
        const best = () => parseInt(F.store(F.local, BEST), 10) || 0;
        el.innerHTML = `<div class="f-dive"><canvas aria-label="Jogo de mergulho"></canvas><div class="f-hud"><span class="f-depth">0 m</span><div class="f-air" role="img" aria-label="Ar"><i></i></div><span class="f-loot">0</span></div>
            <button class="f-play"><span><b>Mergulho</b><br>Segure para descer, solte para subir.<br>Leve o dedo para os lados para desviar.<br><br>Pegue tesouros e volte antes de o ar acabar.<br><br><u>Toque para mergulhar</u></span></button></div>`;
        const $ = s => el.querySelector(s), cv = $('canvas'), ctx = cv.getContext('2d'), play = $('.f-play');
        let W = 320, H = 480, k = 1, raf = 0, last = 0, on = false, down = false, tx = 160, keys = {}, d, things = [];
        const size = () => {
            const r = cv.getBoundingClientRect(), dpr = Math.min(2, devicePixelRatio || 1); if (!r.width) return;
            W = r.width > r.height ? 520 : 320; k = r.width / W; H = r.height / k; cv.width = r.width * dpr; cv.height = r.height * dpr; ctx.setTransform(k * dpr, 0, 0, k * dpr, 0, 0); draw();
        };
        const setup = () => {
            d = { x: W / 2, y: TOP, air: 100, loot: 0, hit: 0, deep: false, max: 0 }; tx = d.x; things = [];
            for (let y = TOP + 130; y < TOP + 70 * M; y += 62) {
                const m = (y - TOP) / M, r = Math.random(), x = 24 + Math.random() * (W - 48);
                if (r < .42) things.push({ t: 'agua', x, y, v: (Math.random() < .5 ? -1 : 1) * (22 + m * 1.6), r: 13 });
                else if (r < .84) things.push({ t: 'ouro', x, y, v: 0, r: 12, p: m < 12 ? 5 : m < 28 ? 10 : 25 });
                else things.push({ t: 'ar', x, y, v: 0, r: 13 });
            }
        };
        const disc = (x, y, r, c) => { ctx.fillStyle = c; ctx.beginPath(); ctx.arc(x, y, r, 0, 7); ctx.fill(); };
        function draw() {
            if (!d) return; const cam = Math.max(0, d.y - H * .4), m = Math.max(0, (d.y - TOP) / M), dark = Math.min(1, m / 45), now = performance.now() / 300;
            const g = ctx.createLinearGradient(0, 0, 0, H); g.addColorStop(0, `rgb(${40 - 34 * dark},${150 - 118 * dark},${205 - 135 * dark})`); g.addColorStop(1, `rgb(${12 - 9 * dark},${84 - 70 * dark},${150 - 112 * dark})`);
            ctx.fillStyle = g; ctx.fillRect(0, 0, W, H);
            if (cam < TOP) { ctx.fillStyle = '#bfe6fb'; ctx.fillRect(0, 0, W, TOP - cam); ctx.fillStyle = '#fff'; ctx.fillRect(0, TOP - cam - 2, W, 3); ctx.fillStyle = '#b5482b'; ctx.beginPath(); ctx.moveTo(W / 2 - 48, TOP - cam - 20); ctx.lineTo(W / 2 + 48, TOP - cam - 20); ctx.lineTo(W / 2 + 34, TOP - cam); ctx.lineTo(W / 2 - 34, TOP - cam); ctx.fill(); }
            things.forEach(o => {
                const y = o.y - cam; if (y < -30 || y > H + 30 || o.off) return;
                if (o.t === 'ouro') { disc(o.x, y, o.r, o.p === 25 ? '#ff7ad1' : o.p === 10 ? '#ffd23f' : '#e8eef5'); ctx.fillStyle = '#1b2a3a'; ctx.font = 'bold 12px Arial'; ctx.textAlign = 'center'; ctx.fillText(o.p, o.x, y + 4); }
                else if (o.t === 'ar') { disc(o.x, y, o.r, 'rgba(200,240,255,.55)'); ctx.strokeStyle = '#fff'; ctx.lineWidth = 2; ctx.stroke(); disc(o.x - 4, y - 5, 3, '#fff'); }
                else { ctx.strokeStyle = '#ff9db0'; ctx.lineWidth = 2; for (let i = -2; i < 3; i++) { ctx.beginPath(); ctx.moveTo(o.x + i * 5, y); ctx.quadraticCurveTo(o.x + i * 5 + Math.sin(now + i) * 5, y + 10, o.x + i * 5, y + 19); ctx.stroke(); } ctx.fillStyle = '#ff5f7e'; ctx.beginPath(); ctx.arc(o.x, y + 2, o.r, Math.PI, 0); ctx.fill(); }
            });
            /* mergulhador */
            const y = d.y - cam, up = !down && on ? -1 : 1; ctx.save(); ctx.translate(d.x, y); ctx.scale(1, up); if (d.hit > 0 && Math.sin(now * 8) > 0) ctx.globalAlpha = .35;
            ctx.fillStyle = '#ffb300'; const kick = on ? Math.sin(now * 3) * 4 : 0; ctx.fillRect(-9, -25 + kick, 7, 12); ctx.fillRect(2, -25 - kick, 7, 12);
            ctx.fillStyle = '#16202b'; ctx.fillRect(-8, -15, 16, 22); ctx.fillStyle = '#d3d9df'; ctx.fillRect(-4, -13, 8, 16); disc(0, 13, 8, '#d9a27c'); ctx.fillStyle = '#27c4e8'; ctx.fillRect(-7, 11, 14, 6); ctx.restore();
        }
        const hud = () => { $('.f-depth').textContent = Math.max(0, Math.round((d.y - TOP) / M)) + ' m'; $('.f-loot').textContent = d.loot; const i = $('.f-air i'); i.style.width = Math.max(0, d.air) + '%'; i.style.background = d.air < 30 ? '#ff4d4d' : '#7be3ff'; };
        const finish = ok => {
            on = down = false; cancelAnimationFrame(raf); F.sfx(ok ? 'venceu' : 'fim'); const pts = ok ? d.loot : 0, rec = pts > best(); if (rec) F.store(F.local, BEST, String(pts));
            if (pts >= 60) F.win('mergulho');
            play.innerHTML = `<span><b>${ok ? 'Voltou!' : 'O ar acabou'}</b><br>${ok ? `${pts} pontos, desceu ${Math.round(d.max)} m` : 'O barco te puxou, mas o tesouro ficou lá.'}<br>${rec ? 'Recorde novo!' : 'Recorde: ' + best()}<br><br><u>Toque para mergulhar de novo</u></span>`; play.hidden = false;
        };
        const loop = t => {
            if (!on) return; const dt = Math.min(.05, (t - last) / 1000); last = t;
            const dive = down || keys.ArrowDown; if (keys.ArrowLeft) tx = d.x - 40; if (keys.ArrowRight) tx = d.x + 40;
            d.y += (dive ? 150 : -165) * dt; d.x += Math.max(-230 * dt, Math.min(230 * dt, tx - d.x)); d.x = Math.max(14, Math.min(W - 14, d.x));
            d.air -= 4 * dt; d.hit -= dt; d.max = Math.max(d.max, (d.y - TOP) / M); if (d.y > TOP + 45) d.deep = true;
            if (d.y > TOP + 70 * M) d.y = TOP + 70 * M; if (d.y < TOP) d.y = TOP;
            things.forEach(o => {
                if (o.off) return; o.x += o.v * dt; if (o.x < 16 || o.x > W - 16) { o.v *= -1; o.x = Math.max(16, Math.min(W - 16, o.x)); }
                if (Math.hypot(o.x - d.x, o.y - d.y) > o.r + 13) return;
                if (o.t !== 'agua') F.sfx('ponto'); if (o.t === 'ouro') { d.loot += o.p; o.off = true; } else if (o.t === 'ar') { d.air = Math.min(100, d.air + 18); o.off = true; }
                else if (d.hit <= 0) { d.air -= 16; d.hit = 1.2; F.sfx('dano'); if (navigator.vibrate) navigator.vibrate(40); }
            });
            hud(); draw();
            if (d.air <= 0) return finish(false); if (d.deep && d.y <= TOP + 2) return finish(true);
            raf = requestAnimationFrame(loop);
        };
        const start = () => { setup(); hud(); play.hidden = true; on = true; last = performance.now(); raf = requestAnimationFrame(loop); };
        const at = e => { tx = (e.clientX - cv.getBoundingClientRect().left) / k; };
        play.onclick = start;
        cv.onpointerdown = e => { cv.setPointerCapture(e.pointerId); down = true; at(e); }; cv.onpointermove = e => { if (down) at(e); }; cv.onpointerup = cv.onpointercancel = () => { down = false; };
        const key = e => { if (!/^Arrow(Left|Right|Down)$/.test(e.key)) return; e.preventDefault(); keys[e.key] = e.type === 'keydown'; if (e.type === 'keyup') tx = d.x; };
        const hide = () => { if (document.hidden && on) { on = false; cancelAnimationFrame(raf); play.innerHTML = '<span><b>Pausado</b><br><br><u>Toque para continuar</u></span>'; play.hidden = false; play.onclick = () => { play.onclick = start; play.hidden = true; on = true; last = performance.now(); raf = requestAnimationFrame(loop); }; } };
        document.addEventListener('keydown', key); document.addEventListener('keyup', key); document.addEventListener('visibilitychange', hide); window.addEventListener('resize', size);
        setup(); size(); setTimeout(size, 320); /* mede de novo depois da animação de abrir */
        return () => { on = false; cancelAnimationFrame(raf); document.removeEventListener('keydown', key); document.removeEventListener('keyup', key); document.removeEventListener('visibilitychange', hide); window.removeEventListener('resize', size); };
    }

    APPS.cobrinha = { name: 'Cobrinha', icon: F.ICON.cobra, color: G('#93c94c', '#3c6b14'), quiet: true, open: openSnake };
    APPS.minado = { name: 'Minado', title: () => (innerWidth < 360 ? 'Minado' : 'Campo Minado'), icon: svg('<circle cx="12" cy="13" r="6.500"/><path d="M11 2h2v5h-2zM11 19h2v4h-2zM1 12h5v2H1zM18 12h5v2h-5zM4 6.400 5.400 5l3 3L7 9.400zM18.600 5 20 6.400l-3 3L15.600 8zM4 19.600l3-3L8.400 18l-3 3zM15.600 18l1.400-1.400 3 3-1.400 1.400z"/>'), color: G('#c3c8cf', '#59616c'), quiet: true, open: openMines };
    APPS.mergulho = { name: 'Mergulho', icon: svg('<path fill-rule="evenodd" d="M3 6h18a2 2 0 0 1 2 2v5a5 5 0 0 1-5 5c-2.500 0-3.500-1.500-4.300-2.900-.700-1.200-2.700-1.200-3.400 0C9.500 16.500 8.500 18 6 18a5 5 0 0 1-5-5V8a2 2 0 0 1 2-2zm1 3v4a2 2 0 0 0 2 2c1.200 0 1.600-.700 2.400-2 1.600-2.700 5.600-2.700 7.200 0 .800 1.300 1.200 2 2.400 2a2 2 0 0 0 2-2V9z"/>'), color: G('#3fd0e6', '#075a8c'), quiet: true, open: openDive };
})();
