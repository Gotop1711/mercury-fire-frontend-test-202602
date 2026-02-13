import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const interviewName = ref<string | null>(localStorage.getItem('interviewName'))

  function login(name: string) {
    interviewName.value = name
    localStorage.setItem('interviewName', name)
  }

  function logout() {
    interviewName.value = null
    localStorage.removeItem('interviewName')
  }

  function isAuthenticated() {
    return !!interviewName.value
  }

  return {
    interviewName,
    login,
    logout,
    isAuthenticated
  }
})
