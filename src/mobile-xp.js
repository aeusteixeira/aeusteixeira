/* ══════════════════════════════════════
    TELEFONE — código dos apps (baixado só quando um deles abre)
    O conteúdo é o mesmo do computador (src/dados.js e index.html), mas a tela é sempre de telefone:
    nada de ícone, janela ou programa do Windows aqui.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { XP, esc, pad, store, local, EMAIL } = F;
    const read = (k, d) => { try { const v = JSON.parse(store(local, k)); return v === null || typeof v !== typeof d || Array.isArray(v) !== Array.isArray(d) ? d : v; } catch (e) { return d; } }, save = (k, v) => store(local, k, JSON.stringify(v));
    const now = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
    const letter = (n, c) => `<div class="f-av" style="background:${c}">${esc((n || '?')[0].toUpperCase())}</div>`;
    const link = (hash, t, s, pre) => F.row('#' + hash, esc(t), s ? esc(s) : '', '', pre);
    const quietNode = n => { [n, ...n.querySelectorAll('*')].forEach(e => [...e.attributes].forEach(a => { if (/^on/i.test(a.name)) { e.dataset.on = a.value; e.removeAttribute(a.name); } })); };
    /* pega emprestado um pedaço do desktop e devolve ao fechar */
    const borrow = (node, el) => { const mark = document.createComment(''), css = node.style.cssText; node.before(mark); quietNode(node); el.appendChild(node); return () => { node.style.cssText = css; mark.replaceWith(node); }; };
    /* página antiga, larga como no computador, com zoom */
    const page = (el, node, width) => {
        el.innerHTML = '<div class="f-web"><div class="f-sheet"></div><div class="f-zoom"><button data-z="1">Página inteira</button><button data-z="1.7">Ler de perto</button></div></div>';
        const box = el.querySelector('.f-sheet'), back = borrow(node, box); let z = 1;
        const fit = () => { const k = box.clientWidth / width * z; Object.assign(node.style, { display: 'block', position: 'static', width: width + 'px', height: box.clientHeight / k + 'px', zoom: k, overflow: 'auto' }); el.querySelectorAll('[data-z]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.z === z)); };
        el.querySelector('.f-zoom').onclick = e => { const b = e.target.closest('button'); if (b) { z = +b.dataset.z; fit(); } };
        box.onclick = e => { const a = e.target.closest('a[href="#"], a:not([href]), [data-on]'); if (!a) return; e.preventDefault(); const m = /gtaNav\('(\w+)'\)/.exec(a.dataset.on || ''); if (m) { const p = document.getElementById('gp-' + m[1]); if (p) { node.querySelectorAll('.gta-page').forEach(x => x.classList.toggle('active', x === p)); p.scrollIntoView({ block: 'start' }); } } };
        fit(); addEventListener('resize', fit); const t = setTimeout(fit, 320);
        return () => { clearTimeout(t); removeEventListener('resize', fit); back(); };
    };
    const offline = el => { if (F.online()) return false; el.innerHTML = '<div class="f-wait"><p style="font-size:46px">🦖</p><p><b>Sem conexão</b></p><p>O telefone está em modo avião ou sem Wi-Fi e dados.</p><button class="f-btn">Abrir a central</button></div>'; el.querySelector('button').onclick = F.central; return true; };
    const needNet = fn => (el, sub) => {
        let clean = null; const go = () => { if (clean) clean(); clean = offline(el) ? null : fn(el, sub) || null; };
        go(); document.addEventListener('fone-rede', go); return () => { document.removeEventListener('fone-rede', go); if (clean) clean(); };
    };
    /* ── Orkut: comunidades, com os mesmos votos e respostas salvos do desktop ── */
    XP.comunidade = (el, sub) => {
        const [id, th] = sub.split('~'), c = Object.prototype.hasOwnProperty.call(OK_COMMS, id) && OK_COMMS[id]; if (!c) { F.go('orkut'); return; }
        const RK = 'mt_orkut_forum_v1', PK = 'mt_orkut_polls_v1', JK = 'mt_orkut_joined_v1', color = n => OK_PEOPLE[n] || OK_AV_COLORS[(n || '').length % OK_AV_COLORS.length];
        const extra = t => { const r = read(RK, {})[id + '::' + t]; return Array.isArray(r) ? r : []; };
        const head = `<div class="f-who"><img src="${c.img || ''}" alt="" ${c.img ? '' : 'hidden'}><div><b>${esc(c.name)}</b>${esc(c.members)} membros · ${esc(c.cat)}</div></div>`;
        const f = th && c.forums.find(x => x.id === th);
        if (f) {
            const draw = () => { el.querySelector('.f-posts').innerHTML = [...f.posts, ...extra(th)].map(p => `<div class="f-scrap">${letter(p.a, color(p.a))}<div><b>${esc(p.a)}</b> <small>${esc(p.d)}</small><br>${esc(p.t)}</div></div>`).join(''); };
            el.innerHTML = pad(`${head}<h2>${esc(f.title)}</h2><div class="f-group f-posts"></div><form><div class="f-group"><input class="f-field" placeholder="Seu nome" aria-label="Seu nome" maxlength="40"><textarea class="f-field" rows="3" placeholder="Sua resposta" aria-label="Sua resposta" maxlength="500" required></textarea></div><button class="f-btn">Responder</button><p class="f-hint">Fica salva só neste aparelho.</p></form>`, 'f-orkut');
            draw(); el.querySelector('form').onsubmit = e => { e.preventDefault(); const [n, t] = e.target.querySelectorAll('.f-field'), v = t.value.trim(); if (!v) return; const all = read(RK, {}); (all[id + '::' + th] = extra(th)).push({ a: n.value.trim() || 'Você', d: now(), t: v, mine: true }); save(RK, all); t.value = ''; draw(); }; return;
        }
        const draw = () => {
            const v = read(PK, {})[id], voted = typeof v === 'number', inn = read(JK, []).includes(id), o = c.poll ? c.poll.opts.map((x, i) => x.v + (v === i ? 1 : 0)) : [], sum = o.reduce((a, b) => a + b, 0) || 1;
            el.innerHTML = pad(`${head}<button class="f-btn f-join">${inn ? 'Sair da comunidade' : 'Participar'}</button><h2>Descrição</h2><div class="f-group f-text">${esc(c.desc)}</div>
                <h2>Fórum</h2><div class="f-group">${c.forums.map(x => link(`orkut/${id}~${x.id}`, x.title, x.posts.length + extra(x.id).length + ' mensagens')).join('')}</div>
                ${c.poll ? `<h2>Enquete</h2><div class="f-group f-poll"><div class="f-text"><b>${esc(c.poll.q)}</b></div>${c.poll.opts.map((x, i) => `<button class="f-row" data-v="${i}" ${v === i ? 'aria-pressed="true"' : ''}><span><b>${v === i ? '✓ ' : ''}${esc(x.t)}</b>${voted ? `<small>${Math.round(o[i] / sum * 100)}% · ${o[i].toLocaleString('pt-BR')} votos</small><em style="width:${o[i] / sum * 100}%"></em>` : ''}</span></button>`).join('')}</div>` : ''}`, 'f-orkut');
        };
        draw(); el.onclick = e => { const b = e.target.closest('[data-v]'); if (b) { const p = read(PK, {}); p[id] = +b.dataset.v; save(PK, p); draw(); } else if (e.target.closest('.f-join')) { const j = read(JK, []); save(JK, j.includes(id) ? j.filter(x => x !== id) : [...j, id]); draw(); } };
    };

    /* ── Twitter 2014 ── */
    XP.twitter = needNet(el => {
        const K = 'mt_twitter_feed_v1'; let feed = read(K, []); if (!feed.length) feed = TW_SEED.map(t => ({ ...t }));
        const rich = t => esc(t).replace(/(^|\s)([@#][\wÀ-ú]+)/g, '$1<b class="f-at">$2</b>').replace(/\n/g, '<br>');
        el.innerHTML = `<div class="f-tw"><header style="background-image:url('${TW_BANNER}')"><img src="src/img/matheus-240.webp" alt=""><b>Matheus ♥</b>@Matheus__1D</header><form><textarea rows="2" maxlength="140" placeholder="O que está acontecendo?" aria-label="Novo tweet"></textarea><div><span>140</span><button>Tweetar</button></div></form><ul></ul><p class="f-hint">Seus tweets ficam só neste aparelho.</p></div>`;
        const ta = el.querySelector('textarea'), draw = () => { el.querySelector('ul').innerHTML = feed.map((t, i) => `<li>${t.me ? '<img src="src/img/matheus-240.webp" alt="">' : letter(t.u, '#e67e22')}<div><b>${esc(t.u)}</b> <small>${esc(t.h)} · ${esc(t.t)}</small><p>${rich(t.txt)}</p><div><button data-i="${i}" data-k="rt" aria-pressed="${!!t._rtOn}">⟲ ${+t.rt || 0}</button><button data-i="${i}" data-k="fav" aria-pressed="${!!t._favOn}">★ ${+t.fav || 0}</button></div></div></li>`).join(''); };
        ta.oninput = () => { el.querySelector('form span').textContent = 140 - ta.value.length; };
        el.querySelector('form').onsubmit = e => { e.preventDefault(); const v = ta.value.trim(); if (!v) return; feed.unshift({ u: 'Você', h: '@visitante', t: 'agora', me: false, txt: v, rt: 0, fav: 0 }); save(K, feed); ta.value = ''; ta.oninput(); draw(); };
        el.querySelector('ul').onclick = e => { const b = e.target.closest('[data-k]'); if (!b) return; const t = feed[b.dataset.i], k = b.dataset.k; const on = '_' + k + 'On'; t[on] = !t[on]; t[k] = (+t[k] || 0) + (t[on] ? 1 : -1); save(K, feed); draw(); };
        draw();
    });

    /* ── E-mail (o Gmail do desktop) ── */
    const mail = {};
    XP.email = (el, sub) => {
        const list = gmEmails.filter(m => !(mail[m.id] || {}).gone), st = m => Object.assign({ read: m.read, star: m.starred }, mail[m.id]);
        const m = list.find(x => String(x.id) === sub);
        if (m) {
            const s = mail[m.id] = Object.assign(st(m), { read: true }), txt = /<\w/.test(m.body) ? new DOMParser().parseFromString(m.body.replace(/<br\s*\/?>/gi, '\n'), 'text/html').body.textContent : m.body;
            el.innerHTML = pad(`<div class="f-group"><div class="f-text"><b class="f-subj">${esc(m.subj)}</b></div><div class="f-scrap">${letter(m.from, '#3577e5')}<div><b>${esc(m.from)}</b><br><small>${esc(m.addr)} · ${esc(m.date)}</small></div></div><div class="f-text f-body">${esc(txt)}</div></div><div class="f-two"><button class="f-btn" data-a="star"></button><button class="f-btn" data-a="gone">Apagar</button></div><p class="f-hint">Essa caixa é de brincadeira. Para falar comigo de verdade:</p><a class="f-btn" href="mailto:${EMAIL}">Escrever pro Matheus</a>`);
            const mark = () => { el.querySelector('[data-a=star]').textContent = s.star ? '★ Com estrela' : '☆ Marcar'; }; mark();
            el.onclick = e => { const a = (e.target.closest('[data-a]') || { dataset: {} }).dataset.a; if (a === 'star') { s.star = !s.star; mark(); } else if (a === 'gone') { s.gone = true; F.go('email'); } }; return;
        }
        const B = [['inbox', 'Entrada'], ['star', 'Estrela'], ['sent', 'Enviados'], ['spam', 'Spam']]; let box = XP.email.box || 'inbox';
        el.innerHTML = pad(`<div class="f-seg">${B.map(b => `<button data-b="${b[0]}">${b[1]}</button>`).join('')}</div><div class="f-group f-mails"></div>`);
        const draw = () => { XP.email.box = box; el.querySelectorAll('[data-b]').forEach(b => b.setAttribute('aria-pressed', b.dataset.b === box)); el.querySelector('.f-mails').innerHTML = list.filter(x => (box === 'star' ? st(x).star : x.folder === box)).map(x => `<a class="f-row${st(x).read ? '' : ' is-new'}" href="#email/${x.id}"><span><b>${esc(x.from)}</b><span class="f-last">${esc(x.subj)}</span><small>${esc(x.date)}</small></span></a>`).join('') || '<div class="f-text">Nada por aqui.</div>'; };
        el.querySelector('.f-seg').onclick = e => { const b = e.target.closest('[data-b]'); if (b) { box = b.dataset.b; draw(); } }; draw();
    };

    /* ── Navegador: sites antigos, do tamanho de computador, como era num telefone de 2007 ── */
    const SITES = { matheus: ['matheusteixeira.com.br', 'A primeira versão, de 2003', 'cpage-0', 900], primeiro: ['meu primeiro site', 'Feito em 2012', 'win-primeiro-site', 600], pudim: ['pudim.com.br', 'Um clássico', 'cpage-3', 660], hardware: ['Clube do Hardware', 'Como desinstalar o Baidu?', 'cpage-4', 980] };
    F.APPS.navegador.title = s => (SITES[s] ? SITES[s][0] : '');
    XP.navegador = needNet((el, sub) => {
        const s = Object.prototype.hasOwnProperty.call(SITES, sub) && SITES[sub];
        if (s) { let n = document.getElementById(s[2]); if (s[2].startsWith('win-')) n = n.querySelector('.xp-body'); return page(el, n, s[3]); }
        el.innerHTML = pad(`<form class="f-find"><input type="search" placeholder="Pesquisar ou digitar endereço" aria-label="Pesquisar" required><button>Ir</button></form><h2>Favoritos</h2><div class="f-favs">${Object.keys(SITES).map((k, i) => `<a href="#navegador/${k}"><i style="background:${['#1d3fae', '#0b0b8c', '#8a5a34', '#c4161c'][i]}">${esc(SITES[k][0][0].toUpperCase())}</i>${esc(SITES[k][0])}<small>${esc(SITES[k][1])}</small></a>`).join('')}</div>`);
        el.querySelector('form').onsubmit = e => { e.preventDefault(); const q = e.target.querySelector('input').value.trim(); if (q) window.open(/^(https?:\/\/)?[\w-]+(\.[\w-]+)+(\/\S*)?$/.test(q) ? (/^http/.test(q) ? q : 'https://' + q) : 'https://www.google.com/search?q=' + encodeURIComponent(q), '_blank', 'noopener'); };
    });

    /* ── YouTube: vídeo em cima, o resto rola embaixo ── */
    XP.youtube = needNet(el => {
        const n = document.getElementById('cpage-6'), t = (s, r) => { const e = (r || n).querySelector(s); return e ? e.textContent.replace(/\s+/g, ' ').trim() : ''; };
        const vids = [{ id: n.querySelector('iframe').dataset.src.match(/embed\/([\w-]+)/)[1], name: t('.yt-title'), views: t('.yt-views') + ' visualizações' }, ...[...n.querySelectorAll('.yt-related')].map(r => ({ id: (/\/vi\/([\w-]+)/.exec((r.querySelector('img') || {}).src || '') || [])[1], name: t('.yt-related-name', r), views: t('.yt-related-views', r) }))].filter(v => v.id);
        let on = 0, like = false;
        el.innerHTML = `<div class="f-yt"><div class="f-ytv"></div><div class="f-ytb"><div class="f-ytinfo"><b></b><small></small><div class="f-ytact"><button data-a="like" aria-pressed="false">👍 Gostei</button><button data-a="open">Abrir no YouTube</button></div></div><div class="f-ytch"><i>V</i><span><b>${esc(t('.yt-channel-name'))}</b><small>${esc(t('.yt-video-count'))}</small></span></div><h2>A seguir</h2><div class="f-ytl"></div><h2>Comentários</h2>${[...n.querySelectorAll('.yt-comment')].map(c => `<div class="f-scrap">${letter(t('.yt-comment-avatar', c), '#7a5bb5')}<div><b>${esc(t('.yt-comment-user', c))}</b> <small>${esc(t('.yt-comment-time', c))}</small><br>${esc(t('.yt-comment-text', c))}</div></div>`).join('')}</div></div>`;
        const $ = s => el.querySelector(s), draw = () => {
            const v = vids[on]; $('.f-ytv').innerHTML = `<iframe src="https://www.youtube.com/embed/${v.id}?playsinline=1" title="${esc(v.name)}" allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen referrerpolicy="strict-origin-when-cross-origin"></iframe>`; $('.f-ytinfo b').textContent = v.name; $('.f-ytinfo small').textContent = v.views;
            $('.f-ytl').innerHTML = vids.map((k, i) => (i === on ? '' : `<button data-v="${i}"><img src="https://i.ytimg.com/vi/${k.id}/mqdefault.jpg" alt="" loading="lazy"><span><b>${esc(k.name)}</b><small>${esc(k.views)}</small></span></button>`)).join('');
        };
        draw(); el.onclick = e => { const v = e.target.closest('[data-v]'), a = e.target.closest('[data-a]'); if (v) { on = +v.dataset.v; like = false; $('[data-a=like]').setAttribute('aria-pressed', 'false'); draw(); $('.f-ytb').scrollTop = 0; } else if (a && a.dataset.a === 'like') { like = !like; a.setAttribute('aria-pressed', like); } else if (a) window.open('https://www.youtube.com/watch?v=' + vids[on].id, '_blank', 'noopener'); };
        return () => { el.onclick = null; };
    });

    /* ── Música: um iPod clássico. Girar a roda anda na lista, o botão do meio escolhe, MENU volta para os discos ── */
    XP.musica = needNet(el => {
        const t = s => `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}`, ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
        let alb = null, now = DISCOS[0], n = 0, sel = 0, bad = 0, drag = false, wait = 0;
        el.innerHTML = `<div class="f-ipod"><div class="f-ips"><div class="f-ctv"></div><div class="f-cnow"><b></b><span></span><div><small>0:00</small><input type="range" min="0" max="1000" value="0" aria-label="Posição"><small></small></div></div><div class="f-clist"></div></div>
            <div class="f-wheel"><button data-k="menu">MENU</button><button data-k="prev" aria-label="Anterior">${ic('M3 6h2.500v12H3zM13.500 6v12L6 12zM21.500 6v12L14 12z')}</button><button data-k="next" aria-label="Próxima">${ic('M18.500 6H21v12h-2.500zM10.500 6v12l7.500-6zM2.500 6v12l7.500-6z')}</button><button data-k="pp" class="f-pp">${ic('M3 5v14l10-7zM15 6h2.500v12H15zM19 6h2.500v12H19z')}</button><button data-k="ok" class="f-wok" aria-label="Escolher"></button></div></div>`;
        const $ = s => el.querySelector(s), r = $('input'), W = $('.f-wheel'), L = $('.f-clist'), tm = el.querySelectorAll('.f-cnow small'), say = m => { $('.f-cnow span').textContent = m; };
        const list = () => {
            L.innerHTML = alb ? `<p>${esc(alb.nome)}</p>` + alb.faixas.map((f, i) => `<button data-i="${i}">${alb === now && i === n ? '<i>♪</i>' : `<i>${i + 1}</i>`}<b>${esc(f[0])}${f[3] ? `<small>${esc(f[3])}</small>` : ''}</b><small>${t(f[2])}</small></button>`).join('') : '<p>Discos</p>' + DISCOS.map((a, i) => `<button data-i="${i}" class="f-calb"><img src="${a.capa}" alt=""><b>${esc(a.nome)}<small>${a.ano} · ${a.faixas.length} músicas</small></b></button>`).join('');
            mark();
        };
        const mark = () => { const b = L.querySelectorAll('button'); b.forEach((e, i) => e.classList.toggle('is-sel', i === sel)); const e = b[sel]; if (e) { const y = e.offsetTop, h = (L.querySelector('p') || {}).offsetHeight || 0; if (y < L.scrollTop + h) L.scrollTop = y - h; else if (y + e.offsetHeight > L.scrollTop + L.clientHeight) L.scrollTop = y + e.offsetHeight - L.clientHeight; } };
        const info = () => { $('.f-cnow b').textContent = now.faixas[n][0]; say(who()); tm[0].textContent = '0:00'; tm[1].textContent = t(now.faixas[n][2]); r.value = 0; };
        const who = () => { const f = now.faixas[n]; return f[3] || (now.nome === now.artista ? now.nome + ', ' + now.ano : now.artista + ' · ' + now.nome); };
        const icon = on => $('.f-pp').setAttribute('aria-label', on ? 'Pausar' : 'Tocar');
        /* no iPhone, às vezes, o primeiro toque precisa ser no próprio vídeo */
        const nudge = () => { clearTimeout(wait); wait = setTimeout(() => { if (!T.tocando()) say('Toque no vídeo para começar'); }, 4000); };
        const T = tocador($('.f-ctv'), (ev, d) => {
            if (ev === 'semrede') say('Não deu para falar com o YouTube'); else if (ev === 'erro') { clearTimeout(wait); say('Essa faixa não pode tocar aqui'); if (++bad < 3) wait = setTimeout(() => step(1), 1500); }
            else if (ev === 'estado') { icon(d === 1 || d === 3); if (d === 1) { bad = 0; clearTimeout(wait); say(who()); F.win('musica'); } if (d === 0) step(1); }
        });
        const play = i => { n = i; if (alb === now) sel = i; info(); list(); T.toca(now.faixas[n][1]); nudge(); };
        const step = d => play((n + d + now.faixas.length) % now.faixas.length);
        const pick = i => { if (alb) { now = alb; play(i); } else { alb = DISCOS[i]; sel = alb === now ? n : 0; list(); } };
        const key = k => {
            if (k === 'menu') { if (alb) { sel = DISCOS.indexOf(alb); alb = null; list(); } } else if (k === 'ok') pick(sel); else if (k === 'prev') step(-1); else if (k === 'next') step(1);
            else if (T.tocando()) T.pausa(); else { T.segue(); nudge(); }
        };
        /* roda: cada 24 graus anda uma linha */
        let a0 = null, sum = 0, spun = 0; const ang = e => { const b = W.getBoundingClientRect(); return Math.atan2(e.clientY - b.top - b.height / 2, e.clientX - b.left - b.width / 2) * 180 / Math.PI; };
        W.onpointerdown = e => { a0 = e.target.closest('.f-wok') ? null : ang(e); sum = 0; spun = 0; };
        W.onpointermove = e => {
            if (a0 === null) return; const a = ang(e); let d = a - a0; if (d > 180) d -= 360; if (d < -180) d += 360; a0 = a; sum += d;
            while (Math.abs(sum) >= 24) { const s = Math.sign(sum), m = L.querySelectorAll('button').length; sum -= 24 * s; spun = Date.now(); const v = Math.max(0, Math.min(m - 1, sel + s)); if (v !== sel) { sel = v; mark(); F.sfx('tecla'); } }
        };
        const off = () => { a0 = null; }; W.onpointerup = W.onpointercancel = off; window.addEventListener('pointerup', off);
        el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.k) { if (Date.now() - spun > 300) key(b.dataset.k); } else if (b.dataset.i) { sel = +b.dataset.i; pick(sel); } };
        r.oninput = () => { drag = true; }; r.onchange = () => { drag = false; T.vai(r.value / 1000 * (T.dura() || now.faixas[n][2])); };
        const clock = setInterval(() => { if (!T.tocando()) return; const s = T.tempo(), z = T.dura(); tm[0].textContent = t(s); if (z) { tm[1].textContent = t(z); if (!drag) r.value = s / z * 1000; } }, 500);
        icon(false); const w = F.tocar; F.tocar = null; /* play do widget da tela inicial */
        if (w) { alb = now = DISCOS.find(a => a.id === w[0]); play(w[1]); } else { info(); list(); T.prepara(now.faixas[0][1]); }
        return () => { clearInterval(clock); clearTimeout(wait); window.removeEventListener('pointerup', off); T.fim(); el.onclick = null; };
    });

    /* ── Fotos: o que a câmera tira aparece no rolo, só enquanto o site está aberto ── */
    const W = 'src/img/wallpapers/windows-xp-desktop-background-wallpaper-', WP = { ascent: 'Montanha', autumn: 'Outono', azul: 'Mar', crystal: 'Cristal', follow: 'Peixes', friend: 'Amigo', home: 'Casa', radiance: 'Lua', 'red-moon-desert': 'Deserto', stonehenge: 'Stonehenge', tulips: 'Tulipas', wind: 'Dunas' };
    const SITEPICS = [['src/img/matheus-240.webp', 'Eu'], ['src/img/twitter/banner.jpg', 'A turma'], ['src/img/orkut/acordar.jpg', 'Eu odeio acordar cedo'], ['src/img/orkut/shampoo.jpg', 'Leio rótulo de shampoo'], ['src/img/twitter/bg.jpg', 'Céu']], ROLL = [];
    const albums = () => ({ rolo: ['Rolo da câmera', ROLL.map(s => [s, 'Foto tirada agora'])], minhas: ['Minhas fotos', SITEPICS], fundos: ['Papéis de parede', Object.keys(WP).map(k => [W + k + '-800x600.jpg', WP[k], k])] });
    XP.fotos = (el, sub) => {
        const A = albums(), al = Object.prototype.hasOwnProperty.call(A, sub) && A[sub];
        if (!al) { el.innerHTML = `<div class="f-albums">${Object.keys(A).map(k => `<a href="#fotos/${k}"><span ${A[k][1].length ? `style="background-image:url('${A[k][1][0][0]}')"` : ''}></span><b>${A[k][0]}</b><small>${A[k][1].length}</small></a>`).join('')}</div>`; return; }
        const pics = al[1]; if (!pics.length) { el.innerHTML = '<div class="f-wait"><p><b>Nenhuma foto ainda</b></p><p>As fotos que você tirar na Câmera aparecem aqui.</p><a class="f-btn" href="#camera">Abrir a câmera</a></div>'; return; }
        el.innerHTML = `<div class="f-shots">${pics.map((p, i) => `<button data-i="${i}" aria-label="${esc(p[1])}"><img src="${p[0]}" alt="" loading="lazy"></button>`).join('')}</div>`;
        el.onclick = e => {
            const b = e.target.closest('[data-i]'); if (!b) return; let i = +b.dataset.i, x0 = null; const o = document.createElement('div'); o.className = 'f-view';
            const draw = () => { const p = pics[i]; o.innerHTML = `<header><button data-k="x">Fechar</button><b>${i + 1} de ${pics.length}</b>${p[2] ? '<button data-k="use">Usar de fundo</button>' : p[0].startsWith('data:') ? `<a href="${p[0]}" download="foto.jpg">Salvar</a>` : '<i></i>'}</header><img src="${p[0]}" alt="${esc(p[1])}" draggable="false"><footer><button data-k="-1" aria-label="Anterior" ${i ? '' : 'disabled'}>◀</button><span>${esc(p[1])}</span><button data-k="1" aria-label="Próxima" ${i < pics.length - 1 ? '' : 'disabled'}>▶</button></footer>`; };
            const step = d => { if (pics[i + d]) { i += d; draw(); } }; o.onpointerdown = ev => { x0 = ev.clientX; }; o.onpointerup = ev => { if (x0 !== null && Math.abs(ev.clientX - x0) > 45) step(ev.clientX < x0 ? 1 : -1); x0 = null; };
            o.onclick = ev => { ev.stopPropagation(); const k = (ev.target.closest('[data-k]') || { dataset: {} }).dataset.k; if (k === 'x') { o.remove(); b.focus({ preventScroll: true }); } else if (k === 'use') { F.setWall('w-' + pics[i][2], pics[i][1], pics[i][0]); ev.target.closest('button').textContent = 'Pronto ✓'; } else if (k) step(+k); };
            draw(); el.appendChild(o); o.querySelector('button').focus({ preventScroll: true });
        };
    };

    /* ── Câmera ── */
    XP.camera = el => {
        let stream = null, dead = false, face = 'environment', busy = false;
        el.innerHTML = '<div class="f-cam"><div class="f-wait"><p>A imagem fica só no seu aparelho. O site não envia nem guarda nada.</p><button class="f-btn">Permitir a câmera</button></div></div>';
        const box = el.firstChild, off = () => { if (stream) stream.getTracks().forEach(t => t.stop()); stream = null; };
        const no = () => { if (dead) return; const p = box.querySelector('.f-wait p'); if (p) p.textContent = 'A câmera não foi liberada. Dá para liberar nas permissões do navegador.'; };
        const start = () => {
            if (busy) return; if (!navigator.mediaDevices) return no(); busy = true; off();
            navigator.mediaDevices.getUserMedia({ video: { facingMode: face, width: { ideal: 1280 } }, audio: false }).then(s => {
                busy = false; if (dead) return s.getTracks().forEach(t => t.stop()); stream = s;
                if (!box.querySelector('video')) ui(); const v = box.querySelector('video'); v.classList.toggle('is-self', face === 'user'); v.srcObject = s; v.play().catch(() => { });
            }).catch(() => { busy = false; no(); });
        };
        const last = () => { const a = box.querySelector('.f-pic'); a.style.backgroundImage = ROLL.length ? `url('${ROLL[0]}')` : ''; };
        const ui = () => {
            box.innerHTML = '<div class="f-lens"><video playsinline muted autoplay></video><i></i></div><div class="f-camode">FOTO</div><div class="f-cambar"><a class="f-pic" href="#fotos/rolo" aria-label="Ver as fotos"></a><button class="f-shoot" aria-label="Tirar foto"></button><button class="f-flip" aria-label="Virar a câmera"><svg viewBox="0 0 24 24" aria-hidden="true"><path d="M12 5a7 7 0 0 1 6.700 5H21l-3.500 4L14 10h2.500A5 5 0 0 0 8 8.800L6.500 7.300A7 7 0 0 1 12 5zM6.500 10l3.500 4H7.500a5 5 0 0 0 8.500 1.200l1.500 1.500A7 7 0 0 1 5.300 14H3z"/></svg></button></div>'; last();
            box.querySelector('.f-flip').onclick = () => { face = face === 'user' ? 'environment' : 'user'; start(); };
            box.querySelector('.f-shoot').onclick = () => { const v = box.querySelector('video'); if (!v.videoWidth) return; const c = document.createElement('canvas'), x = c.getContext('2d'); c.width = v.videoWidth; c.height = v.videoHeight; if (face === 'user') { x.translate(c.width, 0); x.scale(-1, 1); } x.drawImage(v, 0, 0); ROLL.unshift(c.toDataURL('image/jpeg', .85)); ROLL.length = Math.min(ROLL.length, 12); last(); F.sfx('foto'); const f = box.querySelector('.f-lens i'); f.classList.remove('is-on'); void f.offsetWidth; f.classList.add('is-on'); };
        };
        box.querySelector('button').onclick = start; return () => { dead = true; off(); };
    };

    /* ── Blog, notas, relógio ── */
    XP.blog = el => { const g = (p, s) => { const n = p.querySelector(s); return n ? n.textContent.replace(/\s+/g, ' ').replace('📄', '').trim() : ''; }; el.innerHTML = pad([...document.querySelectorAll('#win-blog .blog-post')].map(p => `<article class="f-group f-text f-post"><small>${esc(g(p, '.blog-cat'))} · ${esc(g(p, '.blog-date'))}</small><h2>${esc(g(p, '.blog-post-title'))}</h2>${[...p.querySelectorAll('.blog-body p')].map(x => `<p>${esc(x.textContent.replace(/\s+/g, ' ').trim())}</p>`).join('')}</article>`).join('')); };
    /* notas do Matheus (só leitura) e as de quem visita, salvas no aparelho */
    const NOTES = { sobre: ['Sobre mim', 'win-sobre-matheus'], futuro: ['Carta pro meu eu de 2035', 'win-carta-futuro'], mestre: ['O Mestre Oficina nasceu', 'win-mestre-oficina'], todo: ['Coisas pra fazer na vida', 'win-todo-doc'], receita: ['Bacalhau da mãe'], plano: ['Ideia de 1 milhão', 'win-saas-plan'] };
    F.noteTitle = s => (NOTES[s] ? NOTES[s][0] : s ? 'Nota' : '');
    const noteText = k => {
        const w = k !== 'receita' && document.getElementById(NOTES[k][1]), ta = w && w.querySelector('textarea'), free = w && [...w.children].find(c => /pre-wrap/.test(c.getAttribute('style') || ''));
        const line = b => { const c = b.cloneNode(true); c.querySelectorAll('br').forEach(x => x.replaceWith('\u0001')); return c.textContent.replace(/\s+/g, ' ').replace(/ ?\u0001 ?/g, '\n').trim(); };
        const raw = !w ? RECEITA_MAE : ta ? ta.value : free ? free.textContent : [...w.querySelectorAll('h1,h2,h3,p,li,tr')].map(b => (b.tagName === 'TR' ? [...b.children].map(line).join(' · ') : (b.tagName === 'LI' ? '• ' : /^H/.test(b.tagName) ? '\n' : '') + line(b))).join('\n');
        /* sem nome de arquivo, recuo nem linha de enfeite; a quebra de linha fica por conta da tela */
        return raw.replace(/^[ \t]+/gm, '').replace(/^[\w-]+\.(txt|doc|rtf)\s*$/gim, '').replace(/^[=\-_─═]{5,}[ \t]*$/gm, '').replace(/([^\n]{28,})\n(?=[a-zà-ú(])|([^\n]{29,}[\wà-ú,])\n(?=[A-ZÀ-Ú])/g, '$1$2 ').replace(/^\[ \]/gm, '☐').replace(/^\[x\]/gim, '☑').replace(/\n{3,}/g, '\n\n').trim();
    };
    XP.notas = (el, sub) => {
        const K = 'mt_fone_notas', old = store(local, 'mt_fone_nota'); let mine = read(K, []).filter(n => n && typeof n.t === 'string'); if (old) { mine.unshift({ t: old, d: now() }); save(K, mine); store(local, 'mt_fone_nota', null); }
        const first = t => t.trim().split('\n')[0].slice(0, 60) || 'Nota vazia';
        if (Object.prototype.hasOwnProperty.call(NOTES, sub)) { el.innerHTML = `<div class="f-notepad"><div class="f-paper2">${esc(noteText(sub))}</div></div>`; return; }
        const m = /^n(\d+)$/.exec(sub);
        if (m && mine[m[1]]) { const n = mine[m[1]]; el.innerHTML = '<div class="f-notepad"><textarea aria-label="Nota" placeholder="Escreva aqui"></textarea><button class="f-del">Apagar nota</button></div>'; const t = el.querySelector('textarea'); t.value = n.t; t.oninput = () => { n.t = t.value; n.d = now(); save(K, mine); }; if (!n.t) t.focus({ preventScroll: true }); el.querySelector('.f-del').onclick = () => { mine.splice(m[1], 1); save(K, mine); F.go('notas'); }; return () => { const l = read(K, []); if (l[m[1]] && l[m[1]].t === '') { l.splice(m[1], 1); save(K, l); } }; }
        el.innerHTML = `<div class="f-notepad"><button class="f-new">＋ Nova nota</button><div class="f-notelist">${mine.map((n, i) => `<a href="#notas/n${i}"><b>${esc(first(n.t))}</b><small>${esc(n.d || '')}</small></a>`).join('')}</div><h2>Do Matheus</h2><div class="f-notelist">${Object.keys(NOTES).map(k => `<a href="#notas/${k}"><b>${NOTES[k][0]}</b><small>${esc(noteText(k).replace(/\s+/g, ' ').slice(0, 60))}…</small></a>`).join('')}</div></div>`;
        el.querySelector('.f-new').onclick = () => { mine.push({ t: '', d: now() }); save(K, mine); F.go('notas/n' + (mine.length - 1)); };
    };
    XP.relogio = el => {
        const sky = [['⛅', 24, 'Parcialmente nublado', 18, 27], ['☁️', 22, 'Nublado', 17, 24], ['☀️', 27, 'Ensolarado', 19, 30], ['🌧️', 21, 'Pancadas de chuva', 16, 23]], w = sky[new Date().getDate() % 4], days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'], d0 = new Date().getDay();
        el.innerHTML = pad(`<div class="f-watch"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#8a95a6" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="15" x2="100" y2="${i % 3 ? 23 : 30}" stroke="#222" stroke-width="${i % 3 ? 2 : 5}" transform="rotate(${i * 30} 100 100)"/>`).join('')}<line class="h" x1="100" y1="108" x2="100" y2="52" stroke="#111" stroke-width="8"/><line class="m" x1="100" y1="110" x2="100" y2="28" stroke="#111" stroke-width="5"/><line class="s" x1="100" y1="116" x2="100" y2="24" stroke="#c81e1e" stroke-width="2"/><circle cx="100" cy="100" r="6" fill="#c81e1e"/></svg><b role="timer"></b><span></span></div>
            <h2>Cronômetro</h2><div class="f-group f-crono"><output>00:00,0</output><button data-c="go">Iniciar</button><button data-c="zero">Zerar</button></div>
            <h2>São Paulo</h2><div class="f-group f-sky"><span>${w[0]}</span><b>${w[1]}°</b><div>${w[2]}<small>Mín ${w[3]}° · Máx ${w[4]}°</small></div></div><div class="f-group f-week">${[1, 2, 3].map(i => { const x = sky[(new Date().getDate() + i) % 4]; return `<div>${days[(d0 + i) % 7]}<span>${x[0]}</span>${x[4]}°</div>`; }).join('')}</div><p class="f-hint">Previsão de enfeite. Melhor olhar pela janela.</p>`);
        const $ = s => el.querySelector(s); let from = 0, sum = 0; const out = $('output');
        const tick = () => { const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60; [['h', h * 30], ['m', m * 6], ['s', s * 6]].forEach(x => $('.' + x[0]).setAttribute('transform', `rotate(${x[1]} 100 100)`)); $('[role=timer]').textContent = d.toLocaleTimeString('pt-BR'); $('.f-watch span').textContent = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }); const v = sum + (from ? Date.now() - from : 0); out.textContent = `${String(v / 6e4 | 0).padStart(2, '0')}:${String(v / 1000 % 60 | 0).padStart(2, '0')},${v / 100 % 10 | 0}`; };
        el.querySelector('.f-crono').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c === 'go') { if (from) { sum += Date.now() - from; from = 0; } else from = Date.now(); } else { sum = 0; if (from) from = Date.now(); } $('[data-c=go]').textContent = from ? 'Parar' : 'Iniciar'; tick(); };
        tick(); const t = setInterval(tick, 100); return () => clearInterval(t);
    };

    /* ── Desenho ── */
    XP.desenho = el => {
        const C = ['#000000', '#7f7f7f', '#ffffff', '#d21f1f', '#f28c1c', '#ffe13a', '#2fa33a', '#1c9bd8', '#2b3fc4', '#8a34b8', '#f58ab8', '#7a4a22'];
        el.innerHTML = `<div class="f-paint"><canvas aria-label="Área de desenho"></canvas><div class="f-inks">${C.map(c => `<button data-c="${c}" style="background:${c}" aria-label="Cor ${c}"></button>`).join('')}</div><div class="f-tools"><button data-s="4">Fino</button><button data-s="14">Grosso</button><button data-s="34">Rolo</button><button data-a="undo">Desfazer</button><button data-a="new">Limpar</button><button data-a="save">Salvar</button></div></div>`;
        const c = el.querySelector('canvas'), x = c.getContext('2d', { willReadFrequently: true }); let ink = C[0], size = 4, last = null; const undo = [];
        const white = () => { x.fillStyle = '#fff'; x.fillRect(0, 0, c.width, c.height); }, mark = () => { el.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === ink)); el.querySelectorAll('[data-s]').forEach(b => b.setAttribute('aria-pressed', +b.dataset.s === size)); };
        const keep = () => { undo.push(x.getImageData(0, 0, c.width, c.height)); if (undo.length > 10) undo.shift(); }, at = e => { const r = c.getBoundingClientRect(); return [(e.clientX - r.left) * c.width / r.width, (e.clientY - r.top) * c.height / r.height]; };
        const fit = setTimeout(() => { c.width = c.clientWidth; c.height = c.clientHeight; white(); }, 0), line = p => { x.strokeStyle = ink; x.lineWidth = size; x.lineCap = 'round'; x.beginPath(); x.moveTo(...last); x.lineTo(...p); x.stroke(); last = p; };
        c.onpointerdown = e => { c.setPointerCapture(e.pointerId); keep(); last = at(e); line([last[0] + .1, last[1]]); }; c.onpointermove = e => { if (last) line(at(e)); }; c.onpointerup = c.onpointercancel = () => { last = null; };
        el.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c) ink = b.dataset.c; if (b.dataset.s) size = +b.dataset.s; if (b.dataset.a === 'undo' && undo.length) x.putImageData(undo.pop(), 0, 0); if (b.dataset.a === 'new') { keep(); white(); } if (b.dataset.a === 'save') { const a = document.createElement('a'); a.download = 'desenho.png'; a.href = c.toDataURL(); a.click(); } mark(); };
        mark(); return () => clearTimeout(fit);
    };
    /* ── Gravador ── */
    XP.gravador = el => {
        let rec = null, dead = false, t = 0, url = '';
        el.innerHTML = '<div class="f-wait f-rec"><p class="f-mic">🎙️</p><output>0:00</output><p>O áudio fica só no seu aparelho.</p><button class="f-btn">Gravar</button><audio controls hidden></audio></div>';
        const b = el.querySelector('button'), out = el.querySelector('output'), a = el.querySelector('audio'), msg = el.querySelector('output + p'), stop = () => { if (rec && rec.state !== 'inactive') rec.stop(); clearInterval(t); };
        b.onclick = () => {
            if (rec && rec.state === 'recording') return stop(); const no = () => { msg.textContent = 'O microfone não foi liberado neste navegador.'; }; if (!navigator.mediaDevices || !window.MediaRecorder) return no();
            navigator.mediaDevices.getUserMedia({ audio: true }).then(s => { const off = () => s.getTracks().forEach(k => k.stop()); if (dead) return off(); const parts = []; let n = 0; rec = new MediaRecorder(s); rec.ondataavailable = e => parts.push(e.data); rec.onstop = () => { off(); if (dead) return; if (url) URL.revokeObjectURL(url); a.src = url = URL.createObjectURL(new Blob(parts, { type: rec.mimeType })); a.hidden = false; b.textContent = 'Gravar de novo'; el.querySelector('.f-mic').classList.remove('is-on'); }; rec.start(); b.textContent = 'Parar'; el.querySelector('.f-mic').classList.add('is-on'); t = setInterval(() => { n++; out.textContent = `${n / 60 | 0}:${String(n % 60).padStart(2, '0')}`; if (n >= 60) stop(); }, 1000); }).catch(no);
        };
        return () => { dead = true; stop(); if (url) URL.revokeObjectURL(url); };
    };
    /* ── páginas de Ajustes ── */
    XP.ajuste = el => {
        const rows = [['Modelo', 'Matheus phone, edição 2007'], ['Sistema', 'MT OS 1.0'], ['Processador', 'PHP 8.3 @ 3.2 GHz'], ['Memória', '8 anos de experiência'], ['Armazenamento', '8 GB, sendo 7 de música'], ['Tela', `${innerWidth} × ${innerHeight}`], ['Operadora', 'MT, sinal forte desde 2003']];
        el.innerHTML = pad(`<div class="f-group">${rows.map(r => `<div class="f-dl"><small>${r[0]}</small>${esc(r[1])}</div>`).join('')}</div><div class="f-group f-text" style="margin-top:14px">Feito por Matheus Teixeira em HTML, CSS e JavaScript puro, sem framework.</div>`);
    };
})();
