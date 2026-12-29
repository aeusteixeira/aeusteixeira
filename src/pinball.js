/* ══════════════════════════════════════
    PINBALL SPACE CADET
══════════════════════════════════════ */
let _pbRAF = null, _pbRunning = false;
let _pbBall = null, _pbScore = 0, _pbBalls = 3, _pbHigh = 0;
let _pbFlipL = 0, _pbFlipR = 0;
let _pbFlipLAnim = 0.35, _pbFlipRAnim = Math.PI - 0.35;
let _pbLaunching = false, _pbLaunchPower = 0;
let _pbMultiplier = 1, _pbParticles = [];
const PB_W = 400, PB_H = 520;
const PB_GRAVITY = 0.21;
const PB_FLIP_SPEED = 0.32;
/* Flipper pivots closer together */
const PB_FL_X = 130, PB_FR_X = 270, PB_FLIP_Y = 465, PB_FLIP_LEN = 55;
/* Walls: left outer wall, right outer wall, and angled gutters leading to flippers */
const PB_WALLS = [
    /* Left wall */         { x1: 25, y1: 10, x2: 25, y2: 410 },
    /* Left gutter angle */ { x1: 25, y1: 410, x2: 85, y2: 480 },
    /* Left guide */        { x1: 85, y1: 480, x2: PB_FL_X - 5, y2: PB_FLIP_Y + 2 },
    /* Right wall */        { x1: 355, y1: 95, x2: 355, y2: 370 },
    /* Right gutter angle */{ x1: 355, y1: 370, x2: 315, y2: 480 },
    /* Right guide */       { x1: 315, y1: 480, x2: PB_FR_X + 5, y2: PB_FLIP_Y + 2 },
    /* Top wall */          { x1: 25, y1: 10, x2: 300, y2: 10 },
    /* Launch deflector */  { x1: 300, y1: 10, x2: 392, y2: 48 },
    /* Launch lane left */  { x1: 362, y1: 400, x2: 362, y2: 95 },
    /* Launch lane right */ { x1: 392, y1: PB_H, x2: 392, y2: 10 },
];
const PB_BUMPERS = [
    { x: 130, y: 140, r: 22, pts: 100 },
    { x: 200, y: 95, r: 24, pts: 150 },
    { x: 270, y: 140, r: 22, pts: 100 },
    { x: 165, y: 230, r: 17, pts: 200 },
    { x: 235, y: 230, r: 17, pts: 200 },
    { x: 200, y: 310, r: 15, pts: 250 },
];
const PB_TARGETS = [
    { x: 55, y: 170, w: 6, h: 40, hit: false, pts: 500 },
    { x: 340, y: 170, w: 6, h: 40, hit: false, pts: 500 },
    { x: 100, y: 60, w: 6, h: 30, hit: false, pts: 750 },
    { x: 295, y: 60, w: 6, h: 30, hit: false, pts: 750 },
    { x: 160, y: 50, w: 30, h: 5, hit: false, pts: 1000 },
    { x: 220, y: 50, w: 30, h: 5, hit: false, pts: 1000 },
];
/* Slingshots (triangular kickers near flippers) */
const PB_SLINGS = [
    { x1: 70, y1: 350, x2: 50, y2: 410, x3: 90, y3: 410 },
    { x1: 330, y1: 350, x2: 310, y2: 410, x3: 350, y3: 410 },
];

function pinballInit() {
    _pbScore = 0; _pbBalls = 3; _pbMultiplier = 1; _pbParticles = [];
    _pbHigh = parseInt(localStorage.getItem('mt_pb_high')) || _pbHigh || 0;
    PB_TARGETS.forEach(t => t.hit = false);
    PB_BUMPERS.forEach(b => { b._flash = 0; });
    document.getElementById('pb-score').textContent = '0';
    document.getElementById('pb-ball').textContent = '3';
    document.getElementById('pb-high').textContent = _pbHigh;
    _pbBall = null;
    pinballSpawnBall();
    if (!_pbRunning) { _pbRunning = true; pinballLoop(); }
}

function pinballSpawnBall() {
    _pbBall = { x: 377, y: 460, vx: 0, vy: 0, r: 7, active: false };
    _pbLaunching = false; _pbLaunchPower = 0;
}

