/**
 * Parser - Converts tokens into an Abstract Syntax Tree (AST)
 */

export class Parser {
  constructor(tokens) {
    this.tokens = tokens;
    this.pos = 0;
  }

  parse() {
    const nodes = [];

    while (this.pos < this.tokens.length) {
      const token = this.tokens[this.pos];

      if (token.type === 'text') {
        nodes.push(this.parseText(token));
      } else if (token.type === 'output') {
        nodes.push(this.parseOutput(token));
      } else if (token.type === 'tag') {
        nodes.push(this.parseTag(token));
      }

      this.pos++;
    }

    return nodes;
  }

  parseText(token) {
    return {
      type: 'text',
      content: token.content,
      stripLeft: token.stripLeft,
      stripRight: token.stripRight
    };
  }

  parseOutput(token) {
    const parts = token.content.split('|').map(p => p.trim());
    const variable = parts[0];
    const filters = parts.slice(1).map(f => this.parseFilter(f));

    return {
      type: 'output',
      variable: this.parseExpression(variable),
      filters,
      stripLeft: token.stripLeft,
      stripRight: token.stripRight
    };
  }

  parseFilter(filterStr) {
    const match = filterStr.match(/^(\w+)(?::(.+))?$/);
    if (!match) {
      throw new Error(`Invalid filter: ${filterStr}`);
    }

    const name = match[1];
    const args = match[2] ? match[2].split(',').map(a => this.parseArgument(a.trim())) : [];

    return { name, args };
  }

  parseArgument(arg) {
    // String literal
    if ((arg.startsWith('"') && arg.endsWith('"')) || (arg.startsWith("'") && arg.endsWith("'"))) {
      return { type: 'literal', value: arg.slice(1, -1) };
    }

    // Number literal
    if (!isNaN(arg) && arg !== '') {
      return { type: 'literal', value: Number(arg) };
    }

    // Boolean literal
    if (arg === 'true' || arg === 'false') {
      return { type: 'literal', value: arg === 'true' };
    }

    // Variable reference
    return { type: 'variable', name: arg };
  }

  parseTag(token) {
    const parts = token.content.split(/\s+/);
    const tagName = parts[0];

    switch (tagName) {
      case 'if':
        return this.parseIf(token);
      case 'unless':
        return this.parseUnless(token);
      case 'case':
        return this.parseCase(token);
      case 'for':
        return this.parseFor(token);
      case 'assign':
        return this.parseAssign(token);
      case 'capture':
        return this.parseCapture(token);
      case 'include':
        return this.parseInclude(token);
      case 'comment':
        return this.parseComment();
      case 'raw':
        return this.parseRaw();
      case 'break':
        return { type: 'break' };
      case 'continue':
        return { type: 'continue' };
      default:
        // Custom tag or unknown
        return {
          type: 'tag',
          name: tagName,
          content: token.content,
          stripLeft: token.stripLeft,
          stripRight: token.stripRight
        };
    }
  }

  parseIf(token) {
    const condition = token.content.substring(3).trim();
    const children = [];
    const branches = [];

    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag') {
        const tagName = current.content.split(/\s+/)[0];

        if (tagName === 'elsif' || tagName === 'elseif' || tagName === 'elif') {
          branches.push({
            condition: this.parseCondition(condition),
            children
          });
          children.length = 0;
          const newCondition = current.content.substring(tagName.length).trim();
          branches.push({
            condition: this.parseCondition(newCondition),
            children: []
          });
          this.pos++;
          continue;
        } else if (tagName === 'else') {
          branches.push({
            condition: this.parseCondition(condition),
            children
          });
          children.length = 0;
          branches.push({
            condition: null,
            children: []
          });
          this.pos++;
          continue;
        } else if (tagName === 'endif') {
          if (children.length > 0 || branches.length === 0) {
            branches.push({
              condition: branches.length === 0 ? this.parseCondition(condition) : null,
              children
            });
          }
          return { type: 'if', branches };
        }
      }

      if (branches.length === 0) {
        children.push(this.parseTag(current) || this.parseOutput(current) || this.parseText(current));
      } else {
        branches[branches.length - 1].children.push(
          this.parseTag(current) || this.parseOutput(current) || this.parseText(current)
        );
      }

