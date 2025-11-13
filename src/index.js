/**
 * Liquid Template Engine - Main Entry Point
 * A powerful and feature-rich Liquid implementation
 */

import { Lexer } from './lexer.js';
import { Parser } from './parser.js';
import { Renderer } from './renderer.js';
import { filters } from './filters.js';

export class Liquid {
  constructor(options = {}) {
    this.options = options;
    this.customFilters = options.customFilters || {};
    this.customTags = options.customTags || {};
    this.templates = {};
    this.strictVariables = options.strictVariables || false;
    this.strictFilters = options.strictFilters || false;
  }

  /**
   * Parse a template string and return the AST
   */
  parse(template) {
    const lexer = new Lexer(template);
    const tokens = lexer.tokenize();
    const parser = new Parser(tokens);
    return parser.parse();
  }

  /**
   * Render a template with the given context
   */
  render(template, context = {}) {
    try {
      const ast = this.parse(template);
      const renderer = new Renderer({
        ...this.options,
        customFilters: this.customFilters,
        templates: this.templates,
        strictVariables: this.strictVariables,
        strictFilters: this.strictFilters
      });
      return renderer.render(ast, context);
    } catch (error) {
      throw new Error(`Liquid render error: ${error.message}`);
    }
  }

  /**
   * Parse and render a template
   */
  parseAndRender(template, context = {}) {
    return this.render(template, context);
  }

  /**
   * Register a custom filter
   */
  registerFilter(name, fn) {
    if (typeof fn !== 'function') {
      throw new Error('Filter must be a function');
    }
    this.customFilters[name] = fn;
  }

  /**
   * Register multiple filters at once
   */
  registerFilters(filters) {
    Object.entries(filters).forEach(([name, fn]) => {
      this.registerFilter(name, fn);
    });
  }

  /**
   * Register a custom tag
   */
  registerTag(name, handler) {
    if (typeof handler !== 'function') {
      throw new Error('Tag handler must be a function');
    }
    this.customTags[name] = handler;
  }

  /**
   * Register a template for inclusion
   */
  registerTemplate(name, template) {
    if (typeof template === 'string') {
      this.templates[name] = {
        render: (context) => this.render(template, context)
      };
    } else {
      this.templates[name] = template;
    }
  }

  /**
   * Get list of available filters
   */
  getFilters() {
    return { ...filters, ...this.customFilters };
  }

  /**
   * Check if a filter exists
   */
  hasFilter(name) {
    return name in filters || name in this.customFilters;
  }
}

// Export filters for direct use
export { filters };

// Default export
export default Liquid;
