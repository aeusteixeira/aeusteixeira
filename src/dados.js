/* ══════════════════════════════════════
    DADOS — textos e listas usados pelo desktop (app.js) e pelos apps do celular
    Carregado antes do app.js; no celular, só quando um app precisa.
══════════════════════════════════════ */

/* ── música ── */
/* ── Música: discos com vídeos dos canais oficiais (YouTube). Faixa: [título, id do vídeo, segundos, artista se for outro] ── */
const DISCOS = [
    { id: 'moptop', nome: 'Moptop', artista: 'Moptop', ano: 2006, capa: 'https://i.ytimg.com/vi/C6hoND0RUaQ/mqdefault.jpg', faixas: [
        ["Uma Chance", "C6hoND0RUaQ", 240],
        ["Paris", "RhXKOJhe7NI", 228],
        ["O Rock Acabou", "ECCJqVtWGNc", 215],
        ["Ninguém Pra Te Esquecer", "wNIToAzSrnM", 214],
        ["Bem Melhor", "HYwR-3HQliM", 179],
        ["Moonrock", "-Oaizk6jFAk", 235],
        ["Sempre Igual", "edQ3XUrVLmc", 171],
        ["Tão Certo", "4C1vhA3QgSM", 225],
        ["Melhor Nem Vir", "Wy8If3cSe9A", 188],
        ["Lugar Qualquer", "vW_JnbB7xqY", 223],
        ["Seja Até O Fim", "TmSq0IPBZ6M", 213],
        ["Leve Demais", "Ynst7bJBKQU", 209]
    ] },
    { id: 'comportar', nome: 'Como Se Comportar', artista: 'Moptop', ano: 2008, capa: 'https://i.ytimg.com/vi/Byrwx0l2Etc/mqdefault.jpg', faixas: [
        ["Aonde Quer Chegar?", "u4ZSCx1fM8M", 170],
        ["Contramão", "Byrwx0l2Etc", 239],
        ["Como Se Comportar", "kTvk1xTv3e0", 192],
        ["Desapego", "63AJEizb4a0", 245],
        ["Eu Avisei", "LHqhpCdkgCA", 203],
        ["Bom Par", "3cB0JO5Q7dM", 210],
        ["Malcuidado", "nbMOT4Ud2l8", 197],
        ["Beijo De Filme", "9d4-FfW7KPA", 253],
        ["Adeus", "TykcsXiguHA", 218],
        ["2046", "LRsjtLZF0t8", 197],
        ["História Pra Contar", "oiHDVp6u2B8", 190],
        ["Bonanza", "br9ZjnWneQE", 256]
    ] },
    { id: 'longday', nome: 'Long Day', artista: 'Moptop', ano: 2025, capa: 'https://i.ytimg.com/vi/bFyTahURtpY/mqdefault.jpg', faixas: [
        ["Last Time", "hkstpGOQGhw", 245],
        ["Ghosts", "5ZoBAUKWRAU", 247],
        ["Long Day", "bFyTahURtpY", 169],
        ["On Your Side", "SBTS0qRh_Eo", 204],
        ["Fear", "EH8PW3oN608", 312],
        ["Falling", "f86vzU0ylJY", 219],
        ["Running", "ZEzNVIeFWM0", 243],
        ["Tightrope", "NJEY061-lkY", 275],
        ["Glow", "ta4oHJj2lV4", 265],
        ["One in a Million", "ExjQW0--JrE", 299]
    ] },
    { id: 'onedirection', nome: 'One Direction', artista: 'One Direction', ano: '2011 a 2015', capa: 'https://i.ytimg.com/vi/QJO3ROT-A4E/mqdefault.jpg', faixas: [
        ["What Makes You Beautiful", "QJO3ROT-A4E", 207],
        ["One Thing", "Y1xs_xPb46M", 198],
        ["Live While We're Young", "AbPED9bisSc", 198],
        ["Little Things", "xGPeNN9S0Fg", 218],
        ["Kiss You", "T4cdfRohhcg", 190],
        ["Best Song Ever", "o_v9MY_FMcw", 373],
        ["Story of My Life", "W-TE_Ys4iwM", 248],
        ["Midnight Memories", "bkx9kCdaaMg", 201],
        ["You & I", "_kqQDCxRCzM", 245],
        ["Steal My Girl", "UpsKGvPjAgw", 319],
        ["Night Changes", "syFZfO_wfMQ", 241],
        ["Drag Me Down", "Jwgf3wmiA04", 192],
        ["Perfect", "Ho32Oh6b4jc", 229],
        ["History", "yjmp8CoZBIo", 196]
    ] },
    { id: 'epoca', nome: 'Da época', artista: 'Vários', ano: '2008 a 2014', capa: 'https://i.ytimg.com/vi/fWNaR-rxAic/mqdefault.jpg', faixas: [
        ["Baby", "kffacxfA7G4", 220, "Justin Bieber"],
        ["S.O.S.", "EbBGkqll8lI", 155, "Jonas Brothers"],
        ["Give Your Heart a Break", "1zfzka5VwRc", 216, "Demi Lovato"],
        ["Glad You Came", "2ggzxInyzVE", 203, "The Wanted"],
        ["Wings", "cOQDsmEqVt8", 220, "Little Mix"],
        ["She Looks So Perfect", "X2BYmmTI04I", 219, "5 Seconds of Summer"],
        ["Call Me Maybe", "fWNaR-rxAic", 200, "Carly Rae Jepsen"],
        ["Boyfriend", "jUOdO5dqPeU", 222, "Big Time Rush"],
        ["Love You Like a Love Song", "EgT_us6AsDg", 221, "Selena Gomez"],
        ["Party in the U.S.A.", "M11SvDtPBhA", 208, "Miley Cyrus"],
        ["Recomeçar", "8C5NTA7Y6tg", 203, "Restart"],
        ["Garota Radical", "SjU4u6C-eaA", 191, "Cine"]
    ] }
];
const wmpTracks = DISCOS.flatMap(a => a.faixas.map(f => ({ title: f[0], yt: f[1], secs: f[2], artist: f[3] || a.artista, album: a })));

/* ── processos ── */
const tmProcesses = [
    { name: 'System Idle Process', pid: 0,    cpu: 0,  mem: 16,    desc: 'Processo Ocioso do Sistema' },
    { name: 'System',              pid: 4,    cpu: 0,  mem: 228,   desc: 'Sistema' },
    { name: 'explorer.exe',        pid: 1492, cpu: 1,  mem: 18432, desc: 'Windows Explorer' },
    { name: 'php.exe',             pid: 2048, cpu: 12, mem: 32768, desc: 'PHP 8.3 CLI' },
    { name: 'laravel.exe',         pid: 2196, cpu: 8,  mem: 65536, desc: 'Laravel Development Server' },
    { name: 'mysql.exe',           pid: 2312, cpu: 2,  mem: 81920, desc: 'MySQL 8.2 Server' },
    { name: 'redis-server.exe',    pid: 2400, cpu: 0,  mem: 8192,  desc: 'Redis Cache Server' },
    { name: 'docker.exe',          pid: 2588, cpu: 5,  mem: 204800,desc: 'Docker Desktop' },
    { name: 'node.exe',            pid: 2744, cpu: 3,  mem: 45056, desc: 'Node.js Runtime' },
    { name: 'n8n.exe',             pid: 2900, cpu: 1,  mem: 57344, desc: 'n8n Automation Server' },
    { name: 'chrome.exe',          pid: 3012, cpu: 15, mem: 307200,desc: 'Google Chrome' },
    { name: 'vscode.exe',          pid: 3200, cpu: 4,  mem: 245760,desc: 'Visual Studio Code' },
    { name: 'spotify.exe',         pid: 3388, cpu: 2,  mem: 122880,desc: 'Spotify Music Player' },
    { name: 'winamp.exe',          pid: 3512, cpu: 1,  mem: 12288, desc: 'Winamp Media Player' },
    { name: 'msn.exe',             pid: 3640, cpu: 0,  mem: 20480, desc: 'Windows Live Messenger' },
    { name: 'notepad.exe',         pid: 3760, cpu: 0,  mem: 4096,  desc: 'Bloco de Notas' },
    { name: 'taskmgr.exe',         pid: 3888, cpu: 2,  mem: 8192,  desc: 'Gerenciador de Tarefas' },
    { name: 'stress.exe',          pid: 4096, cpu: 99, mem: 1024,  desc: '⚠ MATHEUS_TRABALHO_SEMANA.exe' },
];

