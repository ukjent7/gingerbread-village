# Contributing to gingerbread-village

Thank you for your interest in contributing to gingerbread-village! This guide explains how to propose changes and how to preview the village locally.

## Ways to contribute

- Report bugs or suggest improvements by opening an issue.
- Fix a bug, add a house, or improve the scenery with a pull request.
- Improve documentation, including this guide.

## Contribution workflow

1. Fork the repository, or create a branch if you have write access. Name branches descriptively, for example `fix/roof-color` or `feat/new-bakery`.
2. Make your changes in small, focused commits.
3. Write clear commit messages in the imperative mood, optionally with a prefix such as `feat:`, `fix:`, `docs:`, or `chore:`. For example: `feat: add a bakery house with striped awning`.
4. Preview your changes locally (see below) and make sure the page still loads without errors.
5. Open a pull request against the `main` branch. Describe what changed and why, and include a screenshot for visual changes.
6. A maintainer reviews the pull request. Please address review feedback by pushing additional commits to the same branch.
7. Once the review is complete, a maintainer merges the pull request into `main`.

## Local preview

No build step is required. You can preview the village in either of these ways:

- Open `index.html` directly in your browser.
- Or serve the folder with any static file server, for example:

  ```bash
  python3 -m http.server 8000
  ```

  Then visit `http://localhost:8000` in your browser.

## Code of conduct

By participating in this project, you agree to follow our [Code of Conduct](CODE_OF_CONDUCT.md). Please be respectful and inclusive in all interactions.
