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

    // Cerrar al hacer clic en cualquier enlace de navegación
    var navLinks = primaryNav.querySelectorAll('.nav-link');
    navLinks.forEach(function (link) {
      link.addEventListener('click', function () {
        setMenuOpen(false);
      });
    });

    // Cerrar con la tecla Escape y devolver el foco al botón
    document.addEventListener('keydown', function (event) {
      if (event.key === 'Escape' && navToggle.getAttribute('aria-expanded') === 'true') {
        setMenuOpen(false);
        navToggle.focus();
      }
    });

    // Cerrar al hacer clic fuera de la cabecera
    document.addEventListener('click', function (event) {
      if (
        headerEl &&
        navToggle.getAttribute('aria-expanded') === 'true' &&
        !headerEl.contains(event.target)
      ) {
        setMenuOpen(false);
      }
    });

    // Resetear estado al pasar a vista escritorio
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
      // Almacenamiento no disponible; el cambio sigue funcionando en esta sesión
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
})();
