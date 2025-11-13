/**
 * Liquid Template Engine - Demo Examples
 * Demonstrates all major features
 */

import { Liquid } from '../src/index.js';

console.log('=== Liquid Template Engine Demo ===\n');

const engine = new Liquid();

// Example 1: Basic Variables and Filters
console.log('1. Basic Variables and Filters:');
const template1 = `
Hello {{ name | upcase }}!
Your email is: {{ email | downcase }}
`;
console.log(engine.render(template1, {
  name: 'John Doe',
  email: 'JOHN@EXAMPLE.COM'
}));

// Example 2: Conditionals
console.log('2. Conditionals (if/elsif/else):');
const template2 = `
{% if user.age >= 18 %}
  You are an adult.
{% elsif user.age >= 13 %}
  You are a teenager.
{% else %}
  You are a child.
{% endif %}
`;
console.log(engine.render(template2, { user: { age: 25 } }));

// Example 3: Loops
console.log('3. For Loops:');
const template3 = `
Products:
{% for product in products %}
  {{ forloop.index }}. {{ product.name }} - ${{ product.price }}
  {% if forloop.first %}(First item!){% endif %}
  {% if forloop.last %}(Last item!){% endif %}
{% endfor %}
`;
console.log(engine.render(template3, {
  products: [
    { name: 'Laptop', price: 999 },
    { name: 'Mouse', price: 25 },
    { name: 'Keyboard', price: 75 }
  ]
}));

// Example 4: Range Loops
console.log('4. Range Loops:');
const template4 = `
{% for i in (1..5) %}
  Number: {{ i }}
{% endfor %}
`;
console.log(engine.render(template4));

// Example 5: Loop with limit and offset
console.log('5. Loop with limit and offset:');
const template5 = `
{% for num in numbers limit:3 offset:2 %}
  {{ num }}
{% endfor %}
`;
console.log(engine.render(template5, {
  numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}));

// Example 6: Reversed loops
console.log('6. Reversed loops:');
const template6 = `
{% for item in items reversed %}
  {{ item }}
{% endfor %}
`;
console.log(engine.render(template6, {
  items: ['First', 'Second', 'Third']
}));

// Example 7: Case/When
console.log('7. Case/When statements:');
const template7 = `
{% case status %}
  {% when "pending" %}
    Order is pending
  {% when "shipped" %}
    Order has been shipped
  {% when "delivered" %}
    Order has been delivered
  {% else %}
    Unknown status
{% endcase %}
`;
console.log(engine.render(template7, { status: 'shipped' }));

// Example 8: Variable Assignment
console.log('8. Variable Assignment:');
const template8 = `
{% assign greeting = "Hello" %}
{% assign name = "World" %}
{{ greeting }}, {{ name }}!
`;
console.log(engine.render(template8));

// Example 9: Capture Blocks
console.log('9. Capture Blocks:');
const template9 = `
{% capture greeting %}
  Hello {{ user.name }}, welcome to {{ site.name }}!
{% endcapture %}

Message: {{ greeting }}
`;
console.log(engine.render(template9, {
  user: { name: 'Alice' },
  site: { name: 'Our Website' }
}));

// Example 10: String Filters
console.log('10. String Filters:');
const template10 = `
Original: {{ text }}
Upcase: {{ text | upcase }}
Downcase: {{ text | downcase }}
Capitalize: {{ text | capitalize }}
Truncate: {{ text | truncate: 10 }}
`;
console.log(engine.render(template10, {
  text: 'Hello World from Liquid'
}));

// Example 11: Array Filters
console.log('11. Array Filters:');
const template11 = `
Names: {{ names | join: ", " }}
First: {{ names | first }}
Last: {{ names | last }}
Size: {{ names | size }}
Reversed: {{ names | reverse | join: ", " }}
`;
console.log(engine.render(template11, {
  names: ['Alice', 'Bob', 'Charlie', 'David']
}));

// Example 12: Math Filters
console.log('12. Math Filters:');
const template12 = `
Number: {{ num }}
Plus 10: {{ num | plus: 10 }}
Times 2: {{ num | times: 2 }}
Divided by 3: {{ num | divided_by: 3 }}
`;
console.log(engine.render(template12, { num: 15 }));

// Example 13: Date Filters
console.log('13. Date Filters:');
const template13 = `
Today: {{ date | date: "%B %d, %Y" }}
Short: {{ date | date: "%m/%d/%y" }}
`;
console.log(engine.render(template13, { date: 'now' }));

// Example 14: Default Filter
console.log('14. Default Filter:');
const template14 = `
Name: {{ user.name | default: "Guest" }}
Age: {{ user.age | default: "Unknown" }}
`;
console.log(engine.render(template14, { user: {} }));

