/* ══════════════════════════════════════
    TELEFONE — Pou: come, toma banho, dorme e joga bola (desenho próprio, em SVG)
    As barras caem com o tempo, mesmo com o site fechado.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { APPS, svg, G, store, local } = F, KEY = 'mt_fone_pou';
    const ROOMS = [['c', 'Comida', 'Cozinha', '🍽️', 7], ['b', 'Banho', 'Banheiro', '🛁', 4], ['s', 'Sono', 'Quarto', '🛏️', 5], ['d', 'Diversão', 'Quintal', '⚽', 6]];
    const FOOD = [['🍕', 'Pizza', 28, 'Pizza!! A melhor invenção da humanidade.'], ['🍎', 'Maçã', 16, 'Nham! Fruta também é bom, vai.'], ['🍫', 'Chocolate', 20, 'Só mais um. Prometo.'], ['🥦', 'Brócolis', 8, 'Eca. Comi por educação.']];
    const load = () => {
        let p; try { p = JSON.parse(store(local, KEY)); } catch (e) { }
        if (!p || !(p.t > 0) || ROOMS.some(r => typeof p[r[0]] !== 'number')) p = { c: 40, b: 45, s: 55, d: 35, t: Date.now(), n: 0, r: 0 };
        const h = Math.max(0, Date.now() - p.t) / 36e5; ROOMS.forEach(r => { p[r[0]] = Math.min(100, Math.max(5, p[r[0]] - h * r[4])); }); p.n = +p.n || 0; p.r = +p.r || 0; p.t = Date.now(); return p;
    };
    const level = p => 1 + (p.n / 6 | 0);
    const body = '<path class="b" d="M100 12c28 0 42 28 60 72 16 36 30 54 24 72-6 16-44 18-84 18s-78-2-84-18c-6-18 8-36 24-72C58 40 72 12 100 12z" fill="#a9783f" stroke="#5e3c17" stroke-width="5"/><path d="M22 150c10 14 44 17 78 17s68-3 78-17c-2 18-40 19-78 19s-76-1-78-19z" fill="#7d5324"/><ellipse cx="82" cy="36" rx="13" ry="8" fill="#d2a468" transform="rotate(-38 82 36)"/>';
    const eyes = '<g class="e"><ellipse cx="75" cy="86" rx="23" ry="25" fill="#fff" stroke="#5e3c17" stroke-width="3"/><ellipse cx="125" cy="86" rx="23" ry="25" fill="#fff" stroke="#5e3c17" stroke-width="3"/><g class="i"><circle cx="75" cy="88" r="10" fill="#1c1208"/><circle cx="125" cy="88" r="10" fill="#1c1208"/><circle cx="79" cy="84" r="3.500" fill="#fff"/><circle cx="129" cy="84" r="3.500" fill="#fff"/></g></g><path class="z" d="M54 88q21 16 42 0M104 88q21 16 42 0" fill="none" stroke="#4a2d0f" stroke-width="5" stroke-linecap="round"/>';
    const MOUTH = { feliz: '<path d="M74 124q26 28 52 0z" fill="#6b1d1d" stroke="#4a2d0f" stroke-width="4" stroke-linejoin="round"/><path d="M88 134q12 9 24 0-12-5-24 0z" fill="#e8737f"/>', triste: '<path d="M80 138q20-18 40 0" fill="none" stroke="#4a2d0f" stroke-width="5" stroke-linecap="round"/>', aberta: '<ellipse cx="100" cy="132" rx="17" ry="15" fill="#6b1d1d" stroke="#4a2d0f" stroke-width="4"/>', sono: '<ellipse cx="100" cy="132" rx="7" ry="6" fill="#6b1d1d"/>' };
    const draw = m => `<svg viewBox="0 0 200 180" aria-hidden="true">${body}${eyes}<g class="m">${MOUTH[m]}</g></svg>`;

    /* o que mais precisa de atenção, para a notificação */
    F.pouNeeds = () => { const p = load(), r = ROOMS.slice().sort((a, b) => p[a[0]] - p[b[0]])[0]; return p[r[0]] < 60 ? { c: 'Tô com fome... 🍕', b: 'Tô fedendo... 🛁', s: 'Que sono... 😴', d: 'Bora jogar bola? ⚽' }[r[0]] : ''; };
    F.pouWalker = () => draw('feliz');

    APPS.pou = { name: 'Pou', icon: draw('feliz'), color: G('#a5e3ff', '#3a93cf'), open: el => {
        el.innerHTML = `<div class="f-pou"><div class="f-room"><div class="f-pouhead"><b></b><span></span></div><p role="status"></p><div class="f-stagep"><div class="f-blob">${draw('feliz')}<div class="f-foam"></div></div></div><button class="f-ball" aria-label="Chutar a bola" hidden>⚽</button></div>
            <div class="f-care"><div class="f-shelf"></div><div class="f-rooms">${ROOMS.map((r, i) => `<button data-r="${i}"><span>${r[3]}</span>${r[2]}<i role="img"><u></u></i></button>`).join('')}</div></div></div>`;
        const $ = s => el.querySelector(s), box = $('.f-pou'), pou = $('.f-blob'), foam = $('.f-foam'), shelf = $('.f-shelf'), ball = $('.f-ball');
        let room = 0, busy = false, soap = 0, dark = false, timers = [], raf = 0, nap = 0, hits = 0;
        const later = (f, ms) => timers.push(setTimeout(f, ms)), say = t => { $('p').textContent = t; }, mouth = m => { $('.m').innerHTML = MOUTH[m]; };
        const mood = () => { const p = load(); mouth(dark ? 'sono' : ROOMS.some(r => p[r[0]] < 25) ? 'triste' : 'feliz'); };
        const bars = () => { const p = load(); el.querySelectorAll('.f-rooms i').forEach((b, i) => { const v = Math.round(p[ROOMS[i][0]]); b.setAttribute('aria-label', `${ROOMS[i][1]}: ${v}%`); b.firstChild.style.width = v + '%'; b.firstChild.style.background = v < 35 ? '#e0563f' : v < 70 ? '#f0b429' : '#5cb531'; }); $('.f-pouhead b').textContent = 'Nível ' + level(p); pou.style.setProperty('--g', Math.min(1.25, .85 + level(p) * .04)); return p; };
        const give = (k, v, care) => { const p = load(), was = level(p); p[k] = Math.min(100, p[k] + v); if (care) p.n++; store(local, KEY, JSON.stringify(p)); bars(); if (level(p) > was) { say(`Cresci! Agora sou nível ${level(p)}.`); F.sfx('venceu'); } if (ROOMS.every(r => p[r[0]] >= 80)) { say('Melhor dia da minha vida!'); F.win('pou'); } };
        const look = (x, y) => { const r = pou.getBoundingClientRect(), a = Math.atan2(y - r.top - r.height / 2, x - r.left - r.width / 2); $('.i').style.transform = `translate(${Math.cos(a) * 8}px, ${Math.sin(a) * 8}px)`; };
        const jump = () => { pou.classList.remove('is-hop'); void pou.offsetWidth; pou.classList.add('is-hop'); };

        const eat = (b, f) => {
            if (busy) return; if (load().c >= 98) return say('Não cabe mais nada. Sério.'); busy = true;
            const s = b.getBoundingClientRect(), d = pou.getBoundingClientRect(), x = document.createElement('span'); x.className = 'f-bite'; x.textContent = f[0]; const o = box.getBoundingClientRect(); x.style.cssText = `left:${s.left - o.left + s.width / 2 - 20}px;top:${s.top - o.top}px`; box.appendChild(x); mouth('aberta'); look(s.left + 20, s.top);
            later(() => { x.style.transform = `translate(${d.left + d.width / 2 - s.left - s.width / 2}px, ${d.top + d.height * .7 - s.top - 20}px) scale(.5)`; }, 30);
            later(() => { x.remove(); pou.classList.add('is-chew'); F.sfx('ponto'); }, 560); later(() => { pou.classList.remove('is-chew'); busy = false; $('.i').style.transform = ''; say(f[3]); give('c', f[2], true); mood(); }, 1500);
        };
        const rub = (x, y) => { const r = pou.getBoundingClientRect(); if (x < r.left || x > r.right || y < r.top || y > r.bottom || soap >= 26) return; const b = document.createElement('i'), z = 18 + Math.random() * 26; b.style.cssText = `width:${z}px;height:${z}px;left:${(x - r.left) / r.width * 100}%;top:${(y - r.top) / r.height * 100}%`; foam.appendChild(b); if (++soap === 26) { say('Tô todo ensaboado! Agora o chuveiro.'); shelf.querySelector('button').disabled = false; } };
        const rinse = () => { if (busy || soap < 26) return; busy = true; shelf.querySelector('button').disabled = true; box.classList.add('is-rain'); later(() => { foam.innerHTML = ''; soap = 0; box.classList.remove('is-rain'); busy = false; say('Cheirosinho!'); jump(); give('b', 45, true); }, 1700); };
        const light = on => { dark = !on; box.classList.toggle('is-dark', dark); clearInterval(nap); const b = shelf.querySelector('button'); if (b && room === 2) b.textContent = dark ? '💡 Acender a luz' : '🌙 Apagar a luz'; if (dark) { say('Zzz...'); let k = 0; nap = setInterval(() => { give('s', 6, ++k % 4 === 0); if (load().s >= 100) { light(true); say('Dormi feito uma pedra. Bom dia!'); } }, 700); } mood(); };
        /* bola: não deixe cair */
        let by = 0, bx = 0, vy = 0, vx = 0, last = 0;
        const play = () => { if (raf) return; const g = $('.f-room'); hits = 0; ball.hidden = false; bx = g.clientWidth / 2 - 28; by = 40; vy = 0; vx = 60; last = 0; shelf.querySelector('button').disabled = true; say('Toque na bola. Não deixa cair!'); const step = ts => { const dt = Math.min(.04, (ts - (last || ts)) / 1000); last = ts; vy += 620 * dt; by += vy * dt; bx += vx * dt; if (bx < 0 || bx > g.clientWidth - 56) { vx = -vx; bx = Math.max(0, Math.min(g.clientWidth - 56, bx)); } if (by < 0) { by = 0; vy = Math.abs(vy) * .5; } ball.style.transform = `translate(${bx}px, ${by}px) rotate(${bx * 2}deg)`; const r = ball.getBoundingClientRect(); look(r.left + 28, r.top + 28); if (by > g.clientHeight - 50) return over(); raf = requestAnimationFrame(step); }; raf = requestAnimationFrame(step); };
        const over = () => { cancelAnimationFrame(raf); raf = 0; ball.hidden = true; $('.i').style.transform = ''; const b = shelf.querySelector('button'); if (b && room === 3) b.disabled = false; const p = load(), best = hits > p.r; if (best) { p.r = hits; store(local, KEY, JSON.stringify(p)); } say(hits ? `${hits} ${hits === 1 ? 'toque' : 'toques'}${best ? ', novo recorde!' : `. Recorde: ${p.r}`}` : 'Caiu direto... Outra?'); give('d', Math.min(45, 6 + hits * 4), hits > 2); mood(); };
        ball.onpointerdown = e => { e.preventDefault(); if (!raf) return; const r = ball.getBoundingClientRect(); vy = -430; vx = (r.left + 28 - e.clientX) * 7 + (Math.random() * 80 - 40); hits++; say(String(hits)); jump(); F.sfx('ponto'); };

        const enter = i => {
            if (busy) return; if (raf) over(); if (dark) light(true); room = i; foam.innerHTML = ''; soap = 0; box.dataset.room = i; $('.f-pouhead span').textContent = ROOMS[i][2]; el.querySelectorAll('[data-r]').forEach((b, k) => b.setAttribute('aria-pressed', k === i));
            shelf.innerHTML = i === 0 ? FOOD.map((f, k) => `<button data-f="${k}" aria-label="${f[1]}">${f[0]}</button>`).join('') : `<button class="is-wide" ${i === 1 ? 'disabled' : ''}>${['', '🚿 Enxaguar', '🌙 Apagar a luz', '⚽ Jogar'][i]}</button>`;
            const p = load(); say(['O que tem pra comer?', 'Esfregue o dedo em mim!', p.s > 90 ? 'Tô sem sono nenhum.' : 'Hora da soneca?', `Recorde: ${p.r}. Bora?`][i]); mood();
        };
        shelf.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (room === 0) eat(b, FOOD[b.dataset.f]); else [0, rinse, () => light(dark), play][room](); };
        $('.f-rooms').onclick = e => { const b = e.target.closest('[data-r]'); if (b) enter(+b.dataset.r); };
        const yard = $('.f-room'); yard.onpointermove = e => { if (room === 1 && !busy && (e.buttons || e.pointerType === 'touch')) rub(e.clientX, e.clientY); else if (!busy && !raf && !dark) look(e.clientX, e.clientY); };
        pou.onclick = e => { if (busy || raf) return; if (room === 1) { for (let i = 0; i < 4; i++) rub(e.clientX + Math.random() * 50 - 25, e.clientY + Math.random() * 50 - 25); return; } if (dark) return say('Shhh... Zzz...'); jump(); F.sfx('tecla'); say(['Ei! Faz cócegas!', 'Oi!', 'De novo! De novo!', 'Hihihi'][Math.random() * 4 | 0]); };
        const p = bars(); store(local, KEY, JSON.stringify(p)); enter(0); const need = F.pouNeeds(); say(need || 'Oi! Que bom te ver!');
        return () => { timers.forEach(clearTimeout); clearInterval(nap); cancelAnimationFrame(raf); };
    } };
})();