/* ── prompt de comando ── */
const cmdFs = {
    'C:\\Users\\Matheus': ['Desktop', 'Documents', 'Downloads', 'Projetos', 'Music', 'Pictures', '.bashrc'],
    'C:\\Users\\Matheus\\Projetos': ['recepti', 'mestre-oficina', 'ixani', 'site-pessoal-xp', 'n8n-flows', 'README.md', 'docker-compose.yml'],
    'C:\\Users\\Matheus\\Desktop': ['Curriculo.rtf', 'Notepad.exe', 'TODO_vida_2025.txt'],
    'C:\\Users\\Matheus\\Downloads': ['winamp_5.66_final_build.exe','cs_1.6_maps_dust2_pack.zip','php_manual_completo_pt-BR.pdf','utorrent_2.2.1.exe','limewire_pro_GRATIS.exe','docker_desktop_installer.exe'],
};
const _cmdExtras = {
    'about': `
    Matheus Teixeira dos Santos, 27 anos
    Natural de Nova Iguaçu/RJ | Mora em São Paulo/SP
    Desenvolvedor & Consultor PHP · Laravel

    Comecei a programar aos 12 anos, inspirado pelo iCarly.
    Minha mãe me deu um livro de PHP e MySQL e eu criei
    meu primeiro blog nesse Windows XP.

    Hoje sou fundador e CTO do Mestre Oficina (SaaS) e atuo como
    consultor independente, trabalhando com Laravel, Docker,
    Python, n8n e integrações com IA.
`,
    'skills': `
    ═══════════════════════════════════════
    HABILIDADES TÉCNICAS
    ═══════════════════════════════════════
    Backend:    PHP, Laravel, NodeJS, Python
    Frontend:   React, Vue, Next, Livewire
    Banco:      MySQL, Postgres, MongoDB, SQL Server
    DevOps:     Docker, GitHub Actions, Ubuntu Server
    Cloud:      AWS (em estudo), Kubernetes (em estudo)
    Automação:  n8n, webhooks, filas/jobs
    Conceitos:  SOLID, Clean Code, REST, CI/CD
    Normas:     LGPD, ISO 27001
`,
    'projects': `
    ═══════════════════════════════════════
    PROJETOS
    ═══════════════════════════════════════
    [1] Mestre Oficina (SaaS)
        Plataforma de gestão para oficinas mecânicas.
        Laravel + MySQL + APIs WhatsApp + NF-e (945 municípios)
        → mestreoficina.com.br

    [2] Orquestrador (BPO Innova → Agilizza)
        Plataforma de automação com robôs fiscais/contábeis.
        Economizou milhares de horas de trabalho manual.

    [3] Targon (BPO Innova)
        Sistema de controle financeiro e gestão de horas.
        Trouxe transparência e eficiência para a operação.

    [4] Este site (Windows XP Portfolio)
        Simulação completa do Windows XP em HTML/CSS/JS.
        Um único arquivo. Nostalgia pura.
`,
    'history': `
    ═══════════════════════════════════════
    TRAJETÓRIA PROFISSIONAL
    ═══════════════════════════════════════
    2017-18  SC Brasil — Estagiário de Dev e Suporte
    2019-20  CEBRAT Educação — Dev PHP Júnior
    2020-24  BPO Innova Brasil — Dev PHP Júnior → Pleno
    2023-24  SENAC Rio — Professor temporário
    2023-24  Agilizza — Dev PHP Pleno
    2024-25  MUPER — Dev PHP Pleno
    2025+    Consultoria independente — PHP · Laravel
    2025+    Mestre Oficina — Fundador & CTO

    Formação:
    • ADS — Estácio (2020-2023)
    • Pós-grad Cloud Computing — Gran (2024)
`,
    'contact': `
    ═══════════════════════════════════════
    CONTATO
    ═══════════════════════════════════════
    Email:    contato.matheusteixeira@gmail.com
    Site:     matheusteixeira.com.br
    LinkedIn: linkedin.com/in/aeusteixeira
`,
    'limewire': `
    Iniciando LimeWire 4.18.8...
    Conectando à rede Gnutella...
    Conectado! 47 fontes encontradas.
`,
    'defrag': `
    Iniciando Desfragmentador de Disco...
`,
    'bsod': `
    *** AVISO: executando diagnóstico do sistema...
    *** ERRO CRITICO DETECTADO
`,
};
const cmdHandlers = {
    'cls': () => { document.getElementById('cmd-output').innerHTML = ''; return null; },
    'help': () => `
<span style="color:#fff">Comandos disponíveis:</span>
  cls              Limpa a tela
  dir              Lista arquivos e pastas
  cd [pasta]       Muda de diretório
  php -v           Versão do PHP
  composer         Info do Composer
  git log          Últimos commits
  git status       Status do repositório
  ping [host]      Envia pacotes ICMP
  ipconfig         Configuração de rede
  whoami           Usuário atual
  ver              Versão do Windows
  tasklist         Lista processos
  neofetch         Info do sistema (estilo)
  matrix           Ativa o modo matrix
  npm install      Instala dependências
  npm run dev      Inicia servidor de dev
  docker ps        Lista containers
  laravel          Info do framework
  artisan          Comandos do Artisan
  sudo             Você sabe por que não.
  shutdown         Desliga o computador
  about            Sobre o Matheus
  skills           Skills e tecnologias
  projects         Projetos principais
  history          Histórico profissional
  contact          Informações de contato
  limewire         Abre o LimeWire
  defrag           Abre o Desfragmentador
  bsod             ??? (use com cautela)
  exit             Fecha o prompt
`,
    'whoami': () => '<span style="color:#fff">matheus-xp\\Matheus</span>',
    'ver': () => `
<span style="color:#fff">Microsoft Windows XP [Versão 5.1.2600]
(C) Copyright 1985-2001 Microsoft Corp.
matheusteixeira.com.br Edition — Build 9.0.1</span>`,
    'php -v': () => `<span style="color:#fff">PHP 8.3.2 (cli) (built: Feb  1 2025 10:42:33)
Copyright (c) The PHP Group
Zend Engine v4.3.2, Copyright (c) Zend Technologies
    with Zend OPcache v8.3.2</span>`,
    'composer': () => `<span style="color:#fff">   ______
  / ____/___  ____ ___  ____  ____  ________  _____
 / /   / __ \\/ __ \`__ \\/ __ \\/ __ \\/ ___/ _ \\/ ___/
/ /___/ /_/ / / / / / / /_/ / /_/ (__  )  __/ /
\\____/\\____/_/ /_/ /_/ .___/\\____/____/\\___/_/
                    /_/
Composer version 2.7.1  2024-02-09</span>`,
    'git status': () => `<span style="color:#fff">No ramo main
Seu ramo está à frente de 'origin/main' por 3 commits.
  (use "git push" para publicar seus commits locais)

Mudanças para commit:
  (use "git restore --staged ..." para desmarcar)

<span style="color:#0f0">        modificado:   index.html
        modificado:   src/app.js
        modificado:   src/app.css</span>

Arquivos não rastreados:
<span style="color:#f00">        .env (NÃO COMMITAR!!!)</span>
nada para fazer o commit mas existem arquivos não rastreados</span>`,
    'git log': () => `<span style="color:#ff8c00">commit a4f8b2c (HEAD -> main)</span>
<span style="color:#fff">Author: Matheus Teixeira &lt;contato@matheusteixeira.com.br&gt;
Date:   Fri Feb 27 02:14:33 2025

    feat: adicionar Meus Documentos com carta pro Edmundo

<span style="color:#ff8c00">commit 7e3d91a</span>
Author: Matheus Teixeira &lt;contato@matheusteixeira.com.br&gt;
Date:   Thu Feb 26 23:45:12 2025

    fix: corrigir deploy que quebrou em produção na sexta às 22h

<span style="color:#ff8c00">commit 3c2a887</span>
Author: Matheus Teixeira &lt;contato@matheusteixeira.com.br&gt;
Date:   Wed Feb 25 01:30:55 2025

    refactor: renomear variável (terceira vez nessa semana)</span>`,
    'ipconfig': () => `<span style="color:#fff">Configuração de IP do Windows

Adaptador Ethernet Conexão Local:
   Sufixo DNS específico de conexão. : local
   Endereço IPv4. . . . . . . . . . . : 192.168.1.100
   Máscara de sub-rede . . . . . . . . : 255.255.255.0
   Gateway padrão. . . . . . . . . . . : 192.168.1.1

Endereço IPv4 Externo: <span style="color:#0ff">201.xxx.xxx.xxx</span>
DNS: 8.8.8.8 (Google)</span>`,
    'tasklist': () => {
        let out = '<span style="color:#fff">Nome da Imagem      PID  Sessão    Mem\n' + '─'.repeat(50) + '\n';
        tmProcesses.slice(0, 10).forEach(p => {
            out += `${p.name.padEnd(20)}${String(p.pid).padEnd(6)}Console   ${(p.mem/1024).toFixed(0)} K\n`;
        });
        return out + '</span>';
    },
    'bsod': () => { setTimeout(triggerBSOD, 300); return '<span style="color:#f00">Iniciando diagnóstico crítico do sistema...</span>'; },
    'exit': () => { setTimeout(() => closeWin('win-cmd'), 300); return '<span style="color:#888">Saindo...</span>'; },
    'shutdown': () => { setTimeout(doShutdown, 1000); return '<span style="color:#fff">Desligando o sistema...</span>'; },
};
Object.assign(cmdHandlers, {
    'matrix': () => {
        const chars = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789@#$%&*<>[]{}';
        let rows = '';
        for (let i = 0; i < 8; i++) {
            let line = '';
            for (let j = 0; j < 55; j++) line += chars[Math.floor(Math.random() * chars.length)];
            rows += '<div class="cmd-matrix">' + line + '</div>';
        }
        return rows + '<span style="color:#0f0">Matrix mode: <span style="color:#ff0">ATIVADO</span>  — siga o coelho branco.</span>';
    },
    'neofetch': () => `<div class="cmd-neo-logo">
██╗    ██╗██╗███╗   ██╗██████╗  ██████╗ ██╗    ██╗███████╗
██║    ██║██║████╗  ██║██╔══██╗██╔═══██╗██║    ██║██╔════╝
██║ █╗ ██║██║██╔██╗ ██║██║  ██║██║   ██║██║ █╗ ██║███████╗
██║███╗██║██║██║╚██╗██║██║  ██║██║   ██║██║███╗██║╚════██║
╚███╔███╔╝██║██║ ╚████║██████╔╝╚██████╔╝╚███╔███╔╝███████║
 ╚══╝╚══╝ ╚═╝╚═╝  ╚═══╝╚═════╝  ╚═════╝  ╚══╝╚══╝ ╚══════╝</div>
<div class="cmd-neo-box">
<span class="cmd-highlight">matheus@xp-portfolio</span>
───────────────────────────
<span class="cmd-cyan">OS</span>: Windows XP Professional SP3 (matheusteixeira.com.br Edition)
<span class="cmd-cyan">Host</span>: Dell Inspiron 6400 — "A máquina que não mente"
<span class="cmd-cyan">Kernel</span>: NT 5.1.2600 build 9.0.1
<span class="cmd-cyan">Shell</span>: cmd.exe 6.1 (modo dev)
<span class="cmd-cyan">Resolution</span>: 800×600 (otimizado para IE 6)
<span class="cmd-cyan">CPU</span>: Intel Core i9-13900K @ 5.8GHz (8 núcleos PHP-only)
<span class="cmd-cyan">RAM</span>: 64GB DDR5 (48GB usados pelo Chrome)
<span class="cmd-cyan">Disk</span>: NVMe 2TB / 1.8TB usado (por node_modules)
<span class="cmd-cyan">Stack</span>: PHP · Laravel · MySQL · Docker · n8n · AWS · Redis
<span class="cmd-cyan">Uptime</span>: 8 anos, 3 meses, 12 dias sem mudar de stack
<span class="cmd-cyan">Packages</span>: 847 (composer) + 9,412 (node_modules, não pergunte)
<span class="cmd-cyan">GitHub</span>: github.com/aeusteixeira
<span class="cmd-cyan">Coffee</span>: ████████████████████ 100%
</div>`,
    'npm install': () => {
        return `<span style="color:#fff">
npm warn deprecated inflight@1.0.6: módulo legado desde 2013
npm warn deprecated glob@7.2.3: use glob@10 ou superior
npm warn deprecated rimraf@2.7.1: por favor atualize para v4

added 9412 packages, and audited 9413 packages in 47s

342 packages are looking for funding
  run \`npm fund\` for details

<span style="color:#f00">73 vulnerabilities</span> (12 moderate, 41 high, 20 critical)

To address all issues (including breaking changes), run:
  npm audit fix --force

Run \`npm audit\` for details.
<span style="color:#0f0">✓ node_modules instalado com sucesso! Boa sorte.</span></span>`;
    },
    'npm run dev': () => `<span style="color:#fff">
&gt; project@0.0.1 dev
&gt; vite

<span style="color:#0f0">  VITE v5.1.0  ready in 312 ms

  ➜  Local:   http://localhost:5173/
  ➜  Network: http://192.168.1.100:5173/
  ➜  press h + enter to show help</span>
<span style="color:#888">(servidor de desenvolvimento ativo — ctrl+c para encerrar)</span></span>`,
    'docker ps': () => `<span style="color:#fff">CONTAINER ID   IMAGE              COMMAND              STATUS          PORTS
a1b2c3d4e5f6   php:8.3-fpm        "docker-php-entryp…" Up 3 hours      9000/tcp
b2c3d4e5f6a1   mysql:8.0          "docker-entrypoint…" Up 3 hours      0.0.0.0:3306->3306/tcp
c3d4e5f6a1b2   redis:7-alpine     "docker-entrypoint…" Up 3 hours      0.0.0.0:6379->6379/tcp
d4e5f6a1b2c3   nginx:alpine       "/docker-entrypoint" Up 3 hours      0.0.0.0:80->80/tcp
e5f6a1b2c3d4   n8n:latest         "tini -- /docker-e…" Up 2 hours      0.0.0.0:5678->5678/tcp</span>`,
    'laravel': () => `<span style="color:#f00">
    <span style="color:#fff">   _                               _
  | |                             | |
  | |     __ _ _ __ __ ___   _____| |
  | |    / _\` | '__/ _\` \\ \\ / / _ \\ |
  | |___| (_| | | | (_| |\\ V /  __/ |
  |______\\__,_|_|  \\__,_| \\_/ \\___|_|

  Laravel Framework 11.x.x
  Bem-vindo ao framework PHP mais elegante do planeta.</span>`,
    'artisan': () => `<span style="color:#fff">Laravel Framework 11.28.1

Usage:
  command [options] [arguments]

Options:
  -h, --help            Mostra esta mensagem de ajuda
  -V, --version         Exibe a versão da aplicação

Available commands:
 <span style="color:#0ff">make:controller</span>    Cria um novo controller
 <span style="color:#0ff">make:model</span>         Cria um novo Eloquent model
 <span style="color:#0ff">migrate</span>            Executa as migrations
 <span style="color:#0ff">queue:work</span>         Inicia o processamento de fila
 <span style="color:#0ff">route:list</span>         Lista todas as rotas registradas
 <span style="color:#0ff">tinker</span>             Interage com a aplicação</span>`,
    'sudo': () => `<span style="color:#f00">sudo: este incidente será reportado ao Sr. Gates.</span>`,
    'rm -rf /': () => `<span style="color:#f00">Permission denied. Nice try.</span>`,
    'sl': () => `<span style="color:#ff0">🚂💨  choo choo — use ls, não sl.</span>`,
    'ls': () => `<span style="color:#fff">Use <span style="color:#0ff">dir</span> — você está no Windows.</span>`,
});
Object.assign(cmdHandlers, {
    'about': () => `<span style="color:#0ff;white-space:pre">${_cmdExtras.about}</span>`,
    'skills': () => `<span style="color:#0ff;white-space:pre">${_cmdExtras.skills}</span>`,
    'projects': () => `<span style="color:#0ff;white-space:pre">${_cmdExtras.projects}</span>`,
    'history': () => `<span style="color:#0ff;white-space:pre">${_cmdExtras.history}</span>`,
    'contact': () => `<span style="color:#0ff;white-space:pre">${_cmdExtras.contact}</span>`,
    'limewire': () => { openWindow('win-limewire'); return `<span style="color:#0f0;white-space:pre">${_cmdExtras.limewire}</span>`; },
    'defrag': () => { openWindow('win-defrag'); _drawDefrag('defrag-canvas', true); return `<span style="color:#0f0;white-space:pre">${_cmdExtras.defrag}</span>`; },
    'bsod': () => { setTimeout(triggerBSOD, 500); return `<span style="color:#f00;white-space:pre">${_cmdExtras.bsod}</span>`; },
    'pinball': () => { openWindow('win-pinball'); return '<span style="color:#0f0">Iniciando 3D Pinball — Space Cadet...</span>'; },
    'matrix': () => { startMatrix(); return '<span style="color:#0f0">Wake up, Neo...</span>'; },
});

