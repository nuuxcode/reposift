# Contributing to GitHub Search Builder

Thanks for your interest in contributing! Here's how to get started.

## Quick Start

```bash
git clone https://github.com/YOUR_USERNAME/github-search-builder.git
cd github-search-builder
npm install
npm run build
```

Load `dist/` as an unpacked extension in `chrome://extensions` (Developer mode on).

## Making Changes

1. Fork the repo and create a branch from `main`
2. Make your changes
3. Run `npm run build` and test in Chrome
4. Submit a PR

## What to Work On

Check the [Issues](../../issues) tab for open tasks. Issues labeled `good first issue` are great starting points.

### Top priorities
- Adding more search types (Code, Issues/PRs, Users, Commits)
- Firefox/Edge support
- Reverse-parsing GitHub search URLs into filter state
- UI/UX improvements

## Code Style

- TypeScript strict mode
- React functional components with hooks
- Tailwind CSS for styling (follow existing patterns)
- Keep components focused -- one file per component

## Commit Messages

Use clear, descriptive commit messages:
- `feat: add code search tab`
- `fix: stars range with only min filled now works`
- `docs: update install instructions`

## Reporting Bugs

Open an issue with:
1. What you expected
2. What happened
3. Steps to reproduce
4. Browser version and OS

## Feature Requests

Open an issue describing:
1. The problem you're trying to solve
2. How you'd like it to work
3. Any alternatives you've considered
