# Uzeka ON Prototype

React and Vite workspace for the Uzeka ON organiser onboarding and dashboard prototype.

## Run locally

Use Node.js 22.12 or newer. Open this folder in VS Code and run:

```sh
npm install
npm run dev
```

Open the local URL printed by Vite in your browser. Stop the server with Ctrl+C.

## Project structure

- `src/App.jsx` contains the prototype screens, components and interactions.
- `src/prototype.css` contains the original styles and design tokens.
- `src/main.jsx` mounts the React application.
- `src/shaders/liquidMetal.ts` contains the Figma Liquid Metal shader.
- `src/LiquidMetalBackground.tsx` renders the animated fill on the organisation screen.
- `Uzeka ON — Organiser Onboarding (React).html` is the standalone prototype.

Run `npm run sync:html` after editing the React prototype to refresh the standalone file.

The Liquid Metal animation requires WebGPU in a secure context. Open the Vite
localhost URL in a WebGPU-capable browser for the animated preview. Browsers
without WebGPU display the static background.

Run `npm run build` to generate the production bundle in `dist`. Run `npm run preview` to serve that bundle locally.

The prototype uses local React state for interactions. It has no connected backend. Google Fonts is optional and falls back to system fonts when unavailable.

## Design reference

[UZEKA BOARD v3](https://www.figma.com/design/piavENFXUbv1fEv1qNjs7b/UZEKA-BOARD-v3?node-id=13346-181755)
# uzeka-on
