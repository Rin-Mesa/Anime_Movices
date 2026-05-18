<template>
  <div>
    <h1 class="text-h4 my-4">All Movies</h1>
    <div v-if="loading">Loading...</div>
    <div v-else-if="error">{{ error }}</div>
    <v-row v-else>
      <v-col v-for="movie in moviesList" :key="movie.mal_id" cols="12" sm="6" md="4" lg="3">
        <MovieCard :movie="movie" />
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import { onMounted } from 'vue'
import { storeToRefs } from 'pinia'
import { useMoviesStore } from '../store/movies'
import MovieCard from '../components/MovieCard.vue'

const moviesStore = useMoviesStore()
const { moviesList, loading, error } = storeToRefs(moviesStore)

onMounted(() => {
  if (moviesList.value.length === 0) {
    moviesStore.fetchMovies()
  }
})
</script>
