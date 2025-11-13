# Changelog

All notable changes to this project will be documented in this file.

## [1.0.0] - 2025-11-13

### Added
- Initial release of Slide Image Liquid Template Engine
- Complete Liquid syntax support (variables, tags, filters)
- Control flow statements (if/elsif/else, unless, case/when)
- Loop support with for loops, ranges, limit, offset, and reversed
- Break and continue statements in loops
- Variable assignment with assign tag
- Capture blocks for storing rendered content
- Comment and raw tags
- Template inclusion support
- Comprehensive filter library:
  - String filters (upcase, downcase, capitalize, truncate, etc.)
  - Array filters (join, first, last, map, where, sort, etc.)
  - Math filters (plus, minus, times, divided_by, etc.)
  - Date filters
  - URL filters
- Logical operators (and, or)
- Comparison operators (==, !=, <, >, <=, >=, contains)
- Nested object access
- Custom filter registration
- Custom tag registration
- Loop variables (forloop.index, forloop.first, forloop.last, etc.)
- Whitespace control
- Comprehensive test suite
- Examples and documentation
- E-commerce demo

### Features
- Fast and efficient parsing and rendering
- Extensible architecture
- Safe variable access
- Error handling
- Strict mode options
- Full compatibility with Shopify Liquid syntax
