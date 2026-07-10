// DOM rendering

export function render(state) {
  const list = document.getElementById('todo-list');
  const itemCount = document.getElementById('item-count');
  const filterBtns = document.querySelectorAll('.filter-btn');

  // Compute visible todos based on current filter
  let visibleTodos;
  if (state.filter === 'active') {
    visibleTodos = state.todos.filter((t) => t.completed === false);
  } else if (state.filter === 'completed') {
    visibleTodos = state.todos.filter((t) => t.completed === true);
  } else {
    visibleTodos = state.todos;
  }

  // Rebuild list from scratch
  list.innerHTML = '';

  if (visibleTodos.length === 0 && state.todos.length === 0) {
    const empty = document.createElement('li');
    empty.className = 'empty-message';
    empty.textContent = 'No todos yet. Add one above!';
    list.appendChild(empty);
  } else {
    for (const todo of visibleTodos) {
      const li = document.createElement('li');
      li.className = 'todo-item' + (todo.completed ? ' completed' : '');
      li.setAttribute('data-id', todo.id);

      const checkbox = document.createElement('input');
      checkbox.type = 'checkbox';
      checkbox.className = 'toggle';
      checkbox.setAttribute('data-action', 'toggle');
      checkbox.checked = todo.completed;

      const span = document.createElement('span');
      span.className = 'todo-text';
      span.textContent = todo.text;

      const editBtn = document.createElement('button');
      editBtn.className = 'edit-btn';
      editBtn.setAttribute('data-action', 'edit');
      editBtn.textContent = '✎';

      const deleteBtn = document.createElement('button');
      deleteBtn.className = 'delete-btn';
      deleteBtn.setAttribute('data-action', 'delete');
      deleteBtn.textContent = '🗑';

      li.appendChild(checkbox);
      li.appendChild(span);
      li.appendChild(editBtn);
      li.appendChild(deleteBtn);
      list.appendChild(li);
    }
  }

  // Update footer item count (active todos from full list)
  const activeCount = state.todos.filter((t) => !t.completed).length;
  itemCount.textContent = activeCount === 1 ? '1 item left' : `${activeCount} items left`;

  // Update filter button active states
  filterBtns.forEach((btn) => {
    if (btn.getAttribute('data-filter') === state.filter) {
      btn.classList.add('active');
    } else {
      btn.classList.remove('active');
    }
  });
}
