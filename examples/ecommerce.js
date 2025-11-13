/**
 * E-commerce Example - Product Listing Page
 */

import { Liquid } from '../src/index.js';

const engine = new Liquid();

const template = `
<!DOCTYPE html>
<html>
<head>
  <title>{{ shop.name }} - Products</title>
  <style>
    body {
      font-family: Arial, sans-serif;
      max-width: 1200px;
      margin: 0 auto;
      padding: 20px;
    }
    .products {
      display: grid;
      grid-template-columns: repeat(auto-fill, minmax(250px, 1fr));
      gap: 20px;
    }
    .product-card {
      border: 1px solid #ddd;
      border-radius: 8px;
      padding: 15px;
      transition: box-shadow 0.3s;
    }
    .product-card:hover {
      box-shadow: 0 4px 8px rgba(0,0,0,0.1);
    }
    .badge {
      display: inline-block;
      padding: 4px 8px;
      background: #ff4444;
      color: white;
      border-radius: 4px;
      font-size: 12px;
      font-weight: bold;
    }
    .price {
      font-size: 24px;
      font-weight: bold;
      color: #333;
    }
    .price del {
      color: #999;
      font-size: 18px;
      margin-right: 10px;
    }
    button {
      width: 100%;
      padding: 10px;
      background: #007bff;
      color: white;
      border: none;
      border-radius: 4px;
      cursor: pointer;
      font-size: 16px;
    }
    button:hover {
      background: #0056b3;
    }
    button:disabled {
      background: #ccc;
      cursor: not-allowed;
    }
    .tags {
      margin-top: 10px;
    }
    .tag {
      display: inline-block;
      padding: 2px 8px;
      background: #f0f0f0;
      border-radius: 3px;
      font-size: 12px;
      margin-right: 5px;
    }
    .filters {
      margin-bottom: 20px;
      padding: 15px;
      background: #f9f9f9;
      border-radius: 8px;
    }
  </style>
</head>
<body>
  <h1>{{ shop.name }}</h1>
  <p>{{ shop.description }}</p>

  <div class="filters">
    <h3>Filters</h3>
    <p>Showing {{ products | size }} products</p>
  </div>

  <div class="products">
    {% for product in products %}
      <div class="product-card">
        <h3>{{ product.title | truncate: 40 }}</h3>
        <p>{{ product.description | strip_html | truncatewords: 15 }}</p>

        {% if product.on_sale %}
          <span class="badge">SALE!</span>
        {% endif %}

        {% if product.featured %}
          <span class="badge" style="background: #4CAF50;">FEATURED</span>
        {% endif %}

        <div class="price">
          {% if product.on_sale %}
            <del>{{ product.original_price | money }}</del>
          {% endif %}
          {{ product.price | money }}
        </div>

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

        <small>SKU: {{ product.sku }}</small>
      </div>
    {% endfor %}
  </div>

  <footer style="margin-top: 40px; text-align: center; color: #666;">
    <p>&copy; {{ "now" | date: "%Y" }} {{ shop.name }}</p>
  </footer>
</body>
</html>
`;

const data = {
  shop: {
    name: 'TechStore',
    description: 'Your one-stop shop for premium tech products'
  },
  products: [
    {
      title: 'Premium Wireless Headphones with Active Noise Cancellation',
      description: '<p>Experience <b>crystal-clear audio</b> with our premium wireless headphones featuring active noise cancellation technology.</p>',
      price: 149.99,
      original_price: 199.99,
      on_sale: true,
      featured: true,
      available: true,
      sku: 'HEADPHONE-001',
      tags: ['audio', 'wireless', 'premium', 'noise-cancelling']
    },
    {
      title: 'Mechanical Gaming Keyboard RGB',
      description: '<p>Dominate your games with this high-performance mechanical keyboard with customizable RGB lighting.</p>',
      price: 129.99,
      on_sale: false,
      featured: false,
      available: true,
      sku: 'KEYBOARD-002',
      tags: ['gaming', 'keyboard', 'rgb', 'mechanical']
    },
    {
      title: 'Ergonomic Wireless Mouse',
      description: '<p>Comfortable ergonomic design perfect for long work sessions. Features high-precision tracking.</p>',
      price: 49.99,
      original_price: 79.99,
      on_sale: true,
      featured: false,
      available: true,
      sku: 'MOUSE-003',
      tags: ['mouse', 'wireless', 'ergonomic']
    },
    {
      title: '4K Ultra HD Webcam',
      description: '<p>Crystal clear video calls with 4K resolution and auto-focus technology.</p>',
      price: 89.99,
      on_sale: false,
      featured: true,
      available: false,
      sku: 'WEBCAM-004',
      tags: ['webcam', '4k', 'video', 'streaming']
    },
    {
      title: 'USB-C Hub 7-in-1',
      description: '<p>Expand your connectivity with this versatile USB-C hub featuring 7 ports.</p>',
      price: 39.99,
      on_sale: false,
      featured: false,
      available: true,
      sku: 'HUB-005',
      tags: ['usb-c', 'hub', 'connectivity', 'adapter']
    },
    {
      title: 'Portable SSD 1TB',
      description: '<p>Lightning-fast portable storage with USB 3.2 Gen 2 for maximum transfer speeds.</p>',
      price: 119.99,
      original_price: 149.99,
      on_sale: true,
      featured: false,
      available: true,
      sku: 'SSD-006',
      tags: ['storage', 'ssd', 'portable', 'usb']
    }
  ]
};

const html = engine.render(template, data);
console.log(html);
