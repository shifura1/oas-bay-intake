import { defineStore } from 'pinia'

export const useUserStore = defineStore('user', {
  state: () => ({
    role: 'Technician'
  }),

  actions: {
    switchRole(newRole) {
      this.role = newRole
    }
  }
})