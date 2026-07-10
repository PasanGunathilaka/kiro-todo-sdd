// State management

const state = { todos: [], filter: 'all' };

export function getState() {
  return { ...state, todos: [...state.todos] };
}

function save() {
  localStorage.setItem('kiro-todos', JSON.stringify(state.todos));
}

export function loadFromStorage() {
  try {
    const raw = localStorage.getItem('kiro-todos');
    state.todos = raw ? JSON.parse(raw) : [];
  } catch {
    state.todos = [];
  }
}

export function addTodo(text) {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Todo text cannot be empty');
  }
  state.todos.push({
    id: crypto.randomUUID(),
    text: trimmed,
    completed: false,
    createdAt: Date.now(),
  });
  save();
}

export function toggleTodo(id) {
  const todo = state.todos.find((t) => t.id === id);
  if (todo) {
    todo.completed = !todo.completed;
    save();
  }
}

export function editTodo(id, text) {
  const trimmed = text.trim();
  if (!trimmed) {
    throw new Error('Todo text cannot be empty');
  }
  const todo = state.todos.find((t) => t.id === id);
  if (todo) {
    todo.text = trimmed;
    save();
  }
}

export function deleteTodo(id) {
  state.todos = state.todos.filter((t) => t.id !== id);
  save();
}

export function setFilter(filter) {
  state.filter = filter;
}