/* ── Baixaki ── */
const bkSoftware = [
    { id:'vlc',      cat:'multimidia', name:'VLC Media Player',         ver:'1.0.5',  size:'17,3 MB',  lic:'Freeware', dl:'2.847.923', rating:5, ico:'🎬', desc:'O player de vídeo mais completo do mundo. Reproduz AVI, MKV, MP4 e qualquer formato sem precisar de codec extra.' },
    { id:'ccleaner', cat:'sistema',    name:'CCleaner',                  ver:'2.35',   size:'3,1 MB',   lic:'Freeware', dl:'3.421.887', rating:5, ico:'🧹', desc:'Limpe seu PC, corrija o registro e deixe o Windows voando. O favorito dos técnicos de informática do Brasil!' },
    { id:'utorrent', cat:'internet',   name:'uTorrent',                  ver:'1.8.3',  size:'218 KB',   lic:'Freeware', dl:'4.892.341', rating:5, ico:'⬇️', desc:'O cliente BitTorrent mais leve e rápido do planeta. Baixe torrents a velocidade máxima com consumo mínimo de memória.' },
    { id:'firefox',  cat:'internet',   name:'Mozilla Firefox',           ver:'3.6',    size:'7,7 MB',   lic:'Freeware', dl:'5.234.789', rating:5, ico:'🦊', desc:'O navegador mais seguro e personalizável. Esqueça o Internet Explorer e navegue sem medo com o Firefox!' },
    { id:'avast',    cat:'seguranca',  name:'Avast! Antivírus Home',     ver:'5.0',    size:'52,4 MB',  lic:'Freeware', dl:'1.987.654', rating:4, ico:'🛡️', desc:'Proteção completa e 100% gratuita contra vírus, spyware, rootkits e outras ameaças. Atualizações automáticas diárias.' },
    { id:'winrar',   cat:'utilitarios',name:'WinRAR',                    ver:'3.90',   size:'1,4 MB',   lic:'Trial',    dl:'6.789.012', rating:5, ico:'📦', desc:'O compactador mais popular do mundo. Crie e extraia arquivos RAR, ZIP, 7Z e mais de 20 outros formatos.' },
    { id:'msn',      cat:'internet',   name:'MSN Messenger',             ver:'8.5',    size:'14,2 MB',  lic:'Freeware', dl:'8.901.234', rating:4, ico:'🦋', desc:'Converse com amigos em tempo real. O mensageiro mais usado no Brasil com texto, voz, vídeo e transferência de arquivos.' },
    { id:'daemon',   cat:'sistema',    name:'Daemon Tools Lite',         ver:'4.35',   size:'2,9 MB',   lic:'Freeware', dl:'1.456.789', rating:4, ico:'💿', desc:'Monte imagens ISO e emule unidades de CD/DVD sem precisar de disco físico. Ideal para jogos e programas.' },
    { id:'winamp',   cat:'multimidia', name:'Winamp',                    ver:'5.58',   size:'8,5 MB',   lic:'Freeware', dl:'7.890.123', rating:5, ico:'🎵', desc:'O player de música que revolucionou o mundo digital. Skins, plugins, rádio online e suporte a todos os formatos de áudio.' },
    { id:'7zip',     cat:'utilitarios',name:'7-Zip',                     ver:'9.20',   size:'1,1 MB',   lic:'Freeware', dl:'2.123.456', rating:5, ico:'🗜️', desc:'Compactador open source gratuito com suporte a 7z, ZIP, RAR, TAR, GZIP e mais de 30 formatos. Taxa de compressão imbatível.' },
    { id:'skype',    cat:'internet',   name:'Skype',                     ver:'4.2',    size:'21,6 MB',  lic:'Freeware', dl:'3.234.567', rating:5, ico:'📞', desc:'Ligue grátis para qualquer PC no mundo. Videoconferência HD, chat, envio de arquivos e chamadas para telefone fixo.' },
    { id:'adobe',    cat:'utilitarios',name:'Adobe Reader',               ver:'9.3',    size:'33,8 MB',  lic:'Freeware', dl:'4.567.890', rating:3, ico:'📄', desc:'Visualize, imprima e comente documentos PDF com o leitor oficial da Adobe. Compatível com todos os PDFs.' },
    { id:'nero',     cat:'multimidia', name:'Nero 9 Free',               ver:'9.4.26', size:'504 MB',   lic:'Freeware', dl:'987.654',   rating:4, ico:'🔴', desc:'Suite de gravação de CDs e DVDs da Nero. Grave backups, crie DVDs de vídeo e muito mais com a versão gratuita.' },
    { id:'chrome',   cat:'internet',   name:'Google Chrome',             ver:'4.0',    size:'7,2 MB',   lic:'Freeware', dl:'1.234.567', rating:4, ico:'🟢', desc:'O novo navegador do Google. Incrivelmente rápido, simples e seguro. Já disponível em português do Brasil!' },
    { id:'npp',      cat:'utilitarios',name:'Notepad++',                 ver:'5.6.8',  size:'3,4 MB',   lic:'Freeware', dl:'1.876.543', rating:5, ico:'📝', desc:'Editor de código e texto avançado. Suporte a mais de 50 linguagens com syntax highlighting, macros e plugins.' },
    { id:'imgburn',  cat:'utilitarios',name:'ImgBurn',                   size:'2,7 MB',ver:'2.5',       lic:'Freeware', dl:'876.543',   rating:4, ico:'💿', desc:'Grave imagens ISO em CDs e DVDs de forma gratuita. Simples, confiável e com suporte a todos os formatos de imagem.' },
    { id:'paint',    cat:'multimidia', name:'Paint.NET',                 ver:'3.5.5',  size:'5,9 MB',   lic:'Freeware', dl:'2.345.678', rating:5, ico:'🎨', desc:'Editor de imagens gratuito para Windows. Camadas, efeitos, filtros e interface simples. O Photoshop dos pobres (melhor senso).' },
    { id:'picpick',  cat:'sistema',    name:'PicPick',                   ver:'2.1',    size:'4,2 MB',   lic:'Freeware', dl:'654.321',   rating:4, ico:'📸', desc:'Captura de tela profissional com editor integrado, régua, lupa, paleta de cores e muito mais. Tudo gratuito.' },
    { id:'openoffice',cat:'utilitarios',name:'BrOffice.org (OpenOffice)',ver:'3.2',    size:'148 MB',   lic:'Freeware', dl:'3.456.789', rating:4, ico:'📊', desc:'Suite de escritório completa e gratuita. Writer, Calc, Impress e Draw. Compatível com documentos do Microsoft Office.' },
    { id:'audacity', cat:'multimidia', name:'Audacity',                  ver:'1.3.12', size:'14,7 MB',  lic:'Freeware', dl:'1.098.765', rating:5, ico:'🎙️', desc:'Grave e edite áudio gratuitamente. Ideal para podcasts, remoção de ruídos, conversão de formatos e mixagem de faixas.' },
];
const bkCatNames = { todos:'Todos os programas', internet:'Internet (48)', multimidia:'Multimídia (67)', seguranca:'Segurança (24)', sistema:'Sistema (31)', utilitarios:'Utilitários (52)', jogos:'Jogos (89)', educacao:'Educação (18)' };

