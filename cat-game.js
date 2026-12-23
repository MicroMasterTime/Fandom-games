// @ts-nocheck
// Сезонность: если страница не определила её сама — определяем здесь
if (typeof SEASON === 'undefined') {
    const _m = new Date().getMonth() + 1;
    window.SEASON = {
        snow: _m === 12 || _m === 1 || _m === 2,
        halloween: _m === 10,
        valentine: _m === 2
    };
}
(function () {
                    const canvas = document.getElementById('catGame');
                    if (!canvas) return;
                    const ctx = canvas.getContext('2d');
                    ctx.imageSmoothingEnabled = false;

                    const W = 480, H = 180, GROUND = 160;
                    const GRAV = 0.3, JUMP = -7.2, SPEED = 1.6;

                    const PAL = {
                        dark: {
                            sky: '#07071a', ground: '#141d29', grass: '#2f4a35',
                            orb: '#e8e0c8', item: '#ffd700', cloud: null
                        },
                        light: {
                            sky: '#aee2ff', ground: '#7d9b6a', grass: '#5d8f5f',
                            orb: '#ffd75e', item: '#e0901f', cloud: '#ffffff'
                        }
                    };
                    const P = () =>
                        document.body.getAttribute('data-theme') === 'light' ? PAL.light : PAL.dark;

                    // Расцветка котика — случайная при каждой перезагрузке страницы
                    const CATS = [
                        { name: 'серый', body: '#ececec', dark: '#c9c9c9', eye: '#3a7d44', nose: '#e79aa0' },
                        { name: 'рыжий', body: '#f2a35c', dark: '#d97f3c', eye: '#2f6d3a', nose: '#c9646f' },
                        { name: 'чёрный', body: '#3a3a44', dark: '#23232c', eye: '#ffd700', nose: '#e08a9b' },
                        { name: 'белый', body: '#ffffff', dark: '#d8d8e0', eye: '#4a90d9', nose: '#f08aa0' },
                        { name: 'сиамский', body: '#f4e3cf', dark: '#7a5a3a', eye: '#2f8fbf', nose: '#d98a8a' },
                        { name: 'дымчатый', body: '#b9c2cf', dark: '#8d97a6', eye: '#8fce5a', nose: '#e79aa0' },
                        { name: 'шоколадный', body: '#8b5a2b', dark: '#5f3d1c', eye: '#ffd700', nose: '#e08a9b' }
                    ];
                    const CAT = CATS[Math.floor(Math.random() * CATS.length)];
    // ===== СЕЗОННЫЕ ЧАСТИЦЫ =====
    const flakes = [];
    if (SEASON.snow) for (let i = 0; i < 60; i++)
        flakes.push({ x: Math.random() * W, y: Math.random() * H, v: 0.25 + Math.random() * 0.7, w: Math.random() < 0.3 ? 2 : 1, ph: Math.random() * 6.28 });

    const bats = [];
    if (SEASON.halloween) for (let i = 0; i < 4; i++)
        bats.push({ x: Math.random() * W, y: 20 + Math.random() * 60, v: 0.3 + Math.random() * 0.5, ph: Math.random() * 6.28 });

    const petals = [];
    if (SEASON.valentine) for (let i = 0; i < 28; i++)
        petals.push({ x: Math.random() * W, y: Math.random() * H, v: 0.3 + Math.random() * 0.6, ph: Math.random() * 6.28 });

    function drawWeather() {
        if (SEASON.snow) {
            ctx.fillStyle = 'rgba(240,246,255,0.9)';
            for (const f of flakes) {
                f.y += f.v;
                f.x += Math.sin(cat.frame / 40 + f.ph) * 0.3;
                if (f.y > H) { f.y = -2; f.x = Math.random() * W; }
                ctx.fillRect(Math.round(f.x), Math.round(f.y), f.w, f.w);
            }
        }
        if (SEASON.halloween) {
            for (const b of bats) {
                b.x += b.v;
                if (b.x > W + 8) { b.x = -8; b.y = 15 + Math.random() * 60; }
                const bx = Math.round(b.x), by = Math.round(b.y + Math.sin(cat.frame / 30 + b.ph) * 3);
                const up = (cat.frame / 6 + b.ph) % 6.28 < 3.14 ? 1 : -1;
                ctx.fillStyle = '#1c1c26';
                ctx.fillRect(bx, by, 3, 2);              // тельце
                ctx.fillRect(bx - 3, by - up, 3, 2);     // крыло машет вверх-вниз
                ctx.fillRect(bx + 3, by - up, 3, 2);
                ctx.fillRect(bx - 1, by + 2, 1, 1);      // лапки
                ctx.fillRect(bx + 2, by + 2, 1, 1);
                ctx.fillStyle = '#ff5a5a';
                ctx.fillRect(bx, by, 1, 1);              // глазки
            }
        }
        if (SEASON.valentine) {
            for (const pt of petals) {
                pt.y += pt.v;
                pt.x += Math.sin(cat.frame / 30 + pt.ph) * 0.5;
                if (pt.y > H) { pt.y = -3; pt.x = Math.random() * W; }
                const px = Math.round(pt.x), py = Math.round(pt.y);
                ctx.fillStyle = '#f5a8c9';
                ctx.fillRect(px, py, 2, 2);
                ctx.fillStyle = '#e879a6';
                ctx.fillRect(px, py + 2, 1, 1);
            }
        }
    }

                    // Жирный пиксельный шрифт 7×10 с прорезями — в духе классического логотипа
                    const FONT = {
                        D: ["1111110", "1111111", "1100011", "1100011", "0100011", "0100011", "1100011", "1100011", "1111111", "1111110"],
                        O: ["0111110", "1111111", "1100011", "1100011", "0100011", "0100011", "1100011", "1100011", "1111111", "0111110"],
                        C: ["0111111", "1111111", "1110000", "1100000", "1100000", "1100000", "1100000", "1100000", "1111111", "0111111"],
                        T: ["1111111", "1111111", "0011100", "0011100", "0011100", "0011100", "0011100", "0011100", "0011100", "0011100"],
                        R: ["1111110", "1111111", "1100011", "1100011", "1111111", "1111110", "1100100", "1100010", "1100011", "1100011"],
                        W: ["1100011", "1100011", "1100011", "1100011", "1100011", "1101011", "1101011", "1101011", "1101011", "0110110"],
                        H: ["1100011", "1100011", "1100011", "1111111", "1111111", "1100011", "1100011", "1100011", "1100011", "1100011"]
                    };

                    // Металлический перелив: цвет строки пикселя — сверху вниз по слитку
                    // Золото с референса: светлый верх → насыщенная середина → тёмный низ
                    const METAL = ['#fff3b0', '#ffe066', '#ffc61a', '#f0a500', '#e08e00',
                        '#fff0a0', '#ffd23f', '#eda412', '#c47a10', '#9c6208'];


                    const LP = 5, LW = 7 * LP, LH = 10 * LP;   // каждая буква 35×50 пикселей

                    // Ровная линия: все буквы на одной высоте, слова центрированы
                    const letters = [];
                    const LINE_Y = 60;                    // единая высота для всего ряда
                    const GAP = 8, SPACE = 20;
                    const totalW = 6 * (LW + GAP) - GAP + SPACE + 3 * (LW + GAP) - GAP;
                    const startX = Math.round((W - totalW) / 2);
                    let lx = startX;
                    "DOCTOR WHO".split('').forEach(ch => {
                        if (ch !== ' ') {
                            letters.push({ ch, x: lx, y: LINE_Y });
                            lx += LW + GAP;
                        } else {
                            lx += SPACE;
                        }
                    });

                    const platforms = letters.map(l => ({ x: l.x, y: l.y, w: LW, h: LH }));
                    platforms.push({ x: 6, y: 98, w: 36, h: 20 }); // крона дерева
                    // левая груда камней
                    platforms.push({ x: 120, y: 148, w: 12, h: 12 });
                    platforms.push({ x: 128, y: 138, w: 36, h: 22 });
                    platforms.push({ x: 162, y: 146, w: 14, h: 14 });
                    // правая груда камней
                    platforms.push({ x: 288, y: 152, w: 12, h: 8 });
                    platforms.push({ x: 296, y: 142, w: 40, h: 18 });
                    platforms.push({ x: 334, y: 148, w: 10, h: 12 });
                    platforms.push({ x: 434, y: 88, w: 38, h: 6 }); // крыша ТАРДИС


                    const stars = [
                        { x: 24, y: 66 }, { x: 61, y: 90 }, { x: 147, y: 90 },
                        { x: 233, y: 90 }, { x: 331, y: 90 }, { x: 417, y: 90 }
                    ].map(s => ({ ...s, taken: false, timer: 0 }));
                    let score = 0;

                    const cat = { x: 6, y: GROUND - 18, w: 20, h: 18, vy: 0, onGround: false, dir: 1, frame: 0 };
                    const skyStars = Array.from({ length: 34 }, () => ({
                        x: Math.random() * W, y: Math.random() * 70, p: Math.random() * 6.28
                    }));
                    const clouds = [{ x: 60, y: 40, w: 52 }, { x: 250, y: 26, w: 64 }, { x: 380, y: 56, w: 44 }];

                    const keys = {};
                    const GK = ['ArrowLeft', 'ArrowRight', 'ArrowUp', 'Space', 'KeyA', 'KeyD', 'KeyW'];
                    addEventListener('keydown', e => { if (GK.includes(e.code)) { e.preventDefault(); keys[e.code] = true; } });
                    addEventListener('keyup', e => { if (GK.includes(e.code)) keys[e.code] = false; });
                    function bindBtn(id, code) {
                        const b = document.getElementById(id);
                        b.addEventListener('pointerdown', e => { e.preventDefault(); keys[code] = true; });
                        ['pointerup', 'pointerleave', 'pointercancel'].forEach(ev =>
                            b.addEventListener(ev, () => keys[code] = false));
                    }
                    bindBtn('btn-left', 'ArrowLeft'); bindBtn('btn-right', 'ArrowRight'); bindBtn('btn-jump', 'Space');

                    function update() {
                        cat.frame++;
                        if (keys.ArrowLeft || keys.KeyA) { cat.x -= SPEED; cat.dir = -1; }
                        if (keys.ArrowRight || keys.KeyD) { cat.x += SPEED; cat.dir = 1; }
                        cat.x = Math.max(0, Math.min(W - cat.w, cat.x));

                        if ((keys.Space || keys.ArrowUp || keys.KeyW) && cat.onGround) { cat.vy = JUMP; cat.onGround = false; }

                        const prevBottom = cat.y + cat.h;
                        cat.vy += GRAV; cat.y += cat.vy; cat.onGround = false;
                        for (const p of platforms) {
                            if (cat.vy >= 0 && prevBottom <= p.y && cat.y + cat.h >= p.y &&
                                cat.x + cat.w > p.x && cat.x < p.x + p.w) {
                                cat.y = p.y - cat.h; cat.vy = 0; cat.onGround = true;
                            }
                        }
                        if (cat.y + cat.h >= GROUND) { cat.y = GROUND - cat.h; cat.vy = 0; cat.onGround = true; }

                        const cx = cat.x + cat.w / 2, cy = cat.y + cat.h / 2;
                        if (cat.y < 2) { cat.y = 2; if (cat.vy < 0) cat.vy = 0; }
                        for (const s of stars) {
                            if (s.taken) { if (++s.timer > 300) s.taken = false; }
                            else if (Math.abs(cx - s.x) < 15 && Math.abs(cy - s.y) < 15) {
                                s.taken = true; s.timer = 0; score++;
                                submitScore(score);
}
                        }
                    }

                    function drawLetters() {
                        for (const l of letters) {
                            const rows = FONT[l.ch];
                            // тёмная подложка — делает буквы жирными и объёмными
                            ctx.fillStyle = '#3a2a08';
                            for (let r = 0; r < 10; r++) for (let c = 0; c < 7; c++)
                                if (rows[r][c] === '1')
                                    ctx.fillRect(l.x + c * LP + 2, l.y + r * LP + 2, LP, LP);
                            // золотой слиток с металлическим переливом по высоте
                            for (let r = 0; r < 10; r++) {
                                ctx.fillStyle = METAL[r];
                                for (let c = 0; c < 7; c++)
                                    if (rows[r][c] === '1')
                                        ctx.fillRect(l.x + c * LP, l.y + r * LP, LP, LP);
                            }
                            // блик на верхней кромке
                            ctx.fillStyle = '#fff8dc';
                            for (let c = 0; c < 7; c++)
                                if (rows[0][c] === '1') ctx.fillRect(l.x + c * LP, l.y, LP, 2);
                        }
                    }


    function drawCat() {
        const x = Math.round(cat.x), y = Math.round(cat.y);
        const moving = keys.ArrowLeft || keys.KeyA || keys.ArrowRight || keys.KeyD;
        const bob = cat.onGround && moving ? (cat.frame % 12 < 6 ? 0 : 1) : 0;
        const sway = Math.round(Math.sin(cat.frame / 9) * 2);
        const s = cat.dir > 0 ? -1 : 1;
        const bx = cat.dir > 0 ? x : x + 18;
        // хвост
        ctx.fillStyle = CAT.dark;
        ctx.fillRect(bx + s * 4, y + 11 + bob, 4, 4);
        ctx.fillRect(bx + s * 7, y + 7 + bob + sway, 4, 4);
        ctx.fillRect(bx + s * 9, y + 3 + bob + sway, 3, 3);
        // уши
        ctx.fillStyle = CAT.body;
        ctx.fillRect(x + 1, y + bob, 4, 4);
        ctx.fillRect(x + 15, y + bob, 4, 4);
        ctx.fillStyle = CAT.nose;
        ctx.fillRect(x + 2, y + 1 + bob, 2, 2);
        ctx.fillRect(x + 16, y + 1 + bob, 2, 2);
        // голова-комочек — это и есть тельце
        ctx.fillStyle = CAT.body;
        ctx.fillRect(x, y + 3 + bob, 20, 14);
        // лапки — четыре, при ходьбе перебирают
        const step = moving && cat.onGround ? (cat.frame % 12 < 6 ? 0 : 2) : 0;
        ctx.fillRect(x + 1, y + 17 + bob, 2, 2);
        ctx.fillRect(x + 6, y + 17 + bob, 2, 2);
        ctx.fillRect(x + 12, y + 17 + bob, 2, 2);
        ctx.fillRect(x + 17, y + 17 + bob, 2, 2);
        // глаза (моргают)
        const blink = (cat.frame % 190) < 7;
        ctx.fillStyle = CAT.eye;
        if (blink) {
            ctx.fillRect(x + 4, y + 9 + bob, 3, 1);
            ctx.fillRect(x + 13, y + 9 + bob, 3, 1);
        } else {
            ctx.fillRect(x + 4, y + 8 + bob, 3, 3);
            ctx.fillRect(x + 13, y + 8 + bob, 3, 3);
        }
        // носик
        ctx.fillStyle = CAT.nose;
        ctx.fillRect(x + 9, y + 11 + bob, 2, 2);
    }

                    function draw() {
                        const p = P();
                        const light = p === PAL.light;

                        ctx.fillStyle = p.sky;
                        ctx.fillRect(0, 0, W, H);

                        if (light) {
                            ctx.fillStyle = p.cloud;
                            for (const c of clouds) {
                                c.x += 0.15; if (c.x > W + 80) c.x = -80;
                                ctx.fillRect(Math.round(c.x), c.y, c.w, 8);
                                ctx.fillRect(Math.round(c.x) + 10, c.y - 6, c.w - 20, 8);
                            }
                            ctx.fillStyle = p.orb;
                            ctx.beginPath(); ctx.arc(430, 34, 11, 0, Math.PI * 2); ctx.fill();
                        } else {
                            for (const st of skyStars) {
                                const tw = (Math.sin(cat.frame / 20 + st.p) + 1) / 2;
                                ctx.fillStyle = `rgba(255,255,255,${0.25 + tw * 0.5})`;
                                ctx.fillRect(Math.round(st.x), Math.round(st.y), 1, 1);
                            }
                            ctx.fillStyle = p.orb;
                            ctx.beginPath(); ctx.arc(430, 34, 10, 0, Math.PI * 2); ctx.fill();
                            ctx.fillStyle = p.sky;
                            ctx.beginPath(); ctx.arc(434, 30, 8, 0, Math.PI * 2); ctx.fill();
                        }

                        ctx.fillStyle = p.ground; ctx.fillRect(0, GROUND, W, H - GROUND);
                        ctx.fillStyle = p.grass; ctx.fillRect(0, GROUND, W, 3);
                        if (SEASON.snow) { ctx.fillStyle = '#eef4ff'; ctx.fillRect(0, GROUND, W, 3); }
                        drawFlora();
                        drawLetters();
                        drawTree();
                        drawRockClusters();
                        drawTardis();

                        function drawMound(x, y, w, h) {
                            // тёмное основание
                            ctx.fillStyle = '#3f4c43';
                            ctx.fillRect(x, y + 2, w, h - 2);
                            // тело камня
                            ctx.fillStyle = '#5f7264';
                            ctx.fillRect(x + 2, y + 3, w - 4, h - 3);
                            // скруглённая макушка ступеньками
                            ctx.fillRect(x + 5, y + 2, w - 10, 1);
                            ctx.fillRect(x + 8, y + 1, w - 16, 1);
                            // светлый блик слева
                            ctx.fillStyle = '#9fb2a3';
                            ctx.fillRect(x + 4, y + 3, Math.floor(w / 3), 3);
                            ctx.fillRect(x + 3, y + 6, 3, Math.floor(h / 3));
                            // белые искорки, как на референсе
                            ctx.fillStyle = '#d7e2d8';
                            ctx.fillRect(x + 6, y + 2, 2, 2);
                            ctx.fillRect(x + w - 9, y + 4, 2, 2);
                            // снежная шапка зимой
                            if (SEASON.snow) {
                                ctx.fillStyle = '#eef4ff';
                                ctx.fillRect(x + 2, y + 3, w - 4, 2);   // основная шапка на макушке
                                ctx.fillRect(x + 5, y + 2, w - 10, 1);  // скругление по ступенькам
                                ctx.fillRect(x + 8, y + 1, w - 16, 1);
                            }
                            // тёмные трещинки снизу
                            ctx.fillStyle = '#46554b';
                            ctx.fillRect(x + w - 6, y + h - 4, 3, 2);
                        }
                        function drawFlora() {
                            const sway = Math.round(Math.sin(cat.frame / 40) * 1);

                            // --- кустики травы ---
                            const tufts = [[58, ''], [205, ''], [262, ''], [385, '']];
                            for (const [tx] of tufts) {
                                ctx.fillStyle = '#2f6b34';
                                ctx.fillRect(tx, 150 + sway, 2, 10);
                                ctx.fillRect(tx + 4, 148 + sway, 2, 12);
                                ctx.fillRect(tx + 8, 151 - sway, 2, 9);
                                ctx.fillStyle = '#4f9a45';
                                ctx.fillRect(tx + 2, 154 + sway, 2, 6);
                                ctx.fillRect(tx + 6, 153 + sway, 2, 7);
                            }

                            // --- цветочки (10–15 фев превращаются в розы) ---
                            function drawFlower(fx, fy, stemLen, petal, center) {
                                ctx.fillStyle = '#2f6b34';
                                ctx.fillRect(fx + 1, fy + 6, 2, stemLen);   // стебель
                                ctx.fillRect(fx - 2, fy + stemLen + 2, 3, 2); // листочки
                                ctx.fillRect(fx + 3, fy + stemLen, 3, 2);
                                ctx.fillStyle = petal;
                                if (SEASON.valentine) {
                                    // розочка — круглый бутон из колец лепестков
                                    ctx.fillRect(fx - 2, fy - 1, 8, 3);
                                    ctx.fillRect(fx - 4, fy + 1, 10, 2);
                                    ctx.fillStyle = center;
                                    ctx.fillRect(fx - 1, fy, 4, 2);
                                    ctx.fillStyle = '#ffd3e4';
                                    ctx.fillRect(fx - 2, fy, 2, 1);
                                } else {
                                    // обычный цветочек
                                    ctx.fillRect(fx - 1, fy, 6, 2);
                                    ctx.fillRect(fx - 1, fy + 4, 6, 2);
                                    ctx.fillRect(fx - 2, fy + 1, 8, 4);
                                    ctx.fillStyle = center;
                                    ctx.fillRect(fx, fy + 2, 4, 2);
                                }
                            }
                            drawFlower(95, 140, 14, '#ffd700', '#c47a10');
                            drawFlower(235, 141, 13, '#e8f2ff', '#3f63d9');
                            drawFlower(419, 142, 12, '#f2a0b0', '#ffd700');
                        }
                        function drawRockClusters() {
                            drawMound(120, 148, 12, 12);
                            drawMound(128, 138, 36, 22);
                            drawMound(162, 146, 14, 14);
                            drawMound(288, 152, 12, 8);
                            drawMound(296, 142, 40, 18);
                            drawMound(334, 148, 10, 12);
                        }
                        drawRockClusters();
                        function drawTree() {
                            const bare = SEASON.halloween;   // голое дерево на Хэллоуин
                            const pink = SEASON.valentine;   // розовое дерево в феврале
                            // ствол с ветками
                            ctx.fillStyle = '#5c3a1e';
                            ctx.fillRect(23, 114, 8, GROUND - 114);
                            ctx.fillRect(14, 122, 10, 3);
                            ctx.fillRect(11, 116, 4, 7);
                            ctx.fillRect(30, 126, 10, 3);
                            ctx.fillRect(38, 118, 4, 8);
                            ctx.fillStyle = '#3f2712';
                            ctx.fillRect(28, 114, 3, GROUND - 114);

                            if (bare) {
                                // кроны нет — торчат голые сучья
                                ctx.fillStyle = '#5c3a1e';
                                ctx.fillRect(20, 108, 3, 8);
                                ctx.fillRect(30, 104, 3, 12);
                                ctx.fillRect(16, 100, 3, 10);
                            } else {
                                const cBack = pink ? '#b34d78' : '#1e4a22';
                                const cMid = pink ? '#e879a6' : '#2f6b34';
                                const cTop = pink ? '#f5a8c9' : '#3f8a40';
                                const cHL = pink ? '#ffd3e4' : '#6fbf5a';
                                ctx.fillStyle = cBack;
                                ctx.fillRect(0, 90, 54, 34);
                                ctx.fillRect(6, 74, 42, 26);
                                ctx.fillRect(14, 68, 26, 12);
                                ctx.fillStyle = cMid;
                                ctx.fillRect(4, 86, 46, 30);
                                ctx.fillRect(10, 78, 34, 20);
                                ctx.fillRect(18, 72, 18, 10);
                                ctx.fillStyle = cTop;
                                ctx.fillRect(14, 80, 22, 12);
                                ctx.fillRect(8, 92, 30, 12);
                                ctx.fillStyle = cHL;
                                ctx.fillRect(16, 76, 4, 3);
                                ctx.fillRect(28, 74, 4, 3);
                                ctx.fillRect(10, 88, 4, 3);
                                ctx.fillRect(34, 90, 4, 3);
                                ctx.fillRect(22, 96, 4, 3);
                                                            // ёлочные шарики — появляются зимой вместе со снегом
                                 if (SEASON.snow) {
                                const baubles = [
                                    { x: 8,  y: 100, c: '#ff5a5a' },
                                    { x: 18, y: 86,  c: '#2d81ff' },
                                    { x: 30, y: 76,  c: '#ffd700' },
                                    { x: 40, y: 92,  c: '#ff5a5a' },
                                    { x: 44, y: 106, c: '#2d81ff' },
                                    { x: 12, y: 112, c: '#ffd700' },
                                    { x: 26, y: 98,  c: '#ff8ad8' }
                                ];
                                for (const b of baubles) {
                                    ctx.fillStyle = b.c;
                                    ctx.fillRect(b.x, b.y, 4, 4);
                                    ctx.fillStyle = 'rgba(255,255,255,0.7)';
                                    ctx.fillRect(b.x, b.y, 1, 1);   // блик
                                    ctx.fillStyle = '#8a6d3b';
                                    ctx.fillRect(b.x + 1, b.y - 1, 2, 1); // ниточка-петля
                                }
                            }

                            
                            }
                            // трава у корней
                            ctx.fillStyle = '#2f6b34';
                            ctx.fillRect(14, 154, 26, 6);
                            ctx.fillStyle = '#4f9a45';
                            ctx.fillRect(16, 152, 3, 3);
                            ctx.fillRect(30, 153, 3, 3);
                        }

                        function drawTardis() {
                            const bx = 434, bw = 38, top = 96;
                            // фундамент и крыша-плита (выше прежней)
                            ctx.fillStyle = '#16246e';
                            ctx.fillRect(430, 156, 46, 4);
                            ctx.fillRect(430, 88, 46, 8);
                            ctx.fillStyle = '#3f63d9';
                            ctx.fillRect(432, 88, 42, 2);
                            // корпус
                            ctx.fillStyle = '#1e37a8';
                            ctx.fillRect(bx, top, bw, GROUND - top);
                            ctx.fillStyle = '#14246e';
                            ctx.fillRect(bx, top, 3, GROUND - top);
                            ctx.fillRect(bx + bw - 3, top, 3, GROUND - top);
                            ctx.fillStyle = '#3f63d9';
                            ctx.fillRect(bx + 3, top, 2, GROUND - top);
                            // табличка POLICE BOX
                            ctx.fillStyle = '#0a0a14';
                            ctx.fillRect(bx + 3, top + 3, bw - 6, 9);
                            ctx.fillStyle = '#f0f0f0';
                            ctx.fillRect(bx + 4, top + 4, bw - 8, 7);
                            ctx.fillStyle = '#0a0a14';
                            for (let i = 0; i < 5; i++) ctx.fillRect(bx + 6 + i * 6, top + 6, 3, 3);
                            ctx.fillRect(bx + 6, top + 10, 26, 1);
                            ctx.fillStyle = '#14246e';
                            ctx.fillRect(bx + 2, top + 14, bw - 4, 2);
                            // окна с переплётами
                            ctx.fillStyle = '#0a0a14';
                            ctx.fillRect(bx + 5, top + 18, 12, 12);
                            ctx.fillRect(bx + 21, top + 18, 12, 12);
                            ctx.fillStyle = '#e8f2ff';
                            ctx.fillRect(bx + 6, top + 19, 10, 10);
                            ctx.fillRect(bx + 22, top + 19, 10, 10);
                            ctx.fillStyle = '#0a0a14';
                            ctx.fillRect(bx + 10, top + 19, 2, 10);
                            ctx.fillRect(bx + 6, top + 23, 10, 2);
                            ctx.fillRect(bx + 26, top + 19, 2, 10);
                            ctx.fillRect(bx + 22, top + 23, 10, 2);
                            // двери: щель, панели, ручки
                            ctx.fillRect(bx + 18, top + 18, 2, GROUND - top - 18);
                            ctx.fillStyle = '#14246e';
                            ctx.fillRect(bx + 5, top + 32, 12, 24);
                            ctx.fillRect(bx + 21, top + 32, 12, 24);
                            ctx.fillStyle = '#c88a4a';
                            ctx.fillRect(bx + 17, top + 30, 1, 4);
                            ctx.fillRect(bx + 20, top + 30, 1, 4);
                            // маленький фонарик на крыше
                            ctx.fillStyle = '#0a0a14';
                            ctx.fillRect(448, 82, 10, 4);
                            ctx.fillRect(450, 76, 6, 6);
                            ctx.fillRect(449, 74, 8, 2);
                            ctx.fillRect(452, 72, 2, 2);
                            const glow = 0.65 + 0.35 * Math.sin(cat.frame / 25);
                            ctx.fillStyle = `rgba(159,232,255,${glow})`;
                            ctx.fillRect(450, 76, 6, 6);
                        }


                        // собираемые звёзды
                        ctx.fillStyle = p.item;
                        for (const st of stars) {
                            if (st.taken) continue;
                            ctx.fillRect(st.x - 1, st.y - 5, 2, 10);
                            ctx.fillRect(st.x - 5, st.y - 1, 10, 2);
                        }

                        drawCat();
                            drawWeather();


                        ctx.fillStyle = p.item;
                        ctx.font = 'bold 11px monospace';
                        ctx.fillText('★ ' + score, 8, 16);
                    }

                    (function loop() { update(); draw(); requestAnimationFrame(loop); })();
})();
// ===== Солнце/луна: клик переключает тему =====
(function () {
    const cv = document.getElementById('catGame');
    if (!cv) return;
    const ORB = { x: 430, y: 34, r: 18 };   // центр и радиус попадания чуть больше нарисованного

    function setTheme(t) {
        document.body.setAttribute('data-theme', t);
        try { localStorage.setItem('theme', t); } catch (e) { }
        const icon = document.getElementById('themeIcon');
        if (icon) icon.textContent = t === 'light' ? '🌙' : '☀️';
    }

    function overOrb(e) {
        const rect = cv.getBoundingClientRect();
        const mx = (e.clientX - rect.left) * (cv.width / rect.width);
        const my = (e.clientY - rect.top) * (cv.height / rect.height);
        const dx = mx - ORB.x, dy = my - ORB.y;
        return dx * dx + dy * dy <= ORB.r * ORB.r;
    }

    cv.addEventListener('pointermove', function (e) {
        cv.style.cursor = overOrb(e) ? 'pointer' : '';
    });

    cv.addEventListener('click', function (e) {
        if (overOrb(e)) {
            setTheme(document.body.getAttribute('data-theme') === 'light' ? 'dark' : 'light');
        }
    });
})();
