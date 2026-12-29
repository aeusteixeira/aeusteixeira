/* ══════════════════════════════════════
    POCKET PC — versão de celular
    Carregado no <head>: decide antes de tudo se mostra o celular ou o desktop.
    No celular, app.js e apps.js nem são baixados (ver fim do index.html).
══════════════════════════════════════ */
(function () {
    const KEY = 'mt_force_desktop';
    const small = matchMedia('(max-width: 768px), (pointer: coarse) and (max-height: 500px)').matches;
    let forced = false;
    try { forced = sessionStorage.getItem(KEY) === '1'; } catch (e) { }
    window.MT_MOBILE = small && !forced;

    function setForced(on) {
        try { on ? sessionStorage.setItem(KEY, '1') : sessionStorage.removeItem(KEY); } catch (e) { }
        location.replace(location.pathname + location.search);
    }

    if (!window.MT_MOBILE) {
        if (forced) {
            /* desktop pedido no celular: abre em largura de computador e com botão de volta */
            document.querySelector('meta[name=viewport]').content = 'width=1100';
            document.addEventListener('DOMContentLoaded', () => {
                const b = document.createElement('button');
                b.id = 'pda-back'; b.textContent = 'Voltar pra versão celular';
                b.onclick = () => setForced(false);
                document.body.appendChild(b);
            });
        }
        return;
    }
    document.documentElement.classList.add('is-pda');

    const ico = f => `<img src="src/img/system/${f}" alt="">`;
    const ext = 'target="_blank" rel="noopener"';
    const row = (href, icon, title, sub, attrs) => `<a class="pda-row" href="${href}" ${attrs || ''}>${ico(icon)}<span><b>${title}</b><small>${sub}</small></span></a>`;
    const item = (title, sub, txt) => `<div class="pda-item"><b>${title}</b><small>${sub}</small>${txt ? `<p>${txt}</p>` : ''}</div>`;

    const SCREENS = {
        hoje: {
            title: 'Iniciar', icon: 'win-xp-logo.png', label: 'Hoje',
            html: () => `
                <div class="pda-date">${new Date().toLocaleDateString('pt-BR', { weekday: 'long', day: 'numeric', month: 'long', year: 'numeric' })}</div>
                <div class="pda-owner"><img src="src/img/matheus-240.webp" alt="Foto de Matheus Teixeira" width="84" height="84">
                    <div><h1>Matheus Teixeira</h1><p>Fundador &amp; CTO do Mestre Oficina<br>PHP e Laravel · São Paulo</p></div></div>
                ${row('#sobre', 'user-accounts.png', 'Sobre mim', 'Mais de 8 anos construindo sistemas')}
                ${row('#projetos', 'pasta-vazia.ico', 'Projetos', 'Mestre Oficina, Recepti, Orquestrador')}
                ${row('#curriculo', 'wordpad.webp', 'Currículo', 'Experiência, formação e certificações')}
                ${row('#contato', 'contact.png', 'Contato', 'E-mail, LinkedIn e GitHub')}`
        },
        sobre: {
            title: 'Sobre mim', icon: 'user-accounts.png',
            html: () => `
                <h2>Sobre mim</h2>
                <p class="pda-quote">Escrever código é a parte fácil. O difícil é entender o problema certo.</p>
                <p>Há mais de 8 anos trabalho com desenvolvimento de software, principalmente com PHP e Laravel: arquitetura, back-end, integrações, automações e infraestrutura.</p>
                <p>Já passei por ERP de construção civil, telefonia, transporte rodoviário integrado à ANTT, operações fiscais e financeiras e logística marítima internacional.</p>
                <p>Hoje sou fundador e CTO do Mestre Oficina e sigo com projetos e consultoria em tecnologia.</p>
                <h3>Onde posso ajudar</h3>
                <ul class="pda-tags">${['Back-end PHP e Laravel', 'APIs e integrações', 'Automações com n8n', 'IA em processos e produtos', 'Arquitetura e revisão técnica'].map(t => `<li>${t}</li>`).join('')}</ul>
                <h3>Stack do dia a dia</h3>
                <ul class="pda-tags">${['PHP', 'Laravel', 'Livewire', 'MySQL', 'Docker', 'Python', 'n8n', 'GitHub Actions'].map(t => `<li>${t}</li>`).join('')}</ul>
                <h3>Fora do trabalho</h3>
                <p>Mergulho, moto, cozinha, fotografia urbana e listas. Muitas listas.</p>`
        },
        projetos: {
            title: 'Projetos', icon: 'pasta-vazia.ico',
            html: () => `
                <h2>Projetos</h2>
                <div class="pda-item is-main"><b>Mestre Oficina</b><small>SaaS para oficinas automotivas · desde 10/2025</small>
                    <p>Fundei e desenvolvi do zero. Hoje cuido da visão técnica, da arquitetura e da operação.</p>
                    <ul><li>Ordens de serviço, clientes, veículos e estoque</li><li>Portal Meu Veículo, que liga a oficina ao cliente</li><li>Integrações com WhatsApp e serviços fiscais</li></ul>
                    <a class="pda-btn" href="https://mestreoficina.com.br" ${ext}>Conhecer o Mestre Oficina</a></div>
                ${item('Recepti', 'Bot para clínicas · PHP e Laravel', 'Assistente via WhatsApp para clínicas médicas: agendamento, lembrete de consulta e atendimento inicial.')}
                ${item('Orquestrador', 'BPO Innova · Laravel, MySQL e n8n', 'Centraliza e automatiza processos fiscais e contábeis, com filas, logs e alertas.')}
                ${item('Targon', 'BPO Innova · PHP e Laravel', 'Gestão interna de clientes, contratos, SLAs e demandas, integrada ao Orquestrador.')}`
        },
        curriculo: {
            title: 'Currículo', icon: 'wordpad.webp',
            html: () => `
                <h2>Currículo</h2>
                <h3>Experiência</h3>
                ${item('Fundador &amp; CTO', 'Mestre Oficina · 10/2025 – atual', 'Visão técnica, arquitetura, desenvolvimento, integrações, automações e infraestrutura da plataforma.')}
                ${item('Desenvolvedor PHP Pleno', 'MUPER · 08/2024 – 10/2025', 'APIs REST, automações com n8n, integração de IA, mentoria e revisão de código.')}
                ${item('Desenvolvedor PHP Pleno', 'Agilizza · 06/2023 – 08/2024', 'Plataforma principal construída do zero: arquitetura, banco de dados e microsserviços.')}
                ${item('Professor temporário', 'Senac RJ · 11/2023 – 02/2024', 'Aulas de lógica de programação, PHP e MySQL.')}
                ${item('Desenvolvedor PHP Júnior e Pleno', 'BPO Innova Brasil · 10/2020 – 03/2024', 'Refatoração do sistema financeiro central, Orquestrador, CI/CD e apoio à ISO 27001.')}
                ${item('Desenvolvedor PHP Júnior', 'CEBRAT Educação · 05/2019 – 07/2020', 'Plataforma de qualidade de leads, site institucional e servidores.')}
                ${item('Estagiário de Desenvolvimento e Suporte', 'SC Brasil · 10/2017 – 10/2018', 'Sistemas internos com PHP e Laravel e suporte técnico.')}
                <h3>Formação</h3>
                ${item('Arquitetura e Projetos de Cloud Computing', 'Gran Faculdade · 2024')}
                ${item('Análise e Desenvolvimento de Sistemas', 'Estácio · 2020 – 2023')}
                ${item('Técnico em Informática', 'Senac RJ · 2017 – 2018')}
                ${item('Técnico em Manutenção e Suporte em Informática', 'SENAI Vicente de Carvalho · 2017')}
                <h3>Certificações</h3>
                <p>Introduction to Cybersecurity<br>Scrum Fundamentals Certified</p>
                <a class="pda-btn" href="https://linkedin.com/in/aeusteixeira" ${ext}>Ver no LinkedIn</a>`
        },
        contato: {
            title: 'Contato', icon: 'contact.png',
            html: () => `
                <h2>Contato</h2>
                <p>Tem um projeto, uma vaga ou um sistema dando trabalho? Me conta.</p>
                <div class="pda-list">
                    ${row('mailto:contato.matheusteixeira@gmail.com', 'contact.png', 'E-mail', 'contato.matheusteixeira@gmail.com')}
                    ${row('https://linkedin.com/in/aeusteixeira', 'user-accounts.png', 'LinkedIn', 'linkedin.com/in/aeusteixeira', ext)}
                    ${row('https://github.com/aeusteixeira', 'file-bat.ico', 'GitHub', 'github.com/aeusteixeira', ext)}
                </div>
                ${navigator.share ? '<button class="pda-btn" data-act="share">Compartilhar este site</button>' : ''}`
        }
    };
    const current = () => { const k = location.hash.slice(1); return Object.prototype.hasOwnProperty.call(SCREENS, k) ? k : 'hoje'; };

    /* chamado pelo index.html logo depois do <div id="pda"> */
    window.pdaStart = function () {
        const root = document.getElementById('pda');
        root.innerHTML = `
            <header class="pda-top">
                <button class="pda-start" data-act="menu" aria-expanded="false" aria-controls="pda-menu" aria-label="Abrir menu Iniciar">${ico('win-xp-logo.png')}<span></span></button>
                <div class="pda-tray"><div class="pda-signal" aria-hidden="true"><i></i><i></i><i></i><i></i></div><time></time></div>
            </header>
            <div class="pda-shade" data-act="close" hidden></div>
            <nav class="pda-menu" id="pda-menu" aria-label="Menu Iniciar" hidden>
                ${Object.keys(SCREENS).map(k => `<a href="#${k}">${ico(SCREENS[k].icon)}${SCREENS[k].label || SCREENS[k].title}</a>`).join('')}
                <hr><button data-act="desktop">${ico('meu-computador.webp')}Abrir o Windows XP completo</button>
            </nav>
            <main class="pda-view" tabindex="-1"></main>
            <footer class="pda-soft"></footer>`;
        const $ = s => root.querySelector(s);
        const menu = open => {
            $('.pda-menu').hidden = $('.pda-shade').hidden = !open;
            $('.pda-start').setAttribute('aria-expanded', open);
        };
        const render = focus => {
            const k = current(), s = SCREENS[k], home = k === 'hoje', v = $('.pda-view');
            menu(false);
            $('.pda-start span').textContent = s.title;
            v.className = 'pda-view' + (home ? ' is-hoje' : '');
            v.innerHTML = `<div class="pda-in">${s.html()}</div>`;
            v.scrollTop = 0;
            root.querySelectorAll('.pda-menu a').forEach(a => a.getAttribute('href') === '#' + k ? a.setAttribute('aria-current', 'page') : a.removeAttribute('aria-current'));
            $('.pda-soft').innerHTML = (home ? '<a href="#projetos">Projetos</a>' : '<a href="#hoje">Início</a>')
                + (k === 'contato' ? '<a href="mailto:contato.matheusteixeira@gmail.com">Enviar e-mail</a>' : '<a href="#contato">Contato</a>');
            if (focus) v.focus({ preventScroll: true });
        };
        const clock = () => { $('time').textContent = new Date().toLocaleTimeString('pt-BR', { hour: '2-digit', minute: '2-digit' }); };

        root.addEventListener('click', e => {
            const el = e.target.closest('[data-act]');
            if (!el) { if (e.target.closest('.pda-menu a')) menu(false); return; }
            const act = el.dataset.act;
            if (act === 'menu') menu($('.pda-menu').hidden);
            else if (act === 'close') menu(false);
            else if (act === 'desktop') setForced(true);
            else if (act === 'share') navigator.share({ title: 'Matheus Teixeira', url: 'https://matheusteixeira.com.br/' }).catch(() => { });
        });
        document.addEventListener('keydown', e => { if (e.key === 'Escape') menu(false); });
        window.addEventListener('hashchange', () => render(true));
        clock(); setInterval(clock, 10000);
        render(false);
    };
})();
