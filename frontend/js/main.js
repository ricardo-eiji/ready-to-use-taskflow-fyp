// Main Application Logic - Event handlers and initialization

// Auth Handlers
async function handleLogin() {
    const username = document.getElementById('loginUsername').value.trim();
    const password = document.getElementById('loginPassword').value.trim();

    if (!username || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const res = await API.auth.login(username, password);
        if (!res.ok) {
            alert('Invalid credentials');
            return;
        }

        UI.showAppPage();
    } catch (err) {
        console.error(err);
        alert('Login error');
    }
}

async function handleRegister() {
    const username = document.getElementById('regUsername').value.trim();
    const email = document.getElementById('regEmail').value.trim();
    const password = document.getElementById('regPassword').value.trim();

    if (!username || !email || !password) {
        alert('Please fill all fields');
        return;
    }

    try {
        const registerRes = await API.auth.register(username, email, password);

        if (!registerRes.ok) {
            const err = await registerRes.json();
            alert(err.detail || 'Registration failed');
            return;
        }

        // Auto-login after registration
        const loginRes = await API.auth.login(username, password);
        if (!loginRes.ok) {
            alert('Registration successful! Please login.');
            UI.showLogin();
            return;
        }

        UI.showAppPage();
    } catch (err) {
        console.error(err);
        alert('Registration error');
    }
}

function handleLogout() {
    API.auth.logout();
    UI.showAuthPage();
    UI.showLogin();
}

// Task Management Handlers
async function handleCreateTask() {
    const input = document.getElementById('taskInput');
    const title = input.value.trim();
    
    if (!title) return;
    
    try {
        await API.tasks.create(UI.state.currentUserId, title);
        input.value = '';
        UI.loadTasks();
    } catch (error) {
        console.error('Error creating task:', error);
    }
}

async function handleToggleTask(taskId, completed) {
    try {
        await API.tasks.update(taskId, { completed });
        UI.loadTasks();
    } catch (error) {
        console.error('Error updating task:', error);
    }
}

async function handleDeleteTask(taskId) {
    if (!confirm('Delete this task?')) return;
    
    try {
        await API.tasks.delete(taskId);
        UI.loadTasks();
    } catch (error) {
        console.error('Error deleting task:', error);
    }
}

// Event Listeners Setup
function initializeEventListeners() {
    // Auth events
    document.getElementById('loginBtn').addEventListener('click', handleLogin);
    document.getElementById('registerBtn').addEventListener('click', handleRegister);
    document.getElementById('showRegister').addEventListener('click', (e) => {
        e.preventDefault();
        UI.showRegister();
    });
    document.getElementById('showLogin').addEventListener('click', (e) => {
        e.preventDefault();
        UI.showLogin();
    });
    document.getElementById('logoutBtn').addEventListener('click', handleLogout);
    
    // Enter key for login
    document.getElementById('loginPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleLogin();
    });
    
    // Enter key for register
    document.getElementById('regPassword').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') handleRegister();
    });
    
    // Task events
    document.getElementById('addTaskBtn').addEventListener('click', handleCreateTask);
    document.getElementById('taskInput').addEventListener('keypress', (e) => {
        if (e.key === 'Enter') {
            e.preventDefault();
            handleCreateTask();
        }
    });
    
    // Event delegation for dynamic task elements
    document.getElementById('taskList').addEventListener('change', (e) => {
        if (e.target.classList.contains('task-checkbox')) {
            const taskId = parseInt(e.target.dataset.taskId);
            const completed = e.target.dataset.completed === 'false';
            handleToggleTask(taskId, completed);
        }
    });
    
    document.getElementById('taskList').addEventListener('click', (e) => {
        if (e.target.dataset.deleteId) {
            e.preventDefault();
            const taskId = parseInt(e.target.dataset.deleteId);
            handleDeleteTask(taskId);
        }
    });
}

// Initialize application
document.addEventListener('DOMContentLoaded', () => {
    initializeEventListeners();
    UI.checkAuth();
});