/* ── Gmail ── */
const gmEmails = [
    // INBOX — não lidos
    { id:1,  folder:'inbox',   read:false, starred:false, from:'Mãe',               addr:'sonia.teixeira@yahoo.com.br', subj:'Matheus como faz pra abrir aquele arquivo???',   date:'09:31', body:'Matheus meu filho\n\naquele arquivo que vc mandou nao abre. aparece uma tela preta e fecha sozinho. seu pai disse que é virus mas eu acho que não.\n\nTentei clicar duas vezes, botao direito, arrastar pro desktop. Nada.\n\nVc pode vir aqui em casa amanha? Traz aquele pendrive que tem o antivirus tambem que o pc ta muito lento. Demora 10 minutos pra abrir o internet explorer.\n\nTem comida, vou fazer lasanha.\n\nbeijo\nmãe\n\nPS: como faz pra por foto no orkut? Carla me ensinou mas eu esqueci' },
    { id:2,  folder:'inbox',   read:false, starred:false, from:'Carla Silva',         addr:'carlinha_rj@hotmail.com',     subj:'FW: FW: FW: FW: CUIDADO leia até o final!!!!',   date:'08:47', body:'REPASSE PARA TODOS OS SEUS CONTATOS!!!\n\n>>>Essa mensagem foi enviada por um funcionario do SERASA.\n>>>Se vc receber um email com o titulo "Voce foi sorteado" NAO ABRA!!!!\n>>>Ele formata seu computador inteiro e rouba todos os seus dados do banco.\n>>>A Globo ja confirmou ontem no Jornal Nacional.\n\n>>>REPASSE PARA PELO MENOS 10 PESSOAS OU SUA CONTA SERÁ DESATIVADA EM 48 HORAS.\n\n>>>Isso é serio gente!!!!\n\n---\nNão sei se é verdade mas to repassando por via das dúvidas kkkk\nBjs Carla' },
    { id:3,  folder:'inbox',   read:false, starred:true,  from:'Lucas Ferreira',     addr:'lucas@novapay.io',            subj:'Proposta: Tech Lead backend — NovaPay',           date:'08:42', body:'Oi Matheus! Tudo bem?\n\nSou co-fundador da NovaPay, uma fintech que estamos levantando da seed agora. Vi seu GitHub e achei seu trabalho com APIs muito sólido.\n\nEstamos construindo uma plataforma de pagamentos instantâneos B2B e precisamos de alguém pra arquitetar o backend do zero. Stack: Laravel + Go para o serviço de liquidação + Redis + Kafka.\n\nA ideia é você ser o primeiro dev contratado e ajudar a montar o time. Parte do salário + equity na empresa.\n\nPode bater um papo essa semana?\n\nAbraços,\nLucas Ferreira\nCo-fundador — NovaPay\n📱 (11) 98823-4401' },
    { id:4,  folder:'inbox',   read:false, starred:false, from:'Americanas.com',     addr:'noreply@americanas.com.br',   subj:'Pedido confirmado! 🛒 #AME-2026-8841923',        date:'07:55', body:'Olá Matheus!\n\nSeu pedido foi confirmado com sucesso!\n\n══════════════════════════\n📦 PEDIDO #AME-2026-8841923\n══════════════════════════\n\n1x Box DVD Lost - 1ª Temporada Completa\n   R$ 89,90\n\n1x Fone de Ouvido Philips SHP2500\n   R$ 49,90\n\n1x Mousepad Grande Speed 70x30cm\n   R$ 24,90\n\n══════════════════════════\nSubtotal: R$ 164,70\nFrete: GRÁTIS (Sedex)\nTotal: R$ 164,70\nPagamento: Boleto bancário\n══════════════════════════\n\nPrevisão de entrega: 12 a 18 dias úteis\nEndereço: Rua das Laranjeiras, 247 — Rio de Janeiro/RJ\n\nAcompanhe seu pedido em americanas.com.br/meus-pedidos\n\nBoas compras! 🎉\n— Equipe Americanas' },
    { id:5,  folder:'inbox',   read:false, starred:false, from:'Edmundo',            addr:'edmundo.acf@gmail.com',       subj:'criança olha esse video jajaja',                  date:'02:38', body:'gordito!!\n\nson las 2 de la mañana y no puedo parar de reír jajajaja\n\nhttp://www.youtube.com/watch?v=dQw4w9WgXcQ\n\nesse cara tentando cantar no karaokê... eu tô chorando bicho kkkkkk\n\nassiste até o final que é a melhor parte\n\nps: tô com saudade de vc. vem cá pro sofá assistir comigo 🥺 não aguento mais só msn\n\nte quiero mucho criança ♥\nedmundo\n\n---\nEnviado pelo MSN Hotmail Mobile' },
    // INBOX — lidos
    { id:6,  folder:'inbox',   read:true,  starred:false, from:'Orkut',              addr:'noreply@orkut.com',           subj:'Você tem 3 novos scraps e 1 depoimento!',         date:'27 fev', body:'Olá Matheus Teixeira!\n\nVocê tem novidades no orkut:\n\n📋 3 novos scraps no seu Álbum de Recados\n   • Carla Mendes deixou um scrap\n   • Edmundo Farias deixou um scrap\n   • Rafael_Dev deixou um scrap\n\n✍️ 1 novo depoimento\n   • Carla M. escreveu um depoimento sobre você\n\n👥 2 novos pedidos de amizade\n\nAcesse: www.orkut.com.br/Main#Home\n\n— Equipe orkut' },
    { id:7,  folder:'inbox',   read:true,  starred:true,  from:'Edmundo',            addr:'edmundo.acf@gmail.com',       subj:'Cusco, mi amor — vamos juntos ❤️',               date:'24 fev', body:'Mi criança,\n\nTô aqui planejando tudo da nossa viagem e não consigo parar de sorrir. Vc vai conhecer de onde eu vim, gordito. Eu quero tanto te mostrar Cusco.\n\nA Praça de Armas de manhã cedo, com o sol batendo nos muros de pedra inca, aquele cheiro de terra e eucalipto no ar... vc vai amar. É um negócio que te parte o coração de beleza.\n\nE o Machu Picchu... a gente sobe o Huayna Picchu de manhã cedo, antes da neblina abrir, e quando abre... meu Deus. Eu quero estar do teu lado nessa hora. Quero ver tua cara.\n\nJá pesquisei tudo: a melhor época é junho ou julho, céu limpo, sem chuva. A gente voa de SP pra Lima e de lá pra Cusco (uns 70 minutos). Passa dois dias aclimatando, porque a altitude bate, fica uns 3.400m, depois a gente pega o trem até Aguas Calientes.\n\nTô falando sério, criança. Reserva as férias. Eu organizo tudo. A gente vai junto.\n\nTe quiero muchísimo. Más de lo que puedo decir por email.\n\nTu Edmundo 🏔️♥️🇵🇪' },
    { id:18, folder:'inbox',   read:true,  starred:false, from:'Decolar.com',        addr:'reservas@decolar.com',        subj:'✈️ Reserva confirmada — GRU → CUZ | 14 jun',    date:'24 fev', body:'Olá, Matheus Teixeira!\n\nSua reserva foi confirmada com sucesso. Aqui estão os detalhes da sua viagem:\n\n══════════════════════════════\n✈️ VOO DE IDA\n══════════════════════════════\nOrigem: São Paulo — Guarulhos (GRU)\nDestino: Cusco — Alejandro Velasco Astete (CUZ)\nData: 14 de Junho de 2026\nPartida: 06h15 · Chegada: 13h40\nConexão: Lima (LIM) — 2h10 de espera\nCompanhia: LATAM Airlines\nVoo: LA3041 / LA2481\nClasse: Econômica\n\n══════════════════════════════\n✈️ VOO DE VOLTA\n══════════════════════════════\nOrigem: Cusco (CUZ)\nDestino: São Paulo — Guarulhos (GRU)\nData: 22 de Junho de 2026\nPartida: 15h50 · Chegada: 23h05\nConexão: Lima (LIM)\nCompanhia: LATAM Airlines\nVoo: LA2482 / LA3044\n\n══════════════════════════════\n👤 PASSAGEIROS\n══════════════════════════════\n1. MATHEUS TEIXEIRA\n2. EDMUNDO A. CASTILLO FLORES\nLocalizador: DCLBR-8842JK\nBagagem incluída: 1 mala 23kg + bagagem de mão (por passageiro)\n\n══════════════════════════════\n💳 PAGAMENTO\n══════════════════════════════\nTotal pago: R$ 4.368,00 (2 passageiros)\nCartão: **** **** **** 4821\n\nImportante: chegue ao aeroporto com 2h30 de antecedência.\nDúvidas? Acesse decolar.com ou ligue 0800 000 1500.\n\nBoa viagem! 🌎\n— Equipe Decolar.com' },
    { id:8,  folder:'inbox',   read:true,  starred:false, from:'Mãe',               addr:'sonia.teixeira@yahoo.com.br', subj:'RE: RE: RE: como faz pra abrir aquele arquivo',  date:'25 fev', body:'Matheus\n\nFiz o que vc falou e agora apareceu uma janela pedindo pra instalar o java. Pode instalar? Seu pai disse que não é pra instalar nada.\n\nOutra coisa: a impressora não imprime mais. Aparece \"offline\" mas ela ta ligada. O fio ta conectado, eu verifiquei.\n\nAh e vou precisar que vc me ajude a mandar um email com anexo pro trabalho. Toda vez que tento anexar ele fala que o arquivo é muito grande. É uma foto de 15 mega.\n\nQdo vc vem?\n\nbeijo\nmãe\n\nPS: a lasanha é amanha, não esquece' },
    { id:9,  folder:'inbox',   read:true,  starred:false, from:'Rafael Moreira',     addr:'rafael@vendify.com.br',       subj:'Consultoria técnica — Vendify v2.0',             date:'23 fev', body:'Oi Matheus,\n\nSou CTO da Vendify, plataforma de gestão de vendas para pequenas empresas. Estamos em migração da v1 (monolito Laravel) para uma arquitetura de microsserviços.\n\nPrecisamos de um consultor técnico por 3 meses para:\n- Definir a nova arquitetura de serviços\n- Implementar o gateway de API\n- Treinar o time interno (4 devs)\n\nOrçamento disponível: R$15.000/mês.\n\nPodemos agendar uma call?\n\nRafael Moreira\nCTO — Vendify' },
    { id:10, folder:'inbox',   read:true,  starred:false, from:'NET Vírtua',         addr:'fatura@netcombo.com.br',      subj:'Sua fatura NET Vírtua — Vencimento 05/03',       date:'21 fev', body:'Olá MATHEUS TEIXEIRA,\n\nSua fatura do mês de Março já está disponível.\n\n══════════════════════════\n📋 DETALHES DA FATURA\n══════════════════════════\n\nNET Vírtua 10 Mega: R$ 119,90\nNET Fone (fixo ilimitado): R$ 29,90\nDesconto fidelidade: -R$ 15,00\n\nTotal: R$ 134,80\nVencimento: 05/03/2026\n\nCódigo de barras:\n23793.38128 60000.000003 00134.801016 1 92680000013480\n\nPague pelo Internet Banking ou em qualquer lotérica.\n\n— NET Combo' },
    // STARRED
    { id:11, folder:'starred', read:true,  starred:true,  from:'Lucas Ferreira',     addr:'lucas@novapay.io',            subj:'NovaPay — Proposta formal + deck para você ver', date:'15 fev', body:'Matheus,\n\nSegue a proposta formal:\n\n— Cargo: Tech Lead Backend\n— Salário: R$14.000/mês CLT ou R$18.000 PJ\n— Equity: 0,8% vesting 4 anos / cliff 1 ano\n— Início: imediato ou combinado\n— Regime: 100% remoto\n\nStack atual: Laravel 11, Go 1.22, PostgreSQL, Redis, Kafka, AWS (ECS + RDS).\n\nO deck da empresa está em: novapay.io/deck-seed-2026 (senha: matheus2026)\n\nAguardo sua resposta!\n\nLucas' },
    // SENT
    { id:12, folder:'sent',    read:true,  starred:false, from:'Eu',                 addr:'contato@matheusteixeira.com.br', subj:'RE: Matheus como faz pra abrir aquele arquivo???', date:'25 fev', body:'Mãe,\n\nCalma kkkk não é virus não.\n\nO arquivo é .pdf — vc precisa do Adobe Reader pra abrir. Vou instalar amanha quando for aí.\n\nSobre a impressora: tenta desligar ela da tomada, espera 10 segundos e liga de novo. Se não funcionar eu vejo amanha.\n\nA foto de 15 mega é muito pesada pro email. Vou te ensinar a reduzir o tamanho amanha também.\n\nGuarda minha lasanha!!\n\nBeijo,\nMatheus' },
    // SPAM
    { id:13, folder:'spam',    read:false, starred:false, from:'Príncipe Al-Rashid', addr:'principe@nigeria-royal.ng',   subj:'URGENTE: R$4.500.000 aguardando transferência',  date:'Hoje',   body:'Prezado Amigo,\n\nSou o Príncipe Al-Rashid do Reino da Nigéria e preciso de sua ajuda urgente para transferir uma fortuna...' },
    { id:14, folder:'spam',    read:false, starred:false, from:'Receita Federal',    addr:'noreply@receita-br.tk',       subj:'PENDÊNCIA GRAVE NO SEU CPF — regularize agora',  date:'Hoje',  body:'Seu CPF foi suspenso por irregularidades fiscais. Acesse o link abaixo para regularizar sua situação...' },
    { id:15, folder:'spam',    read:false, starred:false, from:'PARABÉNS!!!',        addr:'premio@sorteiobrasil.vip',    subj:'🎉 Você ganhou um iPhone 16 Pro — RESGATE JÁ',  date:'Ontem',  body:'Você foi selecionado aleatoriamente para receber um iPhone 16 Pro. Resgate em até 24 horas ou perde o prêmio...' },
    { id:16, folder:'spam',    read:false, starred:false, from:'CryptoBot Pro',      addr:'bot@crypto-invest.vip',       subj:'Robô fez R$18.700 em 3 dias — acesso grátis',   date:'Ontem',  body:'Nosso robô de IA opera automaticamente e está gerando lucros absurdos. Acesso gratuito por 7 dias...' },
    { id:17, folder:'spam',    read:false, starred:false, from:'Banco Segurança',    addr:'seguranca@bb-alerta.tk',      subj:'🔐 Seu token será bloqueado em 24h',             date:'26 fev', body:'Prezado cliente, detectamos atividade suspeita na sua conta. Clique aqui para desbloqueá-la urgentemente...' },
];

