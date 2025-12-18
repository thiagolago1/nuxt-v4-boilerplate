# Contributing Guide

Thank you for considering contributing to this project! This guide will help you get started.

## Development Setup

1. Fork the repository
2. Clone your fork: `git clone <your-fork-url>`
3. Install dependencies: `npm install`
4. Create a new branch: `git checkout -b feature/your-feature-name`

## Development Workflow

1. Make your changes
2. Run linting: `npm run lint`
3. Run type checking: `npm run type-check`
4. Run tests: `npm run test`
5. Commit your changes following commit conventions

## Commit Convention

We follow the [Conventional Commits](https://www.conventionalcommits.org/) specification:

- `feat:` - A new feature
- `fix:` - A bug fix
- `docs:` - Documentation only changes
- `style:` - Changes that don't affect code meaning (formatting, etc.)
- `refactor:` - Code change that neither fixes a bug nor adds a feature
- `perf:` - Performance improvements
- `test:` - Adding or updating tests
- `chore:` - Changes to build process or auxiliary tools

Example:
```
feat: add user authentication
fix: resolve navigation bug on mobile
docs: update installation instructions
```

## Code Style

- Use TypeScript for all new code
- Follow the existing code style (enforced by ESLint and Prettier)
- Write meaningful variable and function names
- Add comments for complex logic
- Keep functions small and focused

## Testing

- Write tests for new features
- Update tests when modifying existing features
- Ensure all tests pass before submitting PR

## Pull Request Process

1. Update the README.md with details of changes if needed
2. Ensure your code passes all linting and tests
3. Write a clear PR description explaining your changes
4. Link any relevant issues
5. Request review from maintainers

## Questions?

Feel free to open an issue for any questions or concerns!

