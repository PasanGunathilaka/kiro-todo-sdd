# Tasks — Todo App

Below is a flat, ordered checklist of implementation steps. Each task maps to one or more acceptance criteria from the requirements.

---

## Phase 1: Project Setup

- [ ] 1. Initialize npm project with `npm init -y`.
- [ ] 2. Install Vite as a dev dependency: `npm install -D vite`.
- [ ] 3. Install Vitest and jsdom as dev dependencies: `npm install -D vitest jsdom`.
- [ ] 4. Add npm scripts to `package.json`:
  - `"dev": "vite"`
  - `"build": "vite build"`
  - `"preview": "vite preview"`
  - `"test": "vitest"`
- [ ] 5. Create `index.html` at the project root with the static shell structure (header, input, list container, footer).
- [ ] 6. Create `src/` folder and stub files: `main.js`, `store.js`, `render.js`, `style.css`.

**Covers:** NFR (no server), dependency setup.

---

## Phase 2: Data Model and Store

- [ ] 7. In `store.js`, define internal `state` object with `todos: []` and `filter: 'all'`.
- [ ] 8. Implement `getState()` → returns a shallow copy of `state`.
- [ ] 9. Implement `save()` helper → serialises `state.todos` to `localStorage['kiro-todos']`.
- [ ] 10. Implement `loadFromStorage()` → reads `localStorage['kiro-todos']`, parses JSON, assigns to `state.todos`, handles missing or invalid data gracefully.
- [ ] 11. Implement `addTodo(text)`:
  - Trim `text`; throw error if empty.
  - Create new todo object with `id` (crypto.randomUUID()), `text`, `completed: false`, `createdAt: Date.now()`.
  - Push to `state.todos`.
  - Call `save()`.
- [ ] 12. Implement `toggleTodo(id)` → find by id, flip `completed`, call `save()`.
- [ ] 13. Implement `editTodo(id, text)` → trim `text`; throw if empty; update text, call `save()`.
- [ ] 14. Implement `deleteTodo(id)` → filter out by id, call `save()`.
- [ ] 15. Implement `setFilter(filter)` → update `state.filter` (does not call `save()`).

**Covers:** Data model, US-5 (persistence).

---

## Phase 3: Rendering

- [ ] 16. In `render.js`, import nothing (takes state as an argument).
- [ ] 17. Implement `render(state)`:
  - Compute `visibleTodos` based on `state.filter`.
  - Rebuild `<ul>` list items from `visibleTodos`.
  - Each `<li>` has:
    - `data-id` attribute
    - `.completed` class if completed
    - Checkbox input bound to completed state
    - Todo text in a `<span>`
    - Edit button
    - Delete button
  - Update filter button active states (add `.active` class to selected filter).
  - Update footer count text (singular/plural logic).

**Covers:** US-2 AC-3 (visual distinction), US-6 (filtering), US-7 (count).

---

## Phase 4: Event Handling

- [ ] 18. In `main.js`, import `{ getState, addTodo, toggleTodo, editTodo, deleteTodo, setFilter, loadFromStorage }` from `store.js`.
- [ ] 19. Import `render` from `render.js`.
- [ ] 20. On DOMContentLoaded:
  - Call `loadFromStorage()`.
  - Call `render(getState())`.
- [ ] 21. Attach event listener to the Add button and Enter key in the input field:
  - Get input value, trim it.
  - If empty, display error message "Please enter a todo" and return.
  - Try calling `addTodo(text)`.
  - On success, clear input and error message, call `render(getState())`.
  - On error (thrown by store), display error message.
- [ ] 22. Attach delegated click listener to the todo list `<ul>`:
  - If target is a checkbox, call `toggleTodo(id)`, then `render(getState())`.
  - If target is a delete button, call `deleteTodo(id)`, then `render(getState())`.
  - If target is an edit button, call `enterEditMode(id)`.
- [ ] 23. Implement `enterEditMode(id)`:
  - Find the `<li>` with `data-id`.
  - Replace the text `<span>` and buttons with an `<input>` pre-filled with current text.
  - Add "Save" and "Cancel" buttons.
  - Focus the input.
  - Attach keydown listener for Enter → `saveEdit(id, input.value)`.
  - Attach keydown listener for Escape → `cancelEdit()`.
  - Attach blur listener → `cancelEdit()` (optional: some designs save on blur instead).
- [ ] 24. Implement `saveEdit(id, text)`:
  - Trim text.
  - If empty, call `cancelEdit()` and return.
  - Try calling `editTodo(id, text)`.
  - On success, call `render(getState())`.
  - On error, display error message.
- [ ] 25. Implement `cancelEdit()` → call `render(getState())` to restore the view.
- [ ] 26. Attach click listeners to filter buttons → call `setFilter(filter)`, then `render(getState())`.

**Covers:** US-1 (add), US-2 (toggle), US-3 (edit), US-4 (delete), US-6 (filter), validation.

---

## Phase 5: Styling

- [ ] 27. In `style.css`, write styles for:
  - Reset / base (box-sizing, font).
  - Layout (center container, max-width).
  - Header (h1 styling).
  - Input area (text input, add button, error message).
  - Todo list (ul/li reset, item layout).
  - Todo item (checkbox, text, edit/delete buttons).
  - Completed state (strikethrough via `.completed` class).
  - Edit mode (inline input, save/cancel buttons).
  - Filter buttons (button group, `.active` state).
  - Footer (item count text).
- [ ] 28. Import `style.css` in `main.js`.

**Covers:** NFR (simple and usable UI), US-2 AC-3 (completed visual distinction), US-6 AC-5 (active filter highlight).

---

## Phase 6: Testing

- [ ] 29. Create `src/__tests__/` folder.
- [ ] 30. Write `store.test.js` with the 11 test cases from the design doc (see Test Plan).
- [ ] 31. Write `render.test.js` with the 6 test cases from the design doc (see Test Plan).
- [ ] 32. Run `npm test` and fix any failures.

**Covers:** Test requirements (add, edit, complete, delete, validation, persistence).

---

## Phase 7: Manual Verification

- [ ] 33. Run `npm run dev` and open the browser.
- [ ] 34. Smoke test each user story:
  - Add a todo → verify it appears.
  - Mark it complete → verify checkbox and strikethrough.
  - Edit it → verify inline edit works.
  - Delete it → verify it disappears.
  - Refresh page → verify todos persist.
  - Test filters → verify All, Active, Completed work correctly.
  - Verify empty input shows error.
  - Verify item count updates.

**Covers:** All acceptance criteria, end-to-end validation.
