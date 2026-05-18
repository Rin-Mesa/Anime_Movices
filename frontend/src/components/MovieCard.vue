<template>
  <v-card class="mx-auto" max-width="400">
    <v-img :src="movie.images?.jpg?.image_url" height="200px" cover></v-img>
    <v-card-title>{{ movie.title }}</v-card-title>
    <v-card-text>
      Score: {{ movie.score }}
    </v-card-text>
    <v-card-actions>
      <v-btn color="orange" text :to="`/movie/${movie.mal_id}`">Details</v-btn>
    </v-card-actions>
  </v-card>
</template>
<script setup>
defineProps({
  movie: Object
})
</script>
