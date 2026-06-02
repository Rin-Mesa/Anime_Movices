import { defineStore } from 'pinia'
import api from '../services/api'

export const useSearchStore = defineStore('search', {
    state: () => ({
        query: '',
        results: [],
        loading: false,
        error: null,
        filters: {
            genre: null,
            year: null,
            rating: null
        }
    }),

    getters: {
        hasResults: (state) => state.results.length > 0,
        filteredResults: (state) => {
            let filtered = state.results

            if (state.filters.genre) {
                filtered = filtered.filter((item) =>
                    item.genres?.includes(state.filters.genre)
                )
            }

            if (state.filters.year) {
                filtered = filtered.filter(
                    (item) => item.year === state.filters.year
                )
            }

            if (state.filters.rating) {
                filtered = filtered.filter(
                    (item) => item.score >= state.filters.rating
                )
            }

            return filtered
        }
    },

    actions: {
        setQuery(query) {
            this.query = query
        },

        setFilter(filterName, value) {
            this.filters[filterName] = value
        },

        clearFilters() {
            this.filters = {
                genre: null,
                year: null,
                rating: null
            }
        },

        async searchMovies() {
            if (!this.query.trim()) {
                this.results = []
                return
            }

            this.loading = true
            this.error = null
            try {
                const response = await api.get('/movies/search', {
                    params: { q: this.query }
                })
                this.results = response.data.data || []
            } catch (err) {
                this.error = err.message || 'Search failed'
                this.results = []
            } finally {
                this.loading = false
            }
        },

        clearSearch() {
            this.query = ''
            this.results = []
            this.error = null
            this.clearFilters()
        }
    }
})
