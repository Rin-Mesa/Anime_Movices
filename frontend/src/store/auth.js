import { defineStore } from 'pinia'
import api from '../services/api'

export const useAuthStore = defineStore('auth', {
    state: () => ({
        user: null,
        token: null,
        isAuthenticated: false,
        loading: false,
        error: null
    }),

    getters: {
        isLoggedIn: (state) => !!state.token,
        currentUser: (state) => state.user,
        hasRole: (state) => (role) => state.user?.role === role
    },

    actions: {
        async login(credentials) {
            this.loading = true
            this.error = null
            try {
                const response = await api.post('/auth/login', credentials)
                const { user, token } = response.data.data

                this.user = user
                this.token = token
                this.isAuthenticated = true

                // Store in localStorage
                localStorage.setItem('authToken', token)
                localStorage.setItem('user', JSON.stringify(user))

                return { success: true, user }
            } catch (err) {
                this.error = err.message || 'Login failed'
                this.isAuthenticated = false
                return { success: false, error: this.error }
            } finally {
                this.loading = false
            }
        },

        async register(formData) {
            this.loading = true
            this.error = null
            try {
                const response = await api.post('/auth/register', formData)
                const { user, token } = response.data.data

                this.user = user
                this.token = token
                this.isAuthenticated = true

                localStorage.setItem('authToken', token)
                localStorage.setItem('user', JSON.stringify(user))

                return { success: true, user }
            } catch (err) {
                this.error = err.message || 'Registration failed'
                return { success: false, error: this.error }
            } finally {
                this.loading = false
            }
        },

        logout() {
            this.user = null
            this.token = null
            this.isAuthenticated = false
            this.error = null

            localStorage.removeItem('authToken')
            localStorage.removeItem('user')
        },

        // Initialize from localStorage
        initializeAuth() {
            const token = localStorage.getItem('authToken')
            const user = localStorage.getItem('user')

            if (token && user) {
                this.token = token
                this.user = JSON.parse(user)
                this.isAuthenticated = true
            }
        },

        async updateProfile(profileData) {
            this.loading = true
            this.error = null
            try {
                const response = await api.put('/auth/profile', profileData)
                this.user = response.data.data

                localStorage.setItem('user', JSON.stringify(this.user))
                return { success: true, user: this.user }
            } catch (err) {
                this.error = err.message || 'Profile update failed'
                return { success: false, error: this.error }
            } finally {
                this.loading = false
            }
        }
    }
})
