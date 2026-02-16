# React + TypeScript + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react/README.md) uses [Babel](https://babeljs.io/) for Fast Refresh
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react-swc) uses [SWC](https://swc.rs/) for Fast Refresh

# Commit Message Conventions

This document outlines the conventions to follow when writing commit messages for this project.

## Commit Message Format

Each commit message should consist of a **type**, followed by a **scope** (optional), and a **description**:

### Type

The `<type>` specifies the kind of change being made. It should be one of the following:

- **feat**: A new feature
- **fix**: A bug fix
- **docs**: Documentation changes
- **style**: Changes that do not affect the meaning of the code (e.g., formatting)
- **refactor**: Code refactorings
- **test**: Adding or modifying tests
- **chore**: Other changes that don't modify src or test files
- **perf**: Performance improvements
- **build**: Changes that affect the build system or external dependencies
- **ci**: Changes to CI configuration

### Scope (Optional)

The `<scope>` specifies the scope of the change. It can be anything that provides additional context about where the change occurred.

### Description

The `<description>` is a concise summary of the changes being made. It should be clear and descriptive.

## Examples

### Valid Commit Message

- feat(auth): Add user authentication functionality

### Invalid Commit Message

- Update documentation

## Guidelines

- Keep commit messages concise and descriptive.
- Use present tense in the description (e.g., "Add" instead of "Added").
- Capitalize the first letter of the description.
- Use imperative mood (e.g., "Fix typo" instead of "Fixed typo").

## References

For more information on writing good commit messages, refer to [Conventional Commits](https://www.conventionalcommits.org/).
