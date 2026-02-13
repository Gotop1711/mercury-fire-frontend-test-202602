import { defineStore } from 'pinia'
import { ref } from 'vue'

export const useAuthStore = defineStore('auth', () => {
  const interviewerName = ref<string | null>(localStorage.getItem('interviewerName'))

  function login(name: string) {
    interviewerName.value = name
    localStorage.setItem('interviewerName', name)
  }

  function logout() {
    interviewerName.value = null
    localStorage.removeItem('interviewerName')
  }

  function isAuthenticated() {
    return !!interviewerName.value
  }

  return {
    interviewerName,
    login,
    logout,
    isAuthenticated
  }
})
