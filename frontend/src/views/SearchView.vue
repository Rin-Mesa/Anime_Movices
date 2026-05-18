<template>
  <div>
    <h1 class="text-h4 my-4">Search Movies</h1>
    <SearchBar @search="handleSearch" />
    <v-row class="mt-4">
      <v-col cols="12" md="3">
        <FilterPanel />
      </v-col>
      <v-col cols="12" md="9">
        <v-row>
          <!-- Search results would go here -->
          <v-col v-for="i in 3" :key="i" cols="12" sm="6" md="4">
             <v-skeleton-loader type="card"></v-skeleton-loader>
          </v-col>
        </v-row>
      </v-col>
    </v-row>
  </div>
</template>

<script setup>
import SearchBar from '../components/SearchBar.vue'
import FilterPanel from '../components/FilterPanel.vue'

const handleSearch = (query) => {
  console.log('Searching for:', query)
}
</script>
