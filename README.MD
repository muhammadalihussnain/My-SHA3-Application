# Project Name

## Overview
Brief description of the project

## Tech Stack
- React + TypeScript
- Vite
- Tailwind CSS
- Jest + React Testing Library
- ESLint + Prettier
- GitHub Actions

## Setup Instructions

### Prerequisites
- Node.js 18+
- npm 9+

### Installation
\`\`\`bash
# Clone the repository
git clone https://github.com/your-username/project-name.git

# Install dependencies
npm install

# Start development server
npm run dev

# Run tests
npm test

# Run tests with coverage
npm run test:coverage

# Lint code
npm run lint

# Format code
npm run format
\`\`\`

## Development Guidelines

### Branch Strategy
- `main` - production-ready code
- Feature branches: `feature/feature-name`
- Bug fixes: `fix/bug-name`

### Commit Convention
Use conventional commits:
- `feat:` New feature
- `fix:` Bug fix
- `docs:` Documentation
- `test:` Testing
- `chore:` Maintenance

### Code Style
- Run `npm run lint` before committing
- Run `npm run format` to format code
- Follow TypeScript best practices

## Testing Strategy

### Coverage Requirements
- **Minimum coverage: 98%**
- Coverage metrics: Statements, Branches, Functions, Lines

### What to Test
- Component rendering
- User interactions
- API calls
- Edge cases
- Error states

### Running Tests
\`\`\`bash
# All tests
npm test

# Watch mode
npm run test:watch

# Coverage report
npm run test:coverage
\`\`\`

## CI/CD Pipeline

GitHub Actions runs on every pull request:
- Linting
- Unit tests with coverage
- Build verification
- Coverage reporting to Codecov

## License
MIT