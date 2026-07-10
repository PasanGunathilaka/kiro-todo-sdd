# Tech

## Stack

| Layer | Choice | Notes |
|-------|--------|-------|
| Markup | HTML5 | Semantic elements preferred |
| Styling | CSS3 | Plain CSS, no frameworks |
| Logic | Vanilla JavaScript (ES Modules) | No frameworks, no TypeScript |
| Build / Dev Server | Vite | Zero-config dev server and bundler |
| Persistence | localStorage | Client-side only, no backend |

## Constraints

- No React, Vue, Angular, or any other UI framework.
- No backend, no Node.js server, no REST or GraphQL API.
- No authentication or session management.
- No external CSS frameworks (Bootstrap, Tailwind, etc.).
- No TypeScript — plain `.js` files only.
- Dependencies must be kept to an absolute minimum; Vite is the only required dev dependency.

## Vite Setup

- Entry point: `index.html` at the project root.
- Source files live in `src/`.
- Run the dev server with `npm run dev`.
- Build for production with `npm run build`; output goes to `dist/`.

## Browser Support

Target the latest two versions of Chrome, Firefox, and Edge. No IE or legacy browser support required.

## Coding Standards

- Use `const` / `let`; never `var`.
- Prefer ES module imports/exports over global scripts.
- Keep functions small and single-purpose.
- No inline styles — all styles belong in CSS files.
- Use `data-*` attributes to connect JavaScript behaviour to DOM elements rather than relying on class names or IDs alone.
