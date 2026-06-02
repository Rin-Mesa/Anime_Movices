<template>
  <v-card color="surface" variant="outlined" class="rounded-lg">
    <v-card-title class="text-h6 font-weight-bold d-flex align-center justify-space-between pa-4">
      Filters
      <v-btn icon size="small" variant="text" @click="resetFilters">
        <v-icon size="18">mdi-refresh</v-icon>
      </v-btn>
    </v-card-title>

    <v-divider />

    <v-card-text class="pa-4">
      <!-- Genre Filter -->
      <div class="mb-6">
        <label class="text-caption font-weight-bold text-grey mb-2 d-block">Genre</label>
        <v-select v-model="filters.genre" :items="genres" label="Select genre" variant="outlined" density="compact"
          hide-details @update:model-value="emitFilters" />
      </div>

      <!-- Year Filter -->
      <div class="mb-6">
        <label class="text-caption font-weight-bold text-grey mb-2 d-block">Year</label>
        <v-select v-model="filters.year" :items="years" label="Select year" variant="outlined" density="compact"
          hide-details @update:model-value="emitFilters" />
      </div>

      <!-- Rating Filter -->
      <div class="mb-6">
        <label class="text-caption font-weight-bold text-grey mb-2 d-block">Minimum Rating</label>
        <v-slider v-model="filters.rating" :min="1" :max="10" :step="0.5" label="Rating"
          @update:model-value="emitFilters" />
        <div class="text-caption text-grey mt-2">{{ filters.rating }}/10</div>
      </div>

      <!-- Status Filter -->
      <div class="mb-6">
        <label class="text-caption font-weight-bold text-grey mb-2 d-block">Status</label>
        <v-select v-model="filters.status" :items="['All', 'Airing', 'Completed', 'Upcoming']" label="Select status"
          variant="outlined" density="compact" hide-details @update:model-value="emitFilters" />
      </div>

      <!-- Type Filter -->
      <div>
        <label class="text-caption font-weight-bold text-grey mb-2 d-block">Type</label>
        <v-select v-model="filters.type" :items="['All', 'Movie', 'TV', 'Special', 'OVA']" label="Select type"
          variant="outlined" density="compact" hide-details @update:model-value="emitFilters" />
      </div>
    </v-card-text>
  </v-card>
</template>

<script setup>
import { ref } from 'vue'

const emit = defineEmits(['filter-change'])

const filters = ref({
  genre: null,
  year: null,
  rating: 1,
  status: 'All',
  type: 'All'
})

const genres = [
  'Action',
  'Adventure',
  'Comedy',
  'Drama',
  'Fantasy',
  'Horror',
  'Romance',
  'Sci-Fi',
  'Thriller',
  'Slice of Life'
]

const years = Array.from(
  { length: 30 },
  (_, i) => new Date().getFullYear() - i
)

const emitFilters = () => {
  emit('filter-change', filters.value)
}

const resetFilters = () => {
  filters.value = {
    genre: null,
    year: null,
    rating: 1,
    status: 'All',
    type: 'All'
  }
  emitFilters()
}
</script>

<style scoped>
:deep(.v-slider__track) {
  background-color: #ff1a4a;
}

:deep(.v-slider__thumb) {
  background-color: #ff1a4a;
}
</style>
