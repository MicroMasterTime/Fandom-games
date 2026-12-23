// @ts-nocheck
(function () {
    const bestEl = document.getElementById('bestScore');
    const dayEl = document.getElementById('dayBest');
    const allEl = document.getElementById('allBest');

    // День считаем по Москве, чтобы у всех он наступал одновременно
    function todayStr() {
        return new Date().toLocaleDateString('sv-SE', { timeZone: 'Europe/Moscow' });
    }
    function load(k, def) {
        try { return JSON.parse(localStorage.getItem(k)); }
        catch (e) { return def; }
    }

    let best = load('catBest', 0) || 0;
    let worldBest = 0, worldName = '';
    let dayG = 0, dayGName = '';

    function render() {
        if (bestEl) bestEl.textContent = best;
        if (dayEl) dayEl.textContent = dayG > 0 ? dayG + ' · ' + dayGName : '—';
        if (allEl) allEl.textContent = worldBest > 0 ? worldBest + ' · ' + worldName : '—';
    }

    function loadGlobal() {
        if (!window.db) return;
        db.ref('cat').orderByChild('score').limitToLast(1).once('value').then(function (snap) {
            snap.forEach(function (ch) {
                worldBest = ch.val().score || 0;
                worldName = ch.val().name || '???';
                render();
            });
        }).catch(function () { });
        db.ref('catDay/' + todayStr()).once('value').then(function (snap) {
            const v = snap.val();
            if (v) {
                dayG = v.score || 0;
                dayGName = v.name || '???';
                render();
            }
        }).catch(function () { });
    }

    window.submitScore = function (s) {
        if (s > best) {
            best = s;
            try { localStorage.setItem('catBest', String(best)); } catch (e) { }
            if (bestEl) bestEl.animate([{ transform: 'scale(1.4)' }, { transform: 'scale(1)' }], { duration: 300 });
        }
        if (window.db) {
            if (s > worldBest) {
                const rec = { name: window.myName(), score: s, date: new Date().toLocaleDateString('ru-RU') };
                db.ref('cat').push(rec);
                worldBest = s;
                worldName = rec.name + ' (ты!)';
            }
            if (s > dayG) {
                db.ref('catDay/' + todayStr()).set({ name: window.myName(), score: s });
                dayG = s;
                dayGName = window.myName() + ' (ты!)';
            }
        }
        render();
    };

    render();
    loadGlobal();
})();
