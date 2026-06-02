<template>
  <v-app-bar color="#1b1a20" elevation="0" height="70" class="px-md-4 border-b">
    <!-- Left: Hamburger & Logo -->
    <div class="d-flex align-center">
      <v-btn icon variant="text" class="text-white mr-2" @click="drawer = !drawer">
        <v-icon size="28">mdi-menu</v-icon>
      </v-btn>
      <v-toolbar-title class="font-weight-black text-h5 logo-text" style="cursor: pointer;" @click="$router.push('/')">
        <span class="text-white">ANIME</span><span class="text-pink-accent">FLUX</span>
      </v-toolbar-title>
    </div>

    <!-- Search Bar -->
    <div class="d-none d-md-flex align-center mx-6" style="width: 340px;">
      <v-text-field density="compact" variant="solo" bg-color="white" placeholder="Search anime..."
        prepend-inner-icon="mdi-magnify" hide-details rounded="pill" class="search-input text-black" elevation="0"
        v-model="navSearchQuery" @keyup.enter="triggerNavSearch" />
    </div>

    <v-spacer />

    <!-- Main Links -->
    <div class="d-none d-lg-flex align-center mr-6" style="gap: 8px;">
      <v-btn variant="text" class="nav-link font-weight-bold text-capitalize px-3" to="/">
        Movies
      </v-btn>
      <v-btn variant="text" class="nav-link font-weight-bold text-capitalize px-3" to="/series">
        Series
      </v-btn>
      <v-btn variant="text" class="nav-link font-weight-bold text-capitalize px-3" to="/studios">
        Studios
      </v-btn>
      <v-btn variant="text" class="nav-link font-weight-bold text-capitalize px-3" to="/upcoming">
        Upcoming
      </v-btn>
    </div>

    <!-- Profile Icons -->
    <div class="d-none d-md-flex align-center">
      <v-btn icon variant="text" class="icon-btn ml-1">
        <v-icon size="22">mdi-bell-outline</v-icon>
      </v-btn>

      <!-- Auth Menu -->
      <template v-if="authStore.isAuthenticated">
        <v-menu>
          <template #activator="{ props }">
            <v-btn icon variant="text" class="icon-btn ml-1 profile-btn" v-bind="props">
              <v-avatar size="32" color="primary">
                <span class="font-weight-bold text-white">{{ authStore.currentUser?.username?.charAt(0).toUpperCase()
                  }}</span>
              </v-avatar>
            </v-btn>
          </template>

          <v-menu-list color="surface" class="rounded-lg">
            <v-list-item disabled>
              <template #prepend>
                <v-avatar color="primary" size="32">
                  <span class="font-weight-bold text-white">{{ authStore.currentUser?.username?.charAt(0).toUpperCase()
                    }}</span>
                </v-avatar>
              </template>
              <v-list-item-title>{{ authStore.currentUser?.username }}</v-list-item-title>
              <v-list-item-subtitle>{{ authStore.currentUser?.email }}</v-list-item-subtitle>
            </v-list-item>

            <v-divider class="my-2" />

            <v-list-item to="/profile">
              <template #prepend>
                <v-icon>mdi-account-outline</v-icon>
              </template>
              <v-list-item-title>Profile</v-list-item-title>
            </v-list-item>

            <v-list-item @click="toggleTheme">
              <template #prepend>
                <v-icon>mdi-palette-outline</v-icon>
              </template>
              <v-list-item-title>Theme</v-list-item-title>
            </v-list-item>

            <v-list-item>
              <template #prepend>
                <v-icon>mdi-cog-outline</v-icon>
              </template>
              <v-list-item-title>Settings</v-list-item-title>
            </v-list-item>

            <v-divider class="my-2" />

            <v-list-item @click="handleLogout">
              <template #prepend>
                <v-icon color="error">mdi-logout</v-icon>
              </template>
              <v-list-item-title class="text-error">Logout</v-list-item-title>
            </v-list-item>
          </v-menu-list>
        </v-menu>
      </template>

      <!-- Not Authenticated -->
      <template v-else>
        <v-btn variant="text" class="text-grey mr-2" to="/login">
          <v-icon left size="18">mdi-login</v-icon> Login
        </v-btn>
        <v-btn color="primary" height="36" class="px-4 font-weight-bold" to="/register">
          Sign Up
        </v-btn>
      </template>
    </div>
  </v-app-bar>

  <!-- Sidebar Navigation Drawer -->
  <v-navigation-drawer v-model="drawer" temporary color="#1b1a20" theme="dark">
    <v-list density="comfortable" nav class="py-4">
      <v-list-item class="px-4 py-2 mb-4">
        <v-list-item-title class="font-weight-black text-h5 letter-spacing-1 logo-text">
          <span class="text-white">ANIME</span><span class="text-pink-accent">FLUX</span>
        </v-list-item-title>
      </v-list-item>
      
      <v-list-item to="/" prepend-icon="mdi-home" title="Home" class="mb-1" @click="drawer = false"></v-list-item>
      <v-list-item to="/movies" prepend-icon="mdi-movie" title="Movies" class="mb-1" @click="drawer = false"></v-list-item>
      <v-list-item to="/series" prepend-icon="mdi-television-classic" title="Series" class="mb-1" @click="drawer = false"></v-list-item>
      <v-list-item to="/studios" prepend-icon="mdi-domain" title="Studios" class="mb-1" @click="drawer = false"></v-list-item>
      <v-list-item to="/upcoming" prepend-icon="mdi-calendar-blank" title="Upcoming" class="mb-1" @click="drawer = false"></v-list-item>
      
      <v-divider class="my-4 border-b"></v-divider>
      
      <template v-if="authStore.isAuthenticated">
        <v-list-item to="/profile" prepend-icon="mdi-account" :title="authStore.currentUser?.username" @click="drawer = false" class="profile-btn mb-1"></v-list-item>
        <v-list-item @click="handleLogout" prepend-icon="mdi-logout" title="Logout" class="text-error"></v-list-item>
      </template>
      <template v-else>
        <v-list-item to="/login" prepend-icon="mdi-login" title="Login" @click="drawer = false" class="mb-1"></v-list-item>
        <v-list-item to="/register" prepend-icon="mdi-account-plus" title="Sign Up" @click="drawer = false" class="text-pink-accent"></v-list-item>
      </template>
    </v-list>
  </v-navigation-drawer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()

