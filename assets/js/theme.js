/**
 * Theme Management — Toggle, persistence, system preference sync
 * Runs after DOM is ready (deferred in HTML)
 */

(() => {
  'use strict';

  const THEME_KEY = 'theme';
  const THEME_ATTR = 'data-theme';
  const TOGGLE_ID = 'theme-toggle';

  /**
   * Get initial theme from localStorage or system preference
   * @returns {'light' | 'dark'}
   */
  function getInitialTheme() {
    try {
      const stored = localStorage.getItem(THEME_KEY);
      if (stored === 'light' || stored === 'dark') {
        return stored;
      }
    } catch {
      // localStorage unavailable (private browsing)
    }
    return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
  }

  /**
   * Apply theme to document element
   * @param {'light' | 'dark'} theme
   */
  function applyTheme(theme) {
    document.documentElement.setAttribute(THEME_ATTR, theme);
  }

  /**
   * Toggle theme and persist
   * @returns {'light' | 'dark'} The new theme
   */
  function toggleTheme() {
    const current = document.documentElement.getAttribute(THEME_ATTR);
    const next = current === 'light' ? 'dark' : 'light';
    applyTheme(next);
    try {
      localStorage.setItem(THEME_KEY, next);
    } catch {
      // Ignore localStorage errors
    }
    return next;
  }

  /**
   * Initialize theme toggle button
   */
  function initThemeToggle() {
    const toggle = document.getElementById(TOGGLE_ID);
    if (!toggle) return;

    const updateButton = (theme) => {
      const isDark = theme === 'dark';
      toggle.setAttribute('aria-label', isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro');
      toggle.setAttribute('data-theme', theme);
    };

    // Set initial state (matches inline script in head)
    const initialTheme = getInitialTheme();
    applyTheme(initialTheme);
    updateButton(initialTheme);

    // Click handler
    toggle.addEventListener('click', () => {
      const nextTheme = toggleTheme();
      updateButton(nextTheme);
    });

    // Listen for system preference changes (only if user hasn't set explicit preference)
    let hasExplicitPreference = false;
    try {
      hasExplicitPreference = localStorage.getItem(THEME_KEY) !== null;
    } catch {
      // Ignore
    }

    if (!hasExplicitPreference) {
      const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
      const handleChange = (e) => {
        const nextTheme = e.matches ? 'dark' : 'light';
        applyTheme(nextTheme);
        updateButton(nextTheme);
      };
      mediaQuery.addEventListener?.('change', handleChange);
    }
  }

  /**
   * Scroll-aware header shadow
   */
  function initHeaderScroll() {
    const header = document.querySelector('.site-header');
    if (!header) return;

    let ticking = false;

    const updateHeader = () => {
      const scrollY = window.scrollY;
      if (scrollY > 8) {
        header.classList.add('scrolled');
      } else {
        header.classList.remove('scrolled');
      }
      ticking = false;
    };

    window.addEventListener('scroll', () => {
      if (!ticking) {
        requestAnimationFrame(updateHeader);
        ticking = true;
      }
    }, { passive: true });
  }

  /**
   * Mark theme as ready (enables transitions)
   * Called after initial paint
   */
  function markThemeReady() {
    // Small delay to ensure initial paint is done
    requestAnimationFrame(() => {
      document.documentElement.setAttribute('data-theme-ready', 'true');
    });
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', () => {
      initThemeToggle();
      initHeaderScroll();
      markThemeReady();
    });
  } else {
    initThemeToggle();
    initHeaderScroll();
    markThemeReady();
  }

  // Export for potential testing
  window.ThemeManager = { getInitialTheme, applyTheme, toggleTheme };
})();