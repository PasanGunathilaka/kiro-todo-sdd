// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import {
  getState,
  loadFromStorage,
  addTodo,
  toggleTodo,
  editTodo,
  deleteTodo,
  setFilter,
} from '../store.js';

beforeEach(() => {
  localStorage.clear();
  loadFromStorage();
});

describe('addTodo', () => {
  it('adds a todo with the correct shape', () => {
    addTodo('Buy milk');
    const { todos } = getState();
    expect(todos).toHaveLength(1);
    const todo = todos[0];
    expect(typeof todo.id).toBe('string');
    expect(todo.id.length).toBeGreaterThan(0);
    expect(todo.text).toBe('Buy milk');
    expect(todo.completed).toBe(false);
    expect(typeof todo.createdAt).toBe('number');
  });

  it('trims whitespace before saving', () => {
    addTodo('  trimmed  ');
    const { todos } = getState();
    expect(todos[0].text).toBe('trimmed');
  });

  it('throws on empty string', () => {
    expect(() => addTodo('')).toThrow('Todo text cannot be empty');
  });

  it('throws on whitespace-only string', () => {
    expect(() => addTodo('   ')).toThrow('Todo text cannot be empty');
  });
});

describe('toggleTodo', () => {
  it('flips completed from false to true', () => {
    addTodo('Task');
    const id = getState().todos[0].id;
    toggleTodo(id);
    expect(getState().todos[0].completed).toBe(true);
  });

  it('flips completed from true to false', () => {
    addTodo('Task');
    const id = getState().todos[0].id;
    toggleTodo(id);
    toggleTodo(id);
    expect(getState().todos[0].completed).toBe(false);
  });
});

describe('editTodo', () => {
  it('updates the todo text', () => {
    addTodo('Old text');
    const id = getState().todos[0].id;
    editTodo(id, 'New text');
    expect(getState().todos[0].text).toBe('New text');
  });

  it('throws on empty string', () => {
    addTodo('Some task');
    const id = getState().todos[0].id;
    expect(() => editTodo(id, '')).toThrow('Todo text cannot be empty');
  });

  it('throws on whitespace-only string', () => {
    addTodo('Some task');
    const id = getState().todos[0].id;
    expect(() => editTodo(id, '   ')).toThrow('Todo text cannot be empty');
  });
});

describe('deleteTodo', () => {
  it('removes the correct todo by id', () => {
    addTodo('Keep me');
    addTodo('Delete me');
    const { todos } = getState();
    const deleteId = todos[1].id;
    deleteTodo(deleteId);
    const updated = getState().todos;
    expect(updated).toHaveLength(1);
    expect(updated[0].text).toBe('Keep me');
  });
});

describe('loadFromStorage', () => {
  it('restores todos from localStorage', () => {
    const saved = [
      { id: 'abc', text: 'Persisted', completed: false, createdAt: 1000 },
    ];
    localStorage.setItem('kiro-todos', JSON.stringify(saved));
    loadFromStorage();
    expect(getState().todos).toEqual(saved);
  });

  it('starts with empty array when localStorage key is missing', () => {
    // localStorage already cleared in beforeEach
    expect(getState().todos).toEqual([]);
  });

  it('falls back to empty array on invalid JSON', () => {
    localStorage.setItem('kiro-todos', 'not-valid-json{{{');
    loadFromStorage();
    expect(getState().todos).toEqual([]);
  });
});

describe('localStorage persistence', () => {
  it('saves state to localStorage after addTodo', () => {
    addTodo('Persisted task');
    const raw = localStorage.getItem('kiro-todos');
    const parsed = JSON.parse(raw);
    expect(parsed).toHaveLength(1);
    expect(parsed[0].text).toBe('Persisted task');
  });

  it('saves state to localStorage after toggleTodo', () => {
    addTodo('Toggle me');
    const id = getState().todos[0].id;
    toggleTodo(id);
    const parsed = JSON.parse(localStorage.getItem('kiro-todos'));
    expect(parsed[0].completed).toBe(true);
  });

  it('saves state to localStorage after editTodo', () => {
    addTodo('Original');
    const id = getState().todos[0].id;
    editTodo(id, 'Updated');
    const parsed = JSON.parse(localStorage.getItem('kiro-todos'));
    expect(parsed[0].text).toBe('Updated');
  });

  it('saves state to localStorage after deleteTodo', () => {
    addTodo('Will be deleted');
    const id = getState().todos[0].id;
    deleteTodo(id);
    const parsed = JSON.parse(localStorage.getItem('kiro-todos'));
    expect(parsed).toHaveLength(0);
  });
});
