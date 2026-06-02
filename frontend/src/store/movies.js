import { defineStore } from 'pinia'
import api from '../services/api'

export const useMoviesStore = defineStore('movies', {
  state: () => ({
    moviesList: [],
    trending: [],
    upcoming: [],
    series: [],
    currentMovie: null,
    loading: false,
    error: null,
    pagination: {
      page: 1,
      limit: 10,
      total: 0
    }
  }),

  getters: {
    totalMovies: (state) => state.moviesList.length,
    totalPages: (state) => Math.ceil(state.pagination.total / state.pagination.limit),
    hasNextPage: (state) => state.pagination.page < Math.ceil(state.pagination.total / state.pagination.limit),
    movieById: (state) => (id) => state.moviesList.find((m) => m.id === id),
    trendingMovies: (state) => state.trending.slice(0, 5),
    upcomingMovies: (state) => state.upcoming.slice(0, 5)
  },

  actions: {
    async fetchMovies(page = 1, limit = 10) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/movies', {
          params: { page, limit }
        })
        this.moviesList = response.data.data || []
        this.pagination = response.data.pagination || { page, limit, total: this.moviesList.length }
        return { success: true }
      } catch (err) {
        this.error = err.message || 'Failed to fetch movies'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async fetchTrending() {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/movies/trending')
        this.trending = response.data.data || []
        return { success: true }
      } catch (err) {
        this.error = err.message || 'Failed to fetch trending'
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    async fetchUpcoming() {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/movies/upcoming')
        this.upcoming = response.data.data || []
        return { success: true }
      } catch (err) {
        this.error = err.message || 'Failed to fetch upcoming'
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    async fetchSeries() {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/movies/series')
        this.series = response.data.data || []
        return { success: true }
      } catch (err) {
        this.error = err.message || 'Failed to fetch series'
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    async fetchMovieById(id) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get(`/movies/${id}`)
        this.currentMovie = response.data.data
        return { success: true, data: this.currentMovie }
      } catch (err) {
        this.error = err.message || 'Failed to fetch movie'
        return { success: false, error: this.error }
      } finally {
        this.loading = false
      }
    },

    async searchMovies(query) {
      this.loading = true
      this.error = null
      try {
        const response = await api.get('/movies/search', {
          params: { q: query }
        })
        this.moviesList = response.data.data || []
        return { success: true, data: this.moviesList }
      } catch (err) {
        this.error = err.message || 'Search failed'
        return { success: false }
      } finally {
        this.loading = false
      }
    },

    clearCurrentMovie() {
      this.currentMovie = null
      this.error = null
    }
  }
})

