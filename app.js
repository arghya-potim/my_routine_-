// API Base URL - Change this if deploying to a different server
const API_URL = 'http://localhost:3000/api';

// Global state
let tasks = [];
let progressChart = null;
let dailyChart = null;

// Initialize the application
document.addEventListener('DOMContentLoaded', () => {
    initializeDateInputs();
    loadTasks();
    setupEventListeners();
});

// Set default dates
function initializeDateInputs() {
    const today = new Date().toISOString().split('T')[0];
    document.getElementById('taskDate').value = today;
    document.getElementById('filterDate').value = today;
}

// Setup event listeners
function setupEventListeners() {
    document.getElementById('taskForm').addEventListener('submit', handleAddTask);
    document.getElementById('filterDate').addEventListener('change', filterTasksByDate);
    document.getElementById('showAllBtn').addEventListener('click', showAllTasks);
}

// Load tasks from server
async function loadTasks() {
    try {
        const response = await fetch(`${API_URL}/tasks`);
        if (!response.ok) throw new Error('Failed to load tasks');
        
        tasks = await response.json();
        
        // Check and update task statuses based on dates
        await updateTaskStatuses();
        
        renderTasks();
        updateStatistics();
        updateCharts();
    } catch (error) {
        console.error('Error loading tasks:', error);
        showNotification('Failed to load tasks. Make sure the server is running.', 'error');
    }
}

// Update task statuses based on dates
async function updateTaskStatuses() {
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    
    let updated = false;
    
    for (let task of tasks) {
        const taskDate = new Date(task.date);
        taskDate.setHours(0, 0, 0, 0);
        
        // If task date has passed and task is not completed, mark as undone
        if (taskDate < today && !task.completed) {
            task.status = 'undone';
            updated = true;
            
            // Update in database
            try {
                await fetch(`${API_URL}/tasks/${task._id}`, {
                    method: 'PUT',
                    headers: { 'Content-Type': 'application/json' },
                    body: JSON.stringify(task)
                });
            } catch (error) {
                console.error('Error updating task status:', error);
            }
        }
    }
    
    if (updated) {
        await loadTasks(); // Reload to get updated tasks
    }
}

// Handle add task
async function handleAddTask(e) {
    e.preventDefault();
    
    const taskDate = document.getElementById('taskDate').value;
    const taskDescription = document.getElementById('taskDescription').value.trim();
    
    if (!taskDate || !taskDescription) {
        showNotification('Please fill in all fields', 'error');
        return;
    }
    
    const newTask = {
        date: taskDate,
        description: taskDescription,
        completed: false,
        status: 'pending'
    };
    
    try {
        const response = await fetch(`${API_URL}/tasks`, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(newTask)
        });
        
        if (!response.ok) throw new Error('Failed to add task');
        
        showNotification('Task added successfully!', 'success');
        document.getElementById('taskForm').reset();
        initializeDateInputs();
        await loadTasks();
    } catch (error) {
        console.error('Error adding task:', error);
        showNotification('Failed to add task', 'error');
    }
}

// Toggle task completion
async function toggleTask(taskId) {
    const task = tasks.find(t => t._id === taskId);
    if (!task) return;
    
    task.completed = !task.completed;
    
    // Update status based on completion and date
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const taskDate = new Date(task.date);
    taskDate.setHours(0, 0, 0, 0);
    
    if (task.completed) {
        task.status = 'done';
    } else if (taskDate < today) {
        task.status = 'undone';
    } else {
        task.status = 'pending';
    }
    
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'PUT',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(task)
        });
        
        if (!response.ok) throw new Error('Failed to update task');
        
        await loadTasks();
        showNotification('Task updated!', 'success');
    } catch (error) {
        console.error('Error updating task:', error);
        showNotification('Failed to update task', 'error');
    }
}

// Delete task
async function deleteTask(taskId) {
    if (!confirm('Are you sure you want to delete this task?')) return;
    
    try {
        const response = await fetch(`${API_URL}/tasks/${taskId}`, {
            method: 'DELETE'
        });
        
        if (!response.ok) throw new Error('Failed to delete task');
        
        showNotification('Task deleted!', 'success');
        await loadTasks();
    } catch (error) {
        console.error('Error deleting task:', error);
        showNotification('Failed to delete task', 'error');
    }
}

// Render tasks
function renderTasks(filteredTasks = null) {
    const taskList = document.getElementById('taskList');
    const tasksToRender = filteredTasks || tasks;
    
    if (tasksToRender.length === 0) {
        taskList.innerHTML = `
            <div class="empty-state">
                <p>📝</p>
                <p>No tasks found. Add your first task above!</p>
            </div>
        `;
        return;
    }
    
    // Sort tasks by date (newest first)
    const sortedTasks = [...tasksToRender].sort((a, b) => 
        new Date(b.date) - new Date(a.date)
    );
    
    taskList.innerHTML = sortedTasks.map(task => {
        const statusClass = task.completed ? 'done' : 
                          task.status === 'undone' ? 'undone' : '';
        const completedClass = task.completed ? 'completed' : 
                              task.status === 'undone' ? 'incomplete' : '';
        
        return `
            <div class="task-item ${completedClass}">
                <div class="task-info">
                    <div class="task-description">${escapeHtml(task.description)}</div>
                    <div class="task-date">
                        📅 ${formatDate(task.date)}
                        ${task.status !== 'pending' ? 
                            `<span class="task-status ${statusClass}">${task.status.toUpperCase()}</span>` 
                            : ''}
                    </div>
                </div>
                <div class="task-actions">
                    <button class="btn-toggle" onclick="toggleTask('${task._id}')">
                        ${task.completed ? '↩️ Undo' : '✓ Done'}
                    </button>
                    <button class="btn-delete" onclick="deleteTask('${task._id}')">
                        🗑️ Delete
                    </button>
                </div>
            </div>
        `;
    }).join('');
}

