/* ══════════════════════════════════════
    TELEFONE — sons (ver src/mobile.js)
    Começam desligados; liga em Ajustes ou no aviso. Só a mensagem é arquivo (MSN), o resto é gerado aqui.
══════════════════════════════════════ */
(function () {
    const F = window.FONE, KEY = 'mt_fone_som';
    let ac = null, msn = null;
    const on = () => F.store(F.local, KEY) === '1';
    /* o navegador só libera som depois de um toque: cria e acorda o contexto dentro do toque */
    const wake = () => {
        if (!on()) return;
        try {
            if (!ac) {
                ac = new (window.AudioContext || window.webkitAudioContext)();
                fetch('src/sounds/msn-sound_1.mp3').then(r => r.arrayBuffer()).then(b => ac.decodeAudioData(b, d => { msn = d; }, () => { })).catch(() => { });
            }
            if (ac.state !== 'running') ac.resume().catch(() => { });
        } catch (e) { ac = null; }
    };
    ['pointerdown', 'pointerup', 'click', 'keydown'].forEach(n => document.addEventListener(n, wake, true));
    /* [frequência, começo, duração] em segundos */
    const tone = (notes, type, vol) => notes.forEach(([f, at, len]) => {
        const o = ac.createOscillator(), g = ac.createGain(), t = ac.currentTime + at;
        o.type = type; o.frequency.value = f; g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + .008); g.gain.exponentialRampToValueAtTime(.0001, t + len);
        o.connect(g); g.connect(ac.destination); o.start(t); o.stop(t + len + .02);
    });
    const SFX = {
        mensagem: () => { if (!msn) return tone([[880, 0, .12], [1175, .12, .2]], 'sine', .12); const s = ac.createBufferSource(), g = ac.createGain(); g.gain.value = .45; s.buffer = msn; s.connect(g); g.connect(ac.destination); s.start(); },
        toque: () => { tone([0, 1, 2, 3, 4, 5, 6, 7].map(i => [[988, 1319, 1175, 1319][i % 4], i * .13, .12]), 'square', .045); },
        abrir: () => tone([[1800, 0, .03], [900, .05, .05]], 'triangle', .14),
        tecla: () => tone([[1500, 0, .025]], 'triangle', .1),
        ponto: () => tone([[784, 0, .07], [1047, .06, .09]], 'square', .04),
        dano: () => tone([[180, 0, .16]], 'sawtooth', .07),
        fim: () => tone([[392, 0, .15], [311, .15, .15], [233, .3, .3]], 'square', .045),
        venceu: () => tone([[523, 0, .12], [659, .11, .12], [784, .22, .28]], 'square', .045),
        conquista: () => tone([[1047, 0, .15], [1568, .1, .4]], 'sine', .13)
    };
    F.sfx = name => { if (!on() || !ac || ac.state !== 'running' || document.hidden) return; try { SFX[name](); F.lastSfx = name; } catch (e) { } };
    /* arquivos de som, só se os sons estiverem ligados */
    F.play = (src, vol) => { if (!on()) return; try { const a = new Audio(src); a.volume = vol; a.play().catch(() => { }); } catch (e) { } };
    F.sound = v => { if (v === undefined) return on(); F.store(F.local, KEY, v ? '1' : '0'); if (v) { if (F.canBuzz && !F.vibraAsked()) F.vibra(true); wake(); setTimeout(() => F.sfx('conquista'), 120); } };
    F.soundAsked = () => F.store(F.local, KEY) !== null;
})();
