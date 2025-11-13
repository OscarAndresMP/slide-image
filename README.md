# Slide Image - Advanced Liquid Template Engine

A powerful and feature-rich implementation of the Liquid template engine, inspired by Shopify's Liquid but with enhanced capabilities.

## Features

- **Complete Liquid Syntax Support**
  - Variables: `{{ variable }}`
  - Tags: `{% if %} {% endif %}`
  - Filters: `{{ text | upcase | truncate: 20 }}`

- **Advanced Control Flow**
  - `if/elsif/else` conditionals
  - `unless` negative conditionals
  - `case/when` switch statements
  - Complex logical operators (and, or, ==, !=, <, >, <=, >=, contains)

- **Iteration & Loops**
  - `for` loops with ranges and collections
  - `break` and `continue` support
  - Loop variables (index, index0, first, last, length)
  - `limit` and `offset` parameters
  - `reversed` iteration

- **Template Features**
  - `assign` - Variable assignment
  - `capture` - Capture blocks into variables
  - `include` - Template inclusion
  - `comment` - Multi-line comments
  - `raw` - Disable Liquid processing

- **Rich Filter Library**
  - String filters: upcase, downcase, capitalize, strip, truncate, etc.
  - Array filters: join, first, last, concat, map, where, etc.
  - Math filters: plus, minus, times, divided_by, modulo, etc.
  - Date filters: date formatting and manipulation
  - URL filters: url_encode, url_decode, etc.

- **Advanced Features**
  - Nested templates with inheritance
  - Custom filters
  - Custom tags
  - Error handling and validation
  - Whitespace control
  - Safe variable access

## Installation

```bash
npm install
```

## Quick Start

```javascript
import { Liquid } from './src/index.js';

const engine = new Liquid();

const template = `
  Hello {{ user.name | capitalize }}!
  {% if user.premium %}
    Welcome to Premium tier!
  {% endif %}
`;

const result = engine.render(template, {
  user: {
    name: 'john',
    premium: true
  }
});

console.log(result);
// Output:
// Hello John!
// Welcome to Premium tier!
```

## Usage Examples

### Variables and Filters

```liquid
{{ product.title | upcase }}
{{ product.price | money }}
{{ article.published_at | date: "%B %d, %Y" }}
```

### Conditionals

```liquid
{% if customer.name == "john" %}
  Hey John!
{% elsif customer.name == "jane" %}
  Hey Jane!
{% else %}
  Hey Stranger!
{% endif %}
```

### Loops

```liquid
{% for product in collection.products %}
  <div class="product">
    <h3>{{ product.title }}</h3>
    <p>{{ product.description | truncate: 100 }}</p>
    <span>${{ product.price }}</span>
  </div>
{% endfor %}
```

### Advanced Loop Features

```liquid
{% for i in (1..5) %}
  Item {{ i }}
{% endfor %}

{% for product in products limit:3 offset:2 reversed %}
  {{ forloop.index }}: {{ product.name }}
  {% if forloop.first %}First!{% endif %}
  {% if forloop.last %}Last!{% endif %}
{% endfor %}
```

### Variable Assignment

```liquid
{% assign favorite_food = "pizza" %}
{% assign age = 25 %}

My favorite food is {{ favorite_food }}.
I am {{ age }} years old.
```

### Capture Blocks

```liquid
{% capture greeting %}
  Hello {{ user.name }}, welcome back!
{% endcapture %}

<div class="greeting">{{ greeting }}</div>
```

### Case Statements

```liquid
{% case shipping_method %}
  {% when "standard" %}
    Delivery in 5-7 days
  {% when "express" %}
    Delivery in 2-3 days
  {% when "overnight" %}
    Delivery tomorrow
  {% else %}
    Unknown shipping method
{% endcase %}
```

## API Reference

### Liquid Class

```javascript
const engine = new Liquid(options);
```

**Options:**
- `strictVariables` (boolean): Throw error on undefined variables
- `strictFilters` (boolean): Throw error on undefined filters
- `customFilters` (object): Add custom filters
- `customTags` (object): Add custom tags

