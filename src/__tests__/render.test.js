// @vitest-environment jsdom
import { describe, it, expect, beforeEach } from 'vitest';
import { render } from '../render.js';

function makeState(overrides = {}) {
  return {
    todos: [],
    filter: 'all',
    ...overrides,
  };
}

function makeTodo(id, text, completed = false) {
  return { id, text, completed, createdAt: Date.now() };
}

beforeEach(() => {
  document.body.innerHTML = `
    <ul id="todo-list"></ul>
    <span id="item-count"></span>
    <div class="filters">
      <button class="filter-btn" data-filter="all">All</button>
      <button class="filter-btn" data-filter="active">Active</button>
      <button class="filter-btn" data-filter="completed">Completed</button>
    </div>
  `;
});

describe('render — list items', () => {
  it('renders the correct number of todo-item elements', () => {
    const todos = [makeTodo('1', 'Buy milk'), makeTodo('2', 'Walk dog')];
    render(makeState({ todos }));
    const items = document.querySelectorAll('li.todo-item');
    expect(items.length).toBe(2);
  });

  it('adds the completed class to a completed todo', () => {
    const todos = [makeTodo('1', 'Done task', true)];
    render(makeState({ todos }));
    const li = document.querySelector('li.todo-item');
    expect(li.classList.contains('completed')).toBe(true);
  });

  it('does NOT add the completed class to an active todo', () => {
    const todos = [makeTodo('1', 'Active task', false)];
    render(makeState({ todos }));
    const li = document.querySelector('li.todo-item');
    expect(li.classList.contains('completed')).toBe(false);
  });

  it('sets the checkbox checked state to match todo.completed', () => {
    const todos = [makeTodo('1', 'Done', true), makeTodo('2', 'Active', false)];
    render(makeState({ todos }));
    const checkboxes = document.querySelectorAll('input.toggle');
    expect(checkboxes[0].checked).toBe(true);
    expect(checkboxes[1].checked).toBe(false);
  });

  it('sets data-id on each list item', () => {
    const todos = [makeTodo('abc-123', 'Test')];
    render(makeState({ todos }));
    const li = document.querySelector('li.todo-item');
    expect(li.getAttribute('data-id')).toBe('abc-123');
  });
});

describe('render — footer count', () => {
  it('shows "2 items left" when 2 active todos exist', () => {
    const todos = [makeTodo('1', 'One'), makeTodo('2', 'Two')];
    render(makeState({ todos }));
    expect(document.getElementById('item-count').textContent).toBe('2 items left');
  });

  it('shows "1 item left" (singular) when exactly 1 active todo exists', () => {
    const todos = [makeTodo('1', 'Solo')];
    render(makeState({ todos }));
    expect(document.getElementById('item-count').textContent).toBe('1 item left');
  });

  it('shows "0 items left" when all todos are completed', () => {
    const todos = [makeTodo('1', 'Done', true), makeTodo('2', 'Also done', true)];
    render(makeState({ todos }));
    expect(document.getElementById('item-count').textContent).toBe('0 items left');
  });

  it('counts active todos from the full list regardless of filter', () => {
    // Filter is 'completed' but the count still reflects full active count
    const todos = [makeTodo('1', 'Active'), makeTodo('2', 'Done', true)];
    render(makeState({ todos, filter: 'completed' }));
    expect(document.getElementById('item-count').textContent).toBe('1 item left');
  });
});

describe('render — filters', () => {
  it('active filter renders only incomplete todos', () => {
    const todos = [makeTodo('1', 'Active'), makeTodo('2', 'Done', true)];
    render(makeState({ todos, filter: 'active' }));
    const items = document.querySelectorAll('li.todo-item');
    expect(items.length).toBe(1);
    expect(items[0].querySelector('.todo-text').textContent).toBe('Active');
  });

  it('completed filter renders only completed todos', () => {
    const todos = [makeTodo('1', 'Active'), makeTodo('2', 'Done', true)];
    render(makeState({ todos, filter: 'completed' }));
    const items = document.querySelectorAll('li.todo-item');
    expect(items.length).toBe(1);
    expect(items[0].querySelector('.todo-text').textContent).toBe('Done');
  });

  it('all filter renders every todo', () => {
    const todos = [makeTodo('1', 'Active'), makeTodo('2', 'Done', true)];
    render(makeState({ todos, filter: 'all' }));
    const items = document.querySelectorAll('li.todo-item');
    expect(items.length).toBe(2);
  });
});

describe('render — filter button active states', () => {
  it('marks the matching filter button as active', () => {
    render(makeState({ filter: 'active' }));
    const btns = document.querySelectorAll('.filter-btn');
    expect(btns[0].classList.contains('active')).toBe(false); // all
    expect(btns[1].classList.contains('active')).toBe(true);  // active
    expect(btns[2].classList.contains('active')).toBe(false); // completed
  });

  it('removes active class from other filter buttons', () => {
    // Pre-set all buttons with active class to verify removal
    document.querySelectorAll('.filter-btn').forEach((b) => b.classList.add('active'));
    render(makeState({ filter: 'completed' }));
    const btns = document.querySelectorAll('.filter-btn');
    expect(btns[0].classList.contains('active')).toBe(false);
    expect(btns[1].classList.contains('active')).toBe(false);
    expect(btns[2].classList.contains('active')).toBe(true);
  });
});

describe('render — empty state', () => {
  it('shows the empty-message element when there are no todos', () => {
    render(makeState({ todos: [] }));
    const empty = document.querySelector('.empty-message');
    expect(empty).not.toBeNull();
    expect(empty.textContent).toBe('No todos yet. Add one above!');
  });

  it('does NOT show empty-message when todos exist', () => {
    const todos = [makeTodo('1', 'Something')];
    render(makeState({ todos }));
    expect(document.querySelector('.empty-message')).toBeNull();
  });

  it('does NOT show empty-message when filter hides all items but todos exist', () => {
    // Only show empty-message when the *full* todos array is empty
    const todos = [makeTodo('1', 'Active task')];
    render(makeState({ todos, filter: 'completed' }));
    expect(document.querySelector('.empty-message')).toBeNull();
    expect(document.querySelectorAll('li.todo-item').length).toBe(0);
  });
});