      this.pos++;
    }

    throw new Error('Unclosed if tag');
  }

  parseUnless(token) {
    const condition = token.content.substring(7).trim();
    const children = [];

    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag' && current.content.split(/\s+/)[0] === 'endunless') {
        return {
          type: 'unless',
          condition: this.parseCondition(condition),
          children
        };
      }

      children.push(this.parseTag(current) || this.parseOutput(current) || this.parseText(current));
      this.pos++;
    }

    throw new Error('Unclosed unless tag');
  }

  parseCase(token) {
    const expression = token.content.substring(5).trim();
    const cases = [];
    let currentCase = null;

    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag') {
        const tagName = current.content.split(/\s+/)[0];

        if (tagName === 'when') {
          if (currentCase) {
            cases.push(currentCase);
          }
          const value = current.content.substring(5).trim();
          currentCase = {
            value: this.parseExpression(value),
            children: []
          };
          this.pos++;
          continue;
        } else if (tagName === 'else') {
          if (currentCase) {
            cases.push(currentCase);
          }
          currentCase = {
            value: null,
            children: []
          };
          this.pos++;
          continue;
        } else if (tagName === 'endcase') {
          if (currentCase) {
            cases.push(currentCase);
          }
          return {
            type: 'case',
            expression: this.parseExpression(expression),
            cases
          };
        }
      }

      if (currentCase) {
        currentCase.children.push(
          this.parseTag(current) || this.parseOutput(current) || this.parseText(current)
        );
      }

      this.pos++;
    }

    throw new Error('Unclosed case tag');
  }

  parseFor(token) {
    const match = token.content.match(/for\s+(\w+)\s+in\s+(.+)/);
    if (!match) {
      throw new Error('Invalid for loop syntax');
    }

    const variable = match[1];
    let collection = match[2].trim();

    // Parse loop parameters
    const params = {};
    const paramMatch = collection.match(/^(.+?)\s+(limit|offset|reversed):/);

    if (paramMatch) {
      const parts = collection.split(/\s+/);
      collection = parts[0];

      for (let i = 1; i < parts.length; i++) {
        if (parts[i].includes(':')) {
          const [key, value] = parts[i].split(':');
          if (key === 'reversed') {
            params.reversed = true;
          } else {
            params[key] = value;
          }
        } else if (parts[i] === 'reversed') {
          params.reversed = true;
        }
      }
    }

    const children = [];
    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag' && current.content.split(/\s+/)[0] === 'endfor') {
        return {
          type: 'for',
          variable,
          collection: this.parseExpression(collection),
          params,
          children
        };
      }

      children.push(this.parseTag(current) || this.parseOutput(current) || this.parseText(current));
      this.pos++;
    }

    throw new Error('Unclosed for loop');
  }

  parseAssign(token) {
    const match = token.content.match(/assign\s+(\w+)\s*=\s*(.+)/);
    if (!match) {
      throw new Error('Invalid assign syntax');
    }

    return {
      type: 'assign',
      variable: match[1],
      value: this.parseExpression(match[2].trim())
    };
  }

  parseCapture(token) {
    const match = token.content.match(/capture\s+(\w+)/);
    if (!match) {
      throw new Error('Invalid capture syntax');
    }

    const variable = match[1];
    const children = [];

    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag' && current.content.split(/\s+/)[0] === 'endcapture') {
        return {
          type: 'capture',
          variable,
          children
        };
      }

      children.push(this.parseTag(current) || this.parseOutput(current) || this.parseText(current));
      this.pos++;
    }

    throw new Error('Unclosed capture tag');
  }

  parseInclude(token) {
    const match = token.content.match(/include\s+["']([^"']+)["']/);
    if (!match) {
      throw new Error('Invalid include syntax');
    }

    return {
      type: 'include',
      template: match[1]
    };
  }

  parseComment() {
    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag' && current.content.split(/\s+/)[0] === 'endcomment') {
        return { type: 'comment' };
      }

      this.pos++;
    }

    throw new Error('Unclosed comment tag');
  }

  parseRaw() {
    const children = [];
    this.pos++;

    while (this.pos < this.tokens.length) {
      const current = this.tokens[this.pos];

      if (current.type === 'tag' && current.content.split(/\s+/)[0] === 'endraw') {
        return { type: 'raw', children };
      }

      children.push({ type: 'text', content: current.content });
      this.pos++;
    }

    throw new Error('Unclosed raw tag');
  }

  parseCondition(conditionStr) {
    // Handle logical operators
    if (conditionStr.includes(' or ')) {
      const parts = conditionStr.split(' or ').map(p => this.parseCondition(p.trim()));
      return { type: 'or', operands: parts };
    }

    if (conditionStr.includes(' and ')) {
      const parts = conditionStr.split(' and ').map(p => this.parseCondition(p.trim()));
      return { type: 'and', operands: parts };
    }

    // Comparison operators
    const operators = ['==', '!=', '<=', '>=', '<', '>', 'contains'];

    for (const op of operators) {
      if (conditionStr.includes(` ${op} `)) {
        const [left, right] = conditionStr.split(` ${op} `).map(p => p.trim());
        return {
          type: 'comparison',
          operator: op,
          left: this.parseExpression(left),
          right: this.parseExpression(right)
        };
      }
    }

    // Simple expression
    return this.parseExpression(conditionStr);
  }

  parseExpression(expr) {
    expr = expr.trim();

    // String literal
    if ((expr.startsWith('"') && expr.endsWith('"')) || (expr.startsWith("'") && expr.endsWith("'"))) {
      return { type: 'literal', value: expr.slice(1, -1) };
    }

    // Number literal
    if (!isNaN(expr) && expr !== '') {
      return { type: 'literal', value: Number(expr) };
    }

    // Boolean literals
    if (expr === 'true') return { type: 'literal', value: true };
    if (expr === 'false') return { type: 'literal', value: false };
    if (expr === 'nil' || expr === 'null') return { type: 'literal', value: null };

    // Range (1..5)
    const rangeMatch = expr.match(/^\((\d+)\.\.(\d+)\)$/);
    if (rangeMatch) {
      return {
        type: 'range',
        start: Number(rangeMatch[1]),
        end: Number(rangeMatch[2])
      };
    }

    // Variable reference
    return { type: 'variable', path: expr.split('.') };
  }
}
