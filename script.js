const taskForm = document.querySelector('#taskForm');
const taskInput = document.querySelector('#taskInput');
const taskList = document.querySelector('#taskList');
const emptyMessage = document.querySelector('#emptyMessage');
const filterButtons = document.querySelectorAll('.filter-button');

// Получаем сохранённые задачи или создаём пустой массив.
let tasks = JSON.parse(localStorage.getItem('todoTasks')) || [];
let currentFilter = 'all';

function saveTasks() {
  localStorage.setItem('todoTasks', JSON.stringify(tasks));
}

function addTask(event) {
  event.preventDefault();

  const text = taskInput.value.trim();
  if (text === '') {
    return;
  }

  const newTask = {
    id: Date.now(),
    text: text,
    completed: false,
  };

  tasks.push(newTask);
  saveTasks();
  renderTasks();

  taskInput.value = '';
  taskInput.focus();
}

function deleteTask(taskId) {
  tasks = tasks.filter(function (task) {
    return task.id !== taskId;
  });

  saveTasks();
  renderTasks();
}

function toggleTask(taskId) {
  const task = tasks.find(function (item) {
    return item.id === taskId;
  });

  if (!task) {
    return;
  }

  task.completed = !task.completed;
  saveTasks();
  renderTasks();
}

function getVisibleTasks() {
  if (currentFilter === 'completed') {
    return tasks.filter(function (task) {
      return task.completed;
    });
  }

  if (currentFilter === 'active') {
    return tasks.filter(function (task) {
      return !task.completed;
    });
  }

  return tasks;
}

function updateEmptyMessage(visibleTasks) {
  emptyMessage.hidden = visibleTasks.length > 0;

  if (currentFilter === 'completed') {
    emptyMessage.textContent = 'Нет выполненных задач';
  } else if (currentFilter === 'active') {
    emptyMessage.textContent = 'Нет невыполненных задач';
  } else {
    emptyMessage.textContent = 'Список задач пуст';
  }
}

function renderTasks() {
  const visibleTasks = getVisibleTasks();
  taskList.innerHTML = '';

  visibleTasks.forEach(function (task) {
    const item = document.createElement('li');
    const checkbox = document.createElement('input');
    const taskText = document.createElement('span');
    const deleteButton = document.createElement('button');

    if (task.completed) {
      item.classList.add('completed');
    }

    checkbox.type = 'checkbox';
    checkbox.className = 'task-checkbox';
    checkbox.checked = task.completed;
    checkbox.setAttribute('aria-label', 'Отметить выполнение задачи');

    taskText.className = 'task-text';
    taskText.textContent = task.text;

    deleteButton.type = 'button';
    deleteButton.className = 'delete-button';
    deleteButton.textContent = 'Удалить';
    deleteButton.setAttribute('aria-label', 'Удалить задачу');

    checkbox.addEventListener('change', function () {
      toggleTask(task.id);
    });

    deleteButton.addEventListener('click', function () {
      deleteTask(task.id);
    });

    item.append(checkbox, taskText, deleteButton);
    taskList.append(item);
  });

  updateEmptyMessage(visibleTasks);

  filterButtons.forEach(function (button) {
    const isActive = button.dataset.filter === currentFilter;
    button.classList.toggle('active', isActive);
    button.setAttribute('aria-pressed', isActive);
  });
}

taskForm.addEventListener('submit', addTask);

filterButtons.forEach(function (button) {
  button.addEventListener('click', function () {
    currentFilter = button.dataset.filter;
    renderTasks();
  });
});

renderTasks();
