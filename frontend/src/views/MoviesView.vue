<template>
  <div class="movies-view">
    <v-container fluid class="py-8 px-md-12">
      <!-- Header -->
      <div class="mb-8">
        <h1 class="text-h3 font-weight-black mb-2 text-pink-accent letter-spacing-1">All Movies</h1>
        <p class="text-body-1 text-grey-lighten-1">Browse our complete collection of anime movies</p>
      </div>

      <!-- Error Banner -->
      <v-alert v-if="moviesStore.error" type="error" variant="tonal" class="mb-6" closable
        @input="moviesStore.error = null">
        {{ moviesStore.error }}
      </v-alert>

      <!-- Filters -->
      <v-row dense class="mb-8">
        <v-col cols="12" sm="6" md="3">
          <v-text-field v-model="searchQuery" placeholder="Search movies..." prepend-inner-icon="mdi-magnify"
            variant="outlined" hide-details density="comfortable" @keyup.enter="handleSearch"
            aria-label="Search movies" />
        </v-col>
        <v-col cols="12" sm="6" md="2">
          <v-select v-model="selectedGenre" label="Genre" :items="genres" variant="outlined" hide-details
            density="comfortable" clearable aria-label="Filter by genre" />
        </v-col>
        <v-col cols="12" sm="6" md="2">
          <v-select v-model="selectedYear" label="Year" :items="years" variant="outlined" hide-details
            density="comfortable" clearable aria-label="Filter by year" />
        </v-col>
        <v-col cols="12" sm="6" md="2">
          <v-select v-model="selectedRating" label="Min Rating" :items="ratings" variant="outlined" hide-details
            density="comfortable" clearable aria-label="Filter by minimum rating" />
        </v-col>
        <v-col cols="12" sm="6" md="2">
          <v-select v-model="sortBy" label="Sort By" :items="sortOptions" variant="outlined" hide-details
            density="comfortable" aria-label="Sort movies by" />
        </v-col>
        <v-col cols="12" sm="6" md="1" class="d-flex align-center">
          <v-btn-group divided variant="outlined" aria-label="View mode toggle">
            <v-btn :color="viewMode === 'grid' ? 'primary' : 'default'" icon="mdi-grid" @click="viewMode = 'grid'"
              aria-label="Grid view" />
            <v-btn :color="viewMode === 'list' ? 'primary' : 'default'" icon="mdi-list" @click="viewMode = 'list'"
              aria-label="List view" />
          </v-btn-group>
        </v-col>
      </v-row>

      <!-- Loading State -->
      <div v-if="moviesStore.loading" class="loading-spinner" role="status" aria-live="polite">
        <v-progress-circular indeterminate color="primary" size="64" aria-label="Loading movies" />
      </div>

      <!-- Empty State -->
      <div v-else-if="moviesStore.moviesList.length === 0" class="text-center py-16" role="status">
        <v-icon size="64" color="grey" aria-hidden="true">mdi-filmstrip-box-multiple</v-icon>
        <p class="text-h6 mt-4">No movies found</p>
      </div>

      <!-- Movies Grid -->
      <v-row v-else-if="filteredMovies.length > 0" role="list" aria-label="Movies list">
        <v-col v-for="movie in filteredMovies" :key="movie.id" :cols="viewMode === 'grid' ? 12 : 12"
          :sm="viewMode === 'grid' ? 6 : 12" :md="viewMode === 'grid' ? 4 : 12" :lg="viewMode === 'grid' ? 3 : 12"
          :xl="viewMode === 'grid' ? 2 : 12" role="listitem">
          <movie-card :movie="movie" :list-view="viewMode === 'list'" />
        </v-col>
      </v-row>

      <!-- No Results -->
      <div v-else class="text-center py-16" role="status">
        <v-icon size="64" color="grey" aria-hidden="true">mdi-movie-search-outline</v-icon>
        <p class="text-h6 mt-4">No movies found matching your filters</p>
        <v-btn color="primary" class="mt-4" @click="clearFilters" aria-label="Clear all filters">Clear Filters</v-btn>
      </div>

      <!-- Pagination -->
      <div v-if="moviesStore.hasNextPage && filteredMovies.length > 0" class="d-flex justify-center mt-12 mb-8">
        <v-btn color="primary" @click="loadMore" :loading="moviesStore.loading" size="large"
          aria-label="Load more movies">
          Load More Movies
        </v-btn>
      </div>
    </v-container>
  </div>
