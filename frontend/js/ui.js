// UI Layer - DOM manipulation and rendering

const UI = {
    // State management
    state: {
        currentUserId: null
    },
    
    // Show/hide pages
    showAuthPage() {
        document.getElementById('authPage').style.display = 'flex';
        document.getElementById('appPage').style.display = 'none';
    },
    
    showAppPage() {
        document.getElementById('authPage').style.display = 'none';
        document.getElementById('appPage').style.display = 'block';
        this.loadTasks();
    },
    
    showLogin() {
        document.getElementById('loginForm').style.display = 'block';
        document.getElementById('registerForm').style.display = 'none';
    },
    
    showRegister() {
        document.getElementById('loginForm').style.display = 'none';
        document.getElementById('registerForm').style.display = 'block';
    },
    
    // Check authentication on page load
    checkAuth() {
        const token = localStorage.getItem('authToken');
        if (token) {
            this.showAppPage();
        } else {
            this.showAuthPage();
        }
    },
    
    // Task list rendering
    async loadTasks() {
        const token = localStorage.getItem('authToken');
        if (!token) return;
        
        try {
            // Get current user ID from token (decode JWT)
            const payload = JSON.parse(atob(token.split('.')[1]));
            const username = payload.sub;
            
            // Get user ID from username
            const users = await API.users.getAll();
            const currentUser = users.find(u => u.username === username);
            if (!currentUser) return;
            
            this.state.currentUserId = currentUser.id;
            
            // Load tasks
            const tasks = await API.tasks.getUserTasks(this.state.currentUserId);
            const taskList = document.getElementById('taskList');
            const emptyState = document.getElementById('taskEmptyState');
            
            if (tasks.length === 0) {
                taskList.innerHTML = '';
                emptyState.style.display = 'block';
                return;
            }
            
            emptyState.style.display = 'none';
            taskList.innerHTML = tasks.map(task => `
                <li class="task-item ${task.completed ? 'completed' : ''}">
                    <input 
                        type="checkbox" 
                        class="task-checkbox" 
                        ${task.completed ? 'checked' : ''} 
                        data-task-id="${task.id}"
                        data-completed="${task.completed}"
                    />
                    <span class="task-title">${task.title}</span>
                    <button type="button" class="btn-small btn-delete" data-delete-id="${task.id}">Delete</button>
                </li>
            `).join('');
        } catch (error) {
            console.error('Error loading tasks:', error);
        }
    }
};