/* ── Orkut ── */
const OK_AV_COLORS = ['#e74c3c', '#3577e5', '#5cb85c', '#2e7d32', '#9b59b6', '#e57c3a', '#1abc9c', '#e91e63', '#607d8b', '#ff5722'];
const OK_PEOPLE = {
    'Matheus Teixeira': '#315699', 'Edmundo ACF': '#e74c3c', 'Carla Silva': '#3577e5',
    'Pablo Marinho': '#5cb85c', 'Kris Egidio': '#2e7d32', 'Ana Beatriz': '#9b59b6',
    'Lucas Andrade': '#e57c3a', 'Rafael Lopes': '#1abc9c', 'Fernanda M.': '#e91e63',
    'Diego Martins': '#607d8b', 'Juliana Reis': '#ff5722', 'Bruna Teles': '#00897b'
};
function _p(a, d, t) { return { a: a, d: d, t: t }; }
const OK_COMMS = {
    'acordar': {
        ico: '😴', bg: '#1a1a2e', img: 'src/img/orkut/acordar.jpg', name: 'Eu odeio acordar cedo', members: '238.419', cat: 'Cotidiano',
        desc: 'Pra quem o despertador é o pior inimigo. 5 alarmes e ainda chega atrasado. Aqui ninguém julga.',
        forums: [
            { id: 'alarmes', title: '5 alarmes e mesmo assim eu perco', posts: [
                _p('Bruna Teles', '21/06/2006 08:12', 'gente eu coloco 5 alarme de 10 em 10 minuto e ainda assim acordo num sexto que eu NEM lembro de ter botado kkkk alguem mais nesse nivel?'),
                _p('Matheus Teixeira', '21/06/2006 08:31', 'boto o celular longe da cama pra ser obrigado a levantar. resultado: levanto, desligo e volto a dormir EM PÉ tipo cavalo'),
                _p('Bruna Teles', '21/06/2006 08:40', 'KKKKK dormir em pé é o auge da preguiça, parabens'),
                _p('Rafael Lopes', '21/06/2006 09:02', 'o pior é o "mais 5 minutinhos"... ai vc abre o olho e passou 1h40. classico'),
                _p('Ana Beatriz', '21/06/2006 09:15', 'eu sonho que levantei. ai acordo de verdade atrasada e com raiva do sonho')
            ] },
            { id: 'segunda', title: 'Segunda-feira deveria ser opcional', posts: [
                _p('Diego Martins', '19/06/2006 22:48', 'proposta seria: semana começa quarta. quem assina embaixo?'),
                _p('Matheus Teixeira', '19/06/2006 23:05', 'assino com as duas mãos. segunda meu cérebro só liga meio dia mesmo, antes disso é só um print da pessoa'),
                _p('Juliana Reis', '20/06/2006 07:30', 'e o domingo a noite com aquela angustia de "amanha é segunda"... pior parte da semana inteira e nem começou')
            ] },
            { id: 'cafe', title: 'Não fale comigo antes do café', posts: [
                _p('Ana Beatriz', '18/06/2006 07:22', 'aviso geral: NÃO fale comigo antes do café. eu nem sou eu ainda, sou um esboço de pessoa'),
                _p('Matheus Teixeira', '18/06/2006 07:41', '"esboço" kkkkkk vou roubar essa. eu antes do café = 404 not found'),
                _p('Lucas Andrade', '18/06/2006 08:03', 'minha mãe descobriu isso na marra. hoje ela só me entrega a caneca e sai de fininho')
            ] }
        ]
    },
    'cs': {
        ico: '🎮', bg: '#cc5500', name: 'Counter-Strike 1.6', members: '127.884', cat: 'Jogos',
        desc: 'rush B, no stop! de_dust2 até o fim dos tempos. Lan house raiz, miojo e teclado grudento.',
        forums: [
            { id: 'rushb', title: 'rush B e NÃO PARA (combinado é combinado)', posts: [
                _p('Lucas Andrade', '20/06/2006 20:11', 'time: rush B e NÃO PARA. se morrer morreu, mas a gente ENTRA JUNTO. combinado?'),
                _p('Matheus Teixeira', '20/06/2006 20:14', 'combinado. ai na hora vc é o unico que entra e morre sozinho no corredor enquanto a gente ainda tava comprando kkkk'),
                _p('Lucas Andrade', '20/06/2006 20:16', '... foi UMA vez'),
                _p('Pablo Marinho', '20/06/2006 20:19', 'foi toda vez Lucas. assume. vc é o flash humano que vira granada inimiga'),
                _p('Lucas Andrade', '20/06/2006 20:22', 'traidores. desistam de mim que eu desisto de vcs 😤')
            ] },
            { id: 'dust2', title: 'de_dust2 é o melhor mapa, fim de papo', posts: [
                _p('Rafael Lopes', '17/06/2006 19:40', 'não tem discussão. dust2 é perfeito. quem prefere cs_office tá errado e pronto'),
                _p('Matheus Teixeira', '17/06/2006 19:52', 'de_inferno também é arte, mid daquele mapa é puro xadrez. mas concordo, dust2 é CASA'),
                _p('Diego Martins', '17/06/2006 20:05', 'aim_map raiz foi onde eu aprendi a mirar. AWP only, deathmatch infinito')
            ] },
            { id: 'lan', title: 'saudade de lan house (quem viveu sabe)', posts: [
                _p('Matheus Teixeira', '15/06/2006 23:10', 'saudade de pagar 1 real a hora e gritar "PAGA MAIS 30 MINUTO" pro dono no meio do clutch'),
                _p('Bruna Teles', '15/06/2006 23:24', 'o cheiro de miojo + teclado grudento + ventilador no talo = nostalgia pura, chega a doer')
            ] }
        ]
    },
    '1d': {
        ico: '🎸', bg: '#e91e63', name: 'One Direction Brasil Fã Clube', members: '128.493', cat: 'Música',
        desc: 'O maior fã clube do 1D no Brasil. O Matheus fez o blog oficial não-oficial. Fã raiz. 💚',
        forums: [
            { id: 'niall', title: 'Niall ou Harry?? me ajudem a decidir', posts: [
                _p('Fernanda M.', '22/06/2006 16:02', 'GENTE decidam comigo de uma vez: Niall ou Harry? eu NÃO consigo escolher, tô em crise existencial'),
                _p('Matheus Teixeira', '22/06/2006 16:20', 'como dono do blog eu tenho que ser neutro e imparcial MAS... Niall. aquele sorriso, gente. team irlanda 💚'),
                _p('Fernanda M.', '22/06/2006 16:24', 'NIALL TBM AAAAA sabia que vc tinha bom gosto 💚💚'),
                _p('Juliana Reis', '22/06/2006 16:48', 'vcs dois estão redondamente errados. é o Zayn. sempre foi o Zayn. obrigada')
            ] },
            { id: 'show', title: 'Show no Brasil QUANDO??? to juntando dinheiro', posts: [
                _p('Ana Beatriz', '21/06/2006 14:33', 'alguem tem alguma noticia confiavel de turnê na america do sul?? eu PRECISO saber, minha vida depende disso'),
                _p('Matheus Teixeira', '21/06/2006 14:50', 'tô de olho em tudo. se confirmar vir pro Brasil eu posto no blog na MESMA hora. já tô juntando pra pista premium'),
                _p('Fernanda M.', '21/06/2006 15:01', 'a gente forma caravana!! anota meu nome ai na lista, eu e mais 3 amigas vamos com certeza')
            ] },
            { id: 'traducao', title: 'What Makes You Beautiful traduzida 😭', posts: [
                _p('Juliana Reis', '20/06/2006 21:15', 'traduzi a letra inteira pra quem quiser, chorei fazendo, ficou linda demais 😭 quem quer eu mando'),
                _p('Matheus Teixeira', '20/06/2006 21:30', 'posta aqui no fórum e me manda que eu publico no blog com seus créditos! a comunidade merece, tá lindo isso')
            ] }
        ]
    },
    'listas': {
        ico: '📝', bg: '#3f51b5', name: 'Viciado em fazer listas', members: '89.312', cat: 'Cotidiano',
        desc: 'Lista de listas. To-do da to-do. Se não tá na lista, não existe. Riscar item concluído é dopamina pura.',
        forums: [
            { id: 'sublistas', title: 'confesso: minha lista tem sub-listas', posts: [
                _p('Matheus Teixeira', '19/06/2006 13:40', 'vou confessar aqui num lugar seguro: tenho uma lista de listas. uma lista MESTRA que aponta pras outras. isso é normal né? né??'),
                _p('Diego Martins', '19/06/2006 13:55', '... eu tenho planilha. com aba separada. e código de cor por prioridade.'),
                _p('Matheus Teixeira', '19/06/2006 14:01', 'VC É O CARA. me ensina o esquema das cores por favor, preciso evoluir nessa arte'),
                _p('Ana Beatriz', '19/06/2006 14:20', 'gente isso é organização ou é doença? (pergunto pq tenho 14 listas abertas nesse exato momento)')
            ] },
            { id: 'app', title: 'app de lista favorito x papel e caneta', posts: [
                _p('Bruna Teles', '16/06/2006 10:11', 'sou raiz: papel e caneta, post-it cobrindo o monitor inteiro. app pra mim não cola na alma'),
                _p('Matheus Teixeira', '16/06/2006 10:25', 'bloco de notas .txt aberto 24h direto na area de trabalho. low tech mas NUNCA me traiu'),
                _p('Rafael Lopes', '16/06/2006 10:40', 'o prazer fisico de riscar um item concluído no papel nenhum app reproduz. é ciência')
            ] }
        ]
    },
    'porta': {
        ico: '🚪', bg: '#e74c3c', name: 'Eu já empurrei uma porta que era pra puxar', members: '312.057', cat: 'Humor',
        desc: 'Aconteceu com todo mundo. Empurrou, depois olhou o "PUXE", fingiu que nada e seguiu a vida.',
        forums: [
            { id: 'plateia', title: 'o pior é quando tinha gente vendo', posts: [
                _p('Juliana Reis', '18/06/2006 15:05', 'empurrei a porta do shopping 3x com força, o segurança só me olhando parado. era PUXE em letra GARRAFAL. queria sumir do planeta'),
                _p('Matheus Teixeira', '18/06/2006 15:18', 'a pior de todas é a de vidro que vc nem vê e bate a cara em cheio. já bati. fingi que ia coçar o nariz na hora'),
                _p('Diego Martins', '18/06/2006 15:30', 'KKKKK "fingi que ia coçar o nariz" é a desculpa universal da humanidade'),
                _p('Ana Beatriz', '18/06/2006 15:44', 'eu uma vez agradeci a porta automática que demorou a abrir. pra NINGUÉM. ela abriu sozinha. eu disse obrigada. pro nada.')
            ] },
            { id: 'automatica', title: 'fiquei puxando porta automática parada', posts: [
                _p('Matheus Teixeira', '14/06/2006 12:00', 'cena real: fiquei PUXANDO uma porta automática que tava só lenta pra abrir. quando ela abriu sozinha eu já tava vermelho até a orelha'),
                _p('Rafael Lopes', '14/06/2006 12:15', 'a do sensor que vc passa a mão tipo mágico do nada e nada acontece... e tem fila atrás. o terror')
            ] }
        ]
    },
    'mergulho': {
        ico: '🤿', bg: '#00897b', name: 'Mergulhadores do Brasil', members: '12.403', cat: 'Esportes',
        desc: 'Cilindro nas costas e paz absoluta embaixo d\'água. Do mar de Arraial aos rios cristalinos de Bonito.',
        forums: [
            { id: 'pontos', title: 'melhor ponto de mergulho do Brasil?', posts: [
                _p('Lucas Andrade', '20/06/2006 18:20', 'pra mim Arraial do Cabo, água azul demais, parece o caribe. mas dizem que Fernando de Noronha é outro nível, alguem foi?'),
                _p('Matheus Teixeira', '20/06/2006 18:38', 'Arraial é meu point eterno. mergulhei lá ano passado e vi uma tartaruga de pertinho, juro que chorei dentro da máscara'),
                _p('Rafael Lopes', '20/06/2006 18:55', 'Bonito/MS pros rios é IMBATIVEL. visibilidade absurda, vc flutua e parece um aquário gigante. recomendo demais'),
                _p('Lucas Andrade', '20/06/2006 19:10', 'bonito já tá na minha lista (o Matheus que organizou a lista, claro kkk)')
            ] },
            { id: 'nitrox', title: 'curso de nitrox vale a pena?', posts: [
                _p('Matheus Teixeira', '16/06/2006 21:00', 'alguem aqui já tirou a certificação de nitrox? tô pensando em fazer pra aumentar tempo de fundo. compensa o investimento?'),
                _p('Diego Martins', '16/06/2006 21:18', 'vale DEMAIS se vc mergulha com frequência. fundo maior, menos nitrogênio, sai da água bem menos cansado. faz sem medo')
            ] }
        ]
    },
    'moto': {
        ico: '🏍️', bg: '#f57c00', name: 'Motoqueiros sem destino', members: '67.551', cat: 'Veículos',
        desc: 'Sem GPS, só estrada. Domingo de manhã cedo é sagrado. O destino é o café da padaria no meio do caminho.',
        forums: [
            { id: 'role', title: 'rolê de domingo de manhã (terapia)', posts: [
                _p('Matheus Teixeira', '18/06/2006 09:00', 'domingo 6h da manhã, estrada vazia, vento na cara, fone NÃO (atenção é tudo). não existe terapia melhor que isso, mudem minha mente'),
                _p('Rafael Lopes', '18/06/2006 09:20', 'a melhor parte é o café na padaria no meio do caminho. pão na chapa + a moto estacionada na frente. ritual sagrado'),
                _p('Lucas Andrade', '18/06/2006 09:35', 'bora marcar um rolê em grupo então? saída bem cedo, sem pressa, sem destino mesmo, só rodar. topo')
            ] },
            { id: 'capacete', title: 'capacete fechado x aberto', posts: [
                _p('Diego Martins', '15/06/2006 17:40', 'fechado SEMPRE. segurança em primeiro lugar. aberto é estiloso mas numa queda é osso, literalmente'),
                _p('Matheus Teixeira', '15/06/2006 17:58', 'fechado, integral, sem discussão nenhuma. minha mãe agradece e eu também. estilo não conserta rosto')
            ] }
        ]
    },
    'shampoo': {
        ico: '🧴', bg: '#2980b9', img: 'src/img/orkut/shampoo.jpg', name: 'Eu leio shampoo no banho', members: '189.442', cat: 'Humor',
        desc: 'Acabou o assunto na cabeça, sobrou o rótulo. "Cabelos com brilho e movimento intenso". Você sabe do que falo.',
        forums: [
            { id: 'enxague', title: '"enxágue e repita" — você repete?', posts: [
                _p('Ana Beatriz', '17/06/2006 22:10', 'pergunta séria: vc REPETE quando lê "enxágue e repita"? pq eu repito. eles mandaram. quem sou eu pra desobedecer'),
                _p('Matheus Teixeira', '17/06/2006 22:25', 'claro que repito. é instrução do fabricante, sou um cidadão de bem e respeito a bula do shampoo'),
                _p('Bruna Teles', '17/06/2006 22:40', 'já decorei "cabelos com brilho e movimento" de tanto ler no automático. sei o texto de cor que nem hino')
            ] },
            { id: 'sabonete', title: 'já li até a tabela do sabonete (socorro)', posts: [
                _p('Matheus Teixeira', '13/06/2006 23:30', 'acabou o shampoo pra ler, parti pro rótulo do sabonete. depois o do amaciante. li o "modo de usar" do creme dental. SOCORRO me tirem daqui')
            ] }
        ]
    },
    'php': {
        ico: '💻', bg: '#7b1fa2', img: 'src/img/orkut/php.png', name: 'PHP é a melhor linguagem (e tá tudo bem)', members: '34.890', cat: 'Tecnologia',
        desc: 'Falaram que ia morrer em 2010, 2015, 2020... e roda metade da internet até hoje. Laravel <3.',
        forums: [
            { id: 'morto', title: '"PHP tá morto" kkkk (toda semana)', posts: [
                _p('Matheus Teixeira', '19/06/2006 11:00', 'toda semana alguem decreta a morte do PHP num blog gringo. enquanto isso ele roda metade da web do planeta. segue o jogo, campeão'),
                _p('Pablo Marinho', '19/06/2006 11:15', 'falaram isso em 2010, depois 2015, depois 2020... o cara tá mais vivo que nunca, ainda mais com o Laravel dominando tudo'),
                _p('Rafael Lopes', '19/06/2006 11:30', 'PHP 8 com JIT e tipagem calou MUITA boca por ai viu. virou outra linguagem'),
                _p('Matheus Teixeira', '19/06/2006 11:42', 'exato Rafa. enum, match, named arguments, readonly... virou linguagem séria e metade do povo nem percebeu')
            ] },
            { id: 'laravel', title: 'Laravel mudou minha vida (sério)', posts: [
                _p('Matheus Teixeira', '16/06/2006 14:20', 'comecei no PHP puro com $_POST e include() jogado. quando eu conheci o Laravel eu CHOREI. Eloquent é poesia, migration é paz de espírito'),
                _p('Pablo Marinho', '16/06/2006 14:35', 'php artisan make:tudo e tá pronto kkkk a produtividade é absurda, parece trapaça'),
                _p('Diego Martins', '16/06/2006 14:50', 'vim do PHP raiz também, sofri na mão. migration + seeder foi o que me ganhou de vez. não volto mais')
            ] },
            { id: 'post', title: '$_POST raiz x request nutella', posts: [
                _p('Pablo Marinho', '12/06/2006 16:00', 'confessa aqui entre nós: vc ainda usa $_POST direto às vezes numa pressa né'),
                _p('Matheus Teixeira', '12/06/2006 16:12', 'jamais admitirei isso em público (uso sim, num script rápido ninguém precisa saber)')
            ] }
        ]
    }
};
const OK_POLLS = {
    'acordar': { q: 'Qual o pior horário pra acordar?', opts: [{ t: '5h da manhã', v: 18234 }, { t: '6h ainda escuro', v: 24891 }, { t: 'qualquer hora antes do café', v: 41203 }, { t: 'segunda-feira inteira', v: 33010 }] },
    'cs': { q: 'Melhor mapa do CS 1.6?', opts: [{ t: 'de_dust2', v: 52310 }, { t: 'de_inferno', v: 18420 }, { t: 'cs_office', v: 9930 }, { t: 'aim_map', v: 14002 }] },
    '1d': { q: 'Seu membro favorito do One Direction?', opts: [{ t: 'Niall', v: 31200 }, { t: 'Harry', v: 38940 }, { t: 'Zayn', v: 29870 }, { t: 'Liam / Louis', v: 17560 }] },
    'listas': { q: 'Como você faz suas listas?', opts: [{ t: 'papel e caneta', v: 21300 }, { t: 'bloco de notas .txt', v: 18990 }, { t: 'planilha com cores', v: 12450 }, { t: 'tenho lista de listas', v: 26780 }] },
    'porta': { q: 'A pior situação da porta foi:', opts: [{ t: 'tinha gente vendo', v: 88210 }, { t: 'bati a cara no vidro', v: 64500 }, { t: 'puxei a automática', v: 51200 }, { t: 'fiz tudo isso junto', v: 71300 }] },
    'mergulho': { q: 'Melhor lugar pra mergulhar no Brasil?', opts: [{ t: 'Arraial do Cabo', v: 4120 }, { t: 'Fernando de Noronha', v: 5230 }, { t: 'Bonito / MS', v: 2980 }, { t: 'Ilha Grande', v: 1870 }] },
    'moto': { q: 'Capacete: fechado ou aberto?', opts: [{ t: 'fechado sempre', v: 41200 }, { t: 'aberto é estiloso', v: 12300 }, { t: 'depende do rolê', v: 8900 }] },
    'shampoo': { q: 'Você repete o "enxágue e repita"?', opts: [{ t: 'sim, eles mandaram', v: 98200 }, { t: 'nunca, é golpe', v: 43100 }, { t: 'só quando sobra shampoo', v: 38400 }] },
    'php': { q: 'PHP está morto?', opts: [{ t: 'jamais, roda metade da web', v: 22300 }, { t: 'com Laravel tá vivíssimo', v: 9100 }, { t: 'morto desde 2010 (kkk mentira)', v: 3200 }] }
};
Object.keys(OK_POLLS).forEach(k => { if (OK_COMMS[k]) OK_COMMS[k].poll = OK_POLLS[k]; });

