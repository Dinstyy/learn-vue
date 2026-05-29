<template>
  <div class="task-stats">
    <p>Total: {{ taskStore.taskCount }} | 
       Pending: {{ taskStore.pendingTasks.length }} | 
       Completed: {{ taskStore.completedTasks.length }}</p>
  </div>
  
  <div class="task-list">
    <div v-if="taskStore.tasks.length === 0" class="empty-state">
      No tasks yet. Add your first task!
    </div>
    
    <div v-for="task in taskStore.tasks" :key="task.id" class="task-item">
      <div class="task-content">
        <h3 :class="{ completed: task.status === 'completed' }">
          {{ task.title }}
        </h3>
        <p v-if="task.description">{{ task.description }}</p>
      </div>
      
      <div class="task-actions">
        <button 
          @click="toggleStatus(task.id, task.status)"
          :class="task.status === 'pending' ? 'complete' : 'undo'"
        >
          {{ task.status === 'pending' ? '✓ Complete' : '↺ Undo' }}
        </button>
        <button @click="deleteTask(task.id)" class="delete">
          ✗ Delete
        </button>
      </div>
    </div>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const taskStore = useTaskStore()

const toggleStatus = async (id, status) => {
  await taskStore.toggleTaskStatus(id, status)
}

const deleteTask = async (id) => {
  if (confirm('Delete this task?')) {
    await taskStore.deleteTask(id)
  }
}

onMounted(() => {
  taskStore.fetchTasks()
})
</script>

<style scoped>
.task-stats {
  background: #f0f0f0;
  padding: 10px;
  border-radius: 4px;
  margin-bottom: 20px;
}

.task-list {
  display: flex;
  flex-direction: column;
  gap: 10px;
}

.task-item {
  background: white;
  padding: 15px;
  border-radius: 8px;
  display: flex;
  justify-content: space-between;
  align-items: center;
  box-shadow: 0 1px 3px rgba(0,0,0,0.1);
}

.task-content h3 {
  margin: 0 0 5px 0;
}

.task-content h3.completed {
  text-decoration: line-through;
  color: #888;
}

.task-content p {
  margin: 0;
  color: #666;
  font-size: 14px;
}

.task-actions {
  display: flex;
  gap: 10px;
}

button {
  padding: 5px 10px;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 12px;
}

button.complete {
  background: #42b983;
  color: white;
}

button.undo {
  background: #ffc107;
  color: #333;
}

button.delete {
  background: #dc3545;
  color: white;
}

.empty-state {
  text-align: center;
  padding: 40px;
  color: #888;
}
</style>