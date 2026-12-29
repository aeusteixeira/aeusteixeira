/* ══════════════════════════════════════
    TELEFONE — sistema de celular estilo 2007
    Carregado no <head>: decide antes de tudo se mostra o telefone ou o desktop.
    No celular, app.js e apps.js nem são baixados (ver fim do index.html).
    App novo: acrescente em APPS (aqui ou pelos arquivos abaixo, via FONE.APPS) e em GRID ou DOCK.
    O endereço vira #id. Com quiet: true, notificações esperam a pessoa sair do app.
    mobile-social.js: mensagens, notificações, chamada, conquistas. mobile-pou.js: o Pou. mobile-jogos.js: jogos. mobile-sons.js: sons.
    mobile-central.js: central que desce do topo. mobile-apps.js: apps vindos do Windows e pastas (código em
    mobile-xp.js e mobile-cartas.js, com os textos de dados.js, baixados só quando um deles abre).
══════════════════════════════════════ */
(function () {
    const KEY = 'mt_force_desktop';
    const small = matchMedia('(max-width: 768px), (pointer: coarse) and (max-height: 500px)').matches;
    const store = (area, k, v) => { try { if (v === undefined) return area().getItem(k); v === null ? area().removeItem(k) : area().setItem(k, v); } catch (e) { } return null; };
    const session = () => sessionStorage, local = () => localStorage;
    const forced = store(session, KEY) === '1';
    window.MT_MOBILE = small && !forced;

    function setForced(on) {
        store(session, KEY, on ? '1' : null);
        location.replace(location.pathname + location.search);
    }

    if (!window.MT_MOBILE) {
        if (forced) {
            /* desktop pedido no celular: abre em largura de computador e com botão de volta */
            document.querySelector('meta[name=viewport]').content = 'width=1100';
            document.addEventListener('DOMContentLoaded', () => {
                const b = document.createElement('button');
                b.id = 'fone-back'; b.textContent = 'Voltar pro telefone';
                b.onclick = () => setForced(false);
                document.body.appendChild(b);
            });
        }
        return;
    }
    document.documentElement.classList.add('is-fone');

    /* ── pecinhas ── */
    const EMAIL = 'contato.matheusteixeira@gmail.com', LINKEDIN = 'https://linkedin.com/in/aeusteixeira', GITHUB = 'https://github.com/aeusteixeira';
    const esc = s => String(s).replace(/[&<>"']/g, c => '&#' + c.charCodeAt(0) + ';');
    const ext = 'target="_blank" rel="noopener"';
    const svg = d => `<svg viewBox="0 0 24 24" aria-hidden="true">${d}</svg>`;
    const tile = a => `<span class="f-tile" style="--c:${a.color}">${a.icon}</span>`;
    const job = (t, s, p) => `<div class="f-job"><b>${t}</b><small>${s}</small>${p ? `<p>${p}</p>` : ''}</div>`;
    const row = (href, t, s, attrs, pre) => `<a class="f-row" href="${href}" ${attrs || ''}>${pre || ''}<span><b>${t}</b>${s ? `<small>${s}</small>` : ''}</span></a>`;
    const tags = l => `<ul class="f-group f-tags">${l.map(t => `<li>${t}</li>`).join('')}</ul>`;
    const pad = (h, cls) => `<div class="${cls || ''}"><div class="f-pad">${h}</div></div>`;
    const WALLS = { bliss: ['Colinas', 'src/img/wallpapper-mobile.webp'], azul: ['Azul', 'src/img/wallpapers/windows-xp-desktop-background-wallpaper-azul-800x600.jpg'], outono: ['Outono', 'src/img/wallpapers/windows-xp-desktop-background-wallpaper-autumn-800x600.jpg'], lua: ['Deserto', 'src/img/wallpapers/windows-xp-desktop-background-wallpaper-red-moon-desert-800x600.jpg'] };

    /* fundo escolhido no app Fotos */
    try { const w = JSON.parse(store(local, 'mt_fone_fundo_img')); if (Array.isArray(w) && /^w-[\w-]+$/.test(w[0]) && /^src\/img\/wallpapers\/[\w-]+\.jpg$/.test(w[2])) WALLS[w[0]] = [w[1], w[2]]; } catch (e) { }

    const ICON = {
        pessoa: svg('<circle cx="12" cy="7.5" r="4.5"/><path d="M3 22c0-6 4-8.500 9-8.500s9 2.500 9 8.500z"/>'),
        pasta: svg('<path d="M2 5h7l2 2.500h11V20H2z"/>'),
        folha: svg('<path fill-rule="evenodd" d="M5 2h10l4 4v16H5zM8 9h8v1.500H8zm0 4h8v1.500H8zm0 4h5v1.500H8z"/>'),
        chave: svg('<path d="M21.500 6.500a5.500 5.500 0 0 1-7.300 5.200L6.500 19.400a2.300 2.300 0 0 1-3.300-3.300l7.700-7.700A5.500 5.500 0 0 1 17.500 2l-3 3 .800 3.200 3.200.800z"/>'),
        carta: svg('<path d="M2 5h20l-10 8zM2 7.500V19h20V7.500l-10 8z"/>'),
        balao: svg('<path d="M12 3C6 3 2 6.500 2 11c0 2.600 1.400 4.800 3.600 6.300L4.500 21l4.600-2.300c.900.200 1.900.300 2.900.300 6 0 10-3.500 10-8s-4-8-10-8z"/>'),
        orkut: svg('<path fill-rule="evenodd" d="M12 3a9 9 0 1 0 0 18 9 9 0 0 0 0-18zm0 5a4 4 0 1 1 0 8 4 4 0 0 1 0-8z"/>'),
        cobra: svg('<path d="M3 17h9v-4H5V5h12v4H9v0h7v12H3z"/><path d="M19 5h3v3h-3z"/>'),
        calc: svg('<path d="M6 3h3v3h3v3H9v3H6V9H3V6h3zM14 6h7v3h-7zM14 14h7v2.500h-7zm0 4h7v2.500h-7zM4 14.500l1.800-1.800 1.700 1.800 1.700-1.800 1.800 1.800-1.700 1.700 1.700 1.800-1.800 1.700-1.700-1.700-1.700 1.700L4 18l1.700-1.800z"/>'),
        lista: svg('<path d="M2 5l1.500-1.500L5 5l3-3 1.500 1.500L5 8zM11 4h11v2.500H11zM2 12l1.500-1.500L5 12l3-3 1.500 1.500L5 15zm9-1h11v2.500H11zM3 18h4v3H3zm8 0h11v2.500H11z"/>'),
        engrenagem: svg('<path fill-rule="evenodd" d="M10 1h4l.6 3 2 .8L19.200 3 22 5.800l-1.800 2.600.800 2L24 11v3l-3 .6-.800 2 1.800 2.600L19.200 22l-2.600-1.800-2 .800L14 24h-4l-.6-3-2-.800L4.800 22 2 19.200l1.800-2.600-.800-2L0 14v-3l3-.6.800-2L2 5.800 4.800 3l2.600 1.800 2-.800zM12 8a4.500 4.500 0 1 0 0 9 4.500 4.500 0 0 0 0-9z"/>'),
        in: svg('<path d="M3 9h4v12H3zM5 3a2.300 2.300 0 1 1 0 4.600A2.300 2.300 0 0 1 5 3zM9.500 9h3.800v1.700c.600-1 1.900-2 3.800-2 3.900 0 4.900 2.500 4.900 6V21h-4v-5.700c0-1.500-.200-3-2.100-3-2 0-2.400 1.500-2.400 3V21h-4z"/>'),
        git: svg('<path d="M12 .297c-6.630 0-12 5.373-12 12 0 5.303 3.438 9.800 8.205 11.385.6.113.820-.258.820-.577 0-.285-.010-1.040-.015-2.040-3.338.724-4.042-1.610-4.042-1.610C4.422 18.070 3.633 17.700 3.633 17.700c-1.087-.744.084-.729.084-.729 1.205.084 1.838 1.236 1.838 1.236 1.070 1.835 2.809 1.305 3.495.998.108-.776.417-1.305.760-1.605-2.665-.3-5.466-1.332-5.466-5.930 0-1.310.465-2.380 1.235-3.220-.135-.303-.540-1.523.105-3.176 0 0 1.005-.322 3.300 1.230.960-.267 1.980-.399 3-.405 1.020.006 2.040.138 3 .405 2.280-1.552 3.285-1.230 3.285-1.230.645 1.653.240 2.873.120 3.176.765.840 1.230 1.910 1.230 3.220 0 4.610-2.805 5.625-5.475 5.920.420.360.810 1.096.810 2.220 0 1.606-.015 2.896-.015 3.286 0 .315.210.690.825.570C20.565 22.092 24 17.592 24 12.297c0-6.627-5.373-12-12-12"/>'),
        robo: svg('<path fill-rule="evenodd" d="M11 1h2v4h7v14H4V5h7zM8 9v3h3V9zm5 0v3h3V9zm-5 5v2h8v-2zM1 10h2v5H1zm20 0h2v5h-2z"/>'),
        alvo: svg('<path fill-rule="evenodd" d="M12 2a10 10 0 1 0 0 20 10 10 0 0 0 0-20zm0 3.500a6.500 6.500 0 1 1 0 13 6.500 6.500 0 0 1 0-13zM12 9a3 3 0 1 0 0 6 3 3 0 0 0 0-6z"/>')
    };
    const G = (a, b) => `linear-gradient(180deg, ${a}, ${b})`;

    /* ── projetos ── */
    const PROJ = {
        'mestre-oficina': { name: 'Mestre Oficina', sub: 'SaaS para oficinas automotivas', icon: ICON.chave, color: G('#ff9d3c', '#c94f00'),
            text: 'Fundei e desenvolvi do zero. Hoje cuido da visão técnica, da arquitetura e da operação em produção.',
            list: ['Ordens de serviço, clientes, veículos, estoque e histórico de manutenção', 'Portal Meu Veículo, que liga a oficina ao cliente durante e depois do serviço', 'Integrações com WhatsApp e serviços fiscais', 'Filas, testes automatizados e CI/CD'],
            tags: ['Laravel', 'MySQL', 'n8n'], url: 'https://mestreoficina.com.br' },
        recepti: { name: 'Recepti', sub: 'Bot de WhatsApp para clínicas', icon: ICON.balao, color: G('#47d6a4', '#0c7d5c'),
            text: 'Assistente para clínicas médicas que cuida do primeiro atendimento.', list: ['Agendamento automático', 'Lembrete de consulta', 'Atendimento inicial sem intervenção humana'], tags: ['PHP', 'Laravel'] },
        orquestrador: { name: 'Orquestrador', sub: 'Automação fiscal e contábil', icon: ICON.robo, color: G('#8d8df0', '#3a3aa8'),
            text: 'Plataforma da BPO Innova que centralizou e automatizou processos fiscais e contábeis internos.', list: ['Controle central das filas dos robôs', 'Logs e status de execução', 'Alertas'], tags: ['Laravel', 'MySQL', 'n8n'] },
        targon: { name: 'Targon', sub: 'Gestão interna', icon: ICON.alvo, color: G('#f0647a', '#a3142e'),
            text: 'Sistema de gestão feito na BPO Innova, integrado aos robôs do Orquestrador.', list: ['Clientes e contratos', 'SLAs', 'Demandas operacionais'], tags: ['PHP', 'Laravel'] }
    };

    /* ── aplicativos ── open(el, sub) pode devolver uma função de limpeza ── */
    const APPS = {
        sobre: { name: 'Sobre mim', icon: ICON.pessoa, color: G('#c9a27a', '#7a4d27'), open: el => { el.innerHTML = pad(`
            <div class="f-who"><img src="src/img/matheus-240.webp" alt="Foto de Matheus Teixeira"><div><b>Matheus Teixeira</b>Fundador &amp; CTO<br>Mestre Oficina · São Paulo</div></div>
            <div class="f-group f-text"><p><i>"Escrever código é a parte fácil. O difícil é entender o problema certo."</i></p>
                <p>Há mais de 8 anos trabalho com desenvolvimento de software, principalmente com PHP e Laravel.</p>
                <p>Já passei por ERP de construção civil, telefonia, transporte rodoviário integrado à ANTT, operações fiscais e financeiras e logística marítima internacional.</p></div>
            <h2>Onde posso ajudar</h2>${tags(['Back-end PHP e Laravel', 'APIs e integrações', 'Automações com n8n', 'IA em processos e produtos', 'Arquitetura e revisão técnica'])}
            <h2>Stack do dia a dia</h2>${tags(['PHP', 'Laravel', 'Livewire', 'MySQL', 'Docker', 'Python', 'n8n', 'GitHub Actions'])}
            <h2>Fora do trabalho</h2><div class="f-group f-text">Mergulho, moto, cozinha, fotografia urbana e listas. Muitas listas.</div>
            <a class="f-btn" href="#contato">Falar comigo</a>`); } },

        projetos: { name: 'Projetos', icon: ICON.pasta, color: G('#5fb4f5', '#1761ae'),
            title: sub => PROJ[sub] && PROJ[sub].name,
            open: (el, sub) => {
                const p = PROJ[sub];
                el.innerHTML = pad(p ? `
                    <div class="f-who">${tile(p)}<div><b>${p.name}</b>${p.sub}</div></div>
                    <div class="f-group f-text">${p.text}</div>
                    <h2>O que tem</h2><ul class="f-group f-bullets">${p.list.map(i => `<li>${i}</li>`).join('')}</ul>
                    <h2>Feito com</h2>${tags(p.tags)}
                    ${p.url ? `<a class="f-btn" href="${p.url}" ${ext}>Abrir o site</a>` : ''}`
                    : `<div class="f-group">${Object.keys(PROJ).map(k => row('#projetos/' + k, PROJ[k].name, PROJ[k].sub, '', tile(PROJ[k]))).join('')}</div>`);
            } },

        orkut: { name: 'Orkut', icon: ICON.orkut, color: G('#f279b9', '#c4267e'), needsDom: true, open: openOrkut },
        calculadora: { name: 'Calculadora', icon: ICON.calc, color: G('#77777c', '#222225'), open: openCalc },
        listas: { name: 'Listas', icon: ICON.lista, color: G('#f2cf4a', '#b5820a'), open: openLists },
        linkedin: { name: 'LinkedIn', icon: ICON.in, color: G('#3d8fd1', '#0b5a94'), href: LINKEDIN },
        github: { name: 'GitHub', icon: ICON.git, color: G('#5b626c', '#16191d'), href: GITHUB },
        xp: { name: 'Windows XP', icon: '<img src="src/img/system/win-xp-logo.png" alt="">', color: G('#ffffff', '#b9cdee'), run: () => { F.win('xp'); setForced(true); } },
        ajustes: { name: 'Ajustes', icon: ICON.engrenagem, color: G('#a9b0ba', '#4c545f'), open: openSettings },

        contato: { name: 'Contato', icon: ICON.carta, color: G('#6cc1ff', '#1364c9'), quiet: true, open: el => {
            el.innerHTML = pad(`
                <h2>Escreva pra mim</h2>
                <form><div class="f-group"><input class="f-field" name="nome" placeholder="Seu nome" aria-label="Seu nome" autocomplete="name" maxlength="80">
                    <textarea class="f-field" name="msg" rows="5" placeholder="Tem um projeto, uma vaga ou um sistema dando trabalho? Me conta." aria-label="Mensagem" required maxlength="1500"></textarea></div>
                    <button class="f-btn">Continuar no meu e-mail</button></form>
                <h2>Ou por aqui</h2>
                <div class="f-group">${row('mailto:' + EMAIL, 'E-mail', EMAIL)}${row(LINKEDIN, 'LinkedIn', 'linkedin.com/in/aeusteixeira', ext)}${row(GITHUB, 'GitHub', 'github.com/aeusteixeira', ext)}</div>`);
            el.querySelector('form').onsubmit = e => {
                e.preventDefault();
                const f = e.target.elements, nome = f.nome.value.trim();
                location.href = `mailto:${EMAIL}?subject=${encodeURIComponent('Contato pelo site' + (nome ? ' — ' + nome : ''))}&body=${encodeURIComponent(f.msg.value.trim() + (nome ? '\n\n' + nome : ''))}`;
            };
        } },
        curriculo: { name: 'Currículo', icon: ICON.folha, color: G('#e2726a', '#9c1f1a'), quiet: true, open: el => { el.onscroll = () => { if (el.scrollTop + el.clientHeight > el.scrollHeight - 40) F.win('curriculo'); }; el.innerHTML = pad(`
            <h2>Experiência</h2><div class="f-group">
                ${job('Fundador &amp; CTO', 'Mestre Oficina · 10/2025 – atual', 'Visão técnica, arquitetura, desenvolvimento, integrações, automações e infraestrutura da plataforma.')}
                ${job('Desenvolvedor PHP Pleno', 'MUPER · 08/2024 – 10/2025', 'APIs REST, automações com n8n, integração de IA, mentoria e revisão de código.')}
                ${job('Desenvolvedor PHP Pleno', 'Agilizza · 06/2023 – 08/2024', 'Plataforma principal construída do zero: arquitetura, banco de dados e microsserviços.')}
                ${job('Professor temporário', 'Senac RJ · 11/2023 – 02/2024', 'Aulas de lógica de programação, PHP e MySQL.')}
                ${job('Desenvolvedor PHP Júnior e Pleno', 'BPO Innova Brasil · 10/2020 – 03/2024', 'Refatoração do sistema financeiro central, Orquestrador, CI/CD e apoio à ISO 27001.')}
                ${job('Desenvolvedor PHP Júnior', 'CEBRAT Educação · 05/2019 – 07/2020', 'Plataforma de qualidade de leads, site institucional e servidores.')}
                ${job('Estagiário de Desenvolvimento e Suporte', 'SC Brasil · 10/2017 – 10/2018', 'Sistemas internos com PHP e Laravel e suporte técnico.')}</div>
            <h2>Formação</h2><div class="f-group">
                ${job('Arquitetura e Projetos de Cloud Computing', 'Gran Faculdade · 2024')}
                ${job('Análise e Desenvolvimento de Sistemas', 'Estácio · 2020 – 2023')}
                ${job('Técnico em Informática', 'Senac RJ · 2017 – 2018')}
                ${job('Técnico em Manutenção e Suporte em Informática', 'SENAI Vicente de Carvalho · 2017')}</div>
            <h2>Certificações</h2><div class="f-group f-text">Introduction to Cybersecurity<br>Scrum Fundamentals Certified</div>
            <a class="f-btn" href="${LINKEDIN}" ${ext}>Ver no LinkedIn</a>`); return () => { el.onscroll = null; }; } }
    };
    /* se um dos arquivos extras não carregar, os apps dele somem e o resto funciona */
    const GRID = ['sobre', 'orkut', 'twitter', 'email', 'musica', 'fotos', 'camera', 'documentos', 'blog', 'notas', 'relogio', 'pou', 'jogos', 'internet', 'utilitarios', 'conquistas', 'ajustes'];
    const DOCK = ['contato', 'mensagens', 'curriculo', 'projetos'];

    /* ── Orkut: lê o conteúdo do Orkut do desktop, que já está no index.html ── */
    function openOrkut(el) {
        const src = document.getElementById('cpage-5'); if (!src) return;
        const all = (s, r) => [...(r || src).querySelectorAll(s)];
        const txt = (r, s) => { const n = r.querySelector(s); return n ? n.textContent.replace(/\s+/g, ' ').trim() : ''; };
        const lines = n => esc(n.innerHTML.replace(/\s+/g, ' ').replace(/<br\s*\/?>/gi, '\n').replace(/<[^>]*>/g, '').replace(/&amp;/g, '&').replace(/&nbsp;/g, ' ').trim()).replace(/\n/g, '<br>');
        const av = n => { const i = n.querySelector('img'); return `<div class="f-av" style="background:${esc(n.style.background)}">${i ? `<img src="${esc(i.getAttribute('src'))}" alt="">` : esc(n.textContent.trim())}</div>`; };
        const SK = 'mt_orkut_scraps_v1', mine = () => { try { const l = JSON.parse(store(local, SK)); return Array.isArray(l) ? l : []; } catch (e) { return []; } };
        const scrap = s => `<div class="f-scrap"><div class="f-av" style="background:#315699">${esc((s.name || '?')[0].toUpperCase())}</div><div><b>${esc(s.name)}</b> <small>${esc(s.date)}</small><br>${esc(s.text)}</div></div>`;
        el.innerHTML = pad(`
            <div class="f-who"><img src="src/img/matheus-240.webp" alt="Foto de Matheus Teixeira"><div><b>${esc(txt(src, '.ok-profile-name'))}</b>${lines(src.querySelector('.ok-user-info')).split('<br>').slice(0, 2).join('<br>')}</div></div>
            <div class="f-seg">${['social', 'profissional', 'pessoal'].map(t => `<button data-t="${t}">${t}</button>`).join('')}</div>
            <div class="f-group f-info"></div>
            <h2>Deixe um recado</h2><form><div class="f-group"><input class="f-field" placeholder="Seu nome" aria-label="Seu nome" maxlength="40"><textarea class="f-field" rows="2" placeholder="Seu recado" aria-label="Seu recado" maxlength="500" required></textarea></div><button class="f-btn">Publicar recado</button><p class="f-hint">Fica salvo só neste aparelho.</p></form>
            <h2>Recados</h2><div class="f-group f-scraps">${mine().map(scrap).join('')}${all('#ok-scraps .ok-scrap').map(s => `<div class="f-scrap">${av(s.querySelector('.ok-scrap-av'))}<div><b>${esc(txt(s, '.ok-scrap-author'))}</b> <small>${esc(txt(s, '.ok-scrap-date'))}</small><br>${lines(s.querySelector('.ok-scrap-text'))}</div></div>`).join('')}</div>
            <h2>Depoimentos</h2><div class="f-group">${all('.ok-depoimento').map(s => `<div class="f-scrap">${av(s.querySelector('.ok-depo-av'))}<div><b>${esc(txt(s, '.ok-depo-author'))}</b> <small>${esc(txt(s, '.ok-depo-date'))}</small><br>${lines(s.querySelector('.ok-depo-text'))}</div></div>`).join('')}</div>
            <h2>Comunidades</h2><div class="f-group">${all('.ok-rcomm').map(s => `<a class="f-scrap f-go" href="#orkut/${(/orkutComm\('(\w+)'/.exec(s.getAttribute('onclick') || '') || [])[1] || ''}">${av(s.querySelector('.ok-rcomm-ico'))}<div><b>${esc(txt(s, '.ok-rcomm-name'))}</b><br><small>${esc(txt(s, '.ok-rcomm-count'))}</small></div></a>`).join('')}</div>`, 'f-orkut');
        el.querySelector('form').onsubmit = e => {
            e.preventDefault(); const [n, t] = e.target.querySelectorAll('.f-field'), v = t.value.trim(); if (!v) return;
            const d = new Date(), s = { name: n.value.trim() || 'Visitante anônimo', text: v, date: d.toLocaleDateString('pt-BR') + ' ' + d.toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }) };
            store(local, SK, JSON.stringify([s, ...mine()].slice(0, 50))); el.querySelector('.f-scraps').insertAdjacentHTML('afterbegin', scrap(s)); e.target.reset(); F.sfx('mensagem');
        };
        const tab = t => {
            el.querySelectorAll('.f-seg button').forEach(b => b.setAttribute('aria-pressed', b.dataset.t === t));
            el.querySelector('.f-info').innerHTML = all('#ok-tab-' + t + ' tr').map(r => `<div class="f-dl"><small>${esc(txt(r, '.ok-info-label'))}</small>${lines(r.querySelector('.ok-info-value'))}</div>`).join('');
        };
        el.querySelector('.f-seg').onclick = e => { const b = e.target.closest('button'); if (b) tab(b.dataset.t); };
        tab('social');
    }

    /* ── Calculadora ── */
    function openCalc(el) {
        const K = ['C', '±', '%', '÷', '7', '8', '9', '×', '4', '5', '6', '−', '1', '2', '3', '+', '0', ',', '⌫', '='];
        const NAME = { C: 'Limpar', '±': 'Trocar sinal', '%': 'Porcento', '÷': 'Dividir', '×': 'Multiplicar', '−': 'Subtrair', '+': 'Somar', ',': 'Vírgula', '⌫': 'Apagar', '=': 'Igual' };
        el.innerHTML = `<div class="f-calc"><output aria-live="polite">0</output><div class="f-keys">${K.map(k => `<button data-k="${k}" class="${k === '=' ? 'eq' : /[÷×−+]/.test(k) ? 'op' : ''}"${NAME[k] ? ` aria-label="${NAME[k]}"` : ''}>${k}</button>`).join('')}</div></div>`;
        const out = el.querySelector('output'); let cur = '0', acc = null, op = '', fresh = true;
        const num = () => parseFloat(cur.replace(',', '.'));
        const fmt = n => isFinite(n) ? String(parseFloat(n.toPrecision(9))).replace('.', ',') : 'Erro';
        const calc = (a, b) => op === '+' ? a + b : op === '−' ? a - b : op === '×' ? a * b : b === 0 ? NaN : a / b;
        const press = k => {
            if (cur === 'Erro' && k !== 'C') { cur = '0'; acc = null; op = ''; fresh = true; }
            if (/^\d$/.test(k)) { if (fresh) { cur = k; fresh = false; } else if (cur.replace(/\D/g, '').length < 9) cur = cur === '0' ? k : cur + k; }
            else if (k === ',') { if (fresh) { cur = '0,'; fresh = false; } else if (!cur.includes(',')) cur += ','; }
            else if (k === 'C') { cur = '0'; acc = null; op = ''; fresh = true; }
            else if (k === '±') { if (num()) cur = cur[0] === '-' ? cur.slice(1) : '-' + cur; }
            else if (k === '%') { cur = fmt(num() / 100); fresh = true; }
            else if (k === '⌫') { cur = fresh || cur.replace('-', '').length < 2 ? '0' : cur.slice(0, -1); }
            else {
                if (op && acc !== null && !fresh) cur = fmt(calc(acc, num()));
                if (cur === 'Erro' || k === '=') { acc = null; op = ''; } else { acc = num(); op = k; }
                fresh = true;
            }
            out.textContent = cur; out.style.fontSize = cur.length > 9 ? '34px' : '';
        };
        el.querySelector('.f-keys').onclick = e => { const b = e.target.closest('button'); if (b) { press(b.dataset.k); F.sfx('tecla'); } };
    }

    /* ── Listas: ficam só no aparelho de quem visita ── */
    function openLists(el) {
        const K = 'mt_fone_listas'; let list;
        try { list = JSON.parse(store(local, K)); } catch (e) { }
        if (!Array.isArray(list)) list = [{ t: 'Entrar no site do Matheus', ok: true }, { t: 'Bater o recorde na cobrinha' }, { t: 'Mandar uma mensagem pra ele' }];
        el.innerHTML = '<div class="f-notes"><form><input placeholder="Novo item" aria-label="Novo item" maxlength="80"><button>Adicionar</button></form><ul></ul></div>';
        const ul = el.querySelector('ul'), save = () => { store(local, K, JSON.stringify(list)); draw(); };
        const draw = () => { ul.innerHTML = list.map((i, n) => `<li><button data-n="${n}" aria-pressed="${!!i.ok}" class="${i.ok ? 'ok' : ''}">${i.ok ? '☑' : '☐'} ${esc(i.t)}</button><button data-x="${n}" aria-label="Apagar ${esc(i.t)}">×</button></li>`).join(''); };
        el.querySelector('form').onsubmit = e => { e.preventDefault(); const f = e.target.querySelector('input'), t = f.value.trim(); if (t) { list.unshift({ t }); f.value = ''; save(); } };
        ul.onclick = e => { const b = e.target.closest('button'); if (!b) return; if (b.dataset.x) list.splice(b.dataset.x, 1); else list[b.dataset.n].ok = !list[b.dataset.n].ok; save(); };
        draw();
    }

    /* ── Ajustes ── */
    function openSettings(el) {
        el.innerHTML = pad(`
            <h2>Papel de parede</h2><div class="f-group f-walls">${Object.keys(WALLS).filter(k => !k.startsWith('w-') || k === wall()).slice(-5).map(k => `<button data-w="${k}" aria-label="${WALLS[k][0]}" style="background-image:url('${WALLS[k][1]}')"></button>`).join('')}</div><div class="f-group" style="margin-top:10px">${row('#fotos/fundos', 'Mais papéis de parede')}</div>
            <h2>Telefone</h2><div class="f-group"><button class="f-row" data-a="som" role="switch"><span><b>Sons</b><small>Mensagens, ligação, teclas e jogos</small></span><i class="f-switch"></i></button>
                ${F.canBuzz ? '<button class="f-row" data-a="vibra" role="switch"><span><b>Vibrar</b><small>Mensagens, ligação e conquistas</small></span><i class="f-switch"></i></button>' : ''}
                <button class="f-row" data-a="quieto" role="switch"><span><b>Não perturbe</b><small>Sem notificações nem chamadas</small></span><i class="f-switch"></i></button>
                <button class="f-row" data-a="lock"><span><b>Bloquear a tela</b></span></button>
                ${navigator.share ? '<button class="f-row" data-a="share"><span><b>Compartilhar este site</b></span></button>' : ''}
                <button class="f-row" data-a="xp"><span><b>Abrir o Windows XP completo</b><small>Feito pra computador, fica pequeno aqui</small></span></button></div>
            <h2>Protetor de tela</h2><div class="f-group">${[['estrelas', 'Campo estelar'], ['canos', 'Canos 3D'], ['matrix', 'Matrix']].map(s => `<button class="f-row" data-s="${s[0]}"><span><b>${s[1]}</b></span></button>`).join('')}</div>
            <h2>Mais</h2><div class="f-group">${F.installed() ? '' : '<button class="f-row" data-a="cheia"><span><b>Tela cheia</b><small>Esconde a barra do navegador</small></span></button>'}<button class="f-row" data-a="central"><span><b>Central</b><small>Também abre tocando na barra do topo</small></span></button>${row('#ajustes/impressora', 'Impressora', 'Offline')}${row('#ajustes/sistema', 'Sobre o telefone')}</div>`);
        const mark = () => { el.querySelector('[data-a=som]').setAttribute('aria-checked', !!F.sound()); const vb = el.querySelector('[data-a=vibra]'); if (vb) vb.setAttribute('aria-checked', F.vibra()); el.querySelector('[data-a=quieto]').setAttribute('aria-checked', store(local, 'mt_fone_quieto') === '1'); el.querySelectorAll('[data-w]').forEach(b => b.setAttribute('aria-pressed', b.dataset.w === wall())); };
        el.onclick = e => {
            const b = e.target.closest('[data-w],[data-a],[data-s]'); if (!b) return;
            if (b.dataset.s) return F.saver(b.dataset.s);
            if (b.dataset.w) { store(local, 'mt_fone_fundo', b.dataset.w); paint(); mark(); }
            else if (b.dataset.a === 'lock') { go(''); lock(); }
            else if (b.dataset.a === 'som') { F.sound(!F.sound()); mark(); }
            else if (b.dataset.a === 'vibra') { F.vibra(!F.vibra()); mark(); }
            else if (b.dataset.a === 'cheia') F.full();
            else if (b.dataset.a === 'central') F.central();
            else if (b.dataset.a === 'quieto') { store(local, 'mt_fone_quieto', store(local, 'mt_fone_quieto') === '1' ? null : '1'); mark(); }
            else if (b.dataset.a === 'xp') APPS.xp.run();
            else navigator.share({ title: 'Matheus Teixeira', url: 'https://matheusteixeira.com.br/' }).catch(() => { });
        };
        mark();
        return () => { el.onclick = null; };
    }

    /* ── sistema ── */
    let root, homeEl, app = null, route = null;
    const $ = s => root.querySelector(s);
    const wall = () => { const w = store(local, 'mt_fone_fundo'); return Object.prototype.hasOwnProperty.call(WALLS, w) ? w : 'bliss'; };
    const paint = () => { root.style.backgroundImage = `url('${WALLS[wall()][1]}')`; const l = $('.f-lock'); if (l) l.style.backgroundImage = root.style.backgroundImage; };
    const parse = () => { const [id, sub] = location.hash.slice(1).split('/'); return Object.prototype.hasOwnProperty.call(APPS, id) && APPS[id].open ? [id, sub || ''] : ['', '']; };
    const go = hash => { if (hash) location.hash = hash; else { history.pushState(null, '', location.pathname + location.search); sync(); } };

    function sync() {
        const [id, sub] = parse(), key = id + '/' + sub;
        if (key === route) return;
        route = key;
        const old = app, same = old && old.id === id;
        if (old && old.clean) old.clean();
        if (!id) {
            app = null; homeEl.classList.remove('is-back'); homeEl.inert = false;
            if (old) {
                old.el.classList.add('is-closing'); old.el.inert = true; setTimeout(() => old.el.remove(), 210);
                const i = homeEl.querySelector(`[data-app="${old.id}"]`); if (i) i.focus({ preventScroll: true });
            }
            return;
        }
        const a = APPS[id]; let el = same ? old.el : null;
        if (!same) {
            if (old) old.el.remove();
            el = document.createElement('section'); el.className = 'f-app';
            el.innerHTML = '<div class="f-nav"><button class="f-back">Voltar</button><h1></h1></div><main class="f-main" tabindex="-1"></main><div class="f-homebar"><button class="f-homebtn" aria-label="Tela inicial"></button></div>';
            const i = homeEl.querySelector(`[data-app="${id}"] .f-tile`) || homeEl.querySelector(`[data-app="${a.folder}"] .f-tile`), s = $('.f-stage').getBoundingClientRect();
            if (i) { const r = i.getBoundingClientRect(); el.style.transformOrigin = `${r.left + r.width / 2 - s.left}px ${r.top + r.height / 2 - s.top}px`; }
            el.querySelector('.f-homebtn').onclick = () => go('');
            $('.f-stage').appendChild(el);
            homeEl.classList.add('is-back'); homeEl.inert = true;
        }
        const main = el.querySelector('.f-main'), back = el.querySelector('.f-back');
        el.querySelector('h1').textContent = (a.title && a.title(sub)) || a.name;
        const up = sub ? (a.up ? a.up(sub) : id) : a.folder || ''; back.hidden = !up; back.onclick = () => go(up);
        app = { id, el, clean: null };
        const fill = () => { if (app && app.el === el) { app.clean = a.open(main, sub) || null; main.scrollTop = 0; } };
        if (a.needsDom && document.readyState === 'loading') document.addEventListener('DOMContentLoaded', fill, { once: true }); else fill();
        F.opened(id);
        main.focus({ preventScroll: true });
    }

    function lock() {
        if ($('.f-lock')) return;
        const l = document.createElement('div'); l.className = 'f-lock';
        l.innerHTML = `<header><b class="f-clock"></b><span>${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long' })}</span></header>
            <div class="f-lockmid"><button class="f-notif"><img src="src/img/matheus-240.webp" alt=""><span><b>Matheus Teixeira</b>Oi! Pode perguntar o que quiser 👋</span></button></div>
            <footer><div class="f-slide"><span aria-hidden="true">deslize para abrir</span><button class="f-thumb" aria-label="Desbloquear">➜</button></div></footer>`;
        root.appendChild(l); $('.f-stage').inert = true; paint(); clock();
        const th = l.querySelector('.f-thumb'), label = l.querySelector('.f-slide span'); let x0 = null, x = 0;
        const max = () => th.parentNode.clientWidth - th.offsetWidth - 8;
        const move = v => { x = Math.max(0, Math.min(max(), v)); th.style.transform = `translateX(${x}px)`; label.style.opacity = 1 - x / max() * 1.6; };
        const open = hash => { F.sfx('abrir'); store(session, 'mt_fone_aberto', '1'); $('.f-stage').inert = false; l.classList.add('is-open'); l.inert = true; setTimeout(() => l.remove(), 310); if (hash) go(hash); };
        th.onpointerdown = e => { x0 = e.clientX; th.style.transition = 'none'; th.setPointerCapture(e.pointerId); };
        th.onpointermove = e => { if (x0 !== null) move(e.clientX - x0); };
        th.onpointerup = th.onpointercancel = () => { if (x0 === null) return; x0 = null; if (x > max() * .8) return open(); th.style.transition = 'transform .2s'; move(0); };
        th.onclick = e => { if (e.detail === 0) open(); }; /* teclado e leitor de tela */
        l.querySelector('.f-notif').onclick = () => open('mensagens/matheus');
    }
    const clock = () => { const t = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); root.querySelectorAll('.f-clock').forEach(c => { c.textContent = t; }); };

    /* chamado pelo index.html logo depois do <div id="fone"> */
    window.foneStart = function () {
        root = document.getElementById('fone');
        root.innerHTML = `<div class="f-status" role="button" tabindex="0" aria-label="Abrir a central"><span class="f-net"></span><time class="f-clock"></time><span class="f-bat" aria-hidden="true"></span></div>
            <div class="f-stage"><div class="f-home"><nav class="f-grid" aria-label="Aplicativos">${GRID.filter(k => APPS[k]).map(icon).join('')}</nav>
                <div class="f-dockwrap"><nav class="f-dock" aria-label="Principais">${DOCK.filter(k => APPS[k]).map(icon).join('')}</nav></div></div></div>`;
        homeEl = $('.f-home');
        homeEl.addEventListener('click', e => { const i = e.target.closest('[data-app]'); if (i && APPS[i.dataset.app].run) { e.preventDefault(); APPS[i.dataset.app].run(); } });
        paint(); clock(); setInterval(clock, 10000); F.initCentral(root);
        window.addEventListener('hashchange', sync); window.addEventListener('popstate', sync);
        /* link direto (#curriculo) pula a tela bloqueada */
        if (!parse()[0] && store(session, 'mt_fone_aberto') !== '1') lock();
        sync();
        F.start(root);
    };

    /* ── o que os outros arquivos do celular usam ── */
    const icon = id => { const a = APPS[id]; return `<a class="f-icon" data-app="${id}" ${a.href ? `href="${a.href}" ${ext}` : `href="#${id}"`}>${tile(a)}${a.name}</a>`; };
    const F = window.FONE = {
        iconOf: icon, lock, log: [], recent: [], initCentral() { }, central() { }, online: () => true, buzz() { }, vibra: () => false, vibraAsked: () => true, saver() { }, play() { }, full() { }, installed: () => true,
        setWall(k, name, src) { WALLS[k] = [name, src]; store(local, 'mt_fone_fundo', k); store(local, 'mt_fone_fundo_img', JSON.stringify([k, name, src])); paint(); },
        APPS, ICON, G, svg, esc, row, tile, pad, ext, go, session, local, store, EMAIL, LINKEDIN,
        win() { }, opened() { }, start() { }, sfx() { }, sound() { }, soundAsked: () => true,
        openable: () => Object.keys(APPS).filter(k => APPS[k].open),
        current: () => (app ? parse() : ['', '']),
        /* dá para interromper a pessoa agora? */
        free: () => !document.hidden && !$('.f-lock') && !$('.f-call') && !$('.f-central') && !$('.f-over') && F.online() && !$('.f-banner') && !(app && APPS[app.id].quiet) && store(local, 'mt_fone_quieto') !== '1',
        badge(id, n) {
            const i = homeEl.querySelector(`[data-app="${id}"]`); if (!i) return;
            let b = i.querySelector('.f-badge'); if (!n) { if (b) b.remove(); return; }
            if (!b) { b = document.createElement('span'); b.className = 'f-badge'; i.appendChild(b); }
            b.textContent = n; b.setAttribute('aria-label', n + (n === 1 ? ' novidade' : ' novidades'));
        }
    };
    ['mobile-sons', 'mobile-central', 'conversas', 'ligacoes', 'mobile-social', 'mobile-pou', 'mobile-jogos', 'mobile-apps'].forEach(f => document.write('<script src="src/' + f + '.js"><\/script>'));
})();
