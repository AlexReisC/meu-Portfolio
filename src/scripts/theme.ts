/**
 * Client-side theme management
 * Handles theme toggle button, persistence, and system preference sync
 */

// Theme type
type Theme = 'light' | 'dark';

// Get initial theme (matches inline script logic)
function getInitialTheme(): Theme {
  try {
    const stored = localStorage.getItem('theme');
    if (stored === 'light' || stored === 'dark') {
      return stored;
    }
  } catch {
    // localStorage unavailable
  }
  return window.matchMedia('(prefers-color-scheme: dark)').matches ? 'dark' : 'light';
}

// Apply theme to document
function applyTheme(theme: Theme): void {
  document.documentElement.setAttribute('data-theme', theme);
}

// Toggle theme
function toggleTheme(): Theme {
  const current = document.documentElement.getAttribute('data-theme') as Theme;
  const next = current === 'light' ? 'dark' : 'light';
  applyTheme(next);
  try {
    localStorage.setItem('theme', next);
  } catch {
    // Ignore localStorage errors
  }
  return next;
}

// Initialize theme toggle button
function initThemeToggle(): void {
  const toggle = document.getElementById('theme-toggle');
  if (!toggle) return;

  const updateButton = (theme: Theme) => {
    const isDark = theme === 'dark';
    toggle.setAttribute('aria-label', isDark ? 'Alternar para tema claro' : 'Alternar para tema escuro');
    toggle.setAttribute('data-theme', theme);
  };

  // Set initial state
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
    hasExplicitPreference = localStorage.getItem('theme') !== null;
  } catch {
    // Ignore
  }

  if (!hasExplicitPreference) {
    const mediaQuery = window.matchMedia('(prefers-color-scheme: dark)');
    const handleChange = (e: MediaQueryListEvent) => {
      const nextTheme = e.matches ? 'dark' : 'light';
      applyTheme(nextTheme);
      updateButton(nextTheme);
    };
    mediaQuery.addEventListener?.('change', handleChange);
    // Cleanup not needed for single-page app
  }
}

// Scroll-aware header shadow
function initHeaderScroll(): void {
  const header = document.querySelector('.site-header');
  if (!header) return;

  let lastScrollY = window.scrollY;
  let ticking = false;

  const updateHeader = () => {
    const scrollY = window.scrollY;
    if (scrollY > 8) {
      header.classList.add('scrolled');
    } else {
      header.classList.remove('scrolled');
    }
    lastScrollY = scrollY;
    ticking = false;
  };

  window.addEventListener('scroll', () => {
    if (!ticking) {
      requestAnimationFrame(updateHeader);
      ticking = true;
    }
  }, { passive: true });
}

// Intersection Observer for scroll animations (fade-in up)
function initScrollAnimations(): void {
  // Respect prefers-reduced-motion
  const prefersReducedMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  if (prefersReducedMotion) return;

  const observerOptions: IntersectionObserverInit = {
    root: null,
    rootMargin: '0px 0px -10% 0px',
    threshold: 0.1,
  };

  const observer = new IntersectionObserver((entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) {
        entry.target.classList.add('is-visible');
        observer.unobserve(entry.target);
      }
    });
  }, observerOptions);

  // Observe elements with data-animate attribute
  document.querySelectorAll('[data-animate]').forEach((el) => {
    observer.observe(el);
  });
}

// Initialize all
document.addEventListener('DOMContentLoaded', () => {
  initThemeToggle();
  initHeaderScroll();
  initScrollAnimations();
});

// Export for potential testing
export { getInitialTheme, applyTheme, toggleTheme };