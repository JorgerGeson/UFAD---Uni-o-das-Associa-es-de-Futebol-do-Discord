(function () {
    'use strict';

    // ---------------------------------------------------------------
    // 1. Global error handler — log uncaught errors to the console
    //    with structured context instead of letting them vanish.
    // ---------------------------------------------------------------
    window.onerror = function (message, source, lineno, colno, error) {
        var info = {
            message: message,
            source:  source,
            line:    lineno,
            column:  colno,
            stack:   error && error.stack ? error.stack : null
        };
        if (typeof console !== 'undefined' && console.error) {
            console.error('[UFAD] Unhandled error:', info);
        }
        // Return false so the browser still reports the error in DevTools
        return false;
    };

    // Catch unhandled promise rejections the same way
    window.addEventListener('unhandledrejection', function (event) {
        var reason = event.reason;
        if (typeof console !== 'undefined' && console.error) {
            console.error('[UFAD] Unhandled promise rejection:', reason);
        }
    });

    // ---------------------------------------------------------------
    // 2. Broken-image fallback — replace broken <img> elements with
    //    an alt-text placeholder so the page doesn't show a broken
    //    icon with no explanation.
    // ---------------------------------------------------------------
    document.addEventListener('error', function (event) {
        var target = event.target;
        if (target.tagName !== 'IMG') return;

        // Prevent infinite loops if the fallback itself fails
        if (target.dataset.fallbackApplied) return;
        target.dataset.fallbackApplied = 'true';

        var alt = target.alt || 'Imagem indisponível';
        var placeholder = document.createElement('span');
        placeholder.textContent = alt;
        placeholder.style.display = 'inline-block';
        placeholder.style.padding = '8px 12px';
        placeholder.style.backgroundColor = '#f8d7da';
        placeholder.style.color = '#721c24';
        placeholder.style.border = '1px solid #f5c6cb';
        placeholder.style.borderRadius = '4px';
        placeholder.style.fontSize = '13px';
        placeholder.setAttribute('role', 'img');
        placeholder.setAttribute('aria-label', alt);

        if (target.parentNode) {
            target.parentNode.replaceChild(placeholder, target);
        }

        if (typeof console !== 'undefined' && console.warn) {
            console.warn('[UFAD] Image failed to load:', target.src);
        }
    }, true); // useCapture so we catch the non-bubbling error event

    // ---------------------------------------------------------------
    // 3. Navigation-link validation — on page load, verify every
    //    internal <a> link points to a known page. Broken links get
    //    a visual warning and a console message.
    // ---------------------------------------------------------------
    var KNOWN_PAGES = [
        'index.html',
        'Sobre.html',
        'ranking.html',
        'contato.html',
        '404.html'
    ];

    function isInternalLink(href) {
        if (!href) return false;
        if (href.charAt(0) === '#') return false;
        if (/^(https?:|mailto:|tel:|javascript:)/i.test(href)) return false;
        return true;
    }

    function getFilename(href) {
        try {
            var url = new URL(href, window.location.href);
            var path = url.pathname;
            var parts = path.split('/');
            return parts[parts.length - 1] || 'index.html';
        } catch (e) {
            return href;
        }
    }

    document.addEventListener('DOMContentLoaded', function () {
        var links = document.querySelectorAll('a[href]');
        for (var i = 0; i < links.length; i++) {
            var link = links[i];
            var href = link.getAttribute('href');
            if (!isInternalLink(href)) continue;

            var filename = getFilename(href);
            if (KNOWN_PAGES.indexOf(filename) === -1) {
                link.style.borderBottom = '2px dashed #e74c3c';
                link.title = 'Aviso: esta página pode não existir (' + filename + ')';
                if (typeof console !== 'undefined' && console.warn) {
                    console.warn('[UFAD] Possible broken link:', href, '(resolved to: ' + filename + ')');
                }
            }
        }
    });
})();
