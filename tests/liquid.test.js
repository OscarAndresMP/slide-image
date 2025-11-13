/**
 * Liquid Template Engine - Test Suite
 * Comprehensive tests for all features
 */

import { strict as assert } from 'assert';
import { test } from 'node:test';
import { Liquid } from '../src/index.js';

test('Liquid - Basic variable output', () => {
  const engine = new Liquid();
  const result = engine.render('Hello {{ name }}!', { name: 'World' });
  assert.equal(result, 'Hello World!');
});

test('Liquid - Nested object access', () => {
  const engine = new Liquid();
  const result = engine.render('{{ user.name }}', {
    user: { name: 'John' }
  });
  assert.equal(result, 'John');
});

test('Liquid - Upcase filter', () => {
  const engine = new Liquid();
  const result = engine.render('{{ text | upcase }}', { text: 'hello' });
  assert.equal(result, 'HELLO');
});

test('Liquid - Downcase filter', () => {
  const engine = new Liquid();
  const result = engine.render('{{ text | downcase }}', { text: 'HELLO' });
  assert.equal(result, 'hello');
});

test('Liquid - Filter chaining', () => {
  const engine = new Liquid();
  const result = engine.render('{{ text | upcase | truncate: 5 }}', {
    text: 'hello world'
  });
  assert.equal(result, 'HE...');
});

test('Liquid - If statement', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% if show %}visible{% endif %}',
    { show: true }
  );
  assert.equal(result, 'visible');
});

test('Liquid - If/else statement', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% if show %}yes{% else %}no{% endif %}',
    { show: false }
  );
  assert.equal(result, 'no');
});

test('Liquid - If/elsif/else statement', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% if age >= 18 %}adult{% elsif age >= 13 %}teen{% else %}child{% endif %}',
    { age: 15 }
  );
  assert.equal(result, 'teen');
});

test('Liquid - Unless statement', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% unless banned %}allowed{% endunless %}',
    { banned: false }
  );
  assert.equal(result, 'allowed');
});

test('Liquid - For loop', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for item in items %}{{ item }}{% endfor %}',
    { items: ['a', 'b', 'c'] }
  );
  assert.equal(result, 'abc');
});

test('Liquid - For loop with index', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for item in items %}{{ forloop.index }}{% endfor %}',
    { items: ['a', 'b', 'c'] }
  );
  assert.equal(result, '123');
});

test('Liquid - For loop with first/last', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for item in items %}{% if forloop.first %}F{% endif %}{% if forloop.last %}L{% endif %}{% endfor %}',
    { items: ['a', 'b', 'c'] }
  );
  assert.equal(result, 'FL');
});

test('Liquid - Range loop', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for i in (1..3) %}{{ i }}{% endfor %}'
  );
  assert.equal(result, '123');
});

test('Liquid - Loop with limit', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for item in items limit:2 %}{{ item }}{% endfor %}',
    { items: ['a', 'b', 'c', 'd'] }
  );
  assert.equal(result, 'ab');
});

test('Liquid - Loop with offset', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for item in items offset:2 %}{{ item }}{% endfor %}',
    { items: ['a', 'b', 'c', 'd'] }
  );
  assert.equal(result, 'cd');
});

test('Liquid - Reversed loop', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for item in items reversed %}{{ item }}{% endfor %}',
    { items: ['a', 'b', 'c'] }
  );
  assert.equal(result, 'cba');
});

test('Liquid - Case/when statement', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% case value %}{% when "a" %}A{% when "b" %}B{% else %}C{% endcase %}',
    { value: 'b' }
  );
  assert.equal(result, 'B');
});

test('Liquid - Assign variable', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% assign x = 5 %}{{ x }}'
  );
  assert.equal(result, '5');
});

test('Liquid - Capture block', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% capture greeting %}Hello {{ name }}{% endcapture %}{{ greeting }}',
    { name: 'World' }
  );
  assert.equal(result, 'Hello World');
});

test('Liquid - Comment block', () => {
  const engine = new Liquid();
  const result = engine.render(
    'before{% comment %}hidden{% endcomment %}after'
  );
  assert.equal(result, 'beforeafter');
});

test('Liquid - Break in loop', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for i in (1..5) %}{% if i == 3 %}{% break %}{% endif %}{{ i }}{% endfor %}'
  );
  assert.equal(result, '12');
});

test('Liquid - Continue in loop', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{% for i in (1..5) %}{% if i == 3 %}{% continue %}{% endif %}{{ i }}{% endfor %}'
  );
  assert.equal(result, '1245');
});

