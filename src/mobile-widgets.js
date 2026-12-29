/* ══════════════════════════════════════
    WIDGETS da tela inicial do telefone: player de música, relógio com calendário e a sorte de hoje.
    O play abre o app Música já tocando: o vídeo do YouTube precisa ficar à vista.
══════════════════════════════════════ */
(function () {
    const F = window.FONE; if (!F) return;
    const cap = id => `https://i.ytimg.com/vi/${id}/mqdefault.jpg`, D = { moptop: ['Moptop', cap('C6hoND0RUaQ')], comportar: ['Como Se Comportar', cap('Byrwx0l2Etc')], longday: ['Long Day', cap('bFyTahURtpY')], onedirection: ['One Direction', cap('QJO3ROT-A4E')], epoca: ['Da época', cap('fWNaR-rxAic')] };
    /* [disco, posição da faixa em dados.js, título, artista] */
    const M = [['moptop', 2, 'O Rock Acabou', 'Moptop'], ['onedirection', 0, 'What Makes You Beautiful', 'One Direction'], ['comportar', 0, 'Aonde Quer Chegar?', 'Moptop'], ['epoca', 10, 'Recomeçar', 'Restart'], ['onedirection', 6, 'Story of My Life', 'One Direction'], ['longday', 0, 'Last Time', 'Moptop'], ['epoca', 6, 'Call Me Maybe', 'Carly Rae Jepsen'], ['onedirection', 10, 'Night Changes', 'One Direction'], ['moptop', 0, 'Uma Chance', 'Moptop'], ['epoca', 0, 'Baby', 'Justin Bieber']];
    const SORTE = ['Um deploy na sexta-feira trará fortes emoções', 'Alguém vai deixar um scrap para você', 'O café de hoje resolve o bug de ontem', 'Você receberá um depoimento sincero', 'Uma comunidade nova mudará a sua semana', 'Quem não chora não ganha hora extra', 'O ponto e vírgula que falta está mais perto do que parece'];
    const ic = d => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
    F.widgets = box => {
        let i = 0; const now = () => new Date(), day = Math.floor(Date.now() / 864e5);
        box.innerHTML = `<section class="f-wmus" aria-label="Player de música"><i></i><a href="#musica"><img alt=""><span><b></b><small></small></span></a><div><button data-p="-1" aria-label="Música anterior">${ic('M5 5h2.500v14H5zM19 5v14L8.500 12z')}</button><button data-p="0" class="f-wpp" aria-label="Tocar">${ic('M7 4.500v15l12.500-7.500z')}</button><button data-p="1" aria-label="Próxima música">${ic('M16.500 5H19v14h-2.500zM5 5v14l10.500-7z')}</button></div></section>
            <a class="f-wcal" href="#relogio"><span><b></b><strong></strong><small></small></span><svg viewBox="0 0 100 100" aria-hidden="true"><circle cx="50" cy="50" r="46" fill="#fff" stroke="#2b2d31" stroke-width="6"/>${Array.from({ length: 12 }, (_, k) => `<path d="M50 10v${k % 3 ? 5 : 10}" transform="rotate(${k * 30} 50 50)" stroke="#2b2d31" stroke-width="${k % 3 ? 2 : 4}"/>`).join('')}<path class="h" d="M50 54V29" stroke="#2b2d31" stroke-width="7" stroke-linecap="round"/><path class="m" d="M50 56V17" stroke="#2b2d31" stroke-width="4" stroke-linecap="round"/><circle cx="50" cy="50" r="5" fill="#e0261b"/></svg></a>
            <a class="f-wsorte" href="#orkut"><b>orkut</b><span>Sorte de hoje: ${SORTE[day % SORTE.length]}</span></a>`;
        const $ = s => box.querySelector(s);
        const song = () => { const [d, , t, a] = M[i]; $('.f-wmus img').src = D[d][1]; $('.f-wmus i').style.backgroundImage = `url('${D[d][1]}')`; $('.f-wmus b').textContent = t; $('.f-wmus small').textContent = a; };
        const time = () => { const d = now(); $('.f-wcal b').textContent = d.toLocaleDateString('pt-BR', { weekday: 'long' }); $('.f-wcal strong').textContent = d.getDate(); $('.f-wcal small').textContent = d.toLocaleDateString('pt-BR', { month: 'long' }); $('.h').setAttribute('transform', `rotate(${d.getHours() % 12 * 30 + d.getMinutes() / 2} 50 50)`); $('.m').setAttribute('transform', `rotate(${d.getMinutes() * 6} 50 50)`); };
        $('.f-wmus div').onclick = e => { const b = e.target.closest('button'); if (!b) return; const p = +b.dataset.p; if (p) { i = (i + p + M.length) % M.length; song(); } else { F.tocar = M[i].slice(0, 2); F.go('musica'); } };
        song(); time(); setInterval(time, 10000);
    };
})();