/* ── Twitter ── */
const TW_AVATAR = 'src/img/matheus.jpg';   /* foto real do Matheus (perfil dele logado) */
const TW_BANNER = 'src/img/twitter/banner.jpg';   /* foto do grupo (header + fotos) */
const TW_BG = 'src/img/twitter/bg.jpg'; /* wallpaper de fundo (céu noturno/Via Láctea, sem repetir) */
const TW_SEED = [
  { u:'Matheus ♥', h:'@Matheus__1D', t:'1 min', me:true,
    txt:'acabei de subir meu PRIMEIRO site inteiro feito sozinho em php ç_ç minha mãe me deu uma apostila e eu não largo mais isso. acho que achei o que quero fazer da vida <3', rt:34, fav:212 },
  { u:'Matheus ♥', h:'@Matheus__1D', t:'47 min', me:true,
    txt:'alguém sabe fazer formulário de contato mandar email em php? tô há 2h nisso e o servidor não coopera kkk #php #mysql', rt:4, fav:21 },
  { u:'Pablo', h:'@pablo_zueiro', t:'1 h', me:false,
    txt:'@Matheus__1D mano vc vive nesse computador, vira gente kkkk', rt:0, fav:18 },
  { u:'Matheus ♥', h:'@Matheus__1D', t:'3 h', me:true,
    txt:'passei a tarde no SENAC mexendo em banco de dados e nem vi a hora passar. zero arrependimento :B essa é a área', rt:6, fav:73 },
  { u:'Matheus ♥', h:'@Matheus__1D', t:'6 h', me:true,
    txt:'minha mãe: vai estudar\neu: tô estudando mãe\n(tô fazendo um sistema de login do zero)', rt:58, fav:301 },
  { u:'Matheus ♥', h:'@Matheus__1D', t:'9 h', me:true,
    txt:'terminei tudo que tinha pra hoje, AGORA SIM o clipe novo do One Direction <3 dá pra gostar de música boa e escrever código no mesmo dia, é só organizar o tempo', rt:41, fav:276 },
];

