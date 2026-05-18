<template>
  <div>
    <h1 class="text-h4 my-4">Movie Details</h1>
    <p v-if="loading">Loading...</p>
    <v-card v-if="movie">
      <v-img :src="movie.images?.jpg?.large_image_url" height="400" cover></v-img>
      <v-card-title>{{ movie.title }}</v-card-title>
      <v-card-text>
        <p>{{ movie.synopsis }}</p>
        <p><strong>Score:</strong> {{ movie.score }}</p>
      </v-card-text>
    </v-card>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRoute } from 'vue-router'
import api from '../services/api'

const route = useRoute()
const movie = ref(null)
const loading = ref(false)

onMounted(async () => {
  loading.value = true
  try {
    const res = await api.get(`/movies/${route.params.id}`)
    movie.value = res.data.data
  } catch (e) {
    console.error(e)
  } finally {
    loading.value = false
  }
})
</script>
