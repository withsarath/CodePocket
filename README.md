# CodePocket

"A small app to save and organize code snippets I reuse, so I don't have to dig through old projects."

## Why I built it

"I wanted a project to practice React hooks or TypeScript and more."

## Features

- **Add, edit, and delete** snippets with a clean modal form
- **Search** by title, description, or tags
- **Filter** by tag and mark favorites
- **Syntax highlighting** with multiple code themes (highlight.js)
- **Light/dark mode** with auto-switching code themes
- **Export/Import** snippets as JSON files
- **Persistent storage** using browser localStorage

## Tech stack

React 19, TypeScript, Vite, Tailwind CSS, highlight.js

## How to Run

```bash
git clone https://github.com/withsarath/CodePocket
cd CodePocket
pnpm install
pnpm dev
```

Open `http://localhost:5173` in your browser.


## Future improvements
- Backend + login so snippets sync across devices
- Drag-and-drop reordering of snippets
- Unit tests for custom hooks and utilities

## Live demo
Demo: https://codepocket-vert.vercel.app/