// Example 15: Complex nested object access
console.log('15. Complex Nested Object Access:');
const template15 = `
Store: {{ store.name }}
Product: {{ store.products.featured.name }}
Price: {{ store.products.featured.price | money }}
`;
console.log(engine.render(template15, {
  store: {
    name: 'My Store',
    products: {
      featured: {
        name: 'Premium Widget',
        price: 49.99
      }
    }
  }
}));

// Example 16: Filter chaining
console.log('16. Filter Chaining:');
const template16 = `
{{ text | downcase | replace: "world", "universe" | upcase | truncate: 20 }}
`;
console.log(engine.render(template16, {
  text: 'Hello World from the amazing Liquid engine'
}));

// Example 17: Unless (negative conditional)
console.log('17. Unless (negative conditional):');
const template17 = `
{% unless user.banned %}
  Welcome back, {{ user.name }}!
{% endunless %}
`;
console.log(engine.render(template17, {
  user: { name: 'John', banned: false }
}));

// Example 18: Break and Continue
console.log('18. Break and Continue in loops:');
const template18 = `
{% for num in numbers %}
  {% if num == 5 %}{% continue %}{% endif %}
  {% if num == 8 %}{% break %}{% endif %}
  {{ num }}
{% endfor %}
`;
console.log(engine.render(template18, {
  numbers: [1, 2, 3, 4, 5, 6, 7, 8, 9, 10]
}));

// Example 19: Complex conditionals with and/or
console.log('19. Complex Conditionals:');
const template19 = `
{% if user.age >= 18 and user.verified %}
  Access granted
{% elsif user.age >= 18 or user.parent_permission %}
  Limited access
{% else %}
  Access denied
{% endif %}
`;
console.log(engine.render(template19, {
  user: { age: 20, verified: true }
}));

// Example 20: Contains operator
console.log('20. Contains Operator:');
const template20 = `
{% if product.tags contains "sale" %}
  This product is on sale!
{% endif %}

{% if product.name contains "Pro" %}
  This is a professional product
{% endif %}
`;
console.log(engine.render(template20, {
  product: {
    name: 'MacBook Pro',
    tags: ['electronics', 'sale', 'featured']
  }
}));

// Example 21: Custom Filter
console.log('21. Custom Filter:');
engine.registerFilter('shout', (text) => {
  return text.toUpperCase() + '!!!';
});

const template21 = `{{ message | shout }}`;
console.log(engine.render(template21, {
  message: 'hello world'
}));

// Example 22: Map filter
console.log('22. Map Filter:');
const template22 = `
Product names: {{ products | map: "name" | join: ", " }}
`;
console.log(engine.render(template22, {
  products: [
    { name: 'Laptop', price: 999 },
    { name: 'Mouse', price: 25 },
    { name: 'Keyboard', price: 75 }
  ]
}));

// Example 23: Where filter
console.log('23. Where Filter:');
const template23 = `
Available products:
{% assign available = products | where: "available", true %}
{% for product in available %}
  - {{ product.name }}
{% endfor %}
`;
console.log(engine.render(template23, {
  products: [
    { name: 'Laptop', available: true },
    { name: 'Mouse', available: false },
    { name: 'Keyboard', available: true }
  ]
}));

// Example 24: Sort filter
console.log('24. Sort Filter:');
const template24 = `
Sorted by price:
{% assign sorted = products | sort: "price" %}
{% for product in sorted %}
  {{ product.name }}: ${{ product.price }}
{% endfor %}
`;
console.log(engine.render(template24, {
  products: [
    { name: 'Laptop', price: 999 },
    { name: 'Mouse', price: 25 },
    { name: 'Keyboard', price: 75 }
  ]
}));

// Example 25: E-commerce example
console.log('25. E-commerce Example:');
const template25 = `
<div class="product-card">
  <h2>{{ product.title | truncate: 30 }}</h2>
  <p>{{ product.description | strip_html | truncatewords: 20 }}</p>

  {% if product.on_sale %}
    <span class="badge">Sale!</span>
    <span class="price">
      <del>{{ product.original_price | money }}</del>
      {{ product.price | money }}
    </span>
  {% else %}
    <span class="price">{{ product.price | money }}</span>
  {% endif %}

  {% if product.available %}
    <button>Add to Cart</button>
  {% else %}
    <button disabled>Out of Stock</button>
  {% endif %}

  <div class="tags">
    {% for tag in product.tags %}
      <span class="tag">{{ tag | capitalize }}</span>
    {% endfor %}
  </div>
</div>
`;
console.log(engine.render(template25, {
  product: {
    title: 'Premium Wireless Headphones with Noise Cancellation',
    description: '<p>Experience amazing <b>sound quality</b> with these premium headphones</p>',
    price: 149.99,
    original_price: 199.99,
    on_sale: true,
    available: true,
    tags: ['electronics', 'audio', 'wireless', 'sale']
  }
}));

console.log('\n=== Demo Complete ===');