/* ── instaladores e webcam ── */
const _installerData = {
    'KaZaA': { name: 'KaZaA Media Desktop 3.2.7', bloat: 'MySearch Toolbar + Cydoor Spyware' },
    'eMule': { name: 'eMule 0.50a', bloat: 'Ask Toolbar + WeatherBug' },
    'Nero': { name: 'Nero Burning ROM 7.0', bloat: 'Nero Scout + Nero StartSmart' },
    'winamp': { name: 'Winamp 5.66', bloat: 'AOL Toolbar + Winamp Remote' },
    'utorrent': { name: 'uTorrent 2.2.1', bloat: 'Conduit Toolbar + Browser Defender' },
    'MSN_Plus': { name: 'MSN Plus! 4.81', bloat: 'Sponsor Master + Lop.com' },
    'Ares': { name: 'Ares Galaxy 2.1.7', bloat: 'Baidu Antivirus + Ask Toolbar' },
    'IDM': { name: 'Internet Download Manager 5.18', bloat: 'IDM Toolbar + ShopperReports' },
    'docker': { name: 'Docker Desktop Installer', bloat: 'Docker CLI + WSL Integration' },
};
const _webcamReactions = [
    { msg: 'oi!! to te vendo!! 😍' },
    { msg: 'hahaha sua cara tá engraçada 😂' },
    { msg: 'arruma esse cabelo mds' },
    { msg: 'webcam de 2005 era assim mesmo, pixelada kk' },
    { msg: 'faz uma careta!!! 😜', screenshot: true },
    { msg: 'eita, tá bonito(a) hein 👀' },
    { msg: 'puts a qualidade tá péssima, parece MSN real kkk' },
    { msg: 'acena pra mim!! 👋' },
    { msg: 'saudades de quando webcam era evento' },
    { msg: 'mãe tá te vendo atrás de vc? kkkk' },
];
const clippyPhrases = [
    'Parece que você está tentando me contratar... Posso ajudar? 📎',
    'Dica: esse dev também faz café. ☕',
    'Você sabia que o Matheus começou a programar com 12 anos por causa do iCarly?',
    'Ei! Já viu o currículo dele? Tá em Curriculo.rtf no desktop!',
    'Esse site roda em um único arquivo HTML. Não me julgue.',
    'Psiu... tenta digitar "about" no Prompt de Comando. 😉',
    'O Matheus já deu aula de PHP no SENAC. Na mesma sala onde estudou!',
    'Fun fact: ele criou um dos maiores blogs de One Direction no Brasil.',
    'Quer uma dica? Abre o LimeWire. Confia.',
    'Se quiser contratar ele, manda um e-mail. Eu sou só um clipe de papel.',
];