function pinballLoop() {
    if (!_pbRunning) return;
    const canvas = document.getElementById('pinball-canvas');
    if (!canvas || canvas.offsetParent === null) { _pbRunning = false; return; }
    const ctx = canvas.getContext('2d');
    if (!ctx) { _pbRunning = false; return; }
    if (!document.hidden) { pinballUpdate(); pinballDraw(ctx); }
    _pbRAF = requestAnimationFrame(pinballLoop);
}

function _pbTone(freq, dur) {
    try {
        const ac = new (window.AudioContext || window.webkitAudioContext)();
        const o = ac.createOscillator(); const g = ac.createGain();
        o.type = 'square'; o.frequency.value = freq;
        g.gain.setValueAtTime(0.06, ac.currentTime);
        g.gain.exponentialRampToValueAtTime(0.001, ac.currentTime + dur);
        o.connect(g); g.connect(ac.destination);
        o.start(); o.stop(ac.currentTime + dur);
    } catch (_) {}
}

function _pbSpawnParticles(x, y, color, count) {
    for (let i = 0; i < count; i++) {
        const angle = Math.random() * Math.PI * 2;
        const speed = 1 + Math.random() * 3;
        _pbParticles.push({ x, y, vx: Math.cos(angle) * speed, vy: Math.sin(angle) * speed, life: 20 + Math.random() * 15, color });
    }
}

