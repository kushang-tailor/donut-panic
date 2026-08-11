function initServeScroll() {
    var serveInput = document.getElementById('serve');
    if (!serveInput) return;

    serveInput.addEventListener('change', function () {
        if (!this.checked) return;

        var isStacked = window.matchMedia('(max-width: 620px)').matches;
        if (!isStacked) return;

        var reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
        var stage = document.querySelector('.stage');
        if (!stage) return;

        stage.scrollIntoView({
            behavior: reduceMotion ? 'auto' : 'smooth',
            block: 'start'
        });
    });
}

if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initServeScroll);
} else {
    initServeScroll();
}
