// App entry point

import './style.css';
import { getState, addTodo, toggleTodo, editTodo, deleteTodo, setFilter, loadFromStorage } from './store.js';
import { render } from './render.js';

// --- Initialise ---

document.addEventListener('DOMContentLoaded', () => {
  loadFromStorage();
  render(getState());

  // --- Add todo ---

  const input = document.getElementById('new-todo-input');
  const addBtn = document.getElementById('add-btn');
  const errorMsg = document.getElementById('error-message');

  function handleAdd() {
    const trimmed = input.value.trim();
    if (!trimmed) {
      errorMsg.textContent = 'Please enter a todo';
      return;
    }
    try {
      addTodo(trimmed);
      input.value = '';
      errorMsg.textContent = '';
      render(getState());
    } catch (err) {
      errorMsg.textContent = err.message;
    }
  }

  addBtn.addEventListener('click', handleAdd);

  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      handleAdd();
    }
  });

  // --- Todo list delegation ---

  const todoList = document.getElementById('todo-list');

  todoList.addEventListener('click', (e) => {
    const li = e.target.closest('li[data-id]');
    if (!li) return;
    const id = li.getAttribute('data-id');

    if (e.target.matches('[data-action="toggle"]')) {
      toggleTodo(id);
      render(getState());
    } else if (e.target.matches('[data-action="delete"]')) {
      deleteTodo(id);
      render(getState());
    } else if (e.target.matches('[data-action="edit"]')) {
      enterEditMode(id);
    } else if (e.target.matches('[data-action="save"]')) {
      const editInput = li.querySelector('.edit-input');
      saveEdit(id, editInput.value);
    } else if (e.target.matches('[data-action="cancel"]')) {
      cancelEdit();
    }
  });

  // --- Filter buttons ---

  document.querySelectorAll('.filter-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      setFilter(btn.getAttribute('data-filter'));
      render(getState());
    });
  });
});

// --- Edit mode ---

function enterEditMode(id) {
  const li = document.querySelector(`#todo-list li[data-id="${id}"]`);
  if (!li) return;

  const currentText = li.querySelector('.todo-text').textContent;

  const editInput = document.createElement('input');
  editInput.type = 'text';
  editInput.className = 'edit-input';
  editInput.value = currentText;

  const saveBtn = document.createElement('button');
  saveBtn.className = 'save-btn';
  saveBtn.setAttribute('data-action', 'save');
  saveBtn.textContent = '✓';

  const cancelBtn = document.createElement('button');
  cancelBtn.className = 'cancel-btn';
  cancelBtn.setAttribute('data-action', 'cancel');
  cancelBtn.textContent = '✕';

  li.innerHTML = '';
  li.appendChild(editInput);
  li.appendChild(saveBtn);
  li.appendChild(cancelBtn);

  editInput.focus();

  editInput.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      saveEdit(id, editInput.value);
    } else if (e.key === 'Escape') {
      cancelEdit();
    }
  });
}

function saveEdit(id, text) {
  const trimmed = text.trim();
  if (!trimmed) {
    cancelEdit();
    return;
  }
  try {
    editTodo(id, trimmed);
    render(getState());
  } catch {
    render(getState());
  }
}

function cancelEdit() {
  render(getState());
}