function pinballUpdate() {
    if (!_pbBall) return;
    /* Animate flippers smoothly */
    const flLTarget = _pbFlipL ? -0.5 : 0.35;
    const flRTarget = _pbFlipR ? Math.PI + 0.5 : Math.PI - 0.35;
    _pbFlipLAnim += (flLTarget - _pbFlipLAnim) * PB_FLIP_SPEED;
    _pbFlipRAnim += (flRTarget - _pbFlipRAnim) * PB_FLIP_SPEED;
    /* Particles */
    _pbParticles = _pbParticles.filter(p => {
        p.x += p.vx; p.y += p.vy; p.life--;
        p.vx *= 0.96; p.vy *= 0.96;
        return p.life > 0;
    });
    /* Launcher */
    if (_pbLaunching) {
        _pbLaunchPower = Math.min(_pbLaunchPower + 0.5, 16);
        return;
    }
    if (!_pbBall.active) return;
    /* Physics */
    _pbBall.vy += PB_GRAVITY;
    /* Friction */
    _pbBall.vx *= 0.999;
    /* Integração em sub-passos: a bola nunca anda mais que ~5px por passo, então
       não atravessa as paredes finas mesmo em alta velocidade (anti-tunneling) */
    const _pbSpeed = Math.sqrt(_pbBall.vx * _pbBall.vx + _pbBall.vy * _pbBall.vy);
    const _pbSteps = Math.max(1, Math.ceil(_pbSpeed / 5));
    for (let _s = 0; _s < _pbSteps; _s++) {
        _pbBall.x += _pbBall.vx / _pbSteps;
        _pbBall.y += _pbBall.vy / _pbSteps;
        /* Wall collisions (line segments) — normal calculada do ponto mais próximo da
           parede em direção à bola, então funciona com qualquer ordem dos pontos */
        for (const w of PB_WALLS) {
            const cx0 = w.x2 - w.x1, cy0 = w.y2 - w.y1;
            const lenSq = cx0 * cx0 + cy0 * cy0;
            const t = lenSq ? Math.max(0, Math.min(1, ((_pbBall.x - w.x1) * cx0 + (_pbBall.y - w.y1) * cy0) / lenSq)) : 0;
            const px = w.x1 + t * cx0, py = w.y1 + t * cy0;
            let nx = _pbBall.x - px, ny = _pbBall.y - py;
            let d = Math.sqrt(nx * nx + ny * ny);
            if (d < _pbBall.r + 2) {
                if (d < 0.0001) { /* bola exatamente sobre a parede: usa a perpendicular */
                    nx = -cy0; ny = cx0; d = Math.sqrt(nx * nx + ny * ny) || 1;
                }
                const ux = nx / d, uy = ny / d; /* aponta da parede para a bola */
                const dot = _pbBall.vx * ux + _pbBall.vy * uy;
                if (dot < 0) {
                    _pbBall.vx -= 1.6 * dot * ux;
                    _pbBall.vy -= 1.6 * dot * uy;
                }
                /* empurra a bola totalmente para fora da parede */
                const pen = _pbBall.r + 2 - d;
                _pbBall.x += ux * pen;
                _pbBall.y += uy * pen;
            }
        }
    }
    /* Bumpers */
    for (const b of PB_BUMPERS) {
        const dx = _pbBall.x - b.x, dy = _pbBall.y - b.y;
        const dist = Math.sqrt(dx * dx + dy * dy);
        if (dist < _pbBall.r + b.r) {
            const angle = Math.atan2(dy, dx);
            const speed = Math.sqrt(_pbBall.vx * _pbBall.vx + _pbBall.vy * _pbBall.vy);
            const bounce = Math.max(speed * 1.1, 6);
            _pbBall.vx = Math.cos(angle) * bounce;
            _pbBall.vy = Math.sin(angle) * bounce;
            _pbBall.x = b.x + Math.cos(angle) * (b.r + _pbBall.r + 1);
            _pbBall.y = b.y + Math.sin(angle) * (b.r + _pbBall.r + 1);
            b._flash = 10;
            pbAddScore(b.pts);
            _pbTone(600 + b.pts * 2, 0.08);
            _pbSpawnParticles(b.x, b.y, '#ff6644', 5);
        }
        if (b._flash > 0) b._flash--;
    }
    /* Slingshots */
    for (const s of PB_SLINGS) {
        const cx = (s.x1 + s.x2 + s.x3) / 3, cy = (s.y1 + s.y2 + s.y3) / 3;
        const d = Math.sqrt((_pbBall.x - cx) ** 2 + (_pbBall.y - cy) ** 2);
        if (d < _pbBall.r + 25) {
            const sides = [
                { x1: s.x1, y1: s.y1, x2: s.x2, y2: s.y2 },
                { x1: s.x2, y1: s.y2, x2: s.x3, y2: s.y3 },
                { x1: s.x3, y1: s.y3, x2: s.x1, y2: s.y1 },
            ];
            for (const seg of sides) {
                const sd = pbPointLineDist(_pbBall.x, _pbBall.y, seg.x1, seg.y1, seg.x2, seg.y2);
                if (sd < _pbBall.r + 3) {
                    const nx = -(_pbBall.y - cy), ny = _pbBall.x - cx;
                    const nl = Math.sqrt(nx * nx + ny * ny) || 1;
                    _pbBall.vx += (nx / nl) * 5;
                    _pbBall.vy += (ny / nl) * 5;
                    s._flash = 8;
                    pbAddScore(50);
                    _pbTone(400, 0.05);
                    break;
                }
            }
        }
        if (s._flash > 0) s._flash--;
    }
    /* Targets */
    for (const t of PB_TARGETS) {
        if (t.hit) { if (t._flash > 0) t._flash--; continue; }
        if (_pbBall.x + _pbBall.r > t.x && _pbBall.x - _pbBall.r < t.x + t.w &&
            _pbBall.y + _pbBall.r > t.y && _pbBall.y - _pbBall.r < t.y + t.h) {
            t.hit = true;
            t._flash = 20;
            if (t.w > t.h) _pbBall.vy = -Math.abs(_pbBall.vy) - 2;
            else _pbBall.vx = -_pbBall.vx;
            pbAddScore(t.pts);
            _pbTone(900, 0.1);
            _pbSpawnParticles(t.x + t.w / 2, t.y + t.h / 2, '#ffcc00', 4);
        }
        if (t._flash > 0) t._flash--;
    }
    /* All targets hit = multiplier + reset */
    if (PB_TARGETS.every(t => t.hit)) {
        _pbMultiplier++;
        PB_TARGETS.forEach(t => t.hit = false);
        pbAddScore(5000);
        _pbTone(1200, 0.2);
        showNotif('🏓 Pinball', `Combo x${_pbMultiplier}! +5000`);
    }
    /* Flippers collision */
    const flLEx = PB_FL_X + Math.cos(_pbFlipLAnim) * PB_FLIP_LEN;
    const flLEy = PB_FLIP_Y + Math.sin(_pbFlipLAnim) * PB_FLIP_LEN;
    if (pbPointLineDist(_pbBall.x, _pbBall.y, PB_FL_X, PB_FLIP_Y, flLEx, flLEy) < _pbBall.r + 6) {
        const power = _pbFlipL ? 8 : 1.5;
        const hitPos = (_pbBall.x - PB_FL_X) / PB_FLIP_LEN;
        _pbBall.vy = -Math.abs(_pbBall.vy) * 0.3 - power;
        _pbBall.vx += (_pbFlipL ? 2.5 : 0.3) * (0.5 + hitPos);
        _pbBall.y = Math.min(_pbBall.y, PB_FLIP_Y - _pbBall.r - 7);
        if (_pbFlipL) _pbTone(300, 0.04);
    }
    const flREx = PB_FR_X + Math.cos(_pbFlipRAnim) * PB_FLIP_LEN;
    const flREy = PB_FLIP_Y + Math.sin(_pbFlipRAnim) * PB_FLIP_LEN;
    if (pbPointLineDist(_pbBall.x, _pbBall.y, PB_FR_X, PB_FLIP_Y, flREx, flREy) < _pbBall.r + 6) {
        const power = _pbFlipR ? 8 : 1.5;
        const hitPos = (PB_FR_X - _pbBall.x) / PB_FLIP_LEN;
        _pbBall.vy = -Math.abs(_pbBall.vy) * 0.3 - power;
        _pbBall.vx -= (_pbFlipR ? 2.5 : 0.3) * (0.5 + hitPos);
        _pbBall.y = Math.min(_pbBall.y, PB_FLIP_Y - _pbBall.r - 7);
        if (_pbFlipR) _pbTone(300, 0.04);
    }
    /* Drain */
    if (_pbBall.y > PB_H + 10) {
        _pbBalls--;
        _pbMultiplier = 1;
        document.getElementById('pb-ball').textContent = _pbBalls;
        if (_pbBalls <= 0) {
            if (_pbScore > _pbHigh) { _pbHigh = _pbScore; document.getElementById('pb-high').textContent = _pbHigh; }
            showNotif('🏓 Pinball', `Game Over! Score: ${_pbScore}`);
            _pbBalls = 3; _pbScore = 0;
            document.getElementById('pb-ball').textContent = '3';
            document.getElementById('pb-score').textContent = '0';
            PB_TARGETS.forEach(t => t.hit = false);
        }
        _pbTone(150, 0.3);
        pinballSpawnBall();
    }
    /* Speed cap */
    const maxV = 14;
    if (Math.abs(_pbBall.vx) > maxV) _pbBall.vx = Math.sign(_pbBall.vx) * maxV;
    if (Math.abs(_pbBall.vy) > maxV) _pbBall.vy = Math.sign(_pbBall.vy) * maxV;
    /* Rede de segurança: impede a bola de atravessar as paredes laterais em alta velocidade */
    if (_pbBall.x < 18) { _pbBall.x = 18; _pbBall.vx = Math.abs(_pbBall.vx); }
    if (_pbBall.x > 399) { _pbBall.x = 399; _pbBall.vx = -Math.abs(_pbBall.vx); }
}

