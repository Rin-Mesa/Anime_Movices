<template>
  <v-app>
    <NavBar v-if="!['login', 'register'].includes($route.name)" />
    <v-main style="background-color: #141414; min-height: 100vh; color: white;">
      <router-view />
    </v-main>
  </v-app>
</template>

<script setup>
import NavBar from './components/NavBar.vue'
</script>
