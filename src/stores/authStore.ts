import { defineStore } from 'pinia'
import { ref, computed } from 'vue'
import axios from 'axios'
import type { AuthUser, LoginPayload } from '../interfaces/types'

const API_BASE_URL = 'https://dummyjson.com'

export const useAuthStore = defineStore('auth', () => {
  const user = ref<AuthUser | null>(null)
  const token = ref<string | null>(null)

  const isLoggedIn = computed(() => !!token.value)
  const displayName = computed(() => user.value ? `${user.value.firstName}` : 'Guest')

  async function login(payload: LoginPayload) {
    try {
      const response = await axios.post<AuthUser>(`${API_BASE_URL}/auth/login`, {
        username: payload.username,
        password: payload.password,
        expiresInMins: payload.expiresInMins || 60
      })
      
      const authUser = response.data
      user.value = authUser
      token.value = authUser.token
      
      localStorage.setItem('loom_user', JSON.stringify(authUser))
      localStorage.setItem('loom_token', authUser.token)
    } catch (error) {
      console.error('Login failed', error)
      throw error
    }
  }

  function logout() {
    user.value = null
    token.value = null
    localStorage.removeItem('loom_user')
    localStorage.removeItem('loom_token')
  }

  function rehydrate() {
    const savedUser = localStorage.getItem('loom_user')
    const savedToken = localStorage.getItem('loom_token')
    
    if (savedUser && savedToken) {
      user.value = JSON.parse(savedUser)
      token.value = savedToken
    }
  }

  return {
    user,
    token,
    isLoggedIn,
    displayName,
    login,
    logout,
    rehydrate
  }
})
