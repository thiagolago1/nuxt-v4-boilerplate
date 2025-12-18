import { defineStore } from 'pinia'

interface UserState {
  id: string | null
  name: string
  email: string
  isAuthenticated: boolean
  token: string | null
}

export const useUserStore = defineStore('user', {
  state: (): UserState => ({
    id: null,
    name: 'John Doe',
    email: 'john@example.com',
    isAuthenticated: false,
    token: null,
  }),

  getters: {
    fullName: (state) => state.name,
    isLoggedIn: (state) => state.isAuthenticated,
  },

  actions: {
    updateName(name: string) {
      this.name = name
    },

    updateEmail(email: string) {
      this.email = email
    },

    login(user: { id: string; name: string; email: string }) {
      this.id = user.id
      this.name = user.name
      this.email = user.email
      this.isAuthenticated = true
    },

    logout() {
      this.id = null
      this.name = ''
      this.email = ''
      this.isAuthenticated = false
      this.token = null
    },

    clearUser() {
      this.logout()
    },
  },

  // Enable persistence (requires @pinia-plugin-persistedstate)
  // persist: true,
})
