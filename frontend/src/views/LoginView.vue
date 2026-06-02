<template>
  <div class="auth-container d-flex" style="min-height: 100vh; background-color: #141414;">
    <!-- Left Side -->
    <div class="auth-left position-relative d-none d-md-flex flex-column justify-space-between pb-16"
      style="width: 55%; padding: 48px;">
      <div class="auth-bg position-absolute w-100 h-100" style="top:0; left:0; z-index:0;"></div>
      <div class="auth-overlay position-absolute w-100 h-100 bg-gradient-dark" style="top:0; left:0; z-index:1;"></div>

      <div class="position-relative z-index-2">
        <div class="text-h6 font-weight-black text-pink-accent letter-spacing-1 mb-4">ANIMEFLUX</div>
        <p class="text-body-1 text-grey-lighten-2 max-w-400 line-height-1-6">
          Experience the next generation of cinematic storytelling.<br />
          Your portal to the elite anime universe awaits.
        </p>
      </div>
    </div>

    <!-- Right Side -->
    <div class="auth-right bg-grey-darken-4 d-flex flex-column align-center justify-center p-8 position-relative"
      style="width: 45%; flex-grow: 1;">
      <div class="w-100 max-w-400 z-index-2 position-relative">
        <!-- Error Banner -->
        <v-alert v-if="authStore.error" type="error" variant="tonal" class="mb-6" closable
          @input="authStore.error = null">
          {{ authStore.error }}
        </v-alert>

        <h1 class="text-h3 font-weight-bold text-white mb-2 line-height-1">Welcome<br />back</h1>
        <p class="text-body-2 text-grey-lighten-1 mb-10">Enter your credentials to access your library.</p>

        <v-form @submit.prevent="handleLogin" ref="form" class="w-100">
          <div class="mb-5">
            <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Email or Username</label>
            <v-text-field v-model="formData.email" variant="outlined" bg-color="#1a1a1a" placeholder="name@animeflux.db"
              hide-details class="auth-input" density="comfortable" :disabled="authStore.loading" required />
          </div>

          <div class="mb-5">
            <div class="d-flex justify-space-between align-center mb-2">
              <label class="text-caption font-weight-bold text-grey-lighten-2">Password</label>
              <router-link to="/forgot-password"
                class="text-caption font-weight-bold text-pink-accent text-decoration-none hover-pink">
                Forgot Password?
              </router-link>
            </div>
            <v-text-field v-model="formData.password" variant="outlined" bg-color="#1a1a1a" placeholder="••••••••"
              type="password" hide-details class="auth-input" density="comfortable" :disabled="authStore.loading"
              required />
          </div>

          <v-checkbox v-model="formData.remember" color="primary" hide-details class="mb-6 auth-checkbox">
            <template #label>
              <span class="text-caption text-grey-lighten-1 font-weight-medium">Remember me for 30 days</span>
            </template>
          </v-checkbox>

          <v-btn block color="primary" height="56"
            class="rounded-lg text-none font-weight-bold text-h6 text-white mb-8 auth-btn" elevation="0" type="submit"
            :loading="authStore.loading" :disabled="authStore.loading">
            {{ authStore.loading ? 'Logging in...' : 'Login to Flux' }}
          </v-btn>
        </v-form>

        <div class="d-flex align-center mb-8">
          <v-divider class="border-opacity-25" color="grey" />
          <span class="text-caption text-grey mx-4 text-uppercase font-weight-bold letter-spacing-1"
            style="font-size: 10px !important;">OR CONTINUE WITH</span>
          <v-divider class="border-opacity-25" color="grey" />
        </div>

        <v-row dense class="mb-12">
          <v-col cols="6">
            <v-btn block height="48" color="#1a1a1a"
              class="rounded-lg border border-grey-darken-3 text-none font-weight-bold text-white" elevation="0">
              <v-icon size="18" class="mr-2" color="blue">mdi-google</v-icon> Google
            </v-btn>
          </v-col>
          <v-col cols="6">
            <v-btn block height="48" color="#1a1a1a"
              class="rounded-lg border border-grey-darken-3 text-none font-weight-bold text-white" elevation="0">
              <v-icon size="18" class="mr-2" color="#5865F2">mdi-facebook</v-icon> Facebook
            </v-btn>
          </v-col>
        </v-row>

        <div class="text-center text-body-2 text-grey">
          Don't have an account?
          <router-link to="/register" class="text-pink-accent font-weight-bold text-decoration-none hover-pink">Sign up
            free</router-link>
        </div>
      </div>

      <div class="position-absolute font-weight-black text-grey-darken-3 opacity-20"
        style="bottom: 20px; right: 20px; z-index: 0; font-size: 120px; line-height: 0.8; letter-spacing: -5px;">AF
      </div>
    </div>
  </div>

  <!-- Footer overlay on bottom -->
  <v-footer color="transparent" class="py-6 px-12 d-none d-md-flex justify-space-between align-center"
    style="position: absolute; bottom: 0; width: 100%; z-index: 10; border-top: 1px solid rgba(255,255,255,0.05); background: rgba(20,20,20,0.5); backdrop-filter: blur(10px);">
    <div class="font-weight-black text-body-1 letter-spacing-1 text-pink-accent">ANIMEFLUX</div>
    <div class="d-flex text-caption text-grey" style="gap: 24px;">
      <a href="#" class="text-grey text-decoration-none hover-white">Privacy Policy</a>
      <a href="#" class="text-grey text-decoration-none hover-white">Terms of Service</a>
      <a href="#" class="text-grey text-decoration-none hover-white">API Docs</a>
      <a href="#" class="text-grey text-decoration-none hover-white">Contact Us</a>
      <a href="#" class="text-grey text-decoration-none hover-white">Careers</a>
    </div>
    <div class="text-caption text-grey-darken-1" style="font-size: 10px !important;">© 2024 ANIMEFLUX DATABASE. ALL
      RIGHTS
      RESERVED.</div>
  </v-footer>
</template>

<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()
const form = ref(null)

const formData = ref({
  email: '',
  password: '',
  remember: false
})

const handleLogin = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  const result = await authStore.login({
    email: formData.value.email,
    password: formData.value.password
  })

  if (result.success) {
    router.push('/')
  }
}
</script>

<style scoped>
.auth-bg {
  background-image: url('https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=2000&auto=format&fit=crop');
  background-size: cover;
  background-position: center;
}

:deep(.auth-input .v-field__outline) {
  --v-field-border-color: #333;
  --v-field-border-width: 1px;
}

:deep(.auth-input .v-field--focused .v-field__outline) {
  --v-field-border-color: #ff1a4a;
}

:deep(.auth-input input) {
  color: white !important;
}

:deep(.auth-checkbox .v-selection-control__input > .v-icon) {
  font-size: 20px;
}

:deep(.auth-checkbox .v-label) {
  opacity: 1;
}

.auth-btn {
  background: linear-gradient(135deg, #ff4d4f 0%, #ff1a4a 100%) !important;
  transition: transform 0.2s, box-shadow 0.2s;
}

.auth-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(255, 26, 74, 0.3);
}
</style>
