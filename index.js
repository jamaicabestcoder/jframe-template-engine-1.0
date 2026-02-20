/**
 * Jframe - Lightweight JavaScript Template Engine
 * Author: Omaine Lewis
 * Company: Lewis Advirtising & Marketing
 *
 * A complete template engine pipeline combining tokenization, parsing, compilation,
 * and rendering. Provides DOM integration with optional two-way data binding.
 *
 * Features:
 * - Template string parsing with support for variables, conditionals, and loops
 * - HTML escaping for XSS prevention
 * - Template caching for performance
 * - DOM element rendering with context
 * - Two-way data binding via data-bind attributes
 * - Deferred update capability for rendered elements
 *
 * Example:
 * const jframe = new Jframe();
 * const html = jframe.render('Hello [[user.name]]', { user: { name: 'Alice' } });
 * jframe.render(domElement, { data }, true); // with binding enabled
 */

import { Tokenizer } from './src//tokenizer.js';
import { Parser } from './src/parser.js';
import { Compiler } from './src/compiler.js';
import { Renderer } from './src/renderer.js';
import { BindingManager } from './src/binding.js';

export class Jframe {
  /**
   * Create a new Jframe engine instance.
   * Initializes all pipeline stages (tokenizer, parser, compiler, renderer),
   * binding manager, and internal caches.
   */
  constructor() {
    this.tokenizer = new Tokenizer();
    this.parser = new Parser();
    this.compiler = new Compiler();
    this.renderer = new Renderer();
    this.bindingManager = new BindingManager();
    this.renderedElements = new Map();   // element -> { compiled, context, enableBinding }
    this.cache = new Map();               // template string -> compiled function
  }

  /**
   * Compile a template string into an executable function.
   * Uses caching to avoid recompiling the same template.
   * The returned function accepts a context object and returns a rendered string.
   *
   * @param {string} template - Template string with directives and variables.
   * @returns {Function} Compiled function(context) => renderedString.
   * @throws {Error} If template is not a string or parsing/compilation fails.
   */
  compile(template) {
    if (typeof template !== 'string') throw new Error('Template must be a string');
    if (this.cache.has(template)) return this.cache.get(template);

    const tokens = this.tokenizer.tokenize(template);
    const ast = this.parser.parse(tokens);
    const compiled = this.compiler.compile(ast);
    this.cache.set(template, compiled);
    return compiled;
  }

  /**
   * Render a template or element.
   * If target is a string, compiles and renders it with the given context.
   * If target is a DOM element, renders its innerHTML template and optionally
   * sets up two-way data binding.
   *
   * @param {string|HTMLElement} target - Template string or DOM element to render into.
   * @param {Object} [context={}] - Data context for the template.
   * @param {boolean} [enableBinding=false] - Enable two-way binding for DOM elements.
   * @returns {string|HTMLElement} Rendered HTML string or the target element.
   * @throws {Error} If target is neither string nor HTMLElement.
   */
  render(target, context = {}, enableBinding = false) {
    if (typeof target === 'string') {
      const compiled = this.compile(target);
      return this.renderer.render(compiled, context);
    } else if (target instanceof HTMLElement) {
      return this._renderToElement(target, context, enableBinding);
    } else {
      throw new Error('Target must be a string template or DOM element');
    }
  }

  /**
   * Render a template into a DOM element and optionally set up bindings.
   * Extracts innerHTML, compiles, renders, and updates the element.
   * Stores rendering info for later updates via update().
   *
   * @private
   * @param {HTMLElement} element - Target DOM element to render into.
   * @param {Object} context - Data context for rendering.
   * @param {boolean} enableBinding - Whether to set up two-way bindings.
   * @returns {HTMLElement} The target element.
   */
  _renderToElement(element, context, enableBinding) {
    const template = element.innerHTML;
    const compiled = this.compile(template);
    const html = this.renderer.render(compiled, context);

    element.innerHTML = html;

    this.renderedElements.set(element, {
      compiled,
      context: { ...context },
      enableBinding
    });

    if (enableBinding) {
      this._setupBindings(element, context);
    }

    return element;
  }

  /**
   * Set up two-way data bindings on an element and its descendants.
   * Finds all elements with data-bind attributes and creates reactive bindings.
   * When the element changes, the context updates; when context updates, element updates.
   *
   * @private
   * @param {HTMLElement} element - Root element to scan for [data-bind] attributes.
   * @param {Object} context - Reactive data object to bind to.
   */
  _setupBindings(element, context) {
    const bindable = element.querySelectorAll('[data-bind]');
    bindable.forEach(el => {
      const path = el.getAttribute('data-bind');
      if (path) {
        this.bindingManager.bindElement(el, context, path);
      }
    });
    if (element.hasAttribute('data-bind')) {
      const path = element.getAttribute('data-bind');
      this.bindingManager.bindElement(element, context, path);
    }
  }

  /**
   * Update a previously rendered element with new context data.
   * Re-renders the stored compiled template with merged context.
   * If bindings were enabled, they are re-established.
   *
   * @param {HTMLElement} element - Element that was previously rendered by this instance.
   * @param {Object} [newContext={}] - Object to merge into existing context.
   * @returns {HTMLElement} The updated element.
   * @throws {Error} If element was not rendered by this engine instance.
   */
  update(element, newContext = {}) {
    const entry = this.renderedElements.get(element);
    if (!entry) {
      throw new Error('Element was not rendered by this engine instance');
    }

    const updatedContext = { ...entry.context, ...newContext };
    const html = this.renderer.render(entry.compiled, updatedContext);
    element.innerHTML = html;

    entry.context = updatedContext;
    this.renderedElements.set(element, entry);

    if (entry.enableBinding) {
      this._setupBindings(element, updatedContext);
    }

    return element;
  }

  /**
   * Clean up all resources: remove all bindings, clear element registry, and empty template cache.
   * Call this before discarding a Jframe instance to prevent memory leaks.
   */
  destroy() {
    this.bindingManager.clear();
    this.renderedElements.clear();
    this.cache.clear();
  }
}

export const jframe = new Jframe();

export { Tokenizer, Parser, Compiler, Renderer, BindingManager }; // adjust as needed