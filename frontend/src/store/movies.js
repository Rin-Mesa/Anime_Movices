import { defineStore } from 'pinia'
import api from '../services/api'

export const useMoviesStore = defineStore('movies', {
  state: () => ({
    moviesList: [],
    loading: false,
    error: null
  }),
  actions: {
    async fetchMovies() {
      this.loading = true
      try {
        const response = await api.get('/movies')
        this.moviesList = response.data.data
      } catch (err) {
        this.error = err.message
      } finally {
        this.loading = false
      }
    }
  }
})
