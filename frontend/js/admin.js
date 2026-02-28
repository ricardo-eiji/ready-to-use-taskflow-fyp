// Admin Panel Logic

let authToken = localStorage.getItem('authToken');
let allUsers = [];
let allTasks = [];

// Check authentication
function checkAuth() {
    if (!authToken) {
        window.location.href = '/';
        return;
    }
}

// Get auth headers
function getAuthHeaders() {
    const token = localStorage.getItem('authToken');
    return {
        'Content-Type': 'application/json',
        'Authorization': `Bearer ${token}`
    };
}

// Load dashboard data
async function loadDashboard() {
    try {
        // Load users
        const usersRes = await fetch(`${CONFIG.USER_API}/users/`, {
            headers: getAuthHeaders()
        });
        allUsers = await usersRes.json();

        // Load all tasks
        const tasksPromises = allUsers.map(user =>
            fetch(`${CONFIG.TASK_API}/tasks/user/${user.id}`, {
                headers: getAuthHeaders()
            }).then(res => res.json())
        );
        const tasksArrays = await Promise.all(tasksPromises);
        allTasks = tasksArrays.flat();

        // Update stats
        updateStats();
        renderUsersTable();
        displayUsername();
    } catch (error) {
        console.error('Error loading dashboard:', error);
        if (error.message === 'Unauthorized') {
            window.location.href = '/';
        }
    }
}

// Update statistics
function updateStats() {
    document.getElementById('totalUsers').textContent = allUsers.length;
    document.getElementById('totalTasks').textContent = allTasks.length;
    document.getElementById('completedTasks').textContent = 
        allTasks.filter(t => t.completed).length;
    document.getElementById('activeUsers').textContent = 
        allUsers.filter(u => {
            const userTasks = allTasks.filter(t => t.user_id === u.id);
            return userTasks.length > 0;
        }).length;
}

// Display current username
function displayUsername() {
    try {
        const payload = JSON.parse(atob(authToken.split('.')[1]));
        document.getElementById('adminUsername').textContent = 
            `Logged in as: ${payload.sub}`;
    } catch (e) {
        console.error('Error decoding token:', e);
    }
}

// Render users table
function renderUsersTable(searchTerm = '') {
    const tbody = document.getElementById('usersTableBody');
    
    const filteredUsers = allUsers.filter(user =>
        user.username.toLowerCase().includes(searchTerm.toLowerCase()) ||
        user.email.toLowerCase().includes(searchTerm.toLowerCase())
    );

    if (filteredUsers.length === 0) {
        tbody.innerHTML = '<tr><td colspan="6" class="loading">No users found</td></tr>';
        return;
    }

    tbody.innerHTML = filteredUsers.map(user => {
        const userTasks = allTasks.filter(t => t.user_id === user.id);
        const completedCount = userTasks.filter(t => t.completed).length;
        
        return `
            <tr>
                <td>${user.id}</td>
                <td><strong>${user.username}</strong></td>
                <td>${user.email}</td>
                <td>${new Date(user.created_at).toLocaleDateString()}</td>
                <td>
                    <span class="badge badge-${userTasks.length > 0 ? 'success' : 'warning'}">
                        ${completedCount}/${userTasks.length} tasks
                    </span>
                </td>
                <td>
                    <div class="action-buttons">
                        <button class="btn-info" onclick="showUserDetails(${user.id})">
                            View
                        </button>
                        <button class="btn-delete" onclick="deleteUser(${user.id}, '${user.username}')">
                            Delete
                        </button>
                    </div>
                </td>
            </tr>
        `;
    }).join('');
}

// Show user details modal
async function showUserDetails(userId) {
    const user = allUsers.find(u => u.id === userId);
    if (!user) return;

    document.getElementById('detailUsername').textContent = user.username;
    document.getElementById('detailEmail').textContent = user.email;
    document.getElementById('detailUserId').textContent = user.id;
    document.getElementById('detailCreated').textContent = 
        new Date(user.created_at).toLocaleString();

    const userTasks = allTasks.filter(t => t.user_id === userId);
    const tasksList = document.getElementById('userTasksList');

    if (userTasks.length === 0) {
        tasksList.innerHTML = '<p class="loading">No tasks yet</p>';
    } else {
        tasksList.innerHTML = userTasks.map(task => `
            <div class="task-item-admin ${task.completed ? 'completed' : ''}">
                <strong>${task.title}</strong>
                <span class="badge badge-${task.completed ? 'success' : 'warning'}">
                    ${task.completed ? 'Completed' : 'Pending'}
                </span>
            </div>
        `).join('');
    }

    document.getElementById('userDetailsModal').classList.add('active');
}

// Close user details modal
function closeUserDetails() {
    document.getElementById('userDetailsModal').classList.remove('active');
}

// Delete user
async function deleteUser(userId, username) {
    if (!confirm(`Delete user "${username}"? This will also delete all their tasks.`)) {
        return;
    }

    try {
        const response = await fetch(`${CONFIG.USER_API}/users/${userId}`, {
            method: 'DELETE',
            headers: getAuthHeaders()
        });

        if (response.ok) {
            alert('User deleted successfully');
            loadDashboard();
        } else {
            alert('Failed to delete user');
        }
    } catch (error) {
        console.error('Error deleting user:', error);
        alert('Error deleting user');
    }
}

// Search users
function handleSearch() {
    const searchTerm = document.getElementById('searchUsers').value;
    renderUsersTable(searchTerm);
}

// Event listeners
document.getElementById('searchUsers').addEventListener('input', handleSearch);

document.getElementById('backToApp').addEventListener('click', () => {
    window.location.href = '/';
});

document.getElementById('adminLogout').addEventListener('click', () => {
    localStorage.removeItem('authToken');
    window.location.href = '/';
});

// Initialize
checkAuth();
loadDashboard();