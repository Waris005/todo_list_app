/* ============================================================
   TASKFLOW — script.js (MySQL CONNECTED, LOGIC SAME)
   ============================================================ */

// ── State ───────────────────────────────────────────────────
let tasks = [];
let filter = 'all';
let nextId = 1;

// ── DOM refs ─────────────────────────────────────────────────
const taskInput    = document.getElementById('taskInput');
const deadlineInput= document.getElementById('deadlineInput');
const addBtn       = document.getElementById('addBtn');
const taskList     = document.getElementById('taskList');
const emptyState   = document.getElementById('emptyState');
const statsText    = document.getElementById('statsText');
const filterBtns   = document.querySelectorAll('.filter-btn');
const clearDoneBtn = document.getElementById('clearDone');
const todayDate    = document.getElementById('todayDate');
const welcomeModal = document.getElementById('welcomeModal');
const modalClose   = document.getElementById('modalClose');
const appWrapper   = document.getElementById('appWrapper');

// ── Init ─────────────────────────────────────────────────────
function init() {
  todayDate.textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
  });

  loadFromServer(); // 🔥 IMPORTANT

  const seen = localStorage.getItem('taskflow_seen');
  if (!seen) {
    welcomeModal.style.display = 'flex';
  } else {
    closeModal(false);
  }
}

async function loadFromServer() {
  const res = await fetch('/tasks');
  const data = await res.json();
  tasks = data;
  renderTasks();
}

// ── Modal ────────────────────────────────────────────────────
function closeModal(animate = true) {
  if (animate) {
    welcomeModal.classList.add('hidden');
    setTimeout(() => { welcomeModal.style.display = 'none'; }, 300);
    localStorage.setItem('taskflow_seen', '1');
  } else {
    welcomeModal.style.display = 'none';
  }
  setTimeout(() => appWrapper.classList.add('visible'), animate ? 200 : 0);
}

modalClose.addEventListener('click', () => closeModal(true));
welcomeModal.addEventListener('click', (e) => {
  if (e.target === welcomeModal) closeModal(true);
});

// ── API (REAL BACKEND) ───────────────────────────────────────

// ADD
async function apiAddTask(title, deadline) {
  const res = await fetch('/add', {
    method: 'POST',
    headers: {'Content-Type': 'application/json'},
    body: JSON.stringify({ title, deadline })
  });

  const task = await res.json();
  tasks.unshift(task);
  return task;
}

// UPDATE
async function apiUpdateTask(id) {
  const res = await fetch(`/update/${id}`);
  const data = await res.json();

  const task = tasks.find(t => t.id === id);
  if (task) task.completed = data.completed;

  return task;
}

// DELETE
async function apiDeleteTask(id) {
  await fetch(`/delete/${id}`);
  tasks = tasks.filter(t => t.id !== id);
  return { ok: true };
}

// CLEAR DONE
async function apiClearCompleted() {
  const doneTasks = tasks.filter(t => t.completed);
  for (let t of doneTasks) {
    await fetch(`/delete/${t.id}`);
  }
  tasks = tasks.filter(t => !t.completed);
}

// ── Add task ──────────────────────────────────────────────────
addBtn.addEventListener('click', handleAdd);
taskInput.addEventListener('keydown', e => { if (e.key === 'Enter') handleAdd(); });

async function handleAdd() {
  const title = taskInput.value.trim();
  if (!title) return;

  addBtn.disabled = true;

  const task = await apiAddTask(title, deadlineInput.value);

  taskInput.value = '';
  deadlineInput.value = '';

  addBtn.disabled = false;

  prependTaskItem(task);
  updateStats();
  checkEmpty();
}

// ── Update ───────────────────────────────────────────────────
async function handleUpdate(id) {
  const task = await apiUpdateTask(id);
  const li = document.querySelector(`[data-id="${id}"]`);
  if (li && task) {
    li.classList.toggle('completed', task.completed);
    applyFilterToItem(li, task);
    updateStats();
  }
}

// ── Delete ───────────────────────────────────────────────────
async function handleDelete(id) {
  const li = document.querySelector(`[data-id="${id}"]`);
  if (li) li.remove();

  await apiDeleteTask(id);
  updateStats();
  checkEmpty();
}

// ── Clear completed ───────────────────────────────────────────
clearDoneBtn.addEventListener('click', async () => {
  await apiClearCompleted();
  renderTasks();
});

// ── Filters ───────────────────────────────────────────────────
filterBtns.forEach(btn => {
  btn.addEventListener('click', () => {
    filter = btn.dataset.filter;
    filterBtns.forEach(b => b.classList.remove('active'));
    btn.classList.add('active');
    renderTasks();
  });
});

function applyFilterToItem(li, task) {
  if (filter === 'all') li.style.display = '';
  else if (filter === 'active') li.style.display = task.completed ? 'none' : '';
  else if (filter === 'done') li.style.display = task.completed ? '' : 'none';
}

// ── Render ───────────────────────────────────────────────────
function renderTasks() {
  taskList.innerHTML = '';
  const filtered = tasks.filter(t => {
    if (filter === 'active') return !t.completed;
    if (filter === 'done') return t.completed;
    return true;
  });

  filtered.forEach(task => {
    const li = buildTaskItem(task);
    taskList.appendChild(li);
  });

  updateStats();
  checkEmpty();
}

function prependTaskItem(task) {
  if (filter === 'done') return;
  const li = buildTaskItem(task);
  taskList.insertBefore(li, taskList.firstChild);
}

function buildTaskItem(task) {
  const li = document.createElement('li');
  li.className = 'task-item' + (task.completed ? ' completed' : '');
  li.dataset.id = task.id;

  li.innerHTML = `
    <input type="checkbox" class="task-check" ${task.completed ? 'checked' : ''}>
    <span class="task-title">${task.title}</span>
    <button class="delete-btn">✕</button>
  `;

  li.querySelector('.task-check').addEventListener('change', () => handleUpdate(task.id));
  li.querySelector('.delete-btn').addEventListener('click', () => handleDelete(task.id));

  return li;
}

// ── Helpers ───────────────────────────────────────────────────
function updateStats() {
  const total  = tasks.length;
  const done   = tasks.filter(t => t.completed).length;
  const active = total - done;

  statsText.textContent = total === 0
    ? 'No tasks'
    : `${active} active · ${done} done`;
}

function checkEmpty() {
  emptyState.classList.toggle('visible', tasks.length === 0);
}

// ── Boot ──────────────────────────────────────────────────────
init();