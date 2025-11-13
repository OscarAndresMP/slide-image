/**
 * Renderer - Executes the AST and produces output
 */

import { filters } from './filters.js';

export class Renderer {
  constructor(options = {}) {
    this.options = options;
    this.filters = { ...filters, ...options.customFilters };
    this.strictVariables = options.strictVariables || false;
    this.strictFilters = options.strictFilters || false;
    this.templates = options.templates || {};
  }

  render(ast, context) {
    return this.renderNodes(ast, context);
  }

  renderNodes(nodes, context, loopContext = null) {
    let output = '';
    let shouldBreak = false;
    let shouldContinue = false;

    for (const node of nodes) {
      if (shouldBreak || shouldContinue) break;

      const result = this.renderNode(node, context, loopContext);

      if (result === '__BREAK__') {
        shouldBreak = true;
        break;
      }

      if (result === '__CONTINUE__') {
        shouldContinue = true;
        break;
      }

      output += result;
    }

    return shouldBreak ? '__BREAK__' : shouldContinue ? '__CONTINUE__' : output;
  }

  renderNode(node, context, loopContext = null) {
    switch (node.type) {
      case 'text':
        return this.renderText(node);
      case 'output':
        return this.renderOutput(node, context, loopContext);
      case 'if':
        return this.renderIf(node, context, loopContext);
      case 'unless':
        return this.renderUnless(node, context, loopContext);
      case 'case':
        return this.renderCase(node, context, loopContext);
      case 'for':
        return this.renderFor(node, context);
      case 'assign':
        return this.renderAssign(node, context);
      case 'capture':
        return this.renderCapture(node, context, loopContext);
      case 'include':
        return this.renderInclude(node, context);
      case 'comment':
        return '';
      case 'raw':
        return this.renderRaw(node);
      case 'break':
        return '__BREAK__';
      case 'continue':
        return '__CONTINUE__';
      default:
        return '';
    }
  }

  renderText(node) {
    return node.content;
  }

  renderOutput(node, context, loopContext) {
    let value = this.evaluateExpression(node.variable, context, loopContext);

    // Apply filters
    for (const filter of node.filters) {
      value = this.applyFilter(filter, value, context, loopContext);
    }

    // Convert to string
    if (value === null || value === undefined) {
      return '';
    }

    return String(value);
  }

  renderIf(node, context, loopContext) {
    for (const branch of node.branches) {
      if (branch.condition === null) {
        // else branch
        return this.renderNodes(branch.children, context, loopContext);
      }

      if (this.evaluateCondition(branch.condition, context, loopContext)) {
        return this.renderNodes(branch.children, context, loopContext);
      }
    }

    return '';
  }

  renderUnless(node, context, loopContext) {
    const result = this.evaluateCondition(node.condition, context, loopContext);
    if (!result) {
      return this.renderNodes(node.children, context, loopContext);
    }
    return '';
  }

  renderCase(node, context, loopContext) {
    const value = this.evaluateExpression(node.expression, context, loopContext);

    for (const caseNode of node.cases) {
      if (caseNode.value === null) {
        // else case
        return this.renderNodes(caseNode.children, context, loopContext);
      }

      const caseValue = this.evaluateExpression(caseNode.value, context, loopContext);
      if (value === caseValue) {
        return this.renderNodes(caseNode.children, context, loopContext);
      }
    }

    return '';
  }

  renderFor(node, context) {
    let collection = this.evaluateExpression(node.collection, context);

    if (!collection) return '';

    // Convert to array if needed
    if (!Array.isArray(collection)) {
      collection = [collection];
    }

    // Apply parameters
    const params = node.params || {};

    if (params.reversed) {
      collection = [...collection].reverse();
    }

    const offset = params.offset ? parseInt(params.offset) : 0;
    const limit = params.limit ? parseInt(params.limit) : collection.length;

    collection = collection.slice(offset, offset + limit);

    let output = '';

    for (let i = 0; i < collection.length; i++) {
      const loopContext = {
        index: i + 1,
        index0: i,
        first: i === 0,
        last: i === collection.length - 1,
        length: collection.length,
        rindex: collection.length - i,
        rindex0: collection.length - i - 1
      };

      const loopScope = {
        ...context,
        [node.variable]: collection[i],
        forloop: loopContext
      };

      const result = this.renderNodes(node.children, loopScope, loopContext);

      if (result === '__BREAK__') {
        break;
      }

      if (result === '__CONTINUE__') {
        continue;
      }

      output += result;
    }

    return output;
  }

  renderAssign(node, context) {
    const value = this.evaluateExpression(node.value, context);
    context[node.variable] = value;
    return '';
  }

  renderCapture(node, context, loopContext) {
    const output = this.renderNodes(node.children, context, loopContext);
    context[node.variable] = output;
    return '';
  }

  renderInclude(node, context) {
    const template = this.templates[node.template];
    if (!template) {
      if (this.strictVariables) {
        throw new Error(`Template not found: ${node.template}`);
      }
      return '';
    }

    return template.render(context);
  }

  renderRaw(node) {
    return node.children.map(child => child.content).join('');
  }

  evaluateExpression(expr, context, loopContext = null) {
    if (!expr) return null;

    switch (expr.type) {
      case 'literal':
        return expr.value;

      case 'variable':
        return this.resolveVariable(expr.path, context, loopContext);

      case 'range':
        const range = [];
        for (let i = expr.start; i <= expr.end; i++) {
          range.push(i);
        }
        return range;

      default:
        return null;
    }
  }

  evaluateCondition(condition, context, loopContext) {
    if (!condition) return true;

    switch (condition.type) {
      case 'or':
        return condition.operands.some(op => this.evaluateCondition(op, context, loopContext));

      case 'and':
        return condition.operands.every(op => this.evaluateCondition(op, context, loopContext));

      case 'comparison':
        const left = this.evaluateExpression(condition.left, context, loopContext);
        const right = this.evaluateExpression(condition.right, context, loopContext);

        switch (condition.operator) {
          case '==': return left == right;
          case '!=': return left != right;
          case '<': return left < right;
          case '>': return left > right;
          case '<=': return left <= right;
          case '>=': return left >= right;
          case 'contains':
            if (typeof left === 'string') {
              return left.includes(right);
            }
            if (Array.isArray(left)) {
              return left.includes(right);
            }
            return false;
          default:
            return false;
        }

      default:
        // Simple truthiness check
        const value = this.evaluateExpression(condition, context, loopContext);
        return this.isTruthy(value);
    }
  }

  isTruthy(value) {
    if (value === null || value === undefined || value === false) {
      return false;
    }
    return true;
  }

  resolveVariable(path, context, loopContext) {
    let value = context;

    for (const key of path) {
      if (value === null || value === undefined) {
        if (this.strictVariables) {
          throw new Error(`Undefined variable: ${path.join('.')}`);
        }
        return null;
      }

      value = value[key];
    }

    return value;
  }

  applyFilter(filter, value, context, loopContext) {
    const filterFn = this.filters[filter.name];

    if (!filterFn) {
      if (this.strictFilters) {
        throw new Error(`Unknown filter: ${filter.name}`);
      }
      return value;
    }

    const args = filter.args.map(arg => {
      if (arg.type === 'literal') {
        return arg.value;
      } else if (arg.type === 'variable') {
        return this.resolveVariable([arg.name], context, loopContext);
      }
      return null;
    });

    return filterFn(value, ...args);
  }
}
