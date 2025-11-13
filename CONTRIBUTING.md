# Contributing to Slide Image

Thank you for your interest in contributing to Slide Image! This document provides guidelines and instructions for contributing.

## How to Contribute

### Reporting Bugs

If you find a bug, please create an issue with:
- A clear, descriptive title
- Steps to reproduce the bug
- Expected behavior
- Actual behavior
- Your environment (Node.js version, OS, etc.)
- Code samples if applicable

### Suggesting Features

Feature suggestions are welcome! Please create an issue with:
- A clear description of the feature
- Use cases and examples
- Why this feature would be useful

### Pull Requests

1. Fork the repository
2. Create a new branch for your feature (`git checkout -b feature/amazing-feature`)
3. Make your changes
4. Add tests for your changes
5. Ensure all tests pass (`npm test`)
6. Commit your changes (`git commit -m 'Add amazing feature'`)
7. Push to your branch (`git push origin feature/amazing-feature`)
8. Open a Pull Request

### Coding Standards

- Use ES6+ JavaScript features
- Follow the existing code style
- Write clear, descriptive variable and function names
- Add comments for complex logic
- Keep functions small and focused
- Write tests for new features

### Testing

- All new features should include tests
- Run `npm test` to run the test suite
- Ensure all tests pass before submitting a PR
- Aim for high test coverage

### Documentation

- Update README.md if you change functionality
- Add JSDoc comments to new functions
- Update CHANGELOG.md for notable changes
- Include examples for new features

## Project Structure

```
slide-image/
├── src/              # Source code
│   ├── index.js      # Main engine
│   ├── lexer.js      # Tokenizer
│   ├── parser.js     # Parser
│   ├── renderer.js   # Renderer
│   ├── filters.js    # Built-in filters
│   └── tags.js       # Built-in tags
├── examples/         # Usage examples
├── tests/            # Test suite
└── docs/             # Documentation
```

## Development Setup

1. Clone the repository
2. Install dependencies: `npm install`
3. Run tests: `npm test`
4. Run examples: `npm run dev`

## Code of Conduct

- Be respectful and inclusive
- Welcome newcomers
- Accept constructive criticism
- Focus on what's best for the community

## Questions?

Feel free to open an issue for any questions about contributing!

## License

By contributing, you agree that your contributions will be licensed under the MIT License.