test('Liquid - Comparison operators', () => {
  const engine = new Liquid();

  assert.equal(engine.render('{% if 5 > 3 %}yes{% endif %}'), 'yes');
  assert.equal(engine.render('{% if 5 < 3 %}yes{% endif %}'), '');
  assert.equal(engine.render('{% if 5 >= 5 %}yes{% endif %}'), 'yes');
  assert.equal(engine.render('{% if 5 <= 5 %}yes{% endif %}'), 'yes');
  assert.equal(engine.render('{% if 5 == 5 %}yes{% endif %}'), 'yes');
  assert.equal(engine.render('{% if 5 != 3 %}yes{% endif %}'), 'yes');
});

test('Liquid - Logical operators', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{% if true and true %}yes{% endif %}'),
    'yes'
  );
  assert.equal(
    engine.render('{% if true and false %}yes{% endif %}'),
    ''
  );
  assert.equal(
    engine.render('{% if true or false %}yes{% endif %}'),
    'yes'
  );
  assert.equal(
    engine.render('{% if false or false %}yes{% endif %}'),
    ''
  );
});

test('Liquid - Contains operator', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{% if text contains "world" %}yes{% endif %}', {
      text: 'hello world'
    }),
    'yes'
  );

  assert.equal(
    engine.render('{% if items contains 2 %}yes{% endif %}', {
      items: [1, 2, 3]
    }),
    'yes'
  );
});

test('Liquid - Join filter', () => {
  const engine = new Liquid();
  const result = engine.render('{{ items | join: ", " }}', {
    items: ['a', 'b', 'c']
  });
  assert.equal(result, 'a, b, c');
});

test('Liquid - First and last filters', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ items | first }}', { items: [1, 2, 3] }),
    '1'
  );

  assert.equal(
    engine.render('{{ items | last }}', { items: [1, 2, 3] }),
    '3'
  );
});

test('Liquid - Map filter', () => {
  const engine = new Liquid();
  const result = engine.render('{{ products | map: "name" | join: ", " }}', {
    products: [
      { name: 'A', price: 10 },
      { name: 'B', price: 20 }
    ]
  });
  assert.equal(result, 'A, B');
});

test('Liquid - Where filter', () => {
  const engine = new Liquid();
  const result = engine.render(
    '{{ products | where: "available", true | map: "name" | join: ", " }}',
    {
      products: [
        { name: 'A', available: true },
        { name: 'B', available: false },
        { name: 'C', available: true }
      ]
    }
  );
  assert.equal(result, 'A, C');
});

test('Liquid - Math filters', () => {
  const engine = new Liquid();

  assert.equal(engine.render('{{ 5 | plus: 3 }}'), '8');
  assert.equal(engine.render('{{ 5 | minus: 3 }}'), '2');
  assert.equal(engine.render('{{ 5 | times: 3 }}'), '15');
  assert.equal(engine.render('{{ 15 | divided_by: 3 }}'), '5');
  assert.equal(engine.render('{{ 17 | modulo: 5 }}'), '2');
});

test('Liquid - String filters', () => {
  const engine = new Liquid();

  assert.equal(engine.render('{{ "  hello  " | strip }}'), 'hello');
  assert.equal(engine.render('{{ "hello world" | capitalize }}'), 'Hello world');
  assert.equal(engine.render('{{ "hello world" | truncate: 8 }}'), 'hello...');
  assert.equal(engine.render('{{ "a,b,c" | split: "," | first }}'), 'a');
});

test('Liquid - Default filter', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ missing | default: "N/A" }}', {}),
    'N/A'
  );

  assert.equal(
    engine.render('{{ value | default: "N/A" }}', { value: 'exists' }),
    'exists'
  );
});

test('Liquid - Custom filter', () => {
  const engine = new Liquid();
  engine.registerFilter('double', (x) => x * 2);

  const result = engine.render('{{ num | double }}', { num: 5 });
  assert.equal(result, '10');
});

test('Liquid - Size filter', () => {
  const engine = new Liquid();

  assert.equal(engine.render('{{ items | size }}', { items: [1, 2, 3] }), '3');
  assert.equal(engine.render('{{ text | size }}', { text: 'hello' }), '5');
});

test('Liquid - Reverse filter', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ items | reverse | join: "" }}', { items: ['a', 'b', 'c'] }),
    'cba'
  );
});

test('Liquid - Sort filter', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ items | sort | join: "" }}', { items: [3, 1, 2] }),
    '123'
  );
});

test('Liquid - Escape filter', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ html | escape }}', { html: '<div>test</div>' }),
    '&lt;div&gt;test&lt;/div&gt;'
  );
});

test('Liquid - URL encode filter', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ url | url_encode }}', { url: 'hello world' }),
    'hello%20world'
  );
});

test('Liquid - Money filter', () => {
  const engine = new Liquid();

  assert.equal(
    engine.render('{{ price | money }}', { price: 42.5 }),
    '$42.50'
  );
});

console.log('All tests passed!');