### Methods

#### `render(template, context)`

Renders a template with the given context.

```javascript
const output = engine.render(template, { name: 'World' });
```

#### `parse(template)`

Parses a template and returns the AST.

```javascript
const ast = engine.parse(template);
```

#### `registerFilter(name, fn)`

Registers a custom filter.

```javascript
engine.registerFilter('reverse', (str) => str.split('').reverse().join(''));
```

#### `registerTag(name, handler)`

Registers a custom tag.

```javascript
engine.registerTag('hello', (context) => 'Hello World!');
```

## Built-in Filters

### String Filters
- `upcase` - Convert to uppercase
- `downcase` - Convert to lowercase
- `capitalize` - Capitalize first letter
- `strip` - Remove whitespace
- `lstrip` - Remove left whitespace
- `rstrip` - Remove right whitespace
- `strip_html` - Remove HTML tags
- `strip_newlines` - Remove newlines
- `truncate` - Truncate to length
- `truncatewords` - Truncate to word count
- `split` - Split string into array
- `replace` - Replace occurrences
- `replace_first` - Replace first occurrence
- `remove` - Remove all occurrences
- `remove_first` - Remove first occurrence
- `append` - Append string
- `prepend` - Prepend string
- `newline_to_br` - Convert newlines to <br>
- `escape` - HTML escape
- `escape_once` - HTML escape once
- `url_encode` - URL encode
- `url_decode` - URL decode

### Array Filters
- `join` - Join array elements
- `first` - Get first element
- `last` - Get last element
- `concat` - Concatenate arrays
- `map` - Map over array
- `where` - Filter array
- `uniq` - Get unique values
- `reverse` - Reverse array
- `sort` - Sort array
- `sort_natural` - Natural sort
- `size` - Get array/string size
- `compact` - Remove nil values

### Math Filters
- `plus` - Add numbers
- `minus` - Subtract numbers
- `times` - Multiply numbers
- `divided_by` - Divide numbers
- `modulo` - Modulo operation
- `abs` - Absolute value
- `ceil` - Ceiling
- `floor` - Floor
- `round` - Round number

### Date Filters
- `date` - Format date

### Other Filters
- `default` - Default value if nil/false
- `money` - Format as money

## Advanced Features

### Custom Filters

```javascript
const engine = new Liquid();

engine.registerFilter('shout', (text) => {
  return text.toUpperCase() + '!!!';
});

const result = engine.render('{{ greeting | shout }}', {
  greeting: 'hello'
});
// Output: HELLO!!!
```

### Template Inclusion

Create reusable template partials:

```liquid
{% include "header" %}

<main>
  Content here
</main>

{% include "footer" %}
```

### Whitespace Control

Use hyphens to strip whitespace:

```liquid
{%- if true -%}
  No extra whitespace
{%- endif -%}
```

## Project Structure

```
slide-image/
├── src/
│   ├── index.js           # Main Liquid engine
│   ├── lexer.js           # Tokenizer
│   ├── parser.js          # AST parser
│   ├── renderer.js        # Template renderer
│   ├── filters.js         # Built-in filters
│   └── tags.js            # Built-in tags
├── examples/
│   ├── demo.js            # Usage examples
│   └── templates/         # Example templates
├── tests/
│   └── liquid.test.js     # Test suite
├── package.json
└── README.md
```

## Performance

This implementation is optimized for:
- Fast template parsing and rendering
- Minimal memory footprint
- Efficient filter chaining
- Lazy evaluation where possible

## Security

- HTML escaping is available via the `escape` filter
- Safe variable access prevents undefined errors
- No arbitrary code execution
- Sandboxed template environment

## Contributing

Contributions are welcome! Please feel free to submit issues or pull requests.

## License

MIT License

## Credits

Inspired by Shopify's Liquid template language.

## Resources

- [Liquid Documentation](https://shopify.github.io/liquid/)
- [Liquid for Designers](https://github.com/Shopify/liquid/wiki/Liquid-for-Designers)
- [Liquid for Developers](https://github.com/Shopify/liquid/wiki/Liquid-for-Programmers)
