// UI Layer - DOM manipulation and rendering
const UI = {
    state: {
        currentUserId: null,
        currentCategoryId: null,
        categories: [],
        tasks: [],
        dragSrcIndex: null,
    },

    showAuthPage() {
        document.getElementById('authPage').style.display = 'flex';
        document.getElementById('appPage').style.display = 'none';
    },

    showAppPage() {
        document.getElementById('authPage').style.display = 'none';
        document.getElementById('appPage').style.display = 'flex';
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

    checkAuth() {
        const token = localStorage.getItem('authToken');
        if (token) {
            this.showAppPage();
        } else {
            this.showAuthPage();
        }
    },

    async loadTasks() {
        const token = localStorage.getItem('authToken');
        if (!token) return;

        try {
            const payload = JSON.parse(atob(token.split('.')[1]));
            const username = payload.sub;

            const users = await API.users.getAll();
            const currentUser = users.find(u => u.username === username);
            if (!currentUser) return;

            this.state.currentUserId = currentUser.id;

            const usernameEl = document.getElementById('sidebarUsername');
            const avatarEl = document.getElementById('userAvatar');
            if (usernameEl) usernameEl.textContent = currentUser.username;
            if (avatarEl) avatarEl.textContent = currentUser.username[0].toUpperCase();

            const [categories, tasks] = await Promise.all([
                API.categories.getUserCategories(this.state.currentUserId),
                API.tasks.getUserTasks(this.state.currentUserId, this.state.currentCategoryId)
            ]);

            this.state.categories = categories;
            this.state.tasks = tasks;

            this.renderCategoryTabs();
            this.renderTasks();

        } catch (error) {
            console.error('Error loading tasks:', error);
        }
    },

    renderCategoryTabs() {
        const container = document.getElementById('categoryTabs');
        if (!container) return;

        const allActive = this.state.currentCategoryId === null;

        const tabs = [
            `<button class="cat-tab ${allActive ? 'active' : ''}" data-cat-id="all">All Tasks</button>`,
            ...this.state.categories.map(cat => `
                <button class="cat-tab ${this.state.currentCategoryId === cat.id ? 'active' : ''}"
                    data-cat-id="${cat.id}" style="--cat-color: ${cat.color}">
                    <span class="cat-dot" style="background:${cat.color}"></span>
                    ${cat.name}
                    <span class="cat-delete" data-delete-cat="${cat.id}">×</span>
                </button>
            `)
        ].join('');

        container.innerHTML = tabs + `<button class="cat-tab cat-add" id="addCategoryBtn">+ New Tab</button>`;

        container.querySelectorAll('.cat-tab[data-cat-id]').forEach(btn => {
            btn.addEventListener('click', (e) => {
                if (e.target.classList.contains('cat-delete')) return;
                const id = btn.dataset.catId;
                this.state.currentCategoryId = id === 'all' ? null : parseInt(id);
                this.loadTasks();
            });
        });

        container.querySelectorAll('.cat-delete').forEach(btn => {
            btn.addEventListener('click', async (e) => {
                e.stopPropagation();
                const catId = parseInt(btn.dataset.deleteCat);
                if (!confirm('Delete this category? Tasks will stay but lose their tab.')) return;
                await API.categories.delete(catId);
                if (this.state.currentCategoryId === catId) this.state.currentCategoryId = null;
                this.loadTasks();
            });
        });

        document.getElementById('addCategoryBtn').addEventListener('click', () => {
            this.showAddCategoryModal();
        });
    },

    showAddCategoryModal() {
        const existing = document.getElementById('addCatModal');
        if (existing) existing.remove();

        const colors = ['#6ee7b7', '#f87171', '#fbbf24', '#60a5fa', '#c084fc', '#fb923c'];

        const modal = document.createElement('div');
        modal.id = 'addCatModal';
        modal.className = 'modal active';
        modal.innerHTML = `
            <div class="modal-content" style="max-width:380px;">
                <div class="modal-header">
                    <h2>New Category</h2>
                    <button class="close-btn" id="closeCatModal">✕</button>
                </div>
                <div class="modal-body">
                    <div class="form-group">
                        <label>Name</label>
                        <input type="text" id="catNameInput" placeholder="e.g. School, Work..." />
                    </div>
                    <div class="form-group">
                        <label>Color</label>
                        <div class="color-picker">
                            ${colors.map((c, i) => `<button class="color-swatch ${i === 0 ? 'selected' : ''}" data-color="${c}" style="background:${c}"></button>`).join('')}
                        </div>
                    </div>
                    <button class="btn-primary" id="saveCatBtn" style="margin-top:8px;"><span>Create Category</span></button>
                </div>
            </div>
        `;

        document.body.appendChild(modal);

        let selectedColor = colors[0];

        modal.querySelectorAll('.color-swatch').forEach(btn => {
            btn.addEventListener('click', () => {
                modal.querySelectorAll('.color-swatch').forEach(b => b.classList.remove('selected'));
                btn.classList.add('selected');
                selectedColor = btn.dataset.color;
            });
        });

        document.getElementById('closeCatModal').addEventListener('click', () => modal.remove());
        modal.addEventListener('click', (e) => { if (e.target === modal) modal.remove(); });

        document.getElementById('saveCatBtn').addEventListener('click', async () => {
            const name = document.getElementById('catNameInput').value.trim();
            if (!name) return;
            await API.categories.create(this.state.currentUserId, name, selectedColor);
            modal.remove();
            this.loadTasks();
        });

        document.getElementById('catNameInput').focus();
    },

    renderTasks() {
        const tasks = this.state.tasks;
        const taskList = document.getElementById('taskList');
        const emptyState = document.getElementById('taskEmptyState');

        const statsEl = document.getElementById('taskStats');
        if (statsEl) {
            const done = tasks.filter(t => t.completed).length;
            statsEl.textContent = `${tasks.length} tasks · ${done} completed`;
        }

        if (tasks.length === 0) {
            taskList.innerHTML = '';
            emptyState.style.display = 'block';
            return;
        }

        emptyState.style.display = 'none';

        taskList.innerHTML = tasks.map((task, index) => {
            const cat = this.state.categories.find(c => c.id === task.category_id);
            const catBadge = cat
                ? `<span class="task-cat-badge" style="background:${cat.color}20;color:${cat.color};border:1px solid ${cat.color}40">${cat.name}</span>`
                : '';
            return `
                <li class="task-item ${task.completed ? 'completed' : ''}"
                    draggable="true" data-index="${index}" data-task-id="${task.id}">
                    <span class="drag-handle">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="currentColor">
                            <circle cx="9" cy="5" r="1.5"/><circle cx="15" cy="5" r="1.5"/>
                            <circle cx="9" cy="12" r="1.5"/><circle cx="15" cy="12" r="1.5"/>
                            <circle cx="9" cy="19" r="1.5"/><circle cx="15" cy="19" r="1.5"/>
                        </svg>
                    </span>
                    <input type="checkbox" class="task-checkbox"
                        ${task.completed ? 'checked' : ''}
                        data-task-id="${task.id}" data-completed="${task.completed}" />
                    <span class="task-title" data-task-id="${task.id}">${task.title}</span>
                    <button type="button" class="btn-edit" data-edit-id="${task.id}" data-edit-title="${task.title}" title="Edit">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <path d="M11 4H4a2 2 0 0 0-2 2v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2v-7"/>
                            <path d="M18.5 2.5a2.121 2.121 0 0 1 3 3L12 15l-4 1 1-4 9.5-9.5z"/>
                        </svg>
                    </button>
                    ${catBadge}
                    <span class="task-id">#${task.id}</span>
                    <button type="button" class="btn-delete" data-delete-id="${task.id}" title="Delete">
                        <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2">
                            <polyline points="3 6 5 6 21 6"/><path d="M19 6l-1 14H6L5 6"/>
                            <path d="M10 11v6M14 11v6"/><path d="M9 6V4h6v2"/>
                        </svg>
                    </button>
                </li>
            `;
        }).join('');

        this.initDragAndDrop();
    },

    initDragAndDrop() {
    const taskList = document.getElementById('taskList');
    const items = taskList.querySelectorAll('.task-item');

    items.forEach(item => {
        item.addEventListener('dragstart', (e) => {
            this.state.dragSrcIndex = parseInt(item.dataset.index);
            item.classList.add('dragging');
            e.dataTransfer.effectAllowed = 'move';
        });

        item.addEventListener('dragend', () => {
            item.classList.remove('dragging');
            taskList.querySelectorAll('.task-item').forEach(i => i.classList.remove('drag-over'));
        });

        item.addEventListener('dragover', (e) => {
            e.preventDefault();
            taskList.querySelectorAll('.task-item').forEach(i => i.classList.remove('drag-over'));
            item.classList.add('drag-over');
        });

        item.addEventListener('drop', async (e) => {
            e.preventDefault();
            const destIndex = parseInt(item.dataset.index);
            if (this.state.dragSrcIndex === destIndex) return;

            const tasks = [...this.state.tasks];
            const [moved] = tasks.splice(this.state.dragSrcIndex, 1);
            tasks.splice(destIndex, 0, moved);
            this.state.tasks = tasks;
            this.renderTasks();

            await API.tasks.reorder(this.state.currentUserId, tasks.map(t => t.id));
        });
    });

    // // Inline edit on blur
    // taskList.querySelectorAll('.task-title[contenteditable]').forEach(el => {
    //     el.addEventListener('keydown', (e) => {
    //         if (e.key === 'Enter') { e.preventDefault(); el.blur(); }
    //         if (e.key === 'Escape') {
    //             el.textContent = el.dataset.original;
    //             el.blur();
    //         }
    //     });
    //     el.addEventListener('blur', async () => {
    //         const newTitle = el.textContent.trim();
    //         const original = el.dataset.original;
    //         if (!newTitle || newTitle === original) {
    //             el.textContent = original;
    //             return;
    //         }
    //         const taskId = parseInt(el.dataset.taskId);
    //         await API.tasks.update(taskId, { title: newTitle });
    //         el.dataset.original = newTitle;
    //     });
    // });
}
};