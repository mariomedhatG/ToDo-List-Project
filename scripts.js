//state
let tasks = [];
let currentFilter = 'all';

// date 
document.getElementById('date').textContent = new Date().toLocaleDateString('en-US', {
    weekday: 'long', month: 'long', day: 'numeric'
});

//Render 
function render() {
    const list = document.getElementById('taskList');
    const footer = document.getElementById('footer');
    const filtered = tasks.filter(task => {
        if (currentFilter === 'active') return !task.done;
        if (currentFilter === 'done') return task.done;
        return true;
    });

    if (filtered.length === 0) {
        list.innerHTML = `<div class="empty"><span>✓</span>${currentFilter === 'done' ? 'Not Completed Tasks yet.' :
                currentFilter === 'active' ? 'No active Tasks.' :
                    'Add your Tasks above.'
            }</div>`
    } else {
        list.innerHTML = filtered.map(task => `
            <div class="task-item ${task.done ? 'completed' : ''}" data-id="${task.id}">
            <input type="checkbox" ${task.done ? 'checked' : ''} onchange="toggleTasks(${task.id})"/>
            <span class="task-text">${escapeHtml(task.text)}</span>
            <button class="delete-btn" onclick="deleteTasks(${task.id})">✕</button>
            </div>
            `).join('');
    }
    
    const remaining = tasks.filter(task => !task.done).length;
        footer.textContent = tasks.length
        ? `${remaining} task${remaining !== 1 ? 's' : ''} remaining`
        : '';
}

function escapeHtml(str) {
    return str.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

// save to local storage
function saveTasks() {
    localStorage.setItem('tasks', JSON.stringify(tasks));
}

// add tasks
function addTasks() {
    const input = document.getElementById('taskInput');
    const text = input.value.trim();
    if (!text) return;

    tasks.push({ id: Date.now(), text, done: false });
    input.value = '';
    saveTasks();
    render();
}

// toggle
function toggleTasks(id) {
    tasks = tasks.map(task => task.id === id ? { ...task, done: !task.done } : task);
    saveTasks();
    render();
}

// delete
function deleteTasks(id) {
    tasks = tasks.filter(task => task.id !== id);
    saveTasks();
    render();
}

// filters
document.querySelectorAll('.filters button').forEach(btn => {
    btn.addEventListener('click', () => {
        document.querySelectorAll('.filters button').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        currentFilter = btn.dataset.filter;
        render();
    });
});

// add on Enter or button Click
document.getElementById('addTask').addEventListener('click', addTasks);
document.getElementById('taskInput').addEventListener('keydown', e => {
    if (e.key === 'Enter') addTasks();
})

//InIt - load saved tasks from local storage
const saved = localStorage.getItem('tasks');
if (saved) tasks = JSON.parse(saved);
render();
