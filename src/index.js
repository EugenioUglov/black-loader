import BlackLoaderController from './controller.js';
import BlackLoaderView from './view.js';

// Inline CSS styles for the loader overlay
const CSS = `
/* Element-scoped loader hidden by default.
   Stretched to exactly the size of the target element (never larger). */
.global-loader {
  display: none;
  position: absolute;
  top: 0;
  left: 0;
  right: 0;
  bottom: 0;
  background: rgba(255, 255, 255, 0.7);
  z-index: 9999;
  justify-content: center;
  align-items: center;
  box-sizing: border-box;
}

/* Show loader when the target element has the is-loading class */
.is-loading .global-loader {
  display: flex;
}

/* Simple CSS spinner. */
.spinner {
  height: 70%;
  width: auto;
  max-height: 50px;
  max-width: 50px;
  aspect-ratio: 1 / 1;
  border: 5px solid #f3f3f3;
  border-top: 5px solid #000000;
  border-radius: 50%;
  animation: spin 1s linear infinite;
  box-sizing: border-box;
  outline: rgba(0, 0, 0, 0.359) 1px solid;
}

@keyframes spin {
  0% { transform: rotate(0deg); }
  100% { transform: rotate(360deg); }
}
`;

// Inline HTML template for the loader
const HTML_TEMPLATE = `
<div class="global-loader">
  <div class="spinner"></div>
</div>
`;

/**
 * BlackLoaderBootstrapper initializes and manages the black loader UI component.
 * It injects CSS and HTML directly into the target element without external dependencies.
 */
class BlackLoaderBootstrapper {
  /**
   * Creates and initializes the BlackLoaderBootstrapper.
   *
   * The loader HTML is injected into the target element and the loading
   * overlay is scoped to exactly that element (it covers the target element).
   *
   * @param {Object} options - Configuration options.
   * @param {HTMLElement} [options.domElement] - Target element variant 1. The DOM element where the loader HTML
   *                                    is injected and on which the loader is displayed.
   * @param {string} [options.targetId] - Target element variant 2. The ID of the DOM element where the loader HTML
   *                                    is injected and on which the loader is displayed.
   *                                    Used only if domElement is not provided.
   * @returns {Promise<BlackLoaderController>} A promise that resolves to a BlackLoaderController instance.
   */
  static async create({ domElement, targetId }) {
    // Resolve the target element from either domElement or targetId
    let targetElement;
    if (domElement) {
      targetElement = domElement;
      // Ensure the element has an id
      if (!targetElement.id) {
        targetElement.id = `black-loader-${Math.random().toString(36).slice(2)}`;
      }
      targetId = targetElement.id;
    } else if (targetId) {
      targetElement = document.getElementById(targetId);
      if (!targetElement) {
        throw new Error(`BlackLoader: Element with id "${targetId}" not found.`);
      }
    } else {
      throw new Error('BlackLoader: Either domElement or targetId must be provided.');
    }

    // Preserve any existing content inside the target element so that
    // the loader overlay appears on top of it instead of replacing it.
    const existingHtml = targetElement.innerHTML;
    targetElement.innerHTML = '';

    // Inject CSS into document head via a <style> element
    const styleEl = document.createElement('style');
    styleEl.textContent = CSS;
    document.head.appendChild(styleEl);

    // Inject the loader HTML template into the target element
    targetElement.innerHTML = HTML_TEMPLATE;

    // Restore existing content as a sibling of the injected loader.
    if (existingHtml.trim()) {
      const contentWrapper = document.createElement('div');
      contentWrapper.className = 'black-loader-content';
      contentWrapper.innerHTML = existingHtml;
      targetElement.appendChild(contentWrapper);
    }

    // Instantiate view and controller from bundled classes
    const view = new BlackLoaderView({ domElement: targetElement });
    const controller = new BlackLoaderController({ view });

    return controller;
  }
}

export default BlackLoaderBootstrapper;