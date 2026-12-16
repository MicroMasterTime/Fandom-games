// @ts-nocheck
(function () {
    const bestEl = document.getElementById('bestScore');
    const dayEl = document.getElementById('dayBest');
    const allEl = document.getElementById('allBest');

    function todayStr() {
        const t = new Date();
        return t.getFullYear() + '-' + (t.getMonth() + 1) + '-' + t.getDate();
    }
    function load(k, def) {
        try { return JSON.parse(localStorage.getItem(k)); }
        catch (e) { return def; }
    }

    let best = load('catBest', 0) || 0;
    let day = load('catBestDay', { d: '', v: 0 });
    if (!day || day.d !== todayStr()) day = { d: todayStr(), v: 0 };

    let worldBest = 0;
    let worldName = '';

    function renderLocal() {
        if (bestEl) bestEl.textContent = best;
        if (dayEl) dayEl.textContent = day.v > 0 ? day.v : '—';
        if (allEl) allEl.textContent = worldBest > 0 ? worldBest + ' · ' + worldName : '—';
    }

    function loadWorld() {
        if (!window.db) return;
        db.ref('cat').orderByChild('score').limitToLast(1).once('value').then(function (snap) {
            snap.forEach(function (ch) {
                worldBest = ch.val().score || 0;
                worldName = ch.val().name || '???';
                renderLocal();
            });
        }).catch(function () { });
    }

    function submitWorld(s) {
        if (!window.db || s <= worldBest) return;
        const rec = { name: window.myName(), score: s, date: new Date().toLocaleDateString('ru-RU') };
        db.ref('cat').push(rec);
        worldBest = s;
        worldName = rec.name + ' (ты!)';
        renderLocal();
    }

    window.submitScore = function (s) {
        if (s > best) {
            best = s;
            try { localStorage.setItem('catBest', String(best)); } catch (e) { }
            if (bestEl) bestEl.animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 300 });
        }
        if (s > day.v) {
            day.v = s;
            try { localStorage.setItem('catBestDay', JSON.stringify(day)); } catch (e) { }
        }
        submitWorld(s);
        renderLocal();
    };

    renderLocal();
    loadWorld();
})();