function pbPointLineDist(px, py, x1, y1, x2, y2) {
    const A = px - x1, B = py - y1, C = x2 - x1, D = y2 - y1;
    const dot = A * C + B * D, lenSq = C * C + D * D;
    let t = lenSq !== 0 ? Math.max(0, Math.min(1, dot / lenSq)) : 0;
    const cx = x1 + t * C, cy = y1 + t * D;
    return Math.sqrt((px - cx) * (px - cx) + (py - cy) * (py - cy));
}

function pbAddScore(pts) {
    _pbScore += pts * _pbMultiplier;
    document.getElementById('pb-score').textContent = _pbScore;
}

function pinballDraw(ctx) {
    /* Background */
    const bgGrad = ctx.createLinearGradient(0, 0, 0, PB_H);
    bgGrad.addColorStop(0, '#080828');
    bgGrad.addColorStop(0.5, '#0a0a30');
    bgGrad.addColorStop(1, '#060618');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, PB_W, PB_H);
    /* Stars */
    ctx.fillStyle = 'rgba(255,255,255,0.35)';
    for (let i = 0; i < 60; i++) {
        const sx = (i * 97 + 13) % PB_W, sy = (i * 73 + 29) % PB_H;
        const sz = (i % 3 === 0) ? 2 : 1;
        ctx.fillRect(sx, sy, sz, sz);
    }
    /* Wall segments */
    ctx.strokeStyle = '#3366cc';
    ctx.lineWidth = 3;
    ctx.lineCap = 'round';
    for (const w of PB_WALLS) {
        ctx.beginPath();
        ctx.moveTo(w.x1, w.y1);
        ctx.lineTo(w.x2, w.y2);
        ctx.stroke();
    }
    /* Wall glow */
    ctx.strokeStyle = 'rgba(50,100,200,0.15)';
    ctx.lineWidth = 8;
    for (const w of PB_WALLS) {
        ctx.beginPath();
        ctx.moveTo(w.x1, w.y1);
        ctx.lineTo(w.x2, w.y2);
        ctx.stroke();
    }
    /* Slingshots */
    for (const s of PB_SLINGS) {
        const flash = s._flash > 0;
        ctx.beginPath();
        ctx.moveTo(s.x1, s.y1); ctx.lineTo(s.x2, s.y2); ctx.lineTo(s.x3, s.y3); ctx.closePath();
        ctx.fillStyle = flash ? 'rgba(255,100,50,0.5)' : 'rgba(60,80,140,0.4)';
        ctx.fill();
        ctx.strokeStyle = flash ? '#ff6644' : '#4466aa';
        ctx.lineWidth = 2;
        ctx.stroke();
    }
    /* Lane guides (decorative) */
    ctx.strokeStyle = 'rgba(80,120,200,0.2)';
    ctx.lineWidth = 1;
    ctx.setLineDash([4, 4]);
    ctx.beginPath();
    ctx.moveTo(110, 80); ctx.lineTo(110, 340);
    ctx.moveTo(290, 80); ctx.lineTo(290, 340);
    ctx.stroke();
    ctx.setLineDash([]);
    /* Bumpers */
    for (const b of PB_BUMPERS) {
        const flash = b._flash > 0;
        /* Glow */
        if (flash) {
            ctx.beginPath();
            ctx.arc(b.x, b.y, b.r + 6, 0, Math.PI * 2);
            ctx.fillStyle = 'rgba(255,100,50,0.3)';
            ctx.fill();
        }
        const grad = ctx.createRadialGradient(b.x - 4, b.y - 4, 2, b.x, b.y, b.r);
        grad.addColorStop(0, flash ? '#fff' : '#ff7755');
        grad.addColorStop(0.7, flash ? '#ff6633' : '#cc3311');
        grad.addColorStop(1, flash ? '#ff4422' : '#661100');
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r, 0, Math.PI * 2);
        ctx.fillStyle = grad;
        ctx.fill();
        ctx.strokeStyle = flash ? '#fff' : '#ff8866';
        ctx.lineWidth = 2;
        ctx.stroke();
        /* Ring */
        ctx.beginPath();
        ctx.arc(b.x, b.y, b.r - 4, 0, Math.PI * 2);
        ctx.strokeStyle = 'rgba(255,255,255,0.25)';
        ctx.lineWidth = 1;
        ctx.stroke();
        ctx.fillStyle = '#fff';
        ctx.font = 'bold 9px monospace';
        ctx.textAlign = 'center';
        ctx.fillText(b.pts, b.x, b.y + 3);
    }
    /* Targets */
    for (const t of PB_TARGETS) {
        if (t.hit) {
            ctx.fillStyle = t._flash > 0 ? `rgba(255,200,0,${t._flash / 20})` : '#222';
            ctx.fillRect(t.x, t.y, t.w, t.h);
        } else {
            ctx.shadowColor = '#ffcc00';
            ctx.shadowBlur = 8;
            ctx.fillStyle = '#ffcc00';
            ctx.fillRect(t.x, t.y, t.w, t.h);
            ctx.shadowBlur = 0;
            /* Inner glow */
            ctx.fillStyle = '#ffe866';
            ctx.fillRect(t.x + 1, t.y + 1, Math.max(t.w - 2, 1), Math.max(t.h - 2, 1));
        }
    }
    /* Particles */
    for (const p of _pbParticles) {
        ctx.globalAlpha = p.life / 35;
        ctx.fillStyle = p.color;
        ctx.fillRect(p.x - 1, p.y - 1, 3, 3);
    }
    ctx.globalAlpha = 1;
    /* Flippers */
    ctx.lineCap = 'round';
    /* Left */
    const flLEx = PB_FL_X + Math.cos(_pbFlipLAnim) * PB_FLIP_LEN;
    const flLEy = PB_FLIP_Y + Math.sin(_pbFlipLAnim) * PB_FLIP_LEN;
    ctx.beginPath(); ctx.moveTo(PB_FL_X, PB_FLIP_Y); ctx.lineTo(flLEx, flLEy);
    ctx.strokeStyle = '#44aaff'; ctx.lineWidth = 12; ctx.stroke();
    ctx.strokeStyle = 'rgba(100,180,255,0.5)'; ctx.lineWidth = 5; ctx.stroke();
    /* Left pivot dot */
    ctx.beginPath(); ctx.arc(PB_FL_X, PB_FLIP_Y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#2288ee'; ctx.fill();
    /* Right */
    const flREx = PB_FR_X + Math.cos(_pbFlipRAnim) * PB_FLIP_LEN;
    const flREy = PB_FLIP_Y + Math.sin(_pbFlipRAnim) * PB_FLIP_LEN;
    ctx.beginPath(); ctx.moveTo(PB_FR_X, PB_FLIP_Y); ctx.lineTo(flREx, flREy);
    ctx.strokeStyle = '#44aaff'; ctx.lineWidth = 12; ctx.stroke();
    ctx.strokeStyle = 'rgba(100,180,255,0.5)'; ctx.lineWidth = 5; ctx.stroke();
    /* Right pivot dot */
    ctx.beginPath(); ctx.arc(PB_FR_X, PB_FLIP_Y, 4, 0, Math.PI * 2);
    ctx.fillStyle = '#2288ee'; ctx.fill();
    /* Ball */
    if (_pbBall) {
        /* Ball shadow */
        ctx.beginPath();
        ctx.arc(_pbBall.x + 2, _pbBall.y + 2, _pbBall.r, 0, Math.PI * 2);
        ctx.fillStyle = 'rgba(0,0,0,0.4)';
        ctx.fill();
        /* Ball */
        const bGrad = ctx.createRadialGradient(_pbBall.x - 2, _pbBall.y - 2, 1, _pbBall.x, _pbBall.y, _pbBall.r);
        bGrad.addColorStop(0, '#fff');
        bGrad.addColorStop(0.4, '#e8e8f0');
        bGrad.addColorStop(1, '#8888aa');
        ctx.beginPath();
        ctx.arc(_pbBall.x, _pbBall.y, _pbBall.r, 0, Math.PI * 2);
        ctx.fillStyle = bGrad;
        ctx.fill();
        ctx.strokeStyle = 'rgba(255,255,255,0.4)';
        ctx.lineWidth = 1;
        ctx.stroke();
    }
    /* Launch power bar */
    if (_pbLaunching && _pbBall && !_pbBall.active) {
        ctx.fillStyle = '#1a1a2e';
        ctx.fillRect(374, 465, 14, -65);
        ctx.strokeStyle = '#3366cc';
        ctx.lineWidth = 1;
        ctx.strokeRect(374, 465, 14, -65);
        const h = (_pbLaunchPower / 16) * 62;
        const hue = 120 - (_pbLaunchPower / 16) * 120;
        ctx.fillStyle = `hsl(${hue}, 100%, 50%)`;
        ctx.fillRect(375, 464, 12, -h);
    }
    /* Multiplier indicator */
    if (_pbMultiplier > 1) {
        ctx.fillStyle = '#0f0';
        ctx.font = 'bold 11px monospace';
        ctx.textAlign = 'left';
        ctx.fillText(`x${_pbMultiplier}`, 30, PB_H - 5);
    }
    ctx.lineCap = 'butt';
}

