// API Layer - All backend communication

const API = {
    // User API calls
    users: {
        async getAll() {
            const response = await fetch(`${CONFIG.USER_API}/users/`);
            return response.json();
        },
        
        async create(username, email) {
            const response = await fetch(`${CONFIG.USER_API}/users/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email })
            });
            return response;
        },
        
        async delete(userId) {
            return fetch(`${CONFIG.USER_API}/users/${userId}`, {
                method: 'DELETE'
            });
        }
    },
    
    // Task API calls
    tasks: {
        async getUserTasks(userId) {
            const response = await fetch(`${CONFIG.TASK_API}/tasks/user/${userId}`);
            return response.json();
        },
        
        async create(userId, title) {
            return fetch(`${CONFIG.TASK_API}/tasks/`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ 
                    user_id: userId, 
                    title, 
                    completed: false 
                })
            });
        },
        
        async update(taskId, data) {
            return fetch(`${CONFIG.TASK_API}/tasks/${taskId}`, {
                method: 'PUT',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(data)
            });
        },
        
        async delete(taskId) {
            return fetch(`${CONFIG.TASK_API}/tasks/${taskId}`, {
                method: 'DELETE'
            });
        }
    }
};