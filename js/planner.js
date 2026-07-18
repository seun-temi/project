class TaskManager {
    constructor() {
    this.tasks = this.loadTasks();
    this.init();
    }
   init() {
    this.taskForm = document.getElementById('taskForm');
    this.taskList = document.getElementById('taskList');
    this.filterCategory = document.getElementById('filterCategory');
    this.filterPriority = document.getElementById('filterPriority');
    this.filterStatus = document.getElementById('filterStatus');
    this.clearCompletedBtn = document.getElementById('clearCompleted');
    this.attachEventListeners();
    this.renderTasks();
    this.updateStats();
    }
    attachEventListeners() {
    this.taskForm.addEventListener('submit', (e) => this.addTask(e));
    this.filterCategory.addEventListener('change', () => this.renderTasks());
    this.filterPriority.addEventListener('change', () => this.renderTasks());
    this.filterStatus.addEventListener('change', () => this.renderTasks());
    this.clearCompletedBtn.addEventListener('click', () => this.clearCompleted());
    }
    addTask(e) {
    e.preventDefault();
   const task = {
    id: Date.now(),
    title: document.getElementById('taskTitle').value,
    category: document.getElementById('taskCategory').value,
    priority: document.getElementById('taskPriority').value,
    dueDate: document.getElementById('taskDate').value,
    description: document.getElementById('taskDescription').value,
    completed: false,
    createdAt: new Date().toISOString()
    };
    this.tasks.push(task);
    this.saveTasks();
    this.renderTasks();
    this.updateStats();
    this.taskForm.reset();
    // Show success notification
    this.showNotification('Task added successfully!', 'success');
    }
    toggleComplete(id) {
    const task = this.tasks.find(t => t.id === id);
    if (task) {
    task.completed = !task.completed;
   this.saveTasks();
    this.renderTasks();
    this.updateStats();
    this.showNotification(
    task.completed ? 'Task marked as completed!' : 'Task marked as pending!',
    'success'
    );
    }
    }
    deleteTask(id) {
    if (confirm('Are you sure you want to delete this task?')) {
    this.tasks = this.tasks.filter(t => t.id !== id);
    this.saveTasks();
    this.renderTasks();
    this.updateStats();
    this.showNotification('Task deleted successfully!', 'success');
    }
    }
    clearCompleted() {
    const completedCount = this.tasks.filter(t => t.completed).length;
    if (completedCount === 0) {
    this.showNotification('No completed tasks to clear!', 'info');
    return;
   }
    if (confirm(`Delete ${completedCount} completed task(s)?`)) {
    this.tasks = this.tasks.filter(t => !t.completed);
    this.saveTasks();
    this.renderTasks();
    this.updateStats();
    this.showNotification('Completed tasks cleared!', 'success');
    }
    }
    filterTasks() {
    let filtered = [...this.tasks];
    const categoryFilter = this.filterCategory.value;
    const priorityFilter = this.filterPriority.value;
    const statusFilter = this.filterStatus.value;
    if (categoryFilter !== 'all') {
    filtered = filtered.filter(t => t.category === categoryFilter);
    }
    if (priorityFilter !== 'all') {
    filtered = filtered.filter(t => t.priority === priorityFilter);
    }
   if (statusFilter !== 'all') {
    filtered = filtered.filter(t =>
    statusFilter === 'completed' ? t.completed : !t.completed
    );
    }
    return filtered;
    }
    renderTasks() {
    const filteredTasks = this.filterTasks();
    if (filteredTasks.length === 0) {
    this.taskList.innerHTML = `
    <div class="empty-state">
    <i class="fas fa-clipboard-list"></i>
    <p>No tasks found. ${this.tasks.length === 0 ? 'Add your first task to get started!' :
    'Try adjusting your filters.'}</p>
    </div>
    `;
    return;
    }
    // Sort by due date
    filteredTasks.sort((a, b) => new Date(a.dueDate)- new Date(b.dueDate));
   this.taskList.innerHTML = filteredTasks.map(task => `
    <div class="task-item ${task.completed ? 'completed' : ''}" data-id="${task.id}">
    <div class="task-info">
    <div class="task-header">
    <h3 class="task-title">${task.title}</h3>
    <span class="priority-badge priority-${task.priority}">${task.priority}</span>
    <span class="tag">${task.category}</span>
    </div>
    ${task.description ? `<p class="task-description">${task.description}</p>` : ''}
    <div class="task-meta">
    <span><i class="fas fa-calendar"></i> ${this.formatDate(task.dueDate)}</span>
    <span><i class="fas fa-clock"></i>
    ${this.getTimeRemaining(task.dueDate)}</span>
    </div>
    </div>
    <div class="task-actions">
    <button class="task-btn complete-btn"
    onclick="taskManager.toggleComplete(${task.id})" title="mark as Done">
    <i class="fas fa-${task.completed ? 'undo' : 'check'}"></i>
    Done
    </button>
    <button class="task-btn delete-btn" onclick="taskManager.deleteTask(${task.id})" title="cancle task">
    <i class="fas fa-trash"></i>
    cancle
    </button>
    </div>
    </div>
   `).join('');
    }
    updateStats() {
    const total = this.tasks.length;
    const completed = this.tasks.filter(t => t.completed).length;
    const pending = total- completed;
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('pendingTasks').textContent = pending;
    }
    formatDate(dateString) {
    const options = { year: 'numeric', month: 'short', day: 'numeric' };
    return new Date(dateString).toLocaleDateString('en-US', options);
    }
    getTimeRemaining(dueDate) {
    const now = new Date();
    const due = new Date(dueDate);
    const diff = due- now;
    if (diff < 0) return 'Overdue';
   const days = Math.floor(diff / (1000 * 60 * 60 * 24));
    const hours = Math.floor((diff % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    if (days === 0) return `${hours} hours left`;
    if (days === 1) return 'Tomorrow';
    return `${days} days left`;
    }
    
    saveTasks() {
    localStorage.setItem('academicTasks', JSON.stringify(this.tasks));
    }
    loadTasks() {
    const saved = localStorage.getItem('academicTasks');
    return saved ? JSON.parse(saved) : [];
    }
    showNotification(message, type = 'info') {
    const notification = document.createElement('div');
    notification.className = 'notification';
    notification.style.cssText = `
    position: fixed;
    top: 100px;
    right: 20px;
    background: ${type === 'success' ? '#48bb78' : '#667eea'};
   color: white;
    padding: 1rem 1.5rem;
    border-radius: 8px;
    box-shadow: 0 4px 6px rgba(0,0,0,0.1);
    z-index: 9999;
    animation: slideIn 0.3s ease;
    `;
    notification.textContent = message;
    document.body.appendChild(notification);
    setTimeout(() => {
    notification.style.animation = 'slideOut 0.3s ease';
    setTimeout(() => notification.remove(), 300);
    }, 3000);
    }
    }
    // Initialize Task Manager
    const taskManager = new TaskManager();
    // Set minimum date to today
    document.getElementById('taskDate').min = new Date().toISOString().split('T')[0]