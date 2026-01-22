// UI Layer - DOM manipulation and rendering

const UI = {
    // State management
    state: {
        currentUserId: null
    },
    
    // User dropdown management
    async loadUsers() {
        try {
            const users = await API.users.getAll();
            const select = document.getElementById('userSelect');
            const currentValue = select.value;
            
            select.innerHTML = '<option value="">Select User</option>' + 
                users.map(u => `<option value="${u.id}">${u.username}</option>`).join('');
            
            if (currentValue) {
                select.value = currentValue;
            }
        } catch (error) {
            console.error('Error loading users:', error);
        }
    },
    
    // Task list rendering
    async loadTasks() {
        if (!this.state.currentUserId) return;
        
        try {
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
    },
    
    // Modal management
    modal: {
        open() {
            document.getElementById('userModal').classList.add('active');
            document.getElementById('usernameInput').value = '';
            document.getElementById('emailInput').value = '';
        },
        
        close() {
            document.getElementById('userModal').classList.remove('active');
        }
    },
    
    // User selection
    switchUser() {
        const select = document.getElementById('userSelect');
        this.state.currentUserId = select.value ? parseInt(select.value) : null;
        
        if (this.state.currentUserId) {
            this.loadTasks();
        } else {
            document.getElementById('taskList').innerHTML = '';
            document.getElementById('taskEmptyState').style.display = 'none';
        }
    }
};