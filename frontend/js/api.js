// API Layer - All backend communication
let authToken = localStorage.getItem('authToken');

function getAuthHeaders() {
    return authToken
        ? {
            'Content-Type': 'application/json',
            'Authorization': `Bearer ${authToken}`
          }
        : { 'Content-Type': 'application/json' };
}

async function handleResponse(response) {
    if (response.status === 401) {
        localStorage.removeItem('authToken');
        window.location.href = '/';
        throw new Error('Unauthorized');
    }
    return response;
}

const API = {
    auth: {
        async register(username, email, password) {
            return fetch(`${CONFIG.USER_API}/users/register`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify({ username, email, password })
            });
        },

        async login(username, password) {
            const formData = new URLSearchParams();
            formData.append('username', username);
            formData.append('password', password);

            const response = await fetch(`${CONFIG.USER_API}/users/login`, {
                method: 'POST',
                headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
                body: formData
            });

            if (response.ok) {
                const data = await response.json();
                authToken = data.access_token;
                localStorage.setItem('authToken', authToken);
            }
            return response;
        },

        logout() {
            authToken = null;
            localStorage.removeItem('authToken');
        }
    },

    users: {
        async getAll() {
            const response = await fetch(`${CONFIG.USER_API}/users/`, {
                headers: getAuthHeaders()
            });
            await handleResponse(response);
            return response.json();
        },

        async delete(userId) {
            const response = await fetch(`${CONFIG.USER_API}/users/${userId}`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });
            return handleResponse(response);
        }
    },

    tasks: {
        async getUserTasks(userId, categoryId = null) { // code responsible for sending data to @router.post("/") -> routers/tasks.py
            const url = categoryId
                ? `${CONFIG.TASK_API}/tasks/user/${userId}?category_id=${categoryId}`
                : `${CONFIG.TASK_API}/tasks/user/${userId}`;
            const response = await fetch(url, { headers: getAuthHeaders() });
            await handleResponse(response);
            return response.json();
        },

        async create(userId, title, categoryId = null) {
            const response = await fetch(`${CONFIG.TASK_API}/tasks/`, { // This below is what (def create_task(task: TaskCreate, ...) expects 
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify({
                    user_id: userId,
                    title,
                    completed: false,
                    category_id: categoryId
                })
            });
            return handleResponse(response);
        },

        async update(taskId, data) {
            const response = await fetch(`${CONFIG.TASK_API}/tasks/${taskId}`, {
                method: 'PUT',
                headers: getAuthHeaders(),
                body: JSON.stringify(data)
            });
            return handleResponse(response);
        },

        async reorder(userId, taskIds) {
            const response = await fetch(`${CONFIG.TASK_API}/tasks/reorder/${userId}`, {
                method: 'PUT',
                headers: getAuthHeaders(),
                body: JSON.stringify(taskIds)
            });
            return handleResponse(response);
        },

        async delete(taskId) {
            const response = await fetch(`${CONFIG.TASK_API}/tasks/${taskId}`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });
            return handleResponse(response);
        }
    },

    categories: {
        async getUserCategories(userId) {
            const response = await fetch(`${CONFIG.TASK_API}/categories/user/${userId}`, {
                headers: getAuthHeaders()
            });
            await handleResponse(response);
            return response.json();
        },

        async create(userId, name, color) {
            const response = await fetch(`${CONFIG.TASK_API}/categories/`, {
                method: 'POST',
                headers: getAuthHeaders(),
                body: JSON.stringify({ user_id: userId, name, color })
            });
            return handleResponse(response);
        },

        async delete(categoryId) {
            const response = await fetch(`${CONFIG.TASK_API}/categories/${categoryId}`, {
                method: 'DELETE',
                headers: getAuthHeaders()
            });
            return handleResponse(response);
        },

        async update(categoryId, name, color) {
        const response = await fetch(`${CONFIG.TASK_API}/categories/${categoryId}`, {
            method: 'PUT',
            headers: getAuthHeaders(),
            body: JSON.stringify({ name, color })
        });
        return handleResponse(response);
        }
    }
};