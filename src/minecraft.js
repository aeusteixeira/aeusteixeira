/* ============================================================
   MINECRAFT 3D — Windows XP Edition
   Raycaster voxel 3D com texturas procedurais 16×16 por face
   ============================================================ */
(function () {
    const RW = 220, RH = 140;
    const FOV    = Math.PI / 2.5;
    const HTAN   = Math.tan(FOV / 2);
    const ASPECT = RW / RH;
    const MAX_D  = 32;

    const WX = 32, WY = 20, WZ = 32;
    const B = {AIR:0,GRASS:1,DIRT:2,STONE:3,WOOD:4,LEAVES:5,SAND:6,WATER:7,BEDROCK:8,PLANK:9,GLASS:10,GOLD:11};
    const HOTBAR  = [B.GRASS,B.DIRT,B.STONE,B.WOOD,B.LEAVES,B.SAND,B.PLANK,B.GLASS,B.GOLD];
    const HNAMES  = ['Grama','Terra','Pedra','Madeira','Folhas','Areia','Tábua','Vidro','Ouro'];
    const HCOLORS = ['#5D9E3A','#8B6340','#888','#7C5C2A','#2D7A2D','#D4C46A','#B08040','#A8D8F0','#FFD700'];

    /* brilho por face: 0=topo 1=baixo 2=Z 3=Z' 4=X 5=X' */
    const BRIGHT = [1.0, 0.35, 0.70, 0.80, 0.60, 0.90];

    /* ---- Texturas procedurais 16×16 (pixel art estilo Minecraft) ---- */
    const TS = 16;

    /* hash determinístico → [0,1) */
    function ph(x, y, s) {
        const n = Math.sin(x * 127.1 + y * 311.7 + s * 74.3) * 43758.5453;
        return n - Math.floor(n);
    }

    /* constrói Uint8Array(TS*TS*3) com função fn(u,v) → [r,g,b] */
    function mkTex(fn) {
        const d = new Uint8Array(TS * TS * 3);
        for (let v = 0; v < TS; v++)
            for (let u = 0; u < TS; u++) {
                const [r, g, b] = fn(u, v);
                const i = (v * TS + u) * 3;
                d[i] = r; d[i+1] = g; d[i+2] = b;
            }
        return d;
    }

    /* amostra textura em UV ∈ [0,1] */
    function smpTex(tex, u, v) {
        const ui = Math.min(TS-1, Math.max(0, (u * TS) | 0));
        const vi = Math.min(TS-1, Math.max(0, (v * TS) | 0));
        const i  = (vi * TS + ui) * 3;
        return [tex[i], tex[i+1], tex[i+2]];
    }

    /* TX[bloco] = [texTopo, texLado] */
    const TX = {
        [B.GRASS]: [
            /* topo – verde com variação */
            mkTex((u, v) => {
                const n = ph(u, v, 1), m = ph(u*2, v*2, 2) > 0.85 ? 0.82 : 1;
                return [(78+n*18)*m|0, (148+n*30)*m|0, (52+n*14)*m|0];
            }),
            /* lado – faixa verde no topo, terra embaixo */
            mkTex((u, v) => {
                if (v < 3) { const n=ph(u,v,3); return [78+n*18|0, 148+n*25|0, 52+n*12|0]; }
                const n = ph(u, v, 4);
                return [118+n*28|0, 82+n*20|0, 52+n*14|0];
            }),
        ],
        [B.DIRT]: (() => {
            const t = mkTex((u,v)=>{ const n=ph(u,v,5); return [118+n*28|0, 82+n*20|0, 52+n*14|0]; });
            return [t, t];
        })(),
        [B.STONE]: (() => {
            const t = mkTex((u,v)=>{
                const n = ph(u,v,6);
                const ck = (ph(u*2,v,7)<0.09 || ph(u,v*2,8)<0.09) ? 0.68 : 1;
                const c = (105+n*32)*ck|0;
                return [c, c, c];
            });
            return [t, t];
        })(),
        [B.WOOD]: [
            /* topo – anéis concêntricos (corte de madeira) */
            mkTex((u,v)=>{
                const cx=u-7.5, cy=v-7.5, d=Math.sqrt(cx*cx+cy*cy);
                const ring = Math.sin(d*1.5)*0.4+0.5, n=ph(u,v,9)*0.12;
                return [108+ring*42+n*18|0, 72+ring*26+n*12|0, 35+ring*14|0];
            }),
            /* lado – grão vertical */
            mkTex((u,v)=>{
                const n=ph(u,v,10), g=ph(u*4,v*0.2,11)*18;
                return [118+n*18-g|0, 82+n*12-g*0.7|0, 42+n*10|0];
            }),
        ],
        [B.LEAVES]: (() => {
            const t = mkTex((u,v)=>{
                const n=ph(u,v,12), sp=ph(u*1.8,v*1.8,13);
                if (sp<0.13) return [24+n*12|0, 88+n*18|0, 16+n*8|0];
                return [47+n*20|0, 128+n*22|0, 29+n*12|0];
            });
            return [t, t];
        })(),
        [B.SAND]: (() => {
            const t = mkTex((u,v)=>{ const n=ph(u,v,14); return [208+n*18|0, 192+n*16|0, 118+n*18|0]; });
            return [t, t];
        })(),
        [B.WATER]: (() => {
            const t = mkTex((u,v)=>{
                const w=ph(u*0.7,v*0.7,15), w2=ph(u*1.4,v*0.5,16);
                return [22+w*12|0, 82+w2*22|0, 182+w*28|0];
            });
            return [t, t];
        })(),
        [B.BEDROCK]: (() => {
            const t = mkTex((u,v)=>{
                const n=ph(u,v,17), p=ph((u/4)|0,(v/4)|0,18);
                const base = p<0.38 ? 22 : 52;
                return [base+n*14|0, base+n*14|0, base+n*14|0];
            });
            return [t, t];
        })(),
        [B.PLANK]: (() => {
            const t = mkTex((u,v)=>{
                const n=ph(u,v,19);
                const lh = (v%8===0) ? 0.62 : 1.0;
                const lv = (u===8&&v<8)||(u===0) ? 0.7 : lh;
                return [(152+n*22)*lv|0, (102+n*16)*lv|0, (52+n*10)*lv|0];
            });
            return [t, t];
        })(),
        [B.GLASS]: (() => {
            const t = mkTex((u,v)=>{
                if (u===0||u===15||v===0||v===15) return [152, 192, 228];
                if (u===1||u===14||v===1||v===14) return [175, 210, 238];
                const n=ph(u,v,20);
                if (n<0.04) return [185, 218, 245];
                return [210, 232, 252];
            });
            return [t, t];
        })(),
        [B.GOLD]: [
            mkTex((u,v)=>{
                const n=ph(u,v,21);
                const cross=(u>=5&&u<=10&&(v===5||v===10))||(v>=5&&v<=10&&(u===5||u===10));
                if (cross) return [198, 155, 2];
                return [252, 208+n*18|0, 12+n*14|0];
            }),
            mkTex((u,v)=>{ const n=ph(u,v,21); return [252, 208+n*18|0, 12+n*14|0]; }),
        ],
    };

    function getTexCol(block, face, u, v) {
        const t = TX[block];
        if (!t) return [128, 128, 128];
        return smpTex(face === 0 ? t[0] : t[1], u, v);
    }

    let world3d = null, mc3dReady = false, mc3dRunning = false, mc3dRaf = null;
    let cam = {x:16, y:12, z:16, yaw:0.4, pitch:0.0};
    let keys = {}, selSlot = 0;
    let c3d, ctx3d, imgData, pdata;
    let hotbar3d, blockLbl3d;
    let lastT = 0;

    /* ---------- Geração do mundo ---------- */
    function genWorld3d() {
        world3d = Array.from({length:WX}, (_, x) =>
            Array.from({length:WY}, (_, y) =>
                Array.from({length:WZ}, (_, z) => {
                    if (y === 0) return B.BEDROCK;
                    const hh = 4 + Math.round(Math.sin(x*0.5)*1.5 + Math.cos(z*0.45)*1.5);
                    if (y < hh - 2) return B.STONE;
                    if (y < hh)     return B.DIRT;
                    if (y === hh)   return B.GRASS;
                    return B.AIR;
                })
            )
        );
        [[6,6],[14,22],[22,10],[26,26],[10,18]].forEach(([tx,tz]) => {
            if (tx >= WX || tz >= WZ) return;
            let sy = 1;
            for (let y = WY-1; y >= 0; y--) if (world3d[tx][y][tz] !== B.AIR) { sy = y; break; }
            const top = sy + 1;
            for (let i = 0; i < 4 && top+i < WY; i++) world3d[tx][top+i][tz] = B.WOOD;
            for (let dy = -1; dy <= 2; dy++)
                for (let dx = -2; dx <= 2; dx++)
                    for (let dz = -2; dz <= 2; dz++) {
                        if (dx===0 && dz===0 && dy < 2) continue;
                        if (Math.abs(dx)===2 && Math.abs(dz)===2) continue;
                        const lx=tx+dx, ly=top+3+dy, lz=tz+dz;
                        if (lx>=0&&lx<WX&&ly>=0&&ly<WY&&lz>=0&&lz<WZ&&world3d[lx][ly][lz]===B.AIR)
                            world3d[lx][ly][lz] = B.LEAVES;
                    }
        });
        genHouse3d();
    }

    function genHouse3d() {
        const cx = 20, cz = 20;
        const sb = (x,y,z,b) => { if(x>=0&&x<WX&&y>=0&&y<WY&&z>=0&&z<WZ) world3d[x][y][z]=b; };
        let gy = 1;
        for (let y = WY-1; y >= 0; y--) if (world3d[cx][y][cz] !== B.AIR) { gy = y; break; }
        const base = gy + 1;

        /* limpa interior + acima */
        for (let dx = -2; dx <= 2; dx++)
            for (let dz = -2; dz <= 2; dz++)
                for (let h = 0; h <= 4; h++) sb(cx+dx, base+h, cz+dz, B.AIR);

        /* paredes – 3 fileiras */
        for (let h = 0; h < 3; h++)
            for (let i = -2; i <= 2; i++) {
                sb(cx+i, base+h, cz-2, B.PLANK);
                sb(cx+i, base+h, cz+2, B.PLANK);
                sb(cx-2, base+h, cz+i, B.PLANK);
                sb(cx+2, base+h, cz+i, B.PLANK);
            }

        /* teto plano */
        for (let dx = -2; dx <= 2; dx++)
            for (let dz = -2; dz <= 2; dz++)
                sb(cx+dx, base+3, cz+dz, B.PLANK);

        /* pilares de madeira nos cantos */
        for (let h = 0; h < 4; h++) {
            sb(cx-2, base+h, cz-2, B.WOOD);
            sb(cx+2, base+h, cz-2, B.WOOD);
            sb(cx-2, base+h, cz+2, B.WOOD);
            sb(cx+2, base+h, cz+2, B.WOOD);
        }

        /* porta (frente: dz=-2, dx=0, h=0 e h=1) */
        sb(cx, base,   cz-2, B.AIR);
        sb(cx, base+1, cz-2, B.AIR);

        /* janelas de vidro */
        sb(cx-1, base+1, cz-2, B.GLASS);
        sb(cx+1, base+1, cz-2, B.GLASS);
        sb(cx-1, base+1, cz+2, B.GLASS);
        sb(cx+1, base+1, cz+2, B.GLASS);
        sb(cx-2, base+1, cz-1, B.GLASS);
        sb(cx-2, base+1, cz+1, B.GLASS);
        sb(cx+2, base+1, cz-1, B.GLASS);
        sb(cx+2, base+1, cz+1, B.GLASS);
    }

    /* ---------- DDA 3D ---------- */
    function castRay(ox, oy, oz, dx, dy, dz) {
        let x = ox|0, y = oy|0, z = oz|0;
        const stepX = dx>=0?1:-1, stepY = dy>=0?1:-1, stepZ = dz>=0?1:-1;
        const tDX = Math.abs(dx)<1e-9 ? 1e18 : 1/Math.abs(dx);
        const tDY = Math.abs(dy)<1e-9 ? 1e18 : 1/Math.abs(dy);
        const tDZ = Math.abs(dz)<1e-9 ? 1e18 : 1/Math.abs(dz);
        let tmX = dx>=0 ? (x+1-ox)*tDX : (ox-x)*tDX;
        let tmY = dy>=0 ? (y+1-oy)*tDY : (oy-y)*tDY;
        let tmZ = dz>=0 ? (z+1-oz)*tDZ : (oz-z)*tDZ;
        let t = 0, face = 0, px = x, py2 = y, pz = z;
        for (let s = 0; s < 128; s++) {
            if (t > MAX_D) return null;
            if (x>=0&&x<WX&&y>=0&&y<WY&&z>=0&&z<WZ&&world3d[x][y][z]!==B.AIR)
                return {b:world3d[x][y][z], x, y, z, face, t, px, py:py2, pz};
            px = x; py2 = y; pz = z;
            if (tmX < tmY && tmX < tmZ) {
                t = tmX; tmX += tDX; x += stepX; face = stepX>0?5:4;
            } else if (tmY < tmZ) {
                t = tmY; tmY += tDY; y += stepY; face = stepY>0?1:0;
            } else {
                t = tmZ; tmZ += tDZ; z += stepZ; face = stepZ>0?3:2;
            }
        }
        return null;
    }

    /* ---------- Renderização com Texturas ---------- */
    function render3d() {
        if (!pdata || !world3d) return;
        const cosY = Math.cos(cam.yaw),  sinY = Math.sin(cam.yaw);
        const cosP = Math.cos(cam.pitch), sinP = Math.sin(cam.pitch);
        const fwX = sinY*cosP, fwY = sinP,  fwZ = cosY*cosP;
        const rtX = cosY,      rtY = 0,      rtZ = -sinY;
        const upX = -sinY*sinP, upY = cosP,  upZ = cosY*sinP;

        for (let py = 0; py < RH; py++) {
            const vf = (0.5 - py/RH) * 2 * (HTAN/ASPECT);
            for (let px = 0; px < RW; px++) {
                const hf = ((px/RW) - 0.5) * 2 * HTAN;
                const rdx = fwX + hf*rtX + vf*upX;
                const rdy = fwY +           vf*upY;
                const rdz = fwZ + hf*rtZ + vf*upZ;
                const rl  = Math.sqrt(rdx*rdx + rdy*rdy + rdz*rdz);
                const ndx = rdx/rl, ndy = rdy/rl, ndz = rdz/rl;
                const hit = castRay(cam.x, cam.y, cam.z, ndx, ndy, ndz);
                let r, g, b;
                if (!hit) {
                    /* céu degradê azul (topo=azul profundo, horizonte=claro) */
                    const st = py / RH;
                    r = (80 + st*75) | 0;
                    g = (130 + st*65) | 0;
                    b = (240 - st*5) | 0;
                } else {
                    /* ponto exato de colisão → UVs de textura */
                    const hx = cam.x + ndx * hit.t;
                    const hy = cam.y + ndy * hit.t;
                    const hz = cam.z + ndz * hit.t;
                    const fx = hx - Math.floor(hx);
                    const fy = hy - Math.floor(hy);
                    const fz = hz - Math.floor(hz);
                    let u = 0, v = 0;
                    switch (hit.face) {
                        case 0: u=fx;   v=fz;   break; // topo
                        case 1: u=fx;   v=fz;   break; // fundo
                        case 2: u=fx;   v=1-fy; break; // Z
                        case 3: u=1-fx; v=1-fy; break; // Z'
                        case 4: u=fz;   v=1-fy; break; // X
                        case 5: u=1-fz; v=1-fy; break; // X'
                    }
                    const [tc0, tc1, tc2] = getTexCol(hit.b, hit.face, u, v);
                    const br  = BRIGHT[hit.face];
                    r = (tc0*br) | 0;
                    g = (tc1*br) | 0;
                    b = (tc2*br) | 0;
                }
                const i = (py*RW + px) * 4;
                pdata[i]=r; pdata[i+1]=g; pdata[i+2]=b; pdata[i+3]=255;
            }
        }
        /* mira central */
        const cx = RW>>1, cy = RH>>1;
        for (let d = -4; d <= 4; d++) {
            if (!d) continue;
            let i = (cy*RW + cx+d)*4; pdata[i]=pdata[i+1]=pdata[i+2]=220; pdata[i+3]=255;
            i = ((cy+d)*RW + cx)*4;   pdata[i]=pdata[i+1]=pdata[i+2]=220; pdata[i+3]=255;
        }
        ctx3d.putImageData(imgData, 0, 0);
    }

    /* ---------- Update / movimento ---------- */
    function update(dt) {
        const sp = 4*dt, lk = 1.8*dt;
        if (keys['ArrowLeft'])  cam.yaw -= lk;
        if (keys['ArrowRight']) cam.yaw += lk;
        if (keys['ArrowUp'])    cam.pitch = Math.min(1.1,  cam.pitch + lk);
        if (keys['ArrowDown'])  cam.pitch = Math.max(-1.1, cam.pitch - lk);
        const cY = Math.cos(cam.yaw), sY = Math.sin(cam.yaw);
        if (keys['KeyW']) { cam.x += sY*sp; cam.z += cY*sp; }
        if (keys['KeyS']) { cam.x -= sY*sp; cam.z -= cY*sp; }
        if (keys['KeyA']) { cam.x -= cY*sp; cam.z += sY*sp; }
        if (keys['KeyD']) { cam.x += cY*sp; cam.z -= sY*sp; }
        if (keys['Space'])     cam.y += sp;
        if (keys['KeyC'] || keys['ShiftLeft'] || keys['ShiftRight']) cam.y -= sp;
        cam.x = Math.max(0.5, Math.min(WX-0.5, cam.x));
        cam.y = Math.max(0.5, Math.min(WY-0.5, cam.y));
        cam.z = Math.max(0.5, Math.min(WZ-0.5, cam.z));
    }

    function gameLoop(ts) {
        if (!mc3dRunning) return;
        const dt = Math.min(0.05, (ts - lastT) / 1000);
        lastT = ts;
        update(dt);
        render3d();
        mc3dRaf = requestAnimationFrame(gameLoop);
    }

    /* ---------- Interação com blocos ---------- */
    function interact(e) {
        e.preventDefault();
        const cosY = Math.cos(cam.yaw), sinY = Math.sin(cam.yaw);
        const cosP = Math.cos(cam.pitch), sinP = Math.sin(cam.pitch);
        const hit = castRay(cam.x, cam.y, cam.z, sinY*cosP, sinP, cosY*cosP);
        if (!hit) return;
        if (e.button === 0) {
            if (world3d[hit.x][hit.y][hit.z] !== B.BEDROCK) world3d[hit.x][hit.y][hit.z] = B.AIR;
        } else if (e.button === 2) {
            if (hit.px>=0&&hit.px<WX&&hit.py>=0&&hit.py<WY&&hit.pz>=0&&hit.pz<WZ)
                world3d[hit.px][hit.py][hit.pz] = HOTBAR[selSlot];
        }
    }

    /* ---------- Hotbar ---------- */
    function buildHotbar3d() {
        if (!hotbar3d) return;
        hotbar3d.innerHTML = '';
        HOTBAR.forEach((_, i) => {
            const sel = i === selSlot;
            const s = document.createElement('div');
            s.style.cssText = `width:36px;height:36px;background:${HCOLORS[i]};border:3px solid ${sel?'#fff':'#555'};border-radius:3px;cursor:pointer;position:relative;flex-shrink:0;box-shadow:${sel?'0 0 7px #fff':'none'}`;
            s.title = HNAMES[i];
            const n = document.createElement('span');
            n.textContent = i+1;
            n.style.cssText = 'position:absolute;top:1px;left:2px;font-size:9px;color:#fff;text-shadow:1px 1px 0 #000;font-family:monospace';
            s.appendChild(n);
            s.addEventListener('mousedown', ev => {
                ev.stopPropagation(); selSlot = i; buildHotbar3d();
                if (blockLbl3d) blockLbl3d.textContent = 'Bloco: ' + HNAMES[i];
            });
            hotbar3d.appendChild(s);
        });
    }

    /* ---------- Init / Stop ---------- */
    window.mc3dInit = function () {
        c3d       = document.getElementById('mc3d-canvas');
        hotbar3d  = document.getElementById('mc3d-hotbar');
        blockLbl3d= document.getElementById('mc3d-block');
        if (!c3d) return;
        ctx3d   = c3d.getContext('2d');
        imgData = ctx3d.createImageData(RW, RH);
        pdata   = imgData.data;
        if (!mc3dReady) {
            genWorld3d();
            /* spawn acima do terreno */
            const sx = cam.x|0, sz = cam.z|0;
            let spawnY = 1;
            for (let y = WY-1; y >= 0; y--) {
                if (sx>=0&&sx<WX&&sz>=0&&sz<WZ&&world3d[sx][y][sz] !== B.AIR) { spawnY = y+2; break; }
            }
            cam.y = spawnY;
            mc3dReady = true;
        }

        mc3dRunning = false;
        if (mc3dRaf) cancelAnimationFrame(mc3dRaf);
        keys = {};
        buildHotbar3d();
        if (blockLbl3d) blockLbl3d.textContent = 'Bloco: ' + HNAMES[selSlot];

        mc3dRunning = true;
        lastT = performance.now();
        mc3dRaf = requestAnimationFrame(gameLoop);

        if (!c3d._kd) {
            c3d._kd = e => {
                keys[e.code] = true;
                if (['Space','ArrowUp','ArrowDown','ArrowLeft','ArrowRight'].includes(e.code)) e.preventDefault();
                if (e.code && e.code.indexOf('Digit') === 0) {
                    const n = parseInt(e.code.slice(5));
                    if (n >= 1 && n <= HOTBAR.length) { selSlot = n - 1; buildHotbar3d(); if (blockLbl3d) blockLbl3d.textContent = 'Bloco: ' + HNAMES[selSlot]; }
                }
            };
            c3d._ku = e => { keys[e.code] = false; };
        }
        document.addEventListener('keydown', c3d._kd);
        document.addEventListener('keyup',   c3d._ku);

        c3d.oncontextmenu = e => e.preventDefault();
        c3d.onmousedown = e => {
            if (document.pointerLockElement !== c3d) { c3d.requestPointerLock(); return; }
            interact(e);
        };
        c3d.onmousemove = e => {
            if (document.pointerLockElement === c3d) {
                cam.yaw  += e.movementX * 0.003;
                cam.pitch = Math.max(-1.1, Math.min(1.1, cam.pitch - e.movementY * 0.003));
            }
        };
        c3d.onwheel = e => {
            e.preventDefault();
            selSlot = (selSlot + (e.deltaY>0?1:-1) + HOTBAR.length) % HOTBAR.length;
            buildHotbar3d();
            if (blockLbl3d) blockLbl3d.textContent = 'Bloco: ' + HNAMES[selSlot];
        };
    };

    /* controles de toque do celular */
    window.mc3dTouch = {
        key: (code, on) => { keys[code] = on; },
        look: (dx, dy) => { cam.yaw += dx * 0.006; cam.pitch = Math.max(-1.1, Math.min(1.1, cam.pitch - dy * 0.006)); },
        act: button => interact({ button, preventDefault() { } }),
        slot: i => { selSlot = i; buildHotbar3d(); if (blockLbl3d) blockLbl3d.textContent = 'Bloco: ' + HNAMES[i]; }
    };

    window.mc3dStop = function () {
        mc3dRunning = false;
        if (mc3dRaf) cancelAnimationFrame(mc3dRaf);
        if (c3d) {
            document.removeEventListener('keydown', c3d._kd);
            document.removeEventListener('keyup',   c3d._ku);
        }
        keys = {};
        if (document.pointerLockElement === c3d) document.exitPointerLock();
    };
})();
