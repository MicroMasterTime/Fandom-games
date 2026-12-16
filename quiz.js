// @ts-nocheck
(function () {
    // d — сложность: 1 лёгкий, 2 средний, 3 сложный
    // img — кадр из сериала: назови файлы q1.jpg … q40.jpg и положи рядом с game.html
    const NEW_WHO = [
        { d: 1, img: 'q1.jpg', q: 'Как выглядит ТАРДИС снаружи?', a: ['Полицейская будка', 'Красная телефонная будка', 'Космический киоск', 'Обычный шкаф'], c: 0 },
        { d: 1, img: 'q2.jpg', q: 'Кто играл Девятого Доктора?', a: ['Дэвид Теннант', 'Мэтт Смит', 'Кристофер Экклстон', 'Пол Макганн'], c: 2 },
        { d: 1, img: 'q3.jpg', q: 'Как звали первую спутницу Доктора в возрождённом сериале (2005)?', a: ['Донна Ноубл', 'Роуз Тайлер', 'Эми Понд', 'Джеки Тайлер'], c: 1 },
        { d: 1, img: 'q4.jpg', q: 'Ангелы двигаются, когда на них не смотрят. Что случится, если моргнуть?', a: ['Ангел приблизится', 'Ангел исчезнет', 'Ангел застынет навсегда', 'Ничего не случится'], c: 0 },
        { d: 1, img: 'q5.jpg', q: 'Чего звуковая отвёртка не умеет открывать?', a: ['Электронные замки', 'Металлические замки', 'Панели ТАРДИС', 'Деревянные двери'], c: 3 },
        { d: 1, img: 'q6.jpg', q: 'Кто играл Донну Ноубл?', a: ['Билли Пайпер', 'Кэтрин Тейт', 'Карен Гиллан', 'Дженна Коулман'], c: 1 },
        { d: 1, img: 'q7.jpg', q: 'Как звали шотландскую спутницу Одиннадцатого Доктора?', a: ['Клара Осуин', 'Донна Ноубл', 'Эми Понд', 'Марта Джонс'], c: 2 },
        { d: 1, img: 'q8.jpg', q: 'Кого называли «Невозможной девушкой»?', a: ['Клару Осуин', 'Роуз Тайлер', 'Ривер Сонг', 'Сару Джейн'], c: 0 },
        { d: 1, img: 'q9.jpg', q: 'Как звали жену Доктора, встречавшуюся ему не по порядку жизни?', a: ['Донна', 'Сара Джейн', 'Марта Джонс', 'Ривер Сонг'], c: 3 },
        { d: 1, img: 'q10.jpg', q: 'Как называется родная планета Повелителей Времени?', a: ['Скаро', 'Галлифрей', 'Мондас', 'Трензалор'], c: 1 },
        { d: 2, img: 'q11.jpg', q: 'Какой псевдоним Доктор чаще всего использует среди людей?', a: ['Джек Харкнесс', 'Рори Уильямс', 'Джон Смит', 'Джонни Честертон'], c: 2 },
        { d: 2, img: 'q12.jpg', q: 'Сколько серий в первом сезоне возрождённого сериала (2005)?', a: ['13', '10', '26', '9'], c: 0 },
        { d: 2, img: 'q13.jpg', q: 'Кто такая Мисси?', a: ['Дочь Доктора', 'Мастер в новом теле', 'Спутница Двенадцатого', 'Робот-ассистент'], c: 1 },
        { d: 2, img: 'q14.jpg', q: 'Что такое Тесселекта?', a: ['Оружие далеков', 'Тип ТАРДИС', 'Карманная вселенная-тюрьма', 'Карта галактики'], c: 2 },
        { d: 2, img: 'q15.jpg', q: 'Кто сыграл Военного Доктора в «Дне Доктора»?', a: ['Джон Симм', 'Пол Макганн', 'Тимоти Далтон', 'Джон Хёрт'], c: 3 },
        { d: 2, img: 'q16.jpg', q: 'Как звали дочь Эми и Рори?', a: ['Мелоди Понд', 'Люси Саксон', 'Дженни', 'Клара'], c: 0 },
        { d: 3, img: 'q17.jpg', q: 'Что такое «Журнал невозможных вещей»?', a: ['Книга правил ТАРДИС', 'Дневник Ривер Сонг', 'Газета далеков', 'Бортовой журнал Мастера'], c: 1 },
        { d: 3, img: 'q18.jpg', q: 'Кто такой Валейяр?', a: ['Тёмная ипостась Доктора из будущего', 'Жрец далеков', 'Страж Матрицы', 'Титул Мастера'], c: 0 },
        { d: 3, img: 'q19.jpg', q: 'Что такое Трензалор?', a: ['Родина далеков', 'Город повелителей времени', 'Поле великой битвы, где покоится могила Доктора', 'Звезда-часовня'], c: 2 },
        { d: 3, img: 'q20.jpg', q: 'Кто играл Валейяра в классическом сериале?', a: ['Энтони Эйнли', 'Майкл Джейстон', 'Дерек Джейкоби', 'Джеффри Биверс'], c: 1 }
    ];

    const CLASSIC = [
        { d: 1, img: 'q21.jpg', q: 'Кто сыграл Первого Доктора?', a: ['Том Бейкер', 'Джон Пертви', 'Патрик Траутон', 'Уильям Хартнелл'], c: 3 },
        { d: 1, img: 'q22.jpg', q: 'В каком году вышел первый эпизод сериала?', a: ['1963', '1961', '1966', '1970'], c: 0 },
        { d: 1, img: 'q23.jpg', q: 'Как называлась самая первая серия?', a: ['Далеки', 'День Доктора', 'Незнакомец из тумана', 'Ссора повелителей'], c: 2 },
        { d: 1, img: 'q24.jpg', q: 'Кто играл Четвёртого Доктора?', a: ['Джон Пертви', 'Том Бейкер', 'Дэвид Теннант', 'Питер Капальди'], c: 1 },
        { d: 1, img: 'q25.jpg', q: 'Как зовут робо-пса Доктора?', a: ['К-9', 'Сара', 'Лила', 'Нардава'], c: 0 },
        { d: 1, img: 'q26.jpg', q: 'Как звали внучку Первого Доктора?', a: ['Роуз', 'Сьюзан', 'Виктория', 'Полли'], c: 1 },
        { d: 1, img: 'q27.jpg', q: 'Сколько лет шёл классический сериал (1963–1989)?', a: ['18', '33', '26', '12'], c: 2 },
        { d: 1, img: 'q28.jpg', q: 'Кто из врагов Доктора кричит «Истребить!»?', a: ['Далеки', 'Киберлюди', 'Сонтаранцы', 'Йети'], c: 0 },
        { d: 1, img: 'q29.jpg', q: 'Сколько Докторов было в классическом сериале (1963–1989)?', a: ['6', '7', '8', '9'], c: 1 },
        { d: 1, img: 'q30.jpg', q: 'Как звали спутницу-журналистку Третьего и Четвёртого Докторов?', a: ['Сара Джейн Смит', 'Джо Грант', 'Лиз Шоу', 'Тига'], c: 0 },
        { d: 2, img: 'q31.jpg', q: 'Кто создал далеков?', a: ['Мастер', 'Сил', 'Рассилон', 'Даврос'], c: 3 },
        { d: 2, img: 'q32.jpg', q: 'Кто такой Мастер?', a: ['Вождь далеков', 'Повелитель Времени — главный злодей', 'Учитель с Земли', 'Робот-шпион Сил'], c: 1 },
        { d: 2, img: 'q33.jpg', q: 'Как звали спутницу-повелительницу времени Четвёртого Доктора?', a: ['Тига', 'Нисса', 'Романа', 'Лила'], c: 2 },
        { d: 2, img: 'q34.jpg', q: 'Какая планета — родина далеков?', a: ['Скаро', 'Мондас', 'Галлифрей', 'Тельос'], c: 0 },
        { d: 2, img: 'q35.jpg', q: 'Кто из классических Докторов вернулся в фильме 1996 года?', a: ['Сильвестр Маккой', 'Пол Макганн', 'Питер Дэвисон', 'Колин Бейкер'], c: 1 },
        { d: 3, img: 'q36.jpg', q: 'Кто играл Мастера дольше всех в классическом сериале?', a: ['Роджер Дельгадо', 'Джон Симм', 'Энтони Эйнли', 'Дерек Джейкоби'], c: 2 },
        { d: 3, img: 'q37.jpg', q: 'Что такое Ключ Времени?', a: ['Артефакт из шести сегментов', 'Кристалл ТАРДИС', 'Корона Мастера', 'Осколок Скаро'], c: 0 },
        { d: 3, img: 'q38.jpg', q: 'Как звали двух учителей, первыми вошедших в ТАРДИС?', a: ['Бен и Полли', 'Йен и Барбара', 'Джейми и Виктория', 'Стивен и Додо'], c: 1 },
        { d: 3, img: 'q39.jpg', q: 'Сколько серий насчитывал утерянный сериал «Марко Поло»?', a: ['4', '6', '10', '7'], c: 3 },
        { d: 3, img: 'q40.jpg', q: 'Отчего регенерировал Первый Доктор?', a: ['Изнеможение после битвы с киберлюдьми', 'Луч далеков', 'Ранение от Мастера', 'Просто от старости'], c: 0 }
    ];

    const POOLS = { new: NEW_WHO, old: CLASSIC };
    const COUNTS = { 1: 10, 2: 25, 3: 50 }; // сколько вопросов на каждую эпоху
    const ERAS = [['new', 'Ньюскул'], ['old', 'Олдскул'], ['both', 'Вместе']];
    const DIFFS = [[1, 'Лёгкая · 10'], [2, 'Средняя · 25'], [3, 'Сложная · 50']];

    const qEl = document.getElementById('quiz-question');
    const aEl = document.getElementById('quiz-answers');
    const sEl = document.getElementById('quiz-score');
    const bEl = document.getElementById('quiz-board');
    const block = document.querySelector('.quiz-block');
    if (!qEl || !aEl) return;

    const sel = { era: null, diff: null };
    let quiz = [], idx = 0, score = 0, pts = 0;
    function shuffle(arr) {
        for (let i = arr.length - 1; i > 0; i--) {
            const j = Math.floor(Math.random() * (i + 1));
            [arr[i], arr[j]] = [arr[j], arr[i]];
        }
        return arr;
    }

    function pick(pool, d, n) {
        return shuffle(pool.filter(x => x.d === d).slice()).slice(0, n);
    }

    function buildQuiz(era, d) {
        if (era === 'both')
            return pick(POOLS.new, d, COUNTS[d]).concat(pick(POOLS.old, d, COUNTS[d]));
        return pick(POOLS[era], d, COUNTS[d]);
    }

    function setBg(img) {
        if (block) block.style.backgroundImage = img ? 'url(' + img + ')' : '';
    }

    // ===== ТАБЛИЦА ЛИДЕРОВ (пока локальная, потом переедет в Firebase) =====
    const BOARD_KEY = 'quizBoard_v1';
    function loadBoard() {
        try { return JSON.parse(localStorage.getItem(BOARD_KEY)) || { new: [], old: [], both: [] }; }
        catch (e) { return { new: [], old: [], both: [] }; }
    }
    // ===== МЕНЮ ВЫБОРА =====
    function renderMenu() {
        setBg(null);
        qEl.textContent = 'Квиз по «Доктору Кто»';
        sEl.textContent = 'Выбери эпоху и сложность — и вперёд!';
        aEl.innerHTML = '';

        const row1 = document.createElement('div');
        row1.className = 'quiz-row';
        ERAS.forEach(function (pair) {
            const btn = document.createElement('button');
            btn.textContent = pair[1];
            if (sel.era === pair[0]) btn.classList.add('picked');
            btn.addEventListener('click', function () { sel.era = pair[0]; renderMenu(); });
            row1.appendChild(btn);
        });

        const row2 = document.createElement('div');
        row2.className = 'quiz-row';
        DIFFS.forEach(function (pair) {
            const btn = document.createElement('button');
            btn.textContent = pair[1];
            if (sel.diff === pair[0]) btn.classList.add('picked');
            btn.addEventListener('click', function () { sel.diff = pair[0]; renderMenu(); });
            row2.appendChild(btn);
        });

        const start = document.createElement('button');
        start.className = 'quiz-start';
        start.textContent = 'Начать квиз ▶';
        start.disabled = !(sel.era && sel.diff);
        start.addEventListener('click', function () {
            quiz = buildQuiz(sel.era, sel.diff);
            if (!quiz.length) { sEl.textContent = 'Для этой сложности пока нет вопросов — выбери другую!'; return; }
            idx = 0; score = 0; pts = 0; render();
        });

        aEl.appendChild(row1);
        aEl.appendChild(row2);
        aEl.appendChild(start);
        renderBoard();
    }

    // ===== ИГРА =====
    function render() {
        const item = quiz[idx];
        setBg(item.img);
        qEl.textContent = 'Вопрос ' + (idx + 1) + ' из ' + quiz.length + ': ' + item.q;
        sEl.textContent = 'Правильных ответов: ' + score;
        aEl.innerHTML = '';
        item.a.forEach(function (text, n) {
            const b = document.createElement('button');
            b.textContent = text;
            b.addEventListener('click', function () { answer(n, b); });
            aEl.appendChild(b);
        });
    }

    function answer(n, btn) {
        const item = quiz[idx];
        aEl.querySelectorAll('button').forEach(function (b, i) {
            b.disabled = true;
            if (i === item.c) b.classList.add('right');
        });
         if (n === item.c) { score++; pts += item.d; } else btn.classList.add('wrong');
        sEl.textContent = 'Правильных ответов: ' + score;
        setTimeout(next, 900);
    }

        function next() {
        idx++;
        if (idx < quiz.length) { render(); return; }
        const maxPts = quiz.reduce(function (sum, it) { return sum + it.d; }, 0);
        saveResult(sel.era, pts, maxPts);
        setBg(null);
        const ratio = score / quiz.length;
        let praise;
        if (ratio === 1) praise = 'Идеально! Галлифрейская академия аплодирует!';
        else if (ratio >= 0.8) praise = 'Отличный результат, лорд Времени!';
        else if (ratio >= 0.5) praise = 'Неплохо! ТАРДИС одобрительно гудит.';
        else praise = 'Есть куда расти — но это только начало!';
        qEl.textContent = 'Квиз пройден! Результат: ' + pts + ' из ' + maxPts + ' баллов';
        sEl.textContent = praise + ' Правильных ответов: ' + score + ' из ' + quiz.length;
        aEl.innerHTML = '';
        const menu = document.createElement('button');
        menu.textContent = 'К выбору квиза';
        menu.addEventListener('click', renderMenu);
        aEl.appendChild(menu);
        renderBoard();
    }
        function saveResult(era, pts, maxPts) {
        const b = loadBoard();
        b[era] = b[era] || [];
        b[era].push({ p: pts, m: maxPts, date: new Date().toLocaleDateString('ru-RU') });
        b[era].sort(function (x, y) { return y.p - x.p; });
        b[era] = b[era].slice(0, 3);
        try { localStorage.setItem(BOARD_KEY, JSON.stringify(b)); } catch (e) { }
        if (window.db) {
            db.ref('quiz/' + era).push({ name: window.myName(), p: pts, m: maxPts, date: new Date().toLocaleDateString('ru-RU') });
        }
    }

    function renderBoard() {
        if (!bEl) return;
        if (!window.db) {
            const b = loadBoard();
            bEl.innerHTML = ERAS.map(function (pair) {
                const rows = (b[pair[0]] || []).length
                    ? b[pair[0]].map(r => '<li>' + r.p + ' / ' + r.m + ' б. — ' + r.date + '</li>').join('')
                    : '<li>Пока пусто — стань первой!</li>';
                return '<div class="board-col"><h4>Топ-3 · ' + pair[1] + '</h4><ol>' + rows + '</ol></div>';
            }).join('');
            return;
        }
        bEl.innerHTML = ERAS.map(function (pair) {
            return '<div class="board-col" id="board-' + pair[0] + '"><h4>Топ-3 · ' + pair[1] + '</h4><ol><li>Загружаем…</li></ol></div>';
        }).join('');
        ERAS.forEach(function (pair) {
            db.ref('quiz/' + pair[0]).orderByChild('p').limitToLast(3).once('value').then(function (snap) {
                const rows = [];
                snap.forEach(function (ch) {
                    const v = ch.val();
                    rows.push('<li>' + v.p + ' / ' + v.m + ' б. — ' + (v.name || '???') + ' (' + (v.date || '') + ')</li>');
                });
                rows.reverse();
                const col = document.getElementById('board-' + pair[0]);
                if (col) col.querySelector('ol').innerHTML = rows.length ? rows.join('') : '<li>Пока пусто — стань первой!</li>';
            });
        });
    }

    renderMenu();
})();
