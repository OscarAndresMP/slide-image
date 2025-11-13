/**
 * Lexer - Tokenizes Liquid template strings
 * Breaks down template into tokens for parsing
 */

export class Lexer {
  constructor(template) {
    this.template = template;
    this.pos = 0;
    this.tokens = [];
  }

  tokenize() {
    while (this.pos < this.template.length) {
      // Check for tag {% ... %}
      if (this.match('{%')) {
        this.readTag();
      }
      // Check for output {{ ... }}
      else if (this.match('{{')) {
        this.readOutput();
      }
      // Check for comment {# ... #}
      else if (this.match('{#')) {
        this.readComment();
      }
      // Plain text
      else {
        this.readText();
      }
    }

    return this.tokens;
  }

  match(str) {
    return this.template.substr(this.pos, str.length) === str;
  }

  readTag() {
    this.pos += 2; // Skip {%

    // Check for whitespace control
    const stripLeft = this.template[this.pos] === '-';
    if (stripLeft) this.pos++;

    let content = '';
    while (this.pos < this.template.length) {
      if (this.match('-%}')) {
        this.tokens.push({
          type: 'tag',
          content: content.trim(),
          stripLeft,
          stripRight: true
        });
        this.pos += 3;
        return;
      } else if (this.match('%}')) {
        this.tokens.push({
          type: 'tag',
          content: content.trim(),
          stripLeft,
          stripRight: false
        });
        this.pos += 2;
        return;
      }
      content += this.template[this.pos++];
    }

    throw new Error('Unclosed tag');
  }

  readOutput() {
    this.pos += 2; // Skip {{

    // Check for whitespace control
    const stripLeft = this.template[this.pos] === '-';
    if (stripLeft) this.pos++;

    let content = '';
    while (this.pos < this.template.length) {
      if (this.match('-}}')) {
        this.tokens.push({
          type: 'output',
          content: content.trim(),
          stripLeft,
          stripRight: true
        });
        this.pos += 3;
        return;
      } else if (this.match('}}')) {
        this.tokens.push({
          type: 'output',
          content: content.trim(),
          stripLeft,
          stripRight: false
        });
        this.pos += 2;
        return;
      }
      content += this.template[this.pos++];
    }

    throw new Error('Unclosed output tag');
  }

  readComment() {
    this.pos += 2; // Skip {#

    while (this.pos < this.template.length) {
      if (this.match('#}')) {
        this.pos += 2;
        // Comments don't produce tokens
        return;
      }
      this.pos++;
    }

    throw new Error('Unclosed comment');
  }

  readText() {
    let content = '';

    while (this.pos < this.template.length) {
      if (this.match('{{') || this.match('{%') || this.match('{#')) {
        break;
      }
      content += this.template[this.pos++];
    }

    if (content.length > 0) {
      this.tokens.push({
        type: 'text',
        content
      });
    }
  }
}
