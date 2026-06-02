<template>
  <div class="search-view">
    <v-container fluid class="py-8">
      <!-- Error Banner -->
      <v-alert v-if="searchStore.error" type="error" variant="tonal" class="mb-6" closable
        @input="searchStore.error = null">
        {{ searchStore.error }}
      </v-alert>

      <!-- Search Bar -->
      <div class="mb-8">
        <v-text-field v-model="searchStore.query" placeholder="Search anime, movies, series..."
          prepend-inner-icon="mdi-magnify" variant="outlined" hide-details @keyup.enter="handleSearch"
          :disabled="searchStore.loading" />
      </div>

      <!-- Filters -->
      <v-row class="mb-8" dense>
        <v-col cols="12" sm="4" md="2">
          <v-select v-model="searchStore.filters.genre" :items="genres" label="Genre" variant="outlined" hide-details
            density="comfortable" />
        </v-col>
        <v-col cols="12" sm="4" md="2">
          <v-select v-model="searchStore.filters.year" :items="years" label="Year" variant="outlined" hide-details
            density="comfortable" />
        </v-col>
        <v-col cols="12" sm="4" md="2">
          <v-select v-model="searchStore.filters.rating" :items="ratings" label="Min Rating" variant="outlined"
            hide-details density="comfortable" />
        </v-col>
        <v-col cols="12" md="6" class="d-flex" style="gap: 8px;">
          <v-btn color="primary" @click="handleSearch" :loading="searchStore.loading">
            <v-icon left>mdi-magnify</v-icon> Search
          </v-btn>
          <v-btn variant="outlined" @click="searchStore.clearSearch">Clear</v-btn>
        </v-col>
      </v-row>

      <!-- Results -->
      <div v-if="searchStore.loading" class="loading-spinner">
        <v-progress-circular indeterminate color="primary" />
      </div>

      <div v-else-if="!searchStore.hasResults" class="text-center py-16">
        <v-icon size="64" color="grey">mdi-search-web</v-icon>
        <p class="text-body-1 text-grey mt-4">{{ searchStore.query ? 'No results found' : 'Start searching for movies'
          }}</p>
      </div>

      <v-row v-else>
        <v-col v-for="movie in searchStore.filteredResults" :key="movie.id" cols="12" sm="6" md="4" lg="3">
          <movie-card :movie="movie" />
        </v-col>
      </v-row>
    </v-container>
  </div>
</template>

<script setup>
import { ref, onMounted, watch } from 'vue'
import { useRoute } from 'vue-router'
import { useSearchStore } from '../store/search'
import MovieCard from '../components/MovieCard.vue'

const route = useRoute()
const searchStore = useSearchStore()

const genres = ['Action', 'Comedy', 'Drama', 'Fantasy', 'Horror', 'Romance', 'Sci-Fi']
const years = Array.from({ length: 30 }, (_, i) => new Date().getFullYear() - i)
const ratings = [1, 2, 3, 4, 5]

const handleSearch = async () => {
  await searchStore.searchMovies()
}

const performSearchFromQuery = async () => {
  if (route.query.q) {
    searchStore.query = route.query.q
    await searchStore.searchMovies()
  }
}

onMounted(() => {
  performSearchFromQuery()
})

watch(() => route.query.q, () => {
  performSearchFromQuery()
})
</script>

<style scoped>
.search-view {
  background-color: #141414;
  min-height: 100vh;
  padding: 24px 0;
}
</style>
