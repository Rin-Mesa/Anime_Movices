import { defineStore } from 'pinia'
import api from '../services/api'

export const useUserStore = defineStore('user', {
    state: () => ({
        profile: null,
        watchlist: [],
        reviews: [],
        favorites: [],
        loading: false,
        error: null,
        stats: {
            animeWatched: 0,
            totalHours: 0,
            averageScore: 0,
            reviewsCount: 0
        }
    }),

    getters: {
        userFullName: (state) => `${state.profile?.firstName} ${state.profile?.lastName}`,
        watchlistCount: (state) => state.watchlist.length,
        isInWatchlist: (state) => (movieId) =>
            state.watchlist.some((item) => item.id === movieId),
        isFavorite: (state) => (movieId) =>
            state.favorites.some((item) => item.id === movieId)
    },

    actions: {
        async fetchProfile() {
            this.loading = true
            this.error = null
            try {
                const response = await api.get('/auth/me')
                this.profile = response.data.data.user
                return { success: true }
            } catch (err) {
                this.error = err.message || 'Failed to fetch profile'
                return { success: false }
            } finally {
                this.loading = false
            }
        },

        async fetchWatchlist() {
            this.loading = true
            this.error = null
            try {
                const response = await api.get('/users/watchlist')
                this.watchlist = response.data.data.watchlist || []
                return { success: true }
            } catch (err) {
                this.error = err.message || 'Failed to fetch watchlist'
                return { success: false }
            } finally {
                this.loading = false
            }
        },

        async fetchReviews() {
            this.loading = true
            this.error = null
            try {
                const response = await api.get('/users/reviews')
                this.reviews = response.data.data || []
                return { success: true }
            } catch (err) {
                this.error = err.message || 'Failed to fetch reviews'
                return { success: false }
            } finally {
                this.loading = false
            }
        },

        async fetchFavorites() {
            this.loading = true
            this.error = null
            try {
                const response = await api.get('/users/favorites')
                this.favorites = response.data.data.favorites || []
                return { success: true }
            } catch (err) {
                this.error = err.message || 'Failed to fetch favorites'
                return { success: false }
            } finally {
                this.loading = false
            }
        },

        async addToWatchlist(movieId) {
            try {
                const response = await api.post('/users/watchlist', { movieId })
                this.watchlist = response.data.data.watchlist || []
                return { success: true }
            } catch (err) {
                this.error = err.message
                return { success: false }
            }
        },

        async removeFromWatchlist(movieId) {
            try {
                const response = await api.delete(`/users/watchlist/${movieId}`)
                this.watchlist = response.data.data.watchlist || []
                return { success: true }
            } catch (err) {
                this.error = err.message
                return { success: false }
            }
        },

        async addToFavorites(movieId) {
            try {
                const response = await api.post('/users/favorites', { movieId })
                this.favorites = response.data.data.favorites || []
                return { success: true }
            } catch (err) {
                this.error = err.message
                return { success: false }
            }
        },

        async removeFromFavorites(movieId) {
            try {
                const response = await api.delete(`/users/favorites/${movieId}`)
                this.favorites = response.data.data.favorites || []
                return { success: true }
            } catch (err) {
                this.error = err.message
                return { success: false }
            }
        },

        async fetchStats() {
            try {
                const response = await api.get('/users/stats')
                this.stats = response.data.data
                return { success: true }
            } catch (err) {
                this.error = err.message
                return { success: false }
            }
        }
    }
})
