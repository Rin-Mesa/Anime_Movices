<template>
  <v-text-field
    v-model="query"
    label="Search anime..."
    append-inner-icon="mdi-magnify"
    @click:append-inner="search"
    @keyup.enter="search"
  ></v-text-field>
</template>
<script setup>
import { ref } from 'vue'
const query = ref('')
const emit = defineEmits(['search'])

const search = () => {
  emit('search', query.value)
}
</script>
