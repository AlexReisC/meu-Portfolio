/**
 * Main Entry Point — Load data, render sections, initialize components
 */

(() => {
  'use strict';

  const DATA_PATHS = {
    projects: 'data/projects.json',
    texts: 'data/texts.json',
  };

  /**
   * Fetch JSON data with error handling
   * @param {string} url
   * @returns {Promise<any>}
   */
  async function fetchJSON(url) {
    const response = await fetch(url);
    if (!response.ok) {
      throw new Error(`Failed to fetch ${url}: ${response.status}`);
    }
    return response.json();
  }

  /**
   * Render projects into the grid
   * @param {Array<Object>} projects
   */
  function renderProjects(projects) {
    const grid = document.getElementById('projects-grid');
    if (!grid) return;

    grid.innerHTML = projects.map((project, index) => `
      <article class="project-card card" data-animate style="--delay: ${index * 100};">
        <header class="project-card-header">
          <h3 class="project-title">${escapeHtml(project.title)}</h3>
          <a
            href="${escapeHtml(project.githubUrl)}"
            class="project-link"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Ver ${escapeHtml(project.title)} no GitHub"
          >
            <svg xmlns="http://www.w3.org/2000/svg" width="18" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
              <path d="M12 0C5.374 0 0 5.373 0 12c0 5.302 3.438 9.8 8.207 11.387.599.111.793-.261.793-.577v-2.234c-3.338.726-4.033-1.416-4.033-1.416-.546-1.387-1.333-1.756-1.333-1.756-1.089-.745.083-.729.083-.729 1.205.084 1.839 1.237 1.839 1.237 1.07 1.834 2.807 1.304 3.492.997.107-.775.418-1.305.762-1.604-2.665-.305-5.467-1.334-5.467-5.931 0-1.311.469-2.381 1.236-3.221-.124-.303-.535-1.524.117-3.176 0 0 1.008-.322 3.301 1.23A11.509 11.509 0 0112 5.803c1.02.005 2.047.138 3.006.404 2.291-1.552 3.297-1.23 3.297-1.23.653 1.653.242 2.874.118 3.176.77.84 1.235 1.911 1.235 3.221 0 4.609-2.807 5.624-5.479 5.921.43.372.823 1.102.823 2.222v3.293c0 .319.192.694.801.576C20.566 21.797 24 17.3 24 12c0-6.627-5.373-12-12-12z"/>
            </svg>
          </a>
        </header>
        <p class="project-description">${escapeHtml(project.description)}</p>
        <div class="project-tech" aria-label="Tecnologias utilizadas">
          ${project.techStack.map(tech => `<span class="tech-tag">${escapeHtml(tech)}</span>`).join('')}
        </div>
        ${project.highlights && project.highlights.length > 0 ? `
          <ul class="project-highlights" aria-label="Pontos fortes do projeto">
            ${project.highlights.map(highlight => `<li>${escapeHtml(highlight)}</li>`).join('')}
          </ul>
        ` : ''}
      </article>
    `).join('');

    // Re-initialize stagger for newly added items
    if (window.AnimationManager?.initProjectStagger) {
      window.AnimationManager.initProjectStagger();
    }
  }

  /**
   * Render text content (about, contact)
   * @param {Object} texts
   */
  function renderTexts(texts) {
    // About section
    const aboutText = document.querySelector('.about-text');
    if (aboutText && texts.about) {
      // Convert markdown-like line breaks to paragraphs
      aboutText.innerHTML = texts.about
        .split('\n\n')
        .map(p => `<p>${escapeHtml(p.trim())}</p>`)
        .join('');
    }

    // Contact section subtitle
    const contactSubtitle = document.querySelector('#contact .section-subtitle');
    if (contactSubtitle && texts.contact) {
      contactSubtitle.textContent = texts.contact;
    }

    // Footer contact text
    const footerContact = document.querySelector('.contact-text');
    if (footerContact && texts.contact) {
      footerContact.textContent = texts.contact;
    }
  }

  /**
   * Escape HTML to prevent XSS
   * @param {string} str
   * @returns {string}
   */
  function escapeHtml(str) {
    const div = document.createElement('div');
    div.textContent = str;
    return div.innerHTML;
  }

  /**
   * Initialize all components
   */
  async function init() {
    try {
      // Load data in parallel
      const [projects, texts] = await Promise.all([
        fetchJSON(DATA_PATHS.projects),
        fetchJSON(DATA_PATHS.texts),
      ]);

      // Render content
      renderProjects(projects);
      renderTexts(texts);

      // Re-observe new animated elements
      if (window.AnimationManager?.initScrollAnimations) {
        window.AnimationManager.initScrollAnimations();
      }
    } catch (error) {
      console.error('Failed to load portfolio data:', error);
      // Show fallback content or error message
      showFallbackContent();
    }
  }

  /**
   * Show fallback content if data loading fails
   */
  function showFallbackContent() {
    const projectsGrid = document.getElementById('projects-grid');
    if (projectsGrid) {
      projectsGrid.innerHTML = `
        <div class="card" style="padding: var(--space-6); text-align: center; grid-column: 1 / -1;">
          <p style="color: var(--color-text-muted);">Não foi possível carregar os projetos.</p>
          <p style="color: var(--color-text-muted); font-size: var(--text-sm); margin-top: var(--space-2);">
            Tente recarregar a página ou acesse diretamente o <a href="https://github.com/AlexReisC" target="_blank" rel="noopener noreferrer">GitHub</a>.
          </p>
        </div>
      `;
    }
  }

  // Initialize on DOM ready
  if (document.readyState === 'loading') {
    document.addEventListener('DOMContentLoaded', init);
  } else {
    init();
  }
})();