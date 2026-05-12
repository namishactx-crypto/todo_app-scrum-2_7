function validateTask(text) {
  return typeof text === 'string' && text.trim().length > 0;
}

function addTask(tasks, text) {
  if (!validateTask(text)) return tasks;
  return [...tasks, { id: Date.now() + Math.random(), text: text.trim() }];
}

function deleteTask(tasks, id) {
  return tasks.filter(function (task) { return task.id !== id; });
}

var tasks = [];

function render() {
  var list = document.getElementById('task-list');
  var emptyState = document.getElementById('empty-state');

  list.innerHTML = '';

  tasks.forEach(function (task) {
    var li = document.createElement('li');
    li.className = 'task-item';

    var span = document.createElement('span');
    span.className = 'task-text';
    span.textContent = task.text;

    var btn = document.createElement('button');
    btn.className = 'delete-btn';
    btn.textContent = 'Delete';
    btn.setAttribute('aria-label', 'Delete task: ' + task.text);
    btn.addEventListener('click', function () {
      tasks = deleteTask(tasks, task.id);
      render();
    });

    li.appendChild(span);
    li.appendChild(btn);
    list.appendChild(li);
  });

  emptyState.style.display = tasks.length === 0 ? 'block' : 'none';
}

function handleAdd() {
  var input = document.getElementById('task-input');
  var errorMsg = document.getElementById('error-msg');
  var text = input.value;

  if (!validateTask(text)) {
    errorMsg.style.display = 'block';
    input.focus();
    return;
  }

  errorMsg.style.display = 'none';
  tasks = addTask(tasks, text);
  input.value = '';
  render();
  input.focus();
}

if (typeof document !== 'undefined') {
  document.addEventListener('DOMContentLoaded', function () {
    var addBtn = document.getElementById('add-btn');
    var input = document.getElementById('task-input');

    addBtn.addEventListener('click', handleAdd);

    input.addEventListener('keypress', function (e) {
      if (e.key === 'Enter') handleAdd();
    });

    render();
  });
}

module.exports = { validateTask, addTask, deleteTask };
