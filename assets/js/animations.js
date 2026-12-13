/**
 * Scroll Animations — IntersectionObserver fade-in-up
 * Respects prefers-reduced-motion
 */

(() => {
  'use strict';

  const ANIMATE_SELECTOR = '[data-animate]';
  const VISIBLE_CLASS = 'is-visible';
  const ROOT_MARGIN = '0px 0px -10% 0px';
  const THRESHOLD = 0.1;

  /**
   * Check if user prefers reduced motion
   * @returns {boolean}
   */
  function prefersReducedMotion() {
    return window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  }

  /**
   * Initialize scroll animations
   */
  function initScrollAnimations() {
    // Respect prefers-reduced-motion
    if (prefersReducedMotion()) {
      // Make all animated elements immediately visible
      document.querySelectorAll(ANIMATE_SELECTOR).forEach(el => {
        el.classList.add(VISIBLE_CLASS);
      });
      return;
    }

    const observerOptions = {
      root: null,
      rootMargin: ROOT_MARGIN,
      threshold: THRESHOLD,
    };

    const observer = new IntersectionObserver((entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add(VISIBLE_CLASS);
          observer.unobserve(entry.target);
        }
      });
    }, observerOptions);

    // Observe elements with data-animate attribute
    document.querySelectorAll(ANIMATE_SELECTOR).forEach((el, index) => {
      // Add stagger delay based on index
      el.style.setProperty('--delay', (index * 100).toString());
      observer.observe(el);
    });
  }

  /**
   * Initialize stagger delays for project grid items
   * Called after projects are rendered
   */
  function initProjectStagger() {
    const grid = document.querySelector('.projects-grid');
    if (!grid) return;

    grid.querySelectorAll(ANIMATE_SELECTOR).forEach((el, index) => {
      el.style.setProperty('--delay', (index * 100).toString());
    });
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', initScrollAnimations);
  } else {
    initScrollAnimations();
  }

  // Export for manual initialization after dynamic content
  window.AnimationManager = { initScrollAnimations, initProjectStagger };
})();