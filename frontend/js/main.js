// Main Application Logic - Event handlers and initialization

// User Management Handlers
async function handleCreateUser() {
    const username = document.getElementById('usernameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    
    if (!username || !email) {
        alert('Please fill in all fields');
        return;
    }
    
    try {
        const response = await API.users.create(username, email);
        
        if (!response.ok) {
            const error = await response.json();
            alert(error.detail || 'Error creating user');
            return;
        }
        
        UI.modal.close();
        await UI.loadUsers();
        alert('User created successfully!');
    } catch (error) {
        console.error('Error creating user:', error);
        alert('Error creating user');
    }
}

async function handleDeleteUser() {
    if (!UI.state.currentUserId) {
        alert('Please select a user first');
        return;
    }
    
    if (!confirm('Delete this user? This cannot be undone.')) {
        return;
    }
    
    try {
        await API.users.delete(UI.state.currentUserId);
        
        UI.state.currentUserId = null;
        document.getElementById('taskList').innerHTML = '';
        document.getElementById('taskEmptyState').style.display = 'none';
        await UI.loadUsers();
        alert('User deleted successfully!');
    } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
    }
}

// Task Management Handlers
async function handleCreateTask() {
    if (!UI.state.currentUserId) {
        alert('Please select a user first');
        return;
    }
    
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
    // User events
    document.getElementById('userSelect').addEventListener('change', () => UI.switchUser());
    document.getElementById('newUserBtn').addEventListener('click', () => UI.modal.open());
    document.getElementById('deleteUserBtn').addEventListener('click', handleDeleteUser);
    document.getElementById('cancelUserBtn').addEventListener('click', () => UI.modal.close());
    document.getElementById('saveUserBtn').addEventListener('click', handleCreateUser);
    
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
    UI.loadUsers();
});