const drawer = ref(false)
const navSearchQuery = ref('')

const handleLogout = () => {
  authStore.logout()
  router.push('/login')
  drawer.value = false
}

const triggerNavSearch = () => {
  if (navSearchQuery.value.trim()) {
    router.push({ path: '/search', query: { q: navSearchQuery.value.trim() } })
    navSearchQuery.value = ''
  }
}

const toggleTheme = () => {
  // Theme toggle can be implemented later
  console.log('Theme toggle clicked')
}
</script>

<style scoped>
.nav-link {
  color: #a0a0a0;
  font-size: 14px;
  transition: all 0.2s ease;
}

.nav-link:hover,
.nav-link.v-btn--active {
  color: #ff1a4a !important;
  background-color: transparent !important;
}

.logo-text {
  letter-spacing: -0.5px;
  font-family: 'Inter', sans-serif;
}

.text-pink-accent {
  color: #ff1a4a !important;
}

.icon-btn {
  color: #a0a0a0;
  width: 36px !important;
  height: 36px !important;
  transition: color 0.2s ease;
}

.icon-btn:hover {
  color: white !important;
}

.profile-btn {
  background-color: rgba(255, 26, 74, 0.1) !important;
}

.border-b {
  border-bottom: 1px solid rgba(255, 255, 255, 0.05) !important;
}

:deep(.search-input .v-field) {
  padding-right: 4px !important;
  box-shadow: none !important;
}

:deep(.search-input input) {
  color: black !important;
  font-weight: 500;
  font-size: 14px;
}

:deep(.search-input input::placeholder) {
  color: #888 !important;
  opacity: 1;
}

:deep(.search-input .v-icon) {
  color: #555 !important;
}
</style>
