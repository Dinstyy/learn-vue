<template>
  <div class="dashboard">
    <div class="header">
      <h1>Task Manager</h1>
      <div class="user-info">
        Welcome, {{ authStore.user?.username }}
        <button @click="logout" class="logout">Logout</button>
      </div>
    </div>
    
    <TaskForm />
    <TaskList />
  </div>
</template>

<script setup>
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'
import TaskForm from '../components/TaskForm.vue'
import TaskList from '../components/TaskList.vue'

const authStore = useAuthStore()
const router = useRouter()

const logout = () => {
  authStore.logout()
  router.push('/login')
}
</script>

<style scoped>
.dashboard {
  max-width: 800px;
  margin: 0 auto;
  padding: 20px;
}

.header {
  display: flex;
  justify-content: space-between;
  align-items: center;
  margin-bottom: 30px;
  padding-bottom: 20px;
  border-bottom: 2px solid #eee;
}

.user-info {
  display: flex;
  align-items: center;
  gap: 15px;
}

.logout {
  background: #dc3545;
  color: white;
  border: none;
  padding: 5px 10px;
  border-radius: 4px;
  cursor: pointer;
}
</style>