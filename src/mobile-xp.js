/* ══════════════════════════════════════
    TELEFONE — apps que vieram do Windows (baixado só quando um deles abre)
    Os textos vêm de src/dados.js e das janelas que já estão no index.html.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, { XP, esc, pad, store, local, EMAIL } = F;
    const read = (k, d) => { try { const v = JSON.parse(store(local, k)); return v === null || typeof v !== typeof d || Array.isArray(v) !== Array.isArray(d) ? d : v; } catch (e) { return d; } }, save = (k, v) => store(local, k, JSON.stringify(v));
    const now = () => { const d = new Date(), p = n => String(n).padStart(2, '0'); return `${p(d.getDate())}/${p(d.getMonth() + 1)}/${d.getFullYear()} ${p(d.getHours())}:${p(d.getMinutes())}`; };
    const letter = (n, c) => `<div class="f-av" style="background:${c}">${esc((n || '?')[0].toUpperCase())}</div>`;
    const link = (hash, t, s, pre) => F.row('#' + hash, esc(t), s ? esc(s) : '', '', pre);
    const sys = f => `<img class="f-ico" src="src/img/system/${f}" alt="">`;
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
    const virus = name => { F.play('src/sounds/avast-ameaca-detectada.mp3', .7); F.buzz([200, 80, 200]); F.overlay('f-virus', `<span>${sys('avast-icon.svg')}<b>AMEAÇA DETECTADA</b><br>${esc(name)}<br><br>O avast! moveu para o Baú de Vírus. De nada.<br><br><u>Toque para fechar</u></span>`); };
    /* barra de progresso */
    const bar = (el, ms, done, label) => { const i = el.querySelector('i'), s = el.querySelector('small'); let p = 0; const t = setInterval(() => { p = Math.min(100, p + Math.random() * 9 + 3); i.style.width = p + '%'; if (s) s.textContent = label(p); if (p >= 100) { clearInterval(t); done(); } }, ms / 14); return t; };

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

    /* ── Navegador ── */
    const SITES = { matheus: ['matheusteixeira.com.br (2003)', 'A fonte nº 1 sobre mim na internet', 'cpage-0', 900], primeiro: ['primeiro_site.html', 'Feito no Bloco de Notas, em 2012', 'win-primeiro-site', 600], pudim: ['pudim.com.br', 'Um clássico', 'cpage-3', 660], hardware: ['Clube do Hardware', 'Como desinstalar o Baidu?', 'cpage-4', 980], historico: ['Histórico', 'O que eu andei vendo', 'cpage-8', 700] };
    F.APPS.navegador.title = s => (SITES[s] ? SITES[s][0] : '');
    XP.navegador = needNet((el, sub) => {
        const s = Object.prototype.hasOwnProperty.call(SITES, sub) && SITES[sub];
        if (s) { let n = document.getElementById(s[2]); if (s[2].startsWith('win-')) n = n.querySelector('.xp-body'); return page(el, n, s[3]); }
        el.innerHTML = pad(`<form class="f-find"><input type="search" placeholder="Pesquisar no Google" aria-label="Pesquisar no Google" required><button>Ir</button></form><h2>Favoritos</h2><div class="f-group">${Object.keys(SITES).map(k => link('navegador/' + k, SITES[k][0], SITES[k][1])).join('')}</div><h2>Também abertos no meu PC</h2><div class="f-group">${link('orkut', 'Orkut', 'Meu perfil')}${link('youtube', 'YouTube', 'Viniccius13')}${link('baixaki', 'Baixaki', 'Downloads de 2010')}${link('email', 'Gmail', 'Caixa de entrada')}${link('twitter', 'Twitter', '@Matheus__1D')}</div>`);
        el.querySelector('form').onsubmit = e => { e.preventDefault(); const q = e.target.querySelector('input').value.trim(); if (q) window.open('https://www.google.com/search?q=' + encodeURIComponent(q), '_blank', 'noopener'); };
    });
    XP.youtube = needNet(el => { const n = document.getElementById('cpage-6'), v = n.querySelector('iframe'); if (v && !v.getAttribute('src')) v.src = v.dataset.src; const off = page(el, n, 1000); return () => { if (v) v.removeAttribute('src'); off(); }; });

    /* ── Baixaki e LimeWire ── */
    XP.baixaki = needNet(el => {
        let cat = 'todos', q = '', timers = []; const cats = Object.keys(bkCatNames).filter(c => c === 'todos' || bkSoftware.some(s => s.cat === c));
        el.innerHTML = pad(`<form class="f-find"><input type="search" placeholder="Buscar programa" aria-label="Buscar programa"></form><div class="f-chips">${cats.map(c => `<button data-c="${c}">${esc(bkCatNames[c].replace(/ \(.*/, '').replace('Todos os programas', 'Todos'))}</button>`).join('')}</div><div class="f-group f-bk"></div>`);
        const draw = () => { timers.forEach(clearInterval); el.querySelectorAll('[data-c]').forEach(b => b.setAttribute('aria-pressed', b.dataset.c === cat)); el.querySelector('.f-bk').innerHTML = bkSoftware.filter(s => (cat === 'todos' || s.cat === cat) && (s.name + s.desc).toLowerCase().includes(q)).map(s => `<div class="f-soft"><span class="f-emo">${s.ico}</span><div><b>${esc(s.name)} ${esc(s.ver)}</b><small>${'★'.repeat(s.rating)} · ${esc(s.size)} · ${esc(s.lic)}</small><p>${esc(s.desc)}</p><div class="f-bar" hidden><i></i><small></small></div><button data-d="${s.id}">Baixar</button></div></div>`).join('') || '<div class="f-text">Nenhum programa encontrado.</div>'; };
        el.querySelector('form').onsubmit = e => e.preventDefault(); el.querySelector('input').oninput = e => { q = e.target.value.trim().toLowerCase(); draw(); };
        el.onclick = e => { const c = e.target.closest('[data-c]'), d = e.target.closest('[data-d]'); if (c) { cat = c.dataset.c; draw(); } if (d) { const b = d.parentNode.querySelector('.f-bar'), s = bkSoftware.find(x => x.id === d.dataset.d); d.disabled = true; b.hidden = false; timers.push(bar(b, 3200, () => { d.textContent = 'Instalado ✓ (e a barra do Ask também)'; F.sfx('ponto'); }, p => `${p | 0}% · ${200 + Math.random() * 200 | 0} KB/s`)); } };
        draw(); return () => timers.forEach(clearInterval);
    });
    XP.limewire = needNet(el => {
        const rows = [...document.querySelectorAll('#limewire-list .lw-item')].map(r => [...r.children].map(c => c.textContent.replace(/\s+/g, ' ').trim())); let timers = [];
        el.innerHTML = pad(`<div class="f-group f-text">🍋 Resultados para <b>one direction discografia completa</b></div><h2>Toque para baixar</h2><div class="f-group">${rows.map((r, i) => `<button class="f-row" data-i="${i}"><span><b>${esc(r[0])}</b><small>${esc(r[1])}</small><span class="f-bar" hidden><i></i><small></small></span></span></button>`).join('')}</div>`);
        el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b || b.disabled) return; b.disabled = true; const n = rows[b.dataset.i][0], p = b.querySelector('.f-bar'); p.hidden = false; timers.push(bar(p, /\.rar/.test(n) ? 9000 : 3500, () => { const bad = /\.exe/.test(n); p.querySelector('small').textContent = bad ? 'Era vírus. Sempre é.' : 'Baixou. Era outra música com o nome trocado.'; if (bad) virus(n); }, v => `${v | 0}% · ${2 + Math.random() * 46 | 0} kb/s`)); };
        return () => timers.forEach(clearInterval);
    });

    /* ── Música: continua tocando ao sair do app ── */
    const au = new Audio(); au.preload = 'none'; let cur = 0; const load = i => { cur = (i + wmpTracks.length) % wmpTracks.length; au.src = encodeURI(wmpTracks[cur].file); };
    XP.musica = el => {
        const t = s => (isFinite(s) ? `${s / 60 | 0}:${String(s % 60 | 0).padStart(2, '0')}` : '0:00'); if (!au.src) load(0);
        el.innerHTML = `<div class="f-music"><div class="f-disc" aria-hidden="true">♫</div><b></b><span></span><input type="range" min="0" max="1000" value="0" aria-label="Posição"><div class="f-times"><small>0:00</small><small>0:00</small></div><div class="f-ctl"><button data-p="-1" aria-label="Anterior">⏮</button><button data-p="0" class="f-pp"></button><button data-p="1" aria-label="Próxima">⏭</button></div><small>A música continua tocando se você sair do app.</small></div>`;
        const $ = s => el.querySelector(s), r = $('input'), draw = () => { const k = wmpTracks[cur], m = el.querySelectorAll('.f-times small'); $('b').textContent = k.title; $('span').textContent = k.artist; $('.f-pp').textContent = au.paused ? '▶' : '❚❚'; $('.f-pp').setAttribute('aria-label', au.paused ? 'Tocar' : 'Pausar'); $('.f-disc').classList.toggle('is-on', !au.paused); m[0].textContent = t(au.currentTime); m[1].textContent = t(au.duration); if (au.duration) r.value = au.currentTime / au.duration * 1000; };
        const ev = ['play', 'pause', 'timeupdate', 'loadedmetadata', 'ended']; ev.forEach(n => au.addEventListener(n, draw)); r.oninput = () => { if (au.duration) au.currentTime = r.value / 1000 * au.duration; };
        $('.f-ctl').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.p !== '0') { load(cur + +b.dataset.p); au.play().catch(() => { }); } else au.paused ? au.play().then(() => F.win('musica'), () => { }) : au.pause(); };
        draw(); return () => ev.forEach(n => au.removeEventListener(n, draw));
    };

    /* ── Fotos ── */
    const W = 'src/img/wallpapers/windows-xp-desktop-background-wallpaper-', WP = { ascent: 'Ascensão', autumn: 'Outono', azul: 'Azul', crystal: 'Cristal', follow: 'Siga', friend: 'Amigo', home: 'Casa', radiance: 'Radiância', 'red-moon-desert': 'Deserto', stonehenge: 'Stonehenge', tulips: 'Tulipas', wind: 'Vento', 'windows-xp': 'Windows XP' };
    const LOST = { familia: ['carla_e_eu_macae.jpg', 'manu_e_matheus.jpg', 'celo_e_matheus.jpg', 'natal_familia_2024.jpg', 'ferias_ilha_grande.jpg', 'churrasco_domingo.jpg', 'aniversario_carla_2023.jpg'], edmundo: ['show_vespas_mandarinas.jpg', 'rua_bento_sp.jpg', 'feijoada_do_edmundo.jpg', 'bar_sagarana_rj.jpg', 'trilha_pedra_bonita.jpg', 'anos_novos_copacabana.jpg'], palestras: ['palestra_senac_php_2024.jpg', 'turma_web_design_senac.jpg', 'workshop_laravel_rj.jpg', 'phpconf_brasil_2024.jpg', 'eu_no_palco_phpconf.jpg', 'certificado_instrutor.jpg'] };
    const SITEPICS = [['src/img/matheus-240.webp', 'Eu'], ['src/img/twitter/banner.jpg', 'A turma'], ['src/img/orkut/acordar.jpg', 'Eu odeio acordar cedo'], ['src/img/orkut/shampoo.jpg', 'Leio rótulo de shampoo'], ['src/img/twitter/bg.jpg', 'Céu']];
    XP.fotos = (el, sub) => {
        if (sub === 'fundos' || sub === 'site') {
            const pics = sub === 'site' ? SITEPICS : Object.keys(WP).map(k => [W + k + '-800x600.jpg', WP[k], k]);
            el.innerHTML = `<div class="f-shots">${pics.map((p, i) => `<button data-i="${i}" aria-label="${esc(p[1])}"><img src="${p[0]}" alt="" loading="lazy"></button>`).join('')}</div>`;
            el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const p = pics[b.dataset.i], o = F.overlay('f-photo', `<img src="${p[0]}" alt="${esc(p[1])}"><span>${esc(p[1])}<br><u>Toque para fechar</u></span>`); if (p[2]) { const u = document.createElement('span'); u.className = 'f-usar'; u.textContent = 'Usar como papel de parede'; o.appendChild(u); o.onclick = ev => { if (ev.target === u) F.setWall('w-' + p[2], p[1], p[0]); o.close(); }; } }; return;
        }
        if (Object.prototype.hasOwnProperty.call(LOST, sub)) { el.innerHTML = `<div class="f-shots">${LOST[sub].map(n => `<div class="f-lost"><img src="src/img/system/minhas-imagens.ico" alt=""><small>${n}</small></div>`).join('')}</div><p class="f-hint">Essas ficaram só no meu computador.</p>`; return; }
        el.innerHTML = pad(`<h2>Álbuns</h2><div class="f-group">${link('fotos/fundos', 'Papéis de parede', '13 fotos', sys('display-properties.png'))}${link('fotos/site', 'Do site', '5 fotos', sys('minhas-imagens.ico'))}</div><h2>Minhas Imagens</h2><div class="f-group">${link('fotos/familia', 'Família', '7 arquivos', sys('pasta-trancada.ico'))}${link('fotos/edmundo', 'Edmundo', '6 arquivos', sys('pasta-trancada.ico'))}${link('fotos/palestras', 'Palestras', '6 arquivos', sys('pasta-trancada.ico'))}</div>`);
    };

    /* ── Câmera (era a webcam do MSN) ── */
    XP.camera = el => {
        let stream = null, timer = 0, dead = false, n = 0;
        el.innerHTML = '<div class="f-cam"><div class="f-wait"><p style="font-size:46px">📷</p><p>A imagem fica só no seu aparelho. Nada é enviado nem gravado pelo site.</p><button class="f-btn">Abrir a câmera</button></div></div>';
        const box = el.firstChild, start = () => {
            const no = () => { if (!dead) box.querySelector('p + p').textContent = 'A câmera não foi liberada. Dá para liberar nas permissões do navegador.'; };
            if (!navigator.mediaDevices) return no();
            navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' }, audio: false }).then(s => {
                if (dead) return s.getTracks().forEach(t => t.stop()); stream = s;
                box.innerHTML = '<video playsinline muted autoplay></video><p class="f-say" role="status"></p><button class="f-shoot" aria-label="Tirar foto"></button><a class="f-pic" hidden download="foto.jpg" aria-label="Baixar a foto"><img alt="Última foto"></a>';
                const v = box.querySelector('video'), who = Object.keys(CONVERSAS).filter(k => k !== 'Galera'); v.srcObject = s; v.play().catch(() => { });
                const talk = () => { box.querySelector('.f-say').textContent = who[Math.random() * who.length | 0] + ': ' + _webcamReactions[n++ % _webcamReactions.length].msg; timer = setTimeout(talk, 5000); }; timer = setTimeout(talk, 1200);
                box.querySelector('.f-shoot').onclick = () => { const c = document.createElement('canvas'); c.width = v.videoWidth; c.height = v.videoHeight; const x = c.getContext('2d'); x.translate(c.width, 0); x.scale(-1, 1); x.drawImage(v, 0, 0); const a = box.querySelector('.f-pic'); a.href = a.firstChild.src = c.toDataURL('image/jpeg', .9); a.hidden = false; F.sfx('tecla'); };
            }).catch(no);
        };
        box.querySelector('button').onclick = start; return () => { dead = true; clearTimeout(timer); if (stream) stream.getTracks().forEach(t => t.stop()); };
    };

    /* ── Documentos ── */
    const DOCS = { sobre: ['sobre_o_matheus.txt', 'win-sobre-matheus'], carta: ['Carta_Apresentacao.rtf', 'win-carta-edmundo'], mestre: ['mestre_oficina_LANÇADO.txt', 'win-mestre-oficina'], todo: ['TODO_vida_2025.txt', 'win-todo-doc'], plano: ['PlanoNegociosMilhao_v7_DEFINITIVO.doc', 'win-saas-plan'], futuro: ['carta_pro_meu_eu_de_2035.txt', 'win-carta-futuro'], receita: ['receitas_bacalhau_mae.txt'], readme: ['README.md', 'win-readme'], compose: ['docker-compose.yml', 'win-compose'], virus: ['virus.bat', 'win-virus-src'] };
    F.docTitle = s => (DOCS[s] ? DOCS[s][0] : { downloads: 'Downloads', pendrive: 'Pendrive (E:)' }[s]);
    const files = win => [...document.querySelectorAll(`#${win} .xp-file`)].map(r => ({ t: [...r.children].map(c => c.textContent.replace(/\s+/g, ' ').trim()), on: r.getAttribute('ondblclick') || '', tip: ((/ — (.*)'\)/.exec(r.getAttribute('onclick') || '') || [])[1] || '').replace(/\\'/g, "'") }));
    const docText = id => {
        if (id === 'receita') return `<pre>${esc(RECEITA_MAE)}</pre>`; const w = document.getElementById(DOCS[id][1]), ta = w.querySelector('textarea'), code = w.querySelector('.npp-code');
        const flow = t => t.replace(/([^\n]{30,})\n(?=[a-zà-ú(])|([^\n]{29,}[\wà-ú,])\n(?=[A-ZÀ-Ú])/g, '$1$2 '); /* no celular a linha quebra sozinha */
        if (ta) return `<pre>${esc(flow(ta.value))}</pre>`; if (code) return `<pre class="is-code">${esc(code.textContent)}</pre>`;
        const free = [...w.children].find(c => /pre-wrap/.test(c.getAttribute('style') || '')); if (free) return `<pre>${esc(flow(free.textContent.replace(/^ {8}/gm, '').trim()))}</pre>`;
        const c = w.cloneNode(true); c.querySelectorAll('[class*=titlebar],[class*=menubar],[class*=toolbar],[class*=fmtbar],[class$=-menu],[class*=ruler],[class*=status],script').forEach(x => x.remove()); quietNode(c); c.querySelectorAll('[id]').forEach(x => x.removeAttribute('id')); return `<div class="f-paper">${c.innerHTML}</div>`;
    };
    XP.documentos = (el, sub) => {
        const m = /^(dl|pen)-(\d+)$/.exec(sub), list = m && files(m[1] === 'dl' ? 'win-downloads' : 'win-pendrive'); if (m && list[m[2]]) return install(el, list[m[2]].t[0], m[1]);
        if (sub === 'downloads' || sub === 'pendrive') { const dl = sub === 'downloads', l = files(dl ? 'win-downloads' : 'win-pendrive'); el.innerHTML = pad(`<div class="f-group">${l.map((r, i) => (/\.(exe|msi)$/i.test(r.t[0]) ? link(`documentos/${dl ? 'dl' : 'pen'}-${i}`, r.t[0], r.tip || r.t.slice(2).join(' · ')) : `<button class="f-row" data-i="${i}"><span><b>${esc(r.t[0])}</b><small>${esc(r.tip || r.t.slice(1).join(' · '))}</small></span></button>`)).join('')}</div><p class="f-hint">Os .exe abrem o instalador. Com calma no "Avançar".</p>`); el.onclick = e => { const b = e.target.closest('[data-i]'); if (!b) return; const n = l[b.dataset.i].t[0]; /virus|crack|keygen|\.scr/i.test(n + l[b.dataset.i].on) ? virus(n) : F.overlay('f-photo', `<span>${esc(n)}<br><br>${/\.(zip|rar|7z)$/i.test(n) ? 'O período de avaliação do WinRAR terminou há 7.300 dias. Mas pode continuar usando.' : 'O telefone não tem programa para abrir este arquivo de 2007.'}<br><br><u>Toque para fechar</u></span>`); }; return; }
        if (sub === 'virus') { el.innerHTML = pad(`<div class="f-doc">${docText('virus')}</div><button class="f-btn f-danger">Executar (eu tinha 12 anos)</button>`); el.querySelector('.f-danger').onclick = runVirus; return; }
        if (Object.prototype.hasOwnProperty.call(DOCS, sub)) { el.innerHTML = pad(`<div class="f-doc">${docText(sub)}</div>`); return; }
        const it = (k, i) => link('documentos/' + k, DOCS[k][0], '', sys(i)), n = 'bloco-de-notas-icon.png', w = 'wordpad.webp';
        el.innerHTML = pad(`<h2>Meus documentos</h2><div class="f-group">${it('sobre', n)}${it('mestre', n)}${it('carta', w)}${it('futuro', n)}${it('todo', n)}${it('plano', w)}${it('receita', n)}</div><h2>Desenvolvimento</h2><div class="f-group">${link('projetos', 'Projetos', 'Mestre Oficina e outros', sys('pasta-vazia.ico'))}${it('readme', n)}${it('compose', n)}${link('navegador/primeiro', 'primeiro_site.html', '', sys('chrome-icon.png'))}${it('virus', 'file-bat.ico')}</div><h2>Outros lugares</h2><div class="f-group">${link('documentos/downloads', 'Downloads', 'KaZaA, eMule, Nero…', sys('pasta-vazia.ico'))}${link('documentos/pendrive', 'Pendrive (E:)', 'Trabalhos de 2007', sys('disco-local-icon.ico'))}${link('fotos', 'Minhas Imagens', '', sys('minhas-imagens.ico'))}${link('musica', 'Minhas Músicas', '', sys('minhas-musicas.ico'))}</div>`);
    };
    /* instalador next, next, next */
    function install(el, file, from) {
        const key = Object.keys(_installerData).find(k => file.includes(k)) || (file.includes('Internet_Download') ? 'IDM' : ''), d = _installerData[key] || { name: file.replace(/\.\w+$/, ''), bloat: 'Ask Toolbar' }; let step = 0, bloat = true, t = 0;
        const S = [`<h2>Bem-vindo</h2><p>Este assistente vai instalar o <b>${esc(d.name)}</b>.</p><p>Feche todos os outros programas antes de continuar. Ninguém faz isso, mas fica o aviso.</p>`, '<h2>Contrato de licença</h2><p>1. Você não vai ler este contrato.<br>2. Ninguém nunca leu.<br>3. Tudo bem.</p><label><input type="radio" checked> Eu aceito os termos</label>', `<h2>Componentes adicionais</h2><label><input type="checkbox" class="f-bloat" checked> Instalar ${esc(d.bloat)}</label><label><input type="checkbox" checked disabled> Trocar a página inicial</label><p>(Recomendado: desmarque tudo. Mas quem lê isso?)</p>`, '<h2>Instalando…</h2><div class="f-bar"><i></i><small></small></div>'];
        const draw = () => {
            const end = step === 4; el.innerHTML = pad(`<div class="f-group f-text f-inst">${end ? `<h2>Pronto!</h2><p>${esc(d.name)} instalado.</p><p>${bloat ? `Junto vieram: <b>${esc(d.bloat)}</b>. Era só desmarcar…` : 'E sem nenhuma barra de ferramentas. Você leu! Parabéns.'}</p>` : S[step]}</div>${step === 3 ? '' : `<button class="f-btn">${end ? 'Concluir' : 'Avançar'}</button>`}`);
            const c = el.querySelector('.f-bloat'); if (c) c.onchange = () => { bloat = c.checked; }; if (step === 3) t = bar(el.querySelector('.f-bar'), 2600, () => { step = 4; if (!bloat) F.win('instalador'); draw(); }, p => `${p | 0}% · copiando system32…`); else el.querySelector('.f-btn').onclick = () => { if (end) F.go('documentos/' + (from === 'dl' ? 'downloads' : 'pendrive')); else { step++; draw(); } };
        }; draw(); return () => clearInterval(t);
    }
    /* a história real do virus.bat, no ritmo do original, um pouco mais rápido */
    function runVirus() { const ts = [], o = F.overlay('f-dos', '<pre></pre>', () => ts.forEach(clearTimeout)), p = o.firstChild; o.onclick = null; VIRUS_LINES.forEach(l => ts.push(setTimeout(() => { p.insertAdjacentHTML('beforeend', l.txt.replace('Clique em qualquer lugar', 'Toque') + '\n'); o.scrollTop = o.scrollHeight; }, l.t * .7))); const x = document.createElement('span'); x.className = 'f-skip'; x.textContent = 'Fechar'; o.appendChild(x); x.onclick = o.close; ts.push(setTimeout(() => { F.win('virus'); o.onclick = o.close; }, 28000 * .7)); }

    /* ── Blog, notas, relógio ── */
    XP.blog = el => { const g = (p, s) => { const n = p.querySelector(s); return n ? n.textContent.replace(/\s+/g, ' ').replace('📄', '').trim() : ''; }; el.innerHTML = pad([...document.querySelectorAll('#win-blog .blog-post')].map(p => `<article class="f-group f-text f-post"><small>${esc(g(p, '.blog-cat'))} · ${esc(g(p, '.blog-date'))}</small><h2>${esc(g(p, '.blog-post-title'))}</h2>${[...p.querySelectorAll('.blog-body p')].map(x => `<p>${esc(x.textContent.replace(/\s+/g, ' ').trim())}</p>`).join('')}</article>`).join('')); };
    XP.notas = el => { const K = 'mt_fone_nota'; el.innerHTML = '<div class="f-notepad"><textarea aria-label="Nota" placeholder="Escreva aqui. Fica salvo só neste aparelho."></textarea></div>'; const t = el.querySelector('textarea'); t.value = store(local, K) || ''; t.oninput = () => store(local, K, t.value); };
    XP.relogio = el => {
        const sky = [['⛅', 24, 'Parcialmente nublado', 18, 27], ['☁️', 22, 'Nublado', 17, 24], ['☀️', 27, 'Ensolarado', 19, 30], ['🌧️', 21, 'Pancadas de chuva', 16, 23]], w = sky[new Date().getDate() % 4], days = ['Dom', 'Seg', 'Ter', 'Qua', 'Qui', 'Sex', 'Sáb'], d0 = new Date().getDay();
        el.innerHTML = pad(`<div class="f-watch"><svg viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="95" fill="#fff" stroke="#8a95a6" stroke-width="7"/>${Array.from({ length: 12 }, (_, i) => `<line x1="100" y1="15" x2="100" y2="${i % 3 ? 23 : 30}" stroke="#222" stroke-width="${i % 3 ? 2 : 5}" transform="rotate(${i * 30} 100 100)"/>`).join('')}<line class="h" x1="100" y1="108" x2="100" y2="52" stroke="#111" stroke-width="8"/><line class="m" x1="100" y1="110" x2="100" y2="28" stroke="#111" stroke-width="5"/><line class="s" x1="100" y1="116" x2="100" y2="24" stroke="#c81e1e" stroke-width="2"/><circle cx="100" cy="100" r="6" fill="#c81e1e"/></svg><b role="timer"></b><span></span></div>
            <h2>Cronômetro</h2><div class="f-group f-crono"><output>00:00,0</output><button data-c="go">Iniciar</button><button data-c="zero">Zerar</button></div>
            <h2>São Paulo</h2><div class="f-group f-sky"><span>${w[0]}</span><b>${w[1]}°</b><div>${w[2]}<small>Mín ${w[3]}° · Máx ${w[4]}°</small></div></div><div class="f-group f-week">${[1, 2, 3].map(i => { const x = sky[(new Date().getDate() + i) % 4]; return `<div>${days[(d0 + i) % 7]}<span>${x[0]}</span>${x[4]}°</div>`; }).join('')}</div><p class="f-hint">Previsão de enfeite, igual à do Windows. Melhor olhar pela janela.</p>`);
        const $ = s => el.querySelector(s); let from = 0, sum = 0; const out = $('output');
        const tick = () => { const d = new Date(), s = d.getSeconds(), m = d.getMinutes() + s / 60, h = d.getHours() % 12 + m / 60; [['h', h * 30], ['m', m * 6], ['s', s * 6]].forEach(x => $('.' + x[0]).setAttribute('transform', `rotate(${x[1]} 100 100)`)); $('[role=timer]').textContent = d.toLocaleTimeString('pt-BR'); $('.f-watch span').textContent = d.toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' }); const v = sum + (from ? Date.now() - from : 0); out.textContent = `${String(v / 6e4 | 0).padStart(2, '0')}:${String(v / 1000 % 60 | 0).padStart(2, '0')},${v / 100 % 10 | 0}`; };
        el.querySelector('.f-crono').onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.c === 'go') { if (from) { sum += Date.now() - from; from = 0; } else from = Date.now(); } else { sum = 0; if (from) from = Date.now(); } $('[data-c=go]').textContent = from ? 'Parar' : 'Iniciar'; tick(); };
        tick(); const t = setInterval(tick, 100); return () => clearInterval(t);
    };

    /* ── Paint ── */
    XP.paint = el => {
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
    XP.caracteres = el => { const L = '♥♡★☆☺☻♪♫☼☾☁☂☃✿❀✌☎✉✔✘◄►▲▼◆●■□←→↑↓↔∞√πΩ≈≠±×÷©®™§¶†‡°ªº¿¡«»€£¥¢ßñçãõæøåツシ亗꧁꧂ღ'; el.innerHTML = pad(`<div class="f-find"><input aria-label="Texto montado" placeholder="Toque nos símbolos"><button>Copiar</button></div><div class="f-chars">${[...L].map(c => `<button>${c}</button>`).join('')}</div><p class="f-hint">Para fazer nick igual aos do MSN.</p>`); const i = el.querySelector('input'); el.querySelector('.f-chars').onclick = e => { if (e.target.tagName === 'BUTTON') i.value += e.target.textContent; }; el.querySelector('.f-find button').onclick = e => { const b = e.target, ok = () => { b.textContent = 'Copiado'; setTimeout(() => { b.textContent = 'Copiar'; }, 1200); }; i.select(); navigator.clipboard ? navigator.clipboard.writeText(i.value).then(ok, () => { }) : document.execCommand('copy') && ok(); }; };

    /* ── Prompt de comando: mesmas respostas do desktop ── */
    XP.terminal = el => {
        let cwd = 'C:\\Users\\Matheus'; const app = (h, t) => () => { setTimeout(() => F.go(h), 700); return t; };
        const MY = { cls: () => { log.innerHTML = ''; return ''; }, exit: app('', 'Saindo...'), limewire: app('limewire', _cmdExtras.limewire), defrag: app('defrag', _cmdExtras.defrag), pinball: app('pinball', 'Iniciando 3D Pinball...'), bsod: () => { setTimeout(F.bsod, 700); return _cmdExtras.bsod; }, shutdown: () => { setTimeout(F.power, 900); return 'Desligando o sistema...'; }, matrix: () => { setTimeout(() => F.saver('matrix'), 700); F.win('hacker'); return 'Wake up, Neo...'; } };
        el.innerHTML = `<div class="f-cmd"><div class="f-out" aria-live="polite"></div><div class="f-chips">${['help', 'about', 'skills', 'projects', 'neofetch', 'dir', 'git log', 'npm install', 'matrix', 'bsod'].map(c => `<button data-k="${c}">${c}</button>`).join('')}</div><form><label>&gt;<input aria-label="Comando" autocapitalize="off" autocomplete="off" autocorrect="off" spellcheck="false"></label></form></div>`;
        const log = el.querySelector('.f-out'), add = h => { if (h) log.insertAdjacentHTML('beforeend', `<div>${h}</div>`); log.scrollTop = log.scrollHeight; };
        const run = v => {
            const low = v.toLowerCase().trim(); add(`<i>${esc(cwd)}&gt;</i> ${esc(v)}`); if (!low) return;
            if (low === 'dir' || low === 'ls') return add((cmdFs[cwd] || ['[pasta vazia]']).map(f => `${f.includes('.') ? '         ' : '&lt;DIR&gt;    '}${esc(f)}`).join('\n'));
            if (low === 'cd ..') { cwd = cwd.includes('\\') ? cwd.replace(/\\[^\\]*$/, '') : cwd; return add(esc(cwd)); }
            if (low.startsWith('cd ')) { const n = Object.keys(cmdFs).find(k => k.toLowerCase() === (cwd + '\\' + low.slice(3).trim()).toLowerCase()); if (n) cwd = n; return add(n ? esc(cwd) : 'O sistema não pode encontrar o caminho especificado.'); }
            if (low.startsWith('ping ')) { const h = esc(v.trim().slice(5)); return add(F.online() ? Array(4).fill().map(() => `Resposta de ${h}: bytes=32 tempo=${18 + Math.random() * 6 | 0}ms TTL=56`).join('\n') : 'Esgotado o tempo limite do pedido. (modo avião?)'); }
            const h = Object.prototype.hasOwnProperty.call(MY, low) ? MY[low] : Object.prototype.hasOwnProperty.call(cmdHandlers, low) ? cmdHandlers[low] : null; add(h ? h() : `'${esc(v)}' não é reconhecido como um comando. Tente help.`);
        };
        add('Microsoft Windows XP [versão 5.1.2600], edição de bolso\nDigite help ou toque num comando.'); el.querySelector('form').onsubmit = e => { e.preventDefault(); const i = e.target.querySelector('input'); run(i.value); i.value = ''; }; el.querySelector('.f-chips').onclick = e => { const b = e.target.closest('button'); if (b) run(b.dataset.k); };
    };
    /* ── Tarefas, desfragmentador, antivírus, lixeira ── */
    let dead = [];
    XP.tarefas = el => { const draw = () => { el.querySelector('.f-group').innerHTML = tmProcesses.filter(p => !dead.includes(p.pid)).map(p => `<div class="f-row"><span><b>${esc(p.name)}</b><small>${esc(p.desc)}</small></span><small>${Math.max(0, p.cpu + (p.cpu ? Math.random() * 5 - 2 | 0 : 0))}%</small><button data-p="${p.pid}" aria-label="Finalizar ${esc(p.name)}">✕</button></div>`).join(''); }; el.innerHTML = pad('<h2>Processos</h2><div class="f-group f-procs"></div>'); draw(); el.onclick = e => { const b = e.target.closest('[data-p]'); if (!b) return; const p = tmProcesses.find(x => x.pid === +b.dataset.p); if (p.pid < 5) return F.bsod(); dead.push(p.pid); if (p.name === 'stress.exe') F.overlay('f-photo', '<span>Você encerrou MATHEUS_TRABALHO_SEMANA.exe.<br><br>Obrigado. De verdade.<br><br><u>Toque para fechar</u></span>'); draw(); }; const t = setInterval(draw, 2500); return () => clearInterval(t); };
    XP.defrag = el => {
        el.innerHTML = pad('<h2>Disco local (C:)</h2><div class="f-group f-text"><div class="f-blocks"></div><p class="f-dst">72,8 GB, 42% livre</p></div><button class="f-btn">Desfragmentar</button><p class="f-hint">🟥 fragmentado · 🟦 contíguo · 🟩 sistema · ⬜ livre. Hipnótico desde 1995.</p>');
        const box = el.querySelector('.f-blocks'), b = el.querySelector('button'), s = el.querySelector('.f-dst'), N = 240; let t = 0; const fill = () => { box.innerHTML = Array.from({ length: N }, (_, i) => `<i class="${i > N * .58 ? '' : Math.random() < .35 ? 'r' : Math.random() < .1 ? 'g' : 'b'}"></i>`).join(''); }; fill();
        b.onclick = () => { fill(); b.disabled = true; let i = 0; const end = N * .58 | 0; t = setInterval(() => { box.children[i].className = i % 11 ? 'b' : 'g'; i++; s.textContent = `Desfragmentando… ${i / end * 100 | 0}%`; if (i >= end) { clearInterval(t); b.disabled = false; s.textContent = 'Pronto! Seu telefone está exatamente igual.'; F.sfx('venceu'); } }, 45); }; return () => clearInterval(t);
    };
    XP.antivirus = el => {
        const files = ['kernel32.dll', 'explorer.exe', 'msnmsgr.exe', 'orkut_visitantes.exe', 'Avril_Lavigne-Girlfriend.mp3.exe', 'foto_da_festa.jpg.scr', 'winamp.exe', 'trabalho_geografia.doc', 'crack_windows_xp.exe', 'saves_gta_sa', 'curriculo.rtf']; let t = 0;
        el.innerHTML = pad(`<div class="f-group f-text f-shield">${sys('avast-icon.svg')}<b>Protegido</b><p>O banco de dados de vírus foi atualizado.</p><div class="f-bar" hidden><i></i><small></small></div></div><button class="f-btn">Escanear agora</button><h2>Baú de vírus</h2><div class="f-group f-vault"><div class="f-text">Vazio. Por enquanto.</div></div>`);
        const b = el.querySelector('button'), p = el.querySelector('.f-bar'); b.onclick = () => { b.disabled = true; p.hidden = false; t = bar(p, 4500, () => { const bad = files.filter(f => /\.(mp3\.exe|jpg\.scr)$|crack/.test(f)); el.querySelector('.f-vault').innerHTML = bad.map(f => `<div class="f-row"><span><b>${f}</b><small>Win32:Trojan-gen</small></span></div>`).join(''); el.querySelector('.f-shield b').textContent = bad.length + ' ameaças removidas'; b.disabled = false; virus(bad[0]); }, v => 'C:\\' + files[Math.min(files.length - 1, v / 100 * files.length | 0)]); }; return () => clearInterval(t);
    };
    XP.lixeira = el => { const draw = () => { const l = F.recent.filter(k => k !== 'lixeira' && !F.APPS[k].folderOf); el.innerHTML = pad(l.length ? `<h2>Apps que você fechou</h2><div class="f-group">${l.map(k => link(k, F.APPS[k].name, 'Toque para restaurar', F.tile(F.APPS[k]))).join('')}</div><button class="f-btn">Esvaziar a lixeira</button>` : '<div class="f-wait"><p style="font-size:46px">🗑️</p><p>Lixeira vazia</p></div>'); const b = el.querySelector('.f-btn'); if (b) b.onclick = () => { F.recent.length = 0; draw(); }; }; draw(); };
    XP.clippy = el => { let i = Math.random() * clippyPhrases.length | 0; el.innerHTML = '<div class="f-clippy"><p role="status"></p><button aria-label="Falar com o Clippy"><span class="f-clip"></span></button><small>Toque nele</small></div>'; const say = () => { el.querySelector('p').textContent = clippyPhrases[i++ % clippyPhrases.length].replace('no desktop', 'aqui no telefone'); }; el.querySelector('button').onclick = say; say(); };
    /* ── páginas de Ajustes ── */
    XP.ajuste = (el, sub) => {
        const t = s => [...document.querySelectorAll(s)].map(n => n.textContent.replace(/\s+/g, ' ').trim()).filter(Boolean);
        if (sub === 'impressora') { el.innerHTML = pad('<div class="f-group"><div class="f-row"><span><b>HP Deskjet 3050</b><small>⚠️ Offline desde 2006</small></span></div><div class="f-row"><span><b>Curriculo_MatheusT_2006.doc</b><small>Erro — 3 páginas na fila há 20 anos</small></span></div></div><button class="f-btn">Tentar imprimir</button><p class="f-hint"></p>'); let n = 0; const M = ['Não é possível conectar à impressora.', 'Acabou o ciano. Você queria imprimir em preto, mas acabou o ciano.', 'Atolou papel. Não tem papel.', 'Já tentou desligar e ligar? Eu também.']; el.querySelector('button').onclick = () => { el.querySelector('.f-hint').textContent = M[n++ % M.length]; F.sfx('dano'); }; return; }
        const rows = [['Modelo', 'Matheus phone, edição 2007'], ['Sistema', t('#win-sysprop .xp-body b')[0] || 'Windows XP de bolso'], ['Processador', 'PHP 8.3 @ 3.2 GHz'], ['Memória', '8 anos de experiência'], ['Armazenamento', '40 GB, sendo 38 de MP3'], ['Tela', `${innerWidth} × ${innerHeight}`], ['Hora local', now()]];
        el.innerHTML = pad(`<div class="f-group">${rows.map(r => `<div class="f-dl"><small>${r[0]}</small>${esc(r[1])}</div>`).join('')}</div><div class="f-group f-text" style="margin-top:14px">Feito por Matheus Teixeira em HTML, CSS e JavaScript puro, sem framework.</div>`);
    };
})();