</template>

<script setup>
import { ref, computed, onMounted, watch } from 'vue'
import { useMoviesStore } from '../store/movies'
import MovieCard from '../components/MovieCard.vue'

const moviesStore = useMoviesStore()

const searchQuery = ref('')
const selectedGenre = ref(null)
const selectedYear = ref(null)
const selectedRating = ref(null)
const sortBy = ref('Newest')
const viewMode = ref('grid')

const genres = ['Action', 'Adventure', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Mystery', 'Romance', 'Sci-Fi', 'Thriller']
const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i)
const ratings = [1, 2, 3, 4, 5, 6, 7, 8, 9]
const sortOptions = ['Newest', 'Oldest', 'Highest Rated', 'Lowest Rated', 'Alphabetical (A-Z)', 'Alphabetical (Z-A)']

const filteredMovies = computed(() => {
  let movies = [...moviesStore.moviesList]

  // Filter by search query
  if (searchQuery.value) {
    const query = searchQuery.value.toLowerCase()
    movies = movies.filter(movie =>
      movie.title?.toLowerCase().includes(query) ||
      movie.title_japanese?.toLowerCase().includes(query)
    )
  }

  // Filter by genre
  if (selectedGenre.value) {
    movies = movies.filter(movie => {
      const movieGenres = Array.isArray(movie.genres)
        ? movie.genres.map(g => typeof g === 'string' ? g : g.name)
        : []
      return movieGenres.includes(selectedGenre.value)
    })
  }

  // Filter by year
  if (selectedYear.value) {
    movies = movies.filter(movie => movie.year === selectedYear.value)
  }

  // Filter by rating
  if (selectedRating.value) {
    movies = movies.filter(movie => (movie.score || 0) >= selectedRating.value)
  }

  // Sort movies
  switch (sortBy.value) {
    case 'Newest':
      movies.sort((a, b) => (b.year || 0) - (a.year || 0))
      break
    case 'Oldest':
      movies.sort((a, b) => (a.year || 0) - (b.year || 0))
      break
    case 'Highest Rated':
      movies.sort((a, b) => (b.score || 0) - (a.score || 0))
      break
    case 'Lowest Rated':
      movies.sort((a, b) => (a.score || 0) - (b.score || 0))
      break
    case 'Alphabetical (A-Z)':
      movies.sort((a, b) => (a.title || '').localeCompare(b.title || ''))
      break
    case 'Alphabetical (Z-A)':
      movies.sort((a, b) => (b.title || '').localeCompare(a.title || ''))
      break
  }

  return movies
})

const handleSearch = async () => {
  if (searchQuery.value) {
    await moviesStore.searchMovies(searchQuery.value)
  } else {
    await moviesStore.fetchMovies()
  }
}

const clearFilters = () => {
  searchQuery.value = ''
  selectedGenre.value = null
  selectedYear.value = null
  selectedRating.value = null
  sortBy.value = 'Newest'
}

onMounted(async () => {
  if (moviesStore.moviesList.length === 0) {
    await moviesStore.fetchMovies()
  }
})

const loadMore = async () => {
  const nextPage = moviesStore.pagination.page + 1
  await moviesStore.fetchMovies(nextPage)
}
</script>

<style scoped>
.movies-view {
  background-color: #141414;
  min-height: 100vh;
}

.letter-spacing-1 {
  letter-spacing: 1px;
}
</style>
