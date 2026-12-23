// @ts-nocheck
(function () {
    // Гирлянда живёт зимой — так же, как снег у котика
    const _m = new Date().getMonth() + 1;
    const winter = _m === 12 || _m === 1 || _m === 2;
    if (!winter) return;

    const g = document.createElement('div');
    g.className = 'garland';
    const COLORS = ['#ff4d4d', '#ffd700', '#53ff7f', '#4da6ff', '#d24dff'];
    // Сколько лампочек — считаем по ширине экрана, чтобы гирлянда нигде не «разъезжалась»
    const count = Math.max(30, Math.floor(window.innerWidth / 26));
    for (let i = 0; i < count; i++) {
        const b = document.createElement('i');
        const c = COLORS[i % COLORS.length];
        b.style.background = c;
        b.style.boxShadow = '0 0 12px ' + c;
        b.style.animationDelay = (i * 0.13).toFixed(2) + 's';
        g.appendChild(b);
    }
    document.body.appendChild(g);
})();
