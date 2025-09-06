import { defineStore } from 'pinia'
import userApi from '../services/user'

export const useUserStore = defineStore('user', {
  state: () => ({
    users: [],
    loading: false,
    error: null,
  }),
  actions: {
    async fetchUsers() {
      this.loading = true
      this.error = null
      try {
        const response = await userApi.getUsers()
        this.users = response.data
      } catch (error) {
        this.error = error.message || 'Failed to fetch users.'
      } finally {
        this.loading = false
      }
    },
  },
})
