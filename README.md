# react-nonogram
[![GitHub Pages](https://github.com/neumaennl/react-nonogram/actions/workflows/pages.yml/badge.svg)](https://github.com/neumaennl/react-nonogram/actions/workflows/pages.yml)
[![CodeQL](https://github.com/neumaennl/react-nonogram/actions/workflows/codeql.yml/badge.svg)](https://github.com/neumaennl/react-nonogram/actions/workflows/codeql.yml)
[![Tests](https://github.com/neumaennl/react-nonogram/workflows/Tests/badge.svg)](https://github.com/neumaennl/react-nonogram/actions/workflows/test.yml)
[![GitHub license](https://img.shields.io/github/license/neumaennl/react-nonogram)](https://github.com/neumaennl/react-nonogram/blob/main/LICENSE)

a [nonogram](https://en.wikipedia.org/wiki/Nonogram) game implemented in React with TypeScript

[Try it!](https://neumaennl.github.io/react-nonogram)

## Node.js version

The app runs in the browser. Node.js runs only the tools (Vite, Vitest, TypeScript, ESLint) for development, the tests and the GitHub Pages build, and all of them use one Node.js version: the latest release of Node.js 26. `.nvmrc` names it, the GitHub workflows read it from there, and `engines.node` and `@types/node` in `package.json` follow it, so that the types offer no Node.js API of a newer version.

With [nvm](https://github.com/nvm-sh/nvm), install and switch to it in the project folder:

```bash
nvm install
```

With [fnm](https://github.com/Schniz/fnm):

```bash
fnm use --install-if-missing
```

`engines.node` is a declaration, not a lock: Node.js itself ignores it, and npm only warns about another version unless `engine-strict` is set.

- `npm run node:check` fails if `engines.node`, `@types/node` and `.nvmrc` don't match, if a package in `package-lock.json` excludes a Node.js version that `engines.node` includes, or from the end of life of the Node.js version on. It warns in the 90 days before. CI runs it on every push and pull request, and weekly with `--strict`, so that a near end of life fails the weekly run.
- `npm run node:update` raises the Node.js version: it shows the Node.js release lines with their status, end of life and matching `@types/node`, and whether all packages accept them. It then writes `engines.node`, `@types/node` and `.nvmrc`, and offers to install that Node.js version (with nvm, nvm-windows or fnm) and to run install, lint, type check, tests and build with it.

Dependabot does not raise the major version of `@types/node`.

## stuff left to do
- level selection
- pausing
- quitting
- make this a proper PWA
- dynamic penalty for mistakes (optional)
- highlighting complete blocks in top/side numbers (optional)

## references
- https://github.com/adlite/minesweeper-react-typescript
- https://github.com/jokude/react-nonogram
