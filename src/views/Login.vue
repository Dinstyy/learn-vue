<template>
  <div class="auth-container">
    <div class="auth-card">
      <h2>{{ isLogin ? 'Login' : 'Register' }}</h2>
      
      <form @submit.prevent="handleSubmit">
        <input 
          v-if="!isLogin"
          v-model="form.username"
          type="text"
          placeholder="Username"
          required
        />
        <input 
          v-model="form.email"
          type="email"
          placeholder="Email"
          required
        />
        <input 
          v-model="form.password"
          type="password"
          placeholder="Password"
          required
        />
        
        <button type="submit">
          {{ isLogin ? 'Login' : 'Register' }}
        </button>
      </form>
      
      <p @click="toggleMode" class="toggle">
        {{ isLogin ? "Don't have account? Register" : "Already have account? Login" }}
      </p>
      
      <p v-if="error" class="error">{{ error }}</p>
    </div>
  </div>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../stores/authStore'

const router = useRouter()
const authStore = useAuthStore()

const isLogin = ref(true)
const error = ref('')
const form = ref({
  username: '',
  email: '',
  password: ''
})

const handleSubmit = async () => {
  error.value = ''
  let result
  
  if (isLogin.value) {
    result = await authStore.login({
      email: form.value.email,
      password: form.value.password
    })
  } else {
    result = await authStore.register(form.value)
  }
  
  if (result.success) {
    router.push('/dashboard')
  } else {
    error.value = result.error
  }
}

const toggleMode = () => {
  isLogin.value = !isLogin.value
  error.value = ''
  form.value = { username: '', email: '', password: '' }
}
</script>

<style scoped>
.auth-container {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background: #f5f5f5;
}

.auth-card {
  background: white;
  padding: 40px;
  border-radius: 8px;
  box-shadow: 0 2px 10px rgba(0,0,0,0.1);
  width: 100%;
  max-width: 400px;
}

h2 {
  text-align: center;
  margin-bottom: 30px;
  color: #333;
}

input {
  width: 100%;
  padding: 10px;
  margin-bottom: 15px;
  border: 1px solid #ddd;
  border-radius: 4px;
  font-size: 14px;
}

button {
  width: 100%;
  padding: 10px;
  background: #42b983;
  color: white;
  border: none;
  border-radius: 4px;
  cursor: pointer;
  font-size: 16px;
}

button:hover {
  background: #359268;
}

.toggle {
  text-align: center;
  margin-top: 15px;
  color: #42b983;
  cursor: pointer;
}

.toggle:hover {
  text-decoration: underline;
}

.error {
  color: #dc3545;
  text-align: center;
  margin-top: 10px;
}
</style>