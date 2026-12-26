(function () {
  'use strict';

  var STORAGE_KEY = 'theme-preference';
  var DESKTOP_BREAKPOINT = '(min-width: 768px)';

  /* ------------------------------------------------------------------------
     1. Año dinámico en el pie de página
     ------------------------------------------------------------------------ */
  var yearEl = document.getElementById('current-year');
  if (yearEl) {
    yearEl.textContent = String(new Date().getFullYear());
  }

  /* ------------------------------------------------------------------------
     2. Menú desplegable responsive y accesible
     ------------------------------------------------------------------------ */
  var headerEl = document.getElementById('site-header');
  var navToggle = document.getElementById('nav-toggle');
  var primaryNav = document.getElementById('primary-nav');

  function setMenuOpen(isOpen) {
    if (!navToggle || !primaryNav) {
      return;
    }
    primaryNav.classList.toggle('is-open', isOpen);
    navToggle.setAttribute('aria-expanded', String(isOpen));
    navToggle.setAttribute(
      'aria-label',
      isOpen ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
  }

  if (navToggle && primaryNav) {
    navToggle.addEventListener('click', function () {
      var isCurrentlyOpen = navToggle.getAttribute('aria-expanded') === 'true';
      setMenuOpen(!isCurrentlyOpen);
    });

    var navLinks = primaryNav.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    document.addEventListener('click', function (event) {
      if (
        headerEl &&
        navToggle.getAttribute('aria-expanded') === 'true' &&
        !headerEl.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    if (window.matchMedia) {
      var desktopQuery = window.matchMedia(DESKTOP_BREAKPOINT);
      var handleViewportChange = function (event) {
        if (event.matches) {
          setMenuOpen(false);
        }
      };

      if (typeof desktopQuery.addEventListener === 'function') {
        desktopQuery.addEventListener('change', handleViewportChange);
      } else if (typeof desktopQuery.addListener === 'function') {
        desktopQuery.addListener(handleViewportChange);
      }
    }
  }

  /* ------------------------------------------------------------------------
     3. Cambio de tema claro/oscuro (prefers-color-scheme + override manual)
     ------------------------------------------------------------------------ */
  var themeToggle = document.getElementById('theme-toggle');
  var root = document.documentElement;
  var darkQuery = window.matchMedia ? window.matchMedia('(prefers-color-scheme: dark)') : null;

  function readStoredTheme() {
    try {
      var value = window.localStorage.getItem(STORAGE_KEY);
      return value === 'light' || value === 'dark' ? value : null;
    } catch (_error) {
      return null;
    }
  }

  function storeTheme(theme) {
    try {
      window.localStorage.setItem(STORAGE_KEY, theme);
    } catch (_error) {
      // Almacenamiento no disponible; el cambio sigue funcionando en la sesión actual
    }
  }

  function getResolvedTheme() {
    var explicitTheme = root.getAttribute('data-theme');
    if (explicitTheme === 'light' || explicitTheme === 'dark') {
      return explicitTheme;
    }
    return darkQuery && darkQuery.matches ? 'dark' : 'light';
  }

  function syncThemeButton() {
    if (!themeToggle) {
      return;
    }
    var isDark = getResolvedTheme() === 'dark';
    themeToggle.setAttribute('aria-pressed', String(isDark));
    themeToggle.setAttribute(
      'aria-label',
      isDark ? 'Cambiar a modo claro' : 'Cambiar a modo oscuro'
    );
  }

  var storedTheme = readStoredTheme();
  if (storedTheme) {
    root.setAttribute('data-theme', storedTheme);
  }
  syncThemeButton();

  if (themeToggle) {
    themeToggle.addEventListener('click', function () {
      var nextTheme = getResolvedTheme() === 'dark' ? 'light' : 'dark';
      root.setAttribute('data-theme', nextTheme);
      storeTheme(nextTheme);
      syncThemeButton();
    });
  }

  if (darkQuery) {
    var handleSystemThemeChange = function () {
      if (!readStoredTheme()) {
        syncThemeButton();
      }
    };

    if (typeof darkQuery.addEventListener === 'function') {
      darkQuery.addEventListener('change', handleSystemThemeChange);
    } else if (typeof darkQuery.addListener === 'function') {
      darkQuery.addListener(handleSystemThemeChange);
    }
  }

  /* ------------------------------------------------------------------------
     4. Botón "Copiar" en bloques de código de artículos (.post-content pre)
     ------------------------------------------------------------------------ */
  function extractLanguage(codeEl) {
    var className = codeEl.className || '';
    var match = className.match(/language-([a-z0-9_+-]+)/i);
    return match ? match[1] : 'texto';
  }

  function copyText(text) {
    if (navigator.clipboard && typeof navigator.clipboard.writeText === 'function') {
      return navigator.clipboard.writeText(text);
    }
    return new Promise(function (resolve, reject) {
      try {
        var textarea = document.createElement('textarea');
        textarea.value = text;
        textarea.setAttribute('readonly', '');
        textarea.style.position = 'fixed';
        textarea.style.opacity = '0';
        document.body.appendChild(textarea);
        textarea.select();
        var copied = document.execCommand('copy');
        document.body.removeChild(textarea);
        if (copied) {
          resolve();
        } else {
          reject(new Error('copy failed'));
        }
      } catch (err) {
        reject(err);
      }
    });
  }

  var codeBlocks = document.querySelectorAll('.post-content pre > code');
  codeBlocks.forEach(function (codeEl) {
    var preEl = codeEl.parentElement;
    if (!preEl || (preEl.parentElement && preEl.parentElement.classList.contains('code-block'))) {
      return;
    }

    var wrapper = document.createElement('div');
    wrapper.className = 'code-block';

    var bar = document.createElement('div');
    bar.className = 'code-block-bar';

    var langLabel = document.createElement('span');
    langLabel.className = 'code-block-lang';
    langLabel.textContent = extractLanguage(codeEl);

    var copyBtn = document.createElement('button');
    copyBtn.type = 'button';
    copyBtn.className = 'copy-code-btn';
    copyBtn.textContent = 'Copiar';
    copyBtn.setAttribute('aria-label', 'Copiar código al portapapeles');

    var resetTimer = null;
    copyBtn.addEventListener('click', function () {
      var text = codeEl.textContent || '';
      copyText(text)
        .then(function () {
          copyBtn.textContent = 'Copiado';
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          resetTimer = window.setTimeout(function () {
            copyBtn.textContent = 'Copiar';
          }, 1800);
        })
        .catch(function () {
          copyBtn.textContent = 'No disponible';
          if (resetTimer) {
            window.clearTimeout(resetTimer);
          }
          resetTimer = window.setTimeout(function () {
            copyBtn.textContent = 'Copiar';
          }, 1800);
        });
    });

    bar.appendChild(langLabel);
    bar.appendChild(copyBtn);

    preEl.parentNode.insertBefore(wrapper, preEl);
    wrapper.appendChild(bar);
    wrapper.appendChild(preEl);
  });
})();
