# Datio Studio

React + TypeScript + Vite + Tailwind CSS + shadcn/ui (Base UI)

## Development

Install dependencies:

```shell
npm install
```

Start the Vite development server:

```shell
npm run dev
```

## Laravel Herd

To access Datio Studio via HTTPS, register a reverse proxy in Herd:

```shell
herd proxy studio http://127.0.0.1:5173 --secure
```

The application is available at https://studio.test.

If Herd stops proxying, check the registered proxies:

```shell
herd proxies
```

If the proxy is missing, register it again.

The Vite development server must be running and listening on 127.0.0.1:5173.

## Setup

Datio Studio uses Vite with React, TypeScript, Hot Module Replacement (HMR), and Oxlint.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is currently disabled due to its impact on development and build performance. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Oxlint

Type-aware linting can be enabled by installing `tsrs` and updating `.oxlintrc.json`:

```json
{
  "$schema": "./node_modules/oxlint/configuration_schema.json",
  "plugins": ["react", "typescript", "oxc"],
  "options": {
    "typeAware": true
  },
  "rules": {
    "react/rules-of-hooks": "error",
    "react/only-export-components": ["warn", { "allowConstantExport": true }]
  }
}
```

See the [Oxlint rules documentation](https://oxc.rs/docs/guide/usage/linter/rules) for the full list of rules and categories.
