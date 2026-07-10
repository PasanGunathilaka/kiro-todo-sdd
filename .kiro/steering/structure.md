# Structure

## Workflow Rule

Specs must be created and approved before any implementation code is written. The order is always:

1. Requirements (`requirements.md`)
2. Design (`design.md`)
3. Tasks (`tasks.md`)
4. Implementation

Never write application code before the corresponding spec documents exist.

## Repository Layout

```
kiro-todo-sdd/
├── .kiro/
│   ├── specs/
│   │   └── todo-app/
│   │       ├── requirements.md   # What the app must do (user stories + acceptance criteria)
│   │       ├── design.md         # Architecture, data model, component breakdown
│   │       └── tasks.md          # Ordered implementation tasks derived from design
│   └── steering/
│       ├── product.md            # Product context and scope
│       ├── tech.md               # Stack constraints and coding standards
│       └── structure.md          # This file — project layout and workflow rules
├── src/
│   ├── main.js                   # App entry point; bootstraps the app
│   ├── store.js                  # localStorage read/write and todo state management
│   ├── render.js                 # DOM rendering functions
│   └── style.css                 # All application styles
├── index.html                    # Vite entry point
├── package.json
└── vite.config.js                # Minimal Vite config (if needed)
```

## File Responsibilities

| File | Responsibility |
|------|----------------|
| `index.html` | Shell HTML; imports `src/main.js` as a module |
| `src/main.js` | Wires up event listeners; delegates to store and render |
| `src/store.js` | Manages todo array; reads from and writes to localStorage |
| `src/render.js` | Pure rendering — takes state, updates the DOM |
| `src/style.css` | All CSS; imported by `main.js` |

## Spec Document Conventions

- **requirements.md** — user stories in "As a user, I want … so that …" format, each with numbered acceptance criteria.
- **design.md** — data model (todo object shape), component/module descriptions, and UI layout notes.
- **tasks.md** — a flat, ordered checklist of concrete implementation steps; each task maps to one or more acceptance criteria.

## Naming Conventions

- Files and folders: `kebab-case`.
- JavaScript functions and variables: `camelCase`.
- CSS class names: `kebab-case`.
- Constants: `UPPER_SNAKE_CASE`.
