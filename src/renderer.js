/**
 * Renderer - executes compiled templates with data context
 * Author: Omaine Lewis
 * Company: Lewis Advirtising & Marketing
 *
 * The Renderer takes a compiled template function (from Compiler) and invokes
 * it with a data context object, returning the fully rendered HTML string.
 * It provides basic validation to ensure inputs are correct and improves error
 * reporting with context-aware messages.
 *
 * Author: Omaine Lewis
 * Company: Lewis Advirtising & Marketing
 *
 * Example:
 * const renderer = new Renderer();
 * const html = renderer.render(compiledFn, { user: { name: 'Alice' } });
 */
export class Renderer {
  /**
   * Render a compiled template with the given data context.
   * Executes the compiled function and returns a string result.
   *
   * @param {Function} compiledTemplate - Compiled template function from Compiler.compile().
   * @param {Object} [context={}] - Data context object passed to template (can be empty).
   * @returns {string} Rendered HTML string.
   * @throws {Error} If compiledTemplate is not a function, context is invalid, or rendering fails.
   */
  render(compiledTemplate, context = {}) {
    if (typeof compiledTemplate !== 'function') {
      throw new Error('Compiled template must be a function');
    }

    if (typeof context !== 'object' || context === null) {
      throw new Error('Context must be an object');
    }

    try {
      return compiledTemplate(context);
    } catch (error) {
      throw new Error(`Rendering failed: ${error.message}`);
    }
  }
}