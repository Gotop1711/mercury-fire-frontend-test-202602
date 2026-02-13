import { defineStore } from 'pinia'
import { ref } from 'vue'
import api from '@/api'
import type { Account, AccountFormDto } from '@/types'

export const useAccountStore = defineStore('account', () => {
  const accounts = ref<Account[]>([])
  const loading = ref(false)
  const error = ref<string | null>(null)

  async function fetchAccounts(params?: { name?: string; email?: string }) {
    loading.value = true
    error.value = null
    try {
      const response = await api.get<Account[]>('/accounts', { params })
      // Assuming the API returns the array directly. 
      // If it's wrapped (e.g. { data: [...] }), we need to adjust.
      // Based on typical NestJS/Express, it might be direct or wrapped.
      // I'll assume direct for now and check response later if needed.
      accounts.value = response.data
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch accounts'
      console.error(err)
    } finally {
      loading.value = false
    }
  }

  async function getAccount(id: string): Promise<Account | null> {
    loading.value = true
    try {
      const response = await api.get<Account>(`/account/${id}`)
      return response.data
    } catch (err: any) {
      error.value = err.message || 'Failed to fetch account'
      return null
    } finally {
      loading.value = false
    }
  }

  async function createAccount(data: AccountFormDto) {
    loading.value = true
    try {
      await api.post('/create-account', data)
      await fetchAccounts() // Refresh list
    } catch (err: any) {
      error.value = err.message || 'Failed to create account'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function updateAccount(id: string, data: AccountFormDto) {
    loading.value = true
    try {
      await api.patch(`/update-account/${id}`, data)
      await fetchAccounts() // Refresh list
    } catch (err: any) {
      error.value = err.message || 'Failed to update account'
      throw err
    } finally {
      loading.value = false
    }
  }

  async function deleteAccount(id: string) {
    loading.value = true
    try {
      await api.delete(`/delete-account/${id}`)
      await fetchAccounts() // Refresh list
    } catch (err: any) {
      error.value = err.message || 'Failed to delete account'
      throw err
    } finally {
      loading.value = false
    }
  }

  return {
    accounts,
    loading,
    error,
    fetchAccounts,
    getAccount,
    createAccount,
    updateAccount,
    deleteAccount
  }
})
