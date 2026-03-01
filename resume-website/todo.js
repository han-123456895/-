/**
 * 待办清单 - 功能脚本
 * 支持 localStorage 持久化、筛选、暗黑模式
 */

const STORAGE_KEY = 'todo-list-items';

const form = document.getElementById('todo-form');
const input = document.getElementById('todo-input');
const list = document.getElementById('todo-list');
const filterButtons = document.querySelectorAll('.todo-filters button');
const clearCompletedBtn = document.getElementById('clear-completed');
const themeToggle = document.getElementById('themeToggle');

let todos = [];
let currentFilter = 'all';

// 初始化主题（与简历页保持一致）
function initTheme() {
    const savedTheme = localStorage.getItem('theme') || 'light';
    document.documentElement.setAttribute('data-theme', savedTheme);
    themeToggle.addEventListener('click', () => {
        const current = document.documentElement.getAttribute('data-theme');
        const next = current === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', next);
        localStorage.setItem('theme', next);
    });
}

function loadTodos() {
    try {
        const saved = localStorage.getItem(STORAGE_KEY);
        todos = saved ? JSON.parse(saved) : [];
    } catch (e) {
        todos = [];
    }
}

function saveTodos() {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(todos));
}

function getVisibleTodos() {
    if (currentFilter === 'active') return todos.filter(t => !t.completed);
    if (currentFilter === 'completed') return todos.filter(t => t.completed);
    return todos;
}

function render() {
    const visible = getVisibleTodos();
    list.innerHTML = '';

    if (visible.length === 0) {
        const li = document.createElement('li');
        li.textContent = '暂无任务';
        li.style.textAlign = 'center';
        li.style.color = 'var(--todo-text-sub)';
        li.style.fontSize = '0.85rem';
        li.style.padding = '1rem';
        list.appendChild(li);
        return;
    }

    visible.forEach(todo => {
        const li = document.createElement('li');
        li.className = 'todo-item' + (todo.completed ? ' completed' : '');
        li.dataset.id = todo.id;

        const label = document.createElement('label');
        const checkbox = document.createElement('input');
        checkbox.type = 'checkbox';
        checkbox.checked = todo.completed;
        const span = document.createElement('span');
        span.className = 'todo-text';
        span.textContent = todo.text;

        label.appendChild(checkbox);
        label.appendChild(span);

        const deleteBtn = document.createElement('button');
        deleteBtn.type = 'button';
        deleteBtn.className = 'todo-delete';
        deleteBtn.textContent = '删除';

        li.appendChild(label);
        li.appendChild(deleteBtn);
        list.appendChild(li);
    });
}

function addTodo(text) {
    const trimmed = text.trim();
    if (!trimmed) return;
    todos.unshift({
        id: Date.now().toString(),
        text: trimmed,
        completed: false
    });
    saveTodos();
    render();
}

function deleteTodo(id) {
    todos = todos.filter(t => t.id !== id);
    saveTodos();
    render();
}

function toggleTodo(id) {
    todos = todos.map(t => t.id === id ? { ...t, completed: !t.completed } : t);
    saveTodos();
    render();
}

function updateFilterButtons() {
    filterButtons.forEach(btn => {
        btn.setAttribute('aria-pressed', btn.dataset.filter === currentFilter ? 'true' : 'false');
    });
}

function clearCompleted() {
    todos = todos.filter(t => !t.completed);
    saveTodos();
    render();
}

function bindEvents() {
    form.addEventListener('submit', e => {
        e.preventDefault();
        addTodo(input.value);
        input.value = '';
        input.focus();
    });

    list.addEventListener('click', e => {
        const li = e.target.closest('.todo-item');
        if (!li) return;
        const id = li.dataset.id;
        if (e.target.classList.contains('todo-delete')) {
            deleteTodo(id);
            return;
        }
        if (e.target.type === 'checkbox') {
            toggleTodo(id);
        }
    });

    filterButtons.forEach(btn => {
        btn.addEventListener('click', () => {
            const filter = btn.dataset.filter;
            if (filter === currentFilter) return;
            currentFilter = filter;
            updateFilterButtons();
            render();
        });
    });

    clearCompletedBtn.addEventListener('click', clearCompleted);
}

function init() {
    initTheme();
    loadTodos();
    updateFilterButtons();
    render();
    bindEvents();
}

init();
