<template>
  <form @submit.prevent="handleSubmit" class="task-form">
    <input 
      v-model="title"
      type="text"
      placeholder="Task title..."
      required
    />
    <textarea 
      v-model="description"
      placeholder="Description (optional)"
    ></textarea>
    <button type="submit">Add Task</button>
  </form>
</template>

<script setup>
import { ref } from 'vue'
import { useTaskStore } from '../stores/taskStore'

const taskStore = useTaskStore()
const title = ref('')
const description = ref('')

const handleSubmit = async () => {
  const result = await taskStore.addTask({
    title: title.value,
    description: description.value
  })
  
  if (result.success) {
    title.value = ''
    description.value = ''
  }
}
</script>

<style scoped>
.task-form {
  background: white;
  padding: 20px;
  border-radius: 8px;
  box-shadow: 0 2px 4px rgba(0,0,0,0.1);
  margin-bottom: 20px;
}

input, textarea {
  width: 100%;
  padding: 10px;
  margin-bottom: 10px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

textarea {
  resize: vertical;
  min-height: 80px;
}

button {
  background: #42b983;
  color: white;
  border: none;
  padding: 10px 20px;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #359268;
}
</style>