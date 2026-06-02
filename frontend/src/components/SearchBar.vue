<template>
  <div class="search-bar-container">
    <v-text-field v-model="query" placeholder="Search anime, movies, series..." prepend-inner-icon="mdi-magnify"
      append-inner-icon="mdi-close" variant="outlined" density="comfortable" hide-details rounded="lg"
      @keyup.enter="handleSearch" @click:append-inner="clearSearch" :loading="loading" class="search-input" />
  </div>
</template>

<script setup>
import { ref } from 'vue'

const query = ref('')
const loading = ref(false)
const emit = defineEmits(['search', 'clear'])

const handleSearch = async () => {
  if (!query.value.trim()) return
  loading.value = true
  try {
    emit('search', query.value)
  } finally {
    loading.value = false
  }
}

const clearSearch = () => {
  query.value = ''
  emit('clear')
}
</script>

<style scoped>
.search-bar-container {
  width: 100%;
}

.search-input {
  width: 100%;
}

:deep(.search-input .v-field) {
  background-color: rgba(255, 255, 255, 0.08);
  border-radius: 8px;
}

:deep(.search-input .v-field:hover) {
  background-color: rgba(255, 255, 255, 0.12);
}

:deep(.search-input .v-field--focused) {
  background-color: rgba(255, 255, 255, 0.12);
}

:deep(.search-input input) {
  color: white !important;
}

:deep(.search-input .v-icon) {
  color: rgba(255, 255, 255, 0.6) !important;
}
</style>