// Filter tasks by date
function filterTasksByDate() {
    const filterDate = document.getElementById('filterDate').value;
    if (!filterDate) {
        renderTasks();
        return;
    }
    
    const filtered = tasks.filter(task => task.date === filterDate);
    renderTasks(filtered);
}

// Show all tasks
function showAllTasks() {
    document.getElementById('filterDate').value = '';
    renderTasks();
}

// Update statistics
function updateStatistics() {
    const total = tasks.length;
    const completed = tasks.filter(t => t.completed).length;
    const incomplete = tasks.filter(t => t.status === 'undone').length;
    const completionRate = total > 0 ? Math.round((completed / total) * 100) : 0;
    
    document.getElementById('totalTasks').textContent = total;
    document.getElementById('completedTasks').textContent = completed;
    document.getElementById('incompleteTasks').textContent = incomplete;
    document.getElementById('completionRate').textContent = `${completionRate}%`;
}

// Update charts
function updateCharts() {
    updateProgressChart();
    updateDailyChart();
}

// Update progress chart (pie chart)
function updateProgressChart() {
    const ctx = document.getElementById('progressChart');
    
    const completed = tasks.filter(t => t.completed).length;
    const incomplete = tasks.filter(t => t.status === 'undone').length;
    const pending = tasks.filter(t => !t.completed && t.status !== 'undone').length;
    
    if (progressChart) {
        progressChart.destroy();
    }
    
    progressChart = new Chart(ctx, {
        type: 'doughnut',
        data: {
            labels: ['Completed', 'Incomplete', 'Pending'],
            datasets: [{
                data: [completed, incomplete, pending],
                backgroundColor: [
                    '#10b981',
                    '#ef4444',
                    '#6366f1'
                ],
                borderWidth: 2,
                borderColor: '#ffffff'
            }]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Update daily chart (bar chart showing tasks per day)
function updateDailyChart() {
    const ctx = document.getElementById('dailyChart');
    
    // Group tasks by date
    const tasksByDate = {};
    tasks.forEach(task => {
        if (!tasksByDate[task.date]) {
            tasksByDate[task.date] = { completed: 0, incomplete: 0 };
        }
        if (task.completed) {
            tasksByDate[task.date].completed++;
        } else if (task.status === 'undone') {
            tasksByDate[task.date].incomplete++;
        }
    });
    
    // Sort dates and get last 7 days
    const dates = Object.keys(tasksByDate).sort().slice(-7);
    const completedData = dates.map(date => tasksByDate[date].completed);
    const incompleteData = dates.map(date => tasksByDate[date].incomplete);
    const labels = dates.map(date => formatDate(date));
    
    if (dailyChart) {
        dailyChart.destroy();
    }
    
    dailyChart = new Chart(ctx, {
        type: 'bar',
        data: {
            labels: labels,
            datasets: [
                {
                    label: 'Completed',
                    data: completedData,
                    backgroundColor: '#10b981',
                    borderRadius: 6
                },
                {
                    label: 'Incomplete',
                    data: incompleteData,
                    backgroundColor: '#ef4444',
                    borderRadius: 6
                }
            ]
        },
        options: {
            responsive: true,
            maintainAspectRatio: true,
            scales: {
                x: {
                    stacked: false,
                    grid: {
                        display: false
                    }
                },
                y: {
                    stacked: false,
                    beginAtZero: true,
                    ticks: {
                        stepSize: 1
                    }
                }
            },
            plugins: {
                legend: {
                    position: 'bottom',
                    labels: {
                        padding: 15,
                        font: {
                            size: 12
                        }
                    }
                }
            }
        }
    });
}

// Show notification
function showNotification(message, type = 'info') {
    const notification = document.getElementById('notification');
    notification.textContent = message;
    notification.className = `notification ${type}`;
    notification.classList.add('show');
    
    setTimeout(() => {
        notification.classList.remove('show');
    }, 3000);
}

// Format date for display
function formatDate(dateString) {
    const date = new Date(dateString + 'T00:00:00');
    const options = { month: 'short', day: 'numeric', year: 'numeric' };
    return date.toLocaleDateString('en-US', options);
}

// Escape HTML to prevent XSS
function escapeHtml(text) {
    const div = document.createElement('div');
    div.textContent = text;
    return div.innerHTML;
}