/* ── receita da mãe ── */
const RECEITA_MAE = `RECEITA DA MÃE — Bacalhau de Sexta Santa
=========================================
(digitada às pressas antes de esquecer)

Ingredientes:
- 1 kg de bacalhau dessalgado (deixar de molho 48h, trocar água 3x)
- 1 kg de batata em rodelas
- 4 ovos cozidos
- 1 cebola grande em rodelas
- 3 dentes de alho picados
- Azeitonas pretas a gosto
- Azeite de oliva generoso (não economiza não)
- Cheiro verde
- Sal e pimenta do reino

Modo de preparo:
1. Cozinhar o bacalhau no leite com alho por 15 min
2. Desfiar e reservar
3. Fritar a cebola no azeite até dourar
4. Adicionar o bacalhau, misturar bem
5. Arrumaro no refratário em camadas:
   batata, bacalhau, ovo, azeitona
6. Regar com bastante azeite
7. Forno 180° por 40 minutos

Obs da mãe: "não exagera no sal porque o bacalhau
já tem sal mesmo depois de dessalgar"

Obs minha: nunca fica igual ao dela mesmo seguindo
a receita igual. é um mistério da natureza.

=========================================
Salvo em: 24/12/2019
"Faz um bacalhau ai fiiio" — Mãe, toda sexta santa
`;

/* ── virus.bat ── */
const VIRUS_LINES = [
    { t: 0,     txt: '<span class="v-yellow">============================================</span>' },
    { t: 200,   txt: '<span class="v-yellow">  VIRUS ULTRA MEGA HACKER v1.0</span>' },
    { t: 400,   txt: '<span class="v-yellow">  por: Matheus Teixeira (o hacker, claro)</span>' },
    { t: 600,   txt: '<span class="v-yellow">  Nova Iguaçu, RJ - 2009</span>' },
    { t: 800,   txt: '<span class="v-yellow">============================================</span>' },
    { t: 1200,  txt: '' },
    { t: 1500,  txt: 'C:\\> virus.bat' },
    { t: 2000,  txt: '' },
    { t: 2300,  txt: 'Iniciando protocolo de destruicao...' },
    { t: 2800,  txt: '' },
    { t: 3200,  txt: '<span class="v-red">del /s /q C:\\Windows\\System32\\*.*</span>' },
    { t: 3500,  txt: '  Apagando kernel32.dll ...... OK' },
    { t: 3800,  txt: '  Apagando ntoskrnl.exe ...... OK' },
    { t: 4100,  txt: '  Apagando explorer.exe ...... OK' },
    { t: 4400,  txt: '  Apagando svchost.exe ....... OK' },
    { t: 4700,  txt: '  Apagando win32k.sys ........ OK' },
    { t: 5100,  txt: '' },
    { t: 5400,  txt: '<span class="v-red">del /s /q C:\\Users\\Matheus\\*.*</span>' },
    { t: 5700,  txt: '  Apagando Meus Documentos ... OK' },
    { t: 6000,  txt: '  Apagando fotos_familia.zip . OK' },
    { t: 6300,  txt: '  Apagando trabalho_escola.doc OK' },
    { t: 6600,  txt: '  Apagando musicas_limewire .. OK' },
    { t: 6900,  txt: '  Apagando saves_gta_sa ..... <span class="v-red">OK  ← NÃO!!!!</span>' },
    { t: 7300,  txt: '' },
    { t: 7600,  txt: '<span class="v-red">rd /s /q C:\\Windows</span>' },
    { t: 7900,  txt: '<span class="v-red">rd /s /q C:\\Users</span>' },
    { t: 8200,  txt: '<span class="v-red">rd /s /q D:\\Jogos</span>' },
    { t: 8500,  txt: '' },
    { t: 9000,  txt: '<span class="v-yellow">========================================</span>' },
    { t: 9300,  txt: '<span class="v-white">  HAHAHA SEU PC FOI HACKEADO!!!</span>' },
    { t: 9600,  txt: '<span class="v-white">  Assinado: Matheus, o maior hacker</span>' },
    { t: 9800,  txt: '<span class="v-white">           de Nova Iguaçu</span>' },
    { t: 10100, txt: '<span class="v-yellow">========================================</span>' },
    { t: 10500, txt: '' },
    { t: 11000, txt: '...' },
    { t: 11500, txt: '...espera.' },
    { t: 12200, txt: '' },
    { t: 12800, txt: '<span class="v-cyan">Peraí. Eu apaguei o WINDOWS?</span>' },
    { t: 13500, txt: '<span class="v-cyan">Tipo... O MEU Windows???</span>' },
    { t: 14200, txt: '<span class="v-cyan">O Windows que TÁ NESSE PC???</span>' },
    { t: 15000, txt: '' },
    { t: 15500, txt: '<span class="v-red">Meu save do GTA San Andreas...</span>' },
    { t: 16200, txt: '<span class="v-red">Minhas músicas do LimeWire...</span>' },
    { t: 16900, txt: '<span class="v-red">Meu trabalho de geografia que vale NOTA...</span>' },
    { t: 17600, txt: '<span class="v-red">As fotos da família no Natal...</span>' },
    { t: 18400, txt: '' },
    { t: 19000, txt: '<span class="v-yellow">TUDO.</span>' },
    { t: 19500, txt: '' },
    { t: 20200, txt: '<span class="v-white">O vírus funcionou perfeitamente.</span>' },
    { t: 21000, txt: '<span class="v-white">No meu próprio PC.</span>' },
    { t: 21800, txt: '<span class="v-white">No único PC da casa.</span>' },
    { t: 22600, txt: '' },
    { t: 23200, txt: '<span class="v-cyan">Eu tinha 12 anos.</span>' },
    { t: 23800, txt: '<span class="v-cyan">Achei que ia ser hacker.</span>' },
    { t: 24400, txt: '<span class="v-cyan">Virei dev.</span>' },
    { t: 25000, txt: '' },
    { t: 25600, txt: '<span class="v-yellow">Moral da história:</span>' },
    { t: 26200, txt: '<span class="v-white">sempre teste em ambiente de desenvolvimento.</span>' },
    { t: 27000, txt: '' },
    { t: 27800, txt: '<span class="v-cyan v-blink">Clique em qualquer lugar para reiniciar o PC...</span>' },
];
