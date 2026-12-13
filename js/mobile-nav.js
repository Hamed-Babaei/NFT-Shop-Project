(function () {
    function closeOffcanvasOnNavigate(panel) {
        if (!panel) return;
        panel.querySelectorAll('a.nav-link, a.bg_FF3C00').forEach(function (link) {
            link.addEventListener('click', function () {
                if (window.innerWidth < 992 && window.bootstrap) {
                    var instance = bootstrap.Offcanvas.getInstance(panel);
                    if (instance) instance.hide();
                }
            });
        });
    }

    function init() {
        document.querySelectorAll('.mobile-nav-offcanvas').forEach(closeOffcanvasOnNavigate);
    }

    if (document.readyState === 'loading') {
        document.addEventListener('DOMContentLoaded', init);
    } else {
        init();
    }
})();