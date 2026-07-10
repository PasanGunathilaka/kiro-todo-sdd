# Design — Todo App

## Architecture Overview

The app uses a simple unidirectional data flow:

```
User interaction
      │
      ▼
  main.js  (event listeners)
      │
      ├──► store.js  (state mutation + localStorage sync)
      │
      └──► render.js (DOM update from current state)
```

There is no virtual DOM and no reactive framework. Every state change calls `render()` which rebuilds the todo list from scratch. Given the small data set this is fast enough and keeps the code simple.

---

## Data Model

### Todo Object

```js
{
  id:        string,   // crypto.randomUUID() — unique, stable identifier
  text:      string,   // trimmed user input, non-empty
  completed: boolean,  // false by default
  createdAt: number    // Date.now() timestamp
}
```

### App State (in-memory, managed by store.js)

```js
{
  todos:  Todo[],                          // ordered array, oldest first
  filter: 'all' | 'active' | 'completed'  // current filter selection
}
```

### localStorage Schema

Key: `kiro-todos`  
Value: JSON-serialised `Todo[]` array (only `todos`, not `filter`).

---

## Module Breakdown

### `index.html`

- Shell page; contains the static structure (header, input area, list container, footer).
- Imports `src/main.js` as `type="module"`.
- All dynamic content is injected by `render.js`.

### `src/main.js`

- Imports `store` and `render`.
- Calls `render()` once on load to display persisted todos.
- Attaches event listeners:
  - `keydown` / click on Add button → `addTodo`
  - `click` on todo list (delegated) → `toggleTodo`, `deleteTodo`, `enterEditMode`
  - `keydown` / blur on edit input → `saveEdit`, `cancelEdit`
  - `click` on filter buttons → `setFilter`

### `src/store.js`

Exports the following functions (pure state mutations followed by a `save()` call):

| Function | Signature | Description |
|----------|-----------|-------------|
| `getState` | `() → State` | Returns a shallow copy of current state |
| `addTodo` | `(text: string) → void` | Appends new todo; throws if text is blank |
| `toggleTodo` | `(id: string) → void` | Flips `completed` for the given id |
| `editTodo` | `(id: string, text: string) → void` | Updates text; throws if text is blank |
| `deleteTodo` | `(id: string) → void` | Removes todo by id |
| `setFilter` | `(filter: string) → void` | Updates `state.filter` |
| `loadFromStorage` | `() → void` | Reads `localStorage` into `state.todos` on boot |

Internal helper `save()` serialises `state.todos` to `localStorage`.

### `src/render.js`

Exports a single `render(state)` function that:

1. Computes the visible list based on `state.filter`.
2. Rebuilds the `<ul>` list items from scratch.
3. Updates the filter button active states.
4. Updates the footer count.

Each `<li>` is built with `data-id` attribute for event delegation.

### `src/style.css`

- Imported by `main.js`.
- Sections: reset, layout, header, input area, todo list, todo item, edit mode, filters, footer, error message.

---

## UI Layout

```
┌─────────────────────────────────┐
│           todos                 │  ← h1 header
├─────────────────────────────────┤
│  [ What needs to be done?  ] [+]│  ← add input + button
│  (error message if invalid)     │
├─────────────────────────────────┤
│  ☐  Buy groceries          ✎ 🗑 │  ← todo item (active)
│  ☑  Call the dentist       ✎ 🗑 │  ← todo item (completed, strikethrough)
│  ☐  [  edit input    ] ✓ ✕     │  ← todo item in edit mode
├─────────────────────────────────┤
│  2 items left                   │  ← footer count
│  [All] [Active] [Completed]     │  ← filter buttons
└─────────────────────────────────┘
```

---

## Test Plan

Tests are written with **Vitest** and run in a `jsdom` environment so DOM interaction can be exercised without a browser.

### Test File Layout

```
src/
└── __tests__/
    ├── store.test.js    # Unit tests for all store functions
    └── render.test.js  # Integration tests for DOM output
```

### Test Cases

#### store.test.js

| # | Description | Covers |
|---|-------------|--------|
| 1 | `addTodo` adds a todo with correct shape | US-1 AC-5 |
| 2 | `addTodo` trims whitespace before saving | Validation |
| 3 | `addTodo` throws on empty / whitespace-only text | US-1 AC-4 |
| 4 | `toggleTodo` flips completed from false → true | US-2 AC-2 |
| 5 | `toggleTodo` flips completed from true → false | US-2 AC-2 |
| 6 | `editTodo` updates text | US-3 AC-3 |
| 7 | `editTodo` throws on empty / whitespace-only text | US-3 AC-4 |
| 8 | `deleteTodo` removes the correct todo | US-4 AC-2 |
| 9 | `loadFromStorage` restores todos from localStorage | US-5 AC-2 |
| 10 | `loadFromStorage` starts empty when localStorage is missing | US-5 AC-3 |
| 11 | State is saved to localStorage after each mutation | US-5 AC-1 |

#### render.test.js

| # | Description | Covers |
|---|-------------|--------|
| 1 | Renders correct number of `<li>` items | US-1 |
| 2 | Completed item has `.completed` class | US-2 AC-3 |
| 3 | Footer shows correct item count | US-7 |
| 4 | Footer uses singular "item" for count of 1 | US-7 AC-2 |
| 5 | Active filter hides completed items | US-6 AC-3 |
| 6 | Completed filter hides active items | US-6 AC-4 |

---

## Dependencies

| Package | Version | Purpose |
|---------|---------|---------|
| `vite` | latest | Dev server and build tool |
| `vitest` | latest | Test runner |
| `jsdom` | latest | DOM environment for Vitest |

All are `devDependencies`. There are no runtime dependencies.
