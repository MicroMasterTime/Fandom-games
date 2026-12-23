// ===== ПАЗЛ «ДОКТОР КТО» — фигурные детали с замочками =====
(function () {
        const W = 1120, H = 780;             // размер полотна
    const BOARD = 560;                   // размер поля сборки
    const BX = (W - BOARD) / 2, BY = 30; // положение поля на полотне
    const KNOB = 0.25;                   // глубина «замка» — доля стороны кусочка
    const MODES = [[3, 'Лёгкая · 9'], [4, 'Средняя · 16'], [6, 'Сложная · 36']];
    const IMAGES = [
        { src: 'img/puzzle-twirteen.jpg'},
        { src: 'img/puzzle-twirteen2.jpg'},
        { src: 'img/puzzle-doctors.jpg'},
        { src: 'img/puzzle-eleven.jpg'},
        { src: 'img/puzzle4.jpg'},
        { src: 'img/puzzle-tenth.jpg'}
    ];

    const cv = document.getElementById('puzzle-canvas');
    const qEl = document.getElementById('puzzle-title');
    const sEl = document.getElementById('puzzle-status');
    const aEl = document.getElementById('puzzle-controls');
    const bEl = document.getElementById('puzzle-board');
    const timeEl = document.getElementById('puzzle-time');
    const actions = document.getElementById('puzzle-actions');
    if (!cv || !aEl) return;
    const ctx = cv.getContext('2d');
    cv.width = W;
    cv.height = H;

    let n = 0, piece = 0, mode = null;
    let pieces = [];        // {home, x, y, snapped, path}
    let drag = null;
    let img = null, imgName = '';
    let seconds = 0, timer = null;

    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function solvedCount() {
        let k = 0;
        for (const p of pieces) if (p.snapped) k++;
        return k;
    }
    function isSolved() { return n > 0 && solvedCount() === n * n; }

    function loadSquare(src, name, cb, err) {
        const im = new Image();
        im.onload = function () {
            const side = Math.min(im.width, im.height);
            const c = document.createElement('canvas');
            c.width = BOARD; c.height = BOARD;
            c.getContext('2d').drawImage(im,
                (im.width - side) / 2, (im.height - side) / 2, side, side,
                0, 0, BOARD, BOARD);
            cb(c, name);
        };
        im.onerror = function () { if (err) err(); };
        im.src = src;
    }

    function startTimer() {
        stopTimer();
        timer = setInterval(function () {
            seconds++;
            timeEl.textContent = 'Время: ' + seconds + ' сек';
        }, 1000);
    }
    function stopTimer() {
        if (timer) { clearInterval(timer); timer = null; }
    }

    // ===== ТАБЛИЦА ЛИДЕРОВ =====
    const BOARD_KEY = 'puzzleBoard_v1';
    function loadBoard() {
        try { return JSON.parse(localStorage.getItem(BOARD_KEY)) || {}; }
        catch (e) { return {}; }
    }
    function saveTime() {
        const rec = {
            t: seconds,
            name: window.myName ? window.myName() : '???',
            date: new Date().toLocaleDateString('ru-RU')
        };
        const b = loadBoard();
        b[n] = b[n] || [];
        b[n].push(rec);
        b[n].sort(function (x, y) { return x.t - y.t; });
        b[n] = b[n].slice(0, 3);
        try { localStorage.setItem(BOARD_KEY, JSON.stringify(b)); } catch (e) { }
        if (window.db && window.myName) {
            db.ref('puzzle/' + n).push(rec);
        }
    }
    function renderBoard() {
        if (!bEl) return;
        if (!window.db) {
            const b = loadBoard();
            bEl.innerHTML = MODES.map(function (pair) {
                const rows = (b[pair[0]] || []).length
                    ? b[pair[0]].map(r => '<li>' + r.t + ' сек — ' + r.date + '</li>').join('')
                    : '<li>Пока пусто — стань первой!</li>';
                return '<div class="board-col"><h4>Топ-3 · ' + pair[1].split('·')[0].trim() + '</h4><ol>' + rows + '</ol></div>';
            }).join('');
            return;
        }
        bEl.innerHTML = MODES.map(function (pair) {
            return '<div class="board-col" id="pboard-' + pair[0] + '"><h4>Топ-3 · ' + pair[1].split('·')[0].trim() + '</h4><ol><li>Загружаем…</li></ol></div>';
        }).join('');
        MODES.forEach(function (pair) {
            db.ref('puzzle/' + pair[0]).orderByChild('t').limitToFirst(3).once('value').then(function (snap) {
                const rows = [];
                snap.forEach(function (ch) {
                    const v = ch.val();
                    rows.push('<li>' + v.t + ' сек — ' + (v.name || '???') + ' (' + (v.date || '') + ')</li>');
                });
                const col = document.getElementById('pboard-' + pair[0]);
                if (col) col.querySelector('ol').innerHTML = rows.length ? rows.join('') : '<li>Пока пусто — стань первой!</li>';
            }).catch(function () {
                const b = loadBoard();
                const local = (b[pair[0]] || []).map(r => '<li>' + r.t + ' сек — ' + r.date + '</li>');
                const col = document.getElementById('pboard-' + pair[0]);
                if (col) col.querySelector('ol').innerHTML = local.length ? local.join('') : '<li>Пока пусто — стань первой!</li>';
            });
        });
    }

    // ===== ФОРМЫ ДЕТАЛЕЙ =====
    // Одна кривая на каждую внутреннюю границу сетки — соседи используют её с разных сторон
    let edgesH = [], edgesV = [];

        function makeEdge(x0, y0, x1, y1) {
        const dx = x1 - x0, dy = y1 - y0;
        const len = Math.hypot(dx, dy);
        const ux = dx / len, uy = dy / len;
        const nx = -uy, ny = ux;                       // перпендикуляр к границе
        const sign = Math.random() < 0.5 ? 1 : -1;     // в какую сторону грибок
        const k = piece * KNOB * sign;
        const pt = function (t, o) {
            return [x0 + ux * len * t + nx * o * k, y0 + uy * len * t + ny * o * k];
        };
        return {
            s: pt(0, 0),
            segs: [
                { c1: pt(0.42, -0.12), c2: pt(0.24, 1.05), e: pt(0.50, 1.05) },
                { c1: pt(0.76, 1.05),  c2: pt(0.58, -0.12), e: pt(1, 0) }
            ]
        };
    }
    function fwd(p, e) {
        for (const g of e.segs) {
            if (g.line) p.lineTo(g.e[0], g.e[1]);
            else p.bezierCurveTo(g.c1[0], g.c1[1], g.c2[0], g.c2[1], g.e[0], g.e[1]);
        }
    }
    function back(p, e) {
        const segs = e.segs;
        for (let i = segs.length - 1; i >= 0; i--) {
            const g = segs[i];
            const st = (i === 0) ? e.s : segs[i - 1].e;
            if (g.line) p.lineTo(st[0], st[1]);
            else p.bezierCurveTo(g.c2[0], g.c2[1], g.c1[0], g.c1[1], st[0], st[1]);
        }
    }

    function piecePath(r, c) {
        const p = new Path2D();
        const x0 = BX + c * piece, y0 = BY + r * piece;
        const x1 = x0 + piece, y1 = y0 + piece;
        p.moveTo(x0, y0);
                if (r === 0) p.lineTo(x1, y0); else fwd(p, edgesH[r][c]);
        if (c === n - 1) p.lineTo(x1, y1); else fwd(p, edgesV[c + 1][r]);
        if (r === n - 1) p.lineTo(x0, y1); else back(p, edgesH[r + 1][c]);
        if (c !== 0) back(p, edgesV[c][r]);
        p.closePath();
        return p;
    }

    // Случайная точка вне поля сборки
    function scatterPos() {
        const m = piece * 0.3; // «замочки» могут выступать за деталь
        for (let tries = 0; tries < 60; tries++) {
            const x = m + Math.random() * (W - piece - 2 * m);
            const y = m + Math.random() * (H - piece - 2 * m);
            if (x + piece <= BX || x >= BX + BOARD || y + piece <= BY || y >= BY + BOARD) return [x, y];
        }
        return [m + Math.random() * (W - piece - 2 * m), BY + BOARD + 10];
    }
    // ===== НА ВЕСЬ ЭКРАН =====
    const fsBtn = document.getElementById('puzzle-fs');
    let fsOn = false;
    function applyFs() {
        const s = Math.min(window.innerWidth / W, window.innerHeight / H);
        cv.style.position = 'fixed';
        cv.style.left = ((window.innerWidth - W * s) / 2) + 'px';
        cv.style.top = ((window.innerHeight - H * s) / 2) + 'px';
        cv.style.width = (W * s) + 'px';
        cv.style.height = (H * s) + 'px';
        cv.style.zIndex = 9999;
        cv.style.background = '#05050a';
        document.body.style.overflow = 'hidden';
    }
    function resetFs() {
        cv.style.position = ''; cv.style.left = ''; cv.style.top = '';
        cv.style.width = ''; cv.style.height = ''; cv.style.zIndex = ''; cv.style.background = '';
        document.body.style.overflow = '';
    }
    if (fsBtn) fsBtn.addEventListener('click', function () {
        fsOn = !fsOn;
        if (fsOn) { applyFs(); fsBtn.textContent = 'Свернуть ⤡'; }
        else { resetFs(); fsBtn.textContent = 'На весь экран ⛶'; }
    });
    window.addEventListener('resize', function () {
        if (fsOn) applyFs();
    });
        document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && fsOn) { fsOn = false; resetFs(); fsBtn.textContent = 'На весь экран ⛶'; }
    });
        const backdrop = document.createElement('div');
    backdrop.id = 'puzzle-fs-backdrop';
    document.body.appendChild(backdrop);

    function applyFs() {
        const s = Math.min(window.innerWidth / W, window.innerHeight / H) * 0.98;
        backdrop.classList.add('on');
        cv.style.position = 'fixed';
        cv.style.left = ((window.innerWidth - W * s) / 2) + 'px';
        cv.style.top = ((window.innerHeight - H * s) / 2) + 'px';
        cv.style.width = (W * s) + 'px';
        cv.style.height = (H * s) + 'px';
        cv.style.zIndex = 9999;
        document.body.style.overflow = 'hidden';
    }
    function resetFs() {
        backdrop.classList.remove('on');
        cv.style.position = ''; cv.style.left = ''; cv.style.top = '';
        cv.style.width = ''; cv.style.height = ''; cv.style.zIndex = '';
        document.body.style.overflow = '';
    }
    // ===== МЕНЮ =====
    function renderPreview() {
        ctx.clearRect(0, 0, W, H);
        if (img) {
            ctx.fillStyle = 'rgba(0,0,0,0.35)';
            ctx.fillRect(BX, BY, BOARD, BOARD);
            ctx.globalAlpha = 0.9;
            ctx.drawImage(img, BX, BY, BOARD, BOARD);
            ctx.globalAlpha = 1;
            ctx.fillStyle = '#fff';
            ctx.font = '16px sans-serif';
            ctx.textAlign = 'center';
            ctx.fillText('Пазл: ' + imgName, W / 2, BY + BOARD + 24);
        }
    }

    function renderMenu() {
        stopTimer();
        n = 0; pieces = []; drag = null;
        qEl.textContent = 'Пазл по «Доктору Кто»';
        sEl.textContent = 'Выбери картинку и сложность — и вперёд!';
        aEl.innerHTML = '';
        actions.hidden = true;

        const row1 = document.createElement('div');
        row1.className = 'puzzle-gallery';

        const fileInput = document.createElement('input');
        fileInput.type = 'file';
        fileInput.accept = 'image/*';
        fileInput.style.display = 'none';
        fileInput.addEventListener('change', function () {
            const f = fileInput.files[0];
            if (!f) return;
            const reader = new FileReader();
            reader.onload = function () {
                loadSquare(reader.result, f.name, function (c, name) { img = c; imgName = name; renderMenu(); });
            };
            reader.readAsDataURL(f);
        });

        IMAGES.forEach(function (im) {
            const t = document.createElement('button');
            t.className = 'puz-thumb';
            if (imgName === im.name) t.classList.add('picked');
            const pic = document.createElement('img');
            pic.src = im.src;
            pic.alt = im.name;
            pic.onerror = function () { t.textContent = im.name; };
            t.appendChild(pic);
            t.addEventListener('click', function () {
                loadSquare(im.src, im.name,
                    function (c, name) { img = c; imgName = name; renderMenu(); },
                    function () { sEl.textContent = 'Картинка «' + im.name + '» не нашлась — выбери другую!'; });
            });
            row1.appendChild(t);
        });

        const up = document.createElement('button');
        up.className = 'puz-thumb';
        up.textContent = '🖼 Своя';
        up.title = 'Загрузить свою картинку';
        up.addEventListener('click', function () { fileInput.click(); });
        row1.appendChild(up);
        row1.appendChild(fileInput);

        const row2 = document.createElement('div');
        row2.className = 'quiz-row';
        MODES.forEach(function (pair) {
            const btn = document.createElement('button');
            btn.textContent = pair[1];
            if (mode === pair[0]) btn.classList.add('picked');
            btn.addEventListener('click', function () { mode = pair[0]; renderMenu(); });
            row2.appendChild(btn);
        });

        const start = document.createElement('button');
        start.className = 'quiz-start';
        start.textContent = 'Начать пазл ▶';
        start.disabled = !(img && mode);
        start.addEventListener('click', startGame);

        aEl.appendChild(row1);
        aEl.appendChild(row2);
        aEl.appendChild(start);
        renderPreview();
        renderBoard();
    }

    // ===== ИГРА =====
    function startGame() {
        n = mode;
        piece = BOARD / n;

        // формы границ: горизонтальные и вертикальные «замочки»
        edgesH = []; edgesV = [];
        for (let r = 1; r < n; r++) {
            edgesH[r] = [];
            for (let c = 0; c < n; c++) {
                edgesH[r][c] = makeEdge(BX + c * piece, BY + r * piece, BX + (c + 1) * piece, BY + r * piece);
            }
        }
        for (let c = 1; c < n; c++) {
            edgesV[c] = [];
            for (let r = 0; r < n; r++) {
                edgesV[c][r] = makeEdge(BX + c * piece, BY + r * piece, BX + c * piece, BY + (r + 1) * piece);
            }
        }

        pieces = [];
        for (let i = 0; i < n * n; i++) {
            const r = Math.floor(i / n), c = i % n;
            const sp = scatterPos();
            pieces.push({ home: i, x: sp[0], y: sp[1], snapped: false, path: piecePath(r, c) });
        }
        drag = null;
        seconds = 0;
        timeEl.textContent = 'Время: 0 сек';
        qEl.textContent = 'Пазл: ' + imgName + ' · ' + (n * n) + ' деталей';
        sEl.textContent = 'Перетаскивай детали на поле — попал близко, и деталь прилипнет!';
        actions.hidden = false;
        startTimer();
        render();
    }

    function drawPiece(p, dragged) {
        const hx = BX + (p.home % n) * piece;
        const hy = BY + Math.floor(p.home / n) * piece;
        ctx.save();
        ctx.translate(p.x - hx, p.y - hy);
        if (dragged) {
            ctx.shadowColor = 'rgba(0,0,0,0.45)';
            ctx.shadowBlur = 12;
            ctx.fillStyle = '#000';
            ctx.fill(p.path);
            ctx.shadowBlur = 0;
        }
        ctx.save();
        ctx.clip(p.path);
        ctx.drawImage(img, BX, BY);
        ctx.restore();
        ctx.strokeStyle = p.snapped ? '#ffd700' : 'rgba(0,0,0,0.55)';
        ctx.lineWidth = 1.5;
        ctx.stroke(p.path);
        ctx.restore();
    }

    function render() {
        ctx.clearRect(0, 0, W, H);
        // поле сборки
        ctx.fillStyle = 'rgba(0,0,0,0.25)';
        ctx.fillRect(BX, BY, BOARD, BOARD);
        ctx.strokeStyle = 'rgba(255,255,255,0.18)';
        ctx.lineWidth = 1;
        for (let i = 1; i < n; i++) {
            ctx.beginPath();
            ctx.moveTo(BX + i * piece + 0.5, BY);
            ctx.lineTo(BX + i * piece + 0.5, BY + BOARD);
            ctx.moveTo(BX, BY + i * piece + 0.5);
            ctx.lineTo(BX + BOARD, BY + i * piece + 0.5);
            ctx.stroke();
        }
        for (const p of pieces) if (p.snapped) drawPiece(p);
        for (const p of pieces) if (!p.snapped && (!drag || pieces[drag.i] !== p)) drawPiece(p);
        if (drag) drawPiece(pieces[drag.i], true);
    }

    function pos(e) {
        const r = cv.getBoundingClientRect();
        return [(e.clientX - r.left) * (W / r.width), (e.clientY - r.top) * (H / r.height)];
    }

    cv.addEventListener('pointerdown', function (e) {
        if (!n || isSolved()) return;
        const x = pos(e)[0], y = pos(e)[1];
        for (let i = pieces.length - 1; i >= 0; i--) {
            const p = pieces[i];
            if (p.snapped) continue;
            const hx = BX + (p.home % n) * piece;
            const hy = BY + Math.floor(p.home / n) * piece;
            ctx.save();
            ctx.translate(p.x - hx, p.y - hy);
            const hit = ctx.isPointInPath(p.path, x, y);
            ctx.restore();
            if (hit) {
                pieces.push(pieces.splice(i, 1)[0]);
                drag = { i: pieces.length - 1, dx: x - p.x, dy: y - p.y };
                cv.setPointerCapture(e.pointerId);
                cv.style.cursor = 'grabbing';
                e.preventDefault();
                render();
                return;
            }
        }
    });

    cv.addEventListener('pointermove', function (e) {
        if (!drag) return;
        const x = pos(e)[0], y = pos(e)[1];
        const p = pieces[drag.i];
        p.x = Math.max(0, Math.min(W - piece, x - drag.dx));
        p.y = Math.max(0, Math.min(H - piece, y - drag.dy));
        e.preventDefault();
        render();
    });

    function endDrag() {
        if (!drag) return;
        const p = pieces[drag.i];
        const tx = BX + (p.home % n) * piece;
        const ty = BY + Math.floor(p.home / n) * piece;
        const tol = Math.max(20, piece / 4);
        if (Math.abs(p.x - tx) < tol && Math.abs(p.y - ty) < tol) {
            p.x = tx; p.y = ty; p.snapped = true;
            sEl.textContent = 'Собрано: ' + solvedCount() + ' из ' + (n * n);
        }
        drag = null;
        cv.style.cursor = 'grab';
        render();
        if (isSolved()) win();
    }
    cv.addEventListener('pointerup', endDrag);
    cv.addEventListener('pointercancel', endDrag);

    function win() {
        stopTimer();
        qEl.textContent = 'Пазл собран!';
        sEl.textContent = 'Готово за ' + seconds + ' сек! Отличная работа.';
        saveTime();
        renderBoard();
    }

    document.getElementById('puzzle-hint').addEventListener('click', function () {
        if (!n || isSolved()) return;
        ctx.drawImage(img, BX, BY);
        setTimeout(function () { if (n) render(); }, 2000);
    });
    document.getElementById('puzzle-exit').addEventListener('click', renderMenu);

    renderMenu();
    (function preload(i) {
        if (i >= IMAGES.length) return;
        loadSquare(IMAGES[i].src, IMAGES[i].name,
            function (c, name) {
                if (!img) { img = c; imgName = name; renderMenu(); }
            },
            function () { preload(i + 1); });
    })(0);
})();