function pinballStop() {
    _pbRunning = false;
    if (_pbRAF) { cancelAnimationFrame(_pbRAF); _pbRAF = null; }
}

/* Pinball keyboard */
document.addEventListener('keydown', e => {
    const pbWin = document.getElementById('win-pinball');
    if (!pbWin || pbWin.style.display === 'none') return;
    if (e.key === 'z' || e.key === 'Z' || e.key === 'ArrowLeft') { _pbFlipL = 1; e.preventDefault(); }
    if (e.key === 'm' || e.key === 'M' || e.key === 'ArrowRight') { _pbFlipR = 1; e.preventDefault(); }
    if ((e.key === ' ' || e.key === 'ArrowDown') && _pbBall && !_pbBall.active) { _pbLaunching = true; e.preventDefault(); }
});
document.addEventListener('keyup', e => {
    if (e.key === 'z' || e.key === 'Z' || e.key === 'ArrowLeft') _pbFlipL = 0;
    if (e.key === 'm' || e.key === 'M' || e.key === 'ArrowRight') _pbFlipR = 0;
    if ((e.key === ' ' || e.key === 'ArrowDown') && _pbLaunching) {
        _pbLaunching = false;
        if (_pbBall && !_pbBall.active) {
            _pbBall.active = true;
            /* piso de força: garante que a bola sempre alcance o defletor e entre em jogo */
            _pbBall.vy = -Math.max(_pbLaunchPower, 13.5);
            _pbBall.vx = -0.5 + Math.random();
            _pbLaunchPower = 0;
            _pbTone(200, 0.1);
        }
    }
});

