<template>
  <div class="auth-container d-flex" style="min-height: 100vh; background-color: #141414;">
    <!-- Left Side -->
    <div class="auth-left position-relative d-none d-md-flex flex-column justify-space-between pb-16"
      style="width: 55%; padding: 48px;">
      <div class="auth-bg position-absolute w-100 h-100" style="top:0; left:0; z-index:0;"></div>
      <div class="auth-overlay position-absolute w-100 h-100 bg-gradient-dark" style="top:0; left:0; z-index:1;"></div>

      <div class="position-relative z-index-2">
        <div class="text-h6 font-weight-black text-pink-accent letter-spacing-1 mb-4">ANIMEFLUX</div>
      </div>

      <div class="position-relative z-index-2 mb-16">
        <h1 class="text-h2 font-weight-bold text-white mb-4 line-height-1"
          style="max-width: 400px; letter-spacing: -1px;">Step into the<br />stream.</h1>
        <p class="text-body-1 text-grey-lighten-2 max-w-400 line-height-1-6">
          Join the ultimate destination for elite anime content. High-fidelity visuals, curated series, and a community
          of true enthusiasts.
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

        <h1 class="text-h3 font-weight-bold text-white mb-2 line-height-1">Create<br />Account</h1>
        <p class="text-body-2 text-grey-lighten-1 mb-10">Unlock the portal to your favorite series.</p>

        <v-form @submit.prevent="handleRegister" ref="form" class="w-100">
          <div class="mb-5">
            <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Username</label>
            <v-text-field v-model="formData.username" variant="outlined" bg-color="#1a1a1a"
              placeholder="Choose your handle" prepend-inner-icon="mdi-account-outline" hide-details class="auth-input"
              density="comfortable" :disabled="authStore.loading" required />
          </div>

          <div class="mb-5">
            <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Email Address</label>
            <v-text-field v-model="formData.email" type="email" variant="outlined" bg-color="#1a1a1a"
              placeholder="you@example.com" prepend-inner-icon="mdi-email-outline" hide-details class="auth-input"
              density="comfortable" :disabled="authStore.loading" required />
          </div>

          <div class="mb-5">
            <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Password</label>
            <v-text-field v-model="formData.password" type="password" variant="outlined" bg-color="#1a1a1a"
              placeholder="••••••••" prepend-inner-icon="mdi-lock-outline" hide-details class="auth-input"
              density="comfortable" :disabled="authStore.loading" required @input="updatePasswordStrength" />
            <!-- Password Strength Meter -->
            <div class="d-flex align-center mt-2" style="gap: 4px;">
              <div v-for="i in 3" :key="i" class="flex-grow-1 rounded" :class="[
                i <= passwordStrength
                  ? ['bg-red']
                  : ['bg-grey-darken-3']
              ]" style="height: 3px;" />
              <div class="text-right text-grey-lighten-1 ml-2" style="font-size: 10px; width: 50px;">
                {{ passwordStrengthText }}
              </div>
            </div>
          </div>

          <div class="mb-5">
            <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Confirm Password</label>
            <v-text-field v-model="formData.confirmPassword" type="password" variant="outlined" bg-color="#1a1a1a"
              placeholder="••••••••" prepend-inner-icon="mdi-lock-check-outline" hide-details class="auth-input"
              density="comfortable" :disabled="authStore.loading" required />
          </div>

          <v-checkbox v-model="formData.agreeToTerms" color="primary" hide-details
            class="mb-6 auth-checkbox align-start">
            <template #label>
              <span class="text-caption text-grey-lighten-1 font-weight-medium mt-1">
                I accept the <a href="#" class="text-pink-accent text-decoration-none">Terms of Service</a> and
                <a href="#" class="text-pink-accent text-decoration-none">Privacy Policy</a>.
              </span>
            </template>
          </v-checkbox>

          <v-btn block color="primary" height="56"
            class="rounded-lg text-none font-weight-bold text-h6 text-white mb-8 auth-btn" elevation="0" type="submit"
            :loading="authStore.loading" :disabled="authStore.loading || !formData.agreeToTerms">
            {{ authStore.loading ? 'Creating Account...' : 'Create Account' }}
          </v-btn>
        </v-form>

        <div class="text-center text-body-2 text-grey mb-8">
          Already have an account?
          <router-link to="/login"
            class="text-cyan-accent font-weight-bold text-decoration-none hover-pink">Login</router-link>
        </div>

        <div class="d-flex align-center mb-8">
          <v-divider class="border-opacity-25" color="grey" />
          <span class="text-caption text-grey mx-4 text-uppercase font-weight-bold letter-spacing-1"
            style="font-size: 10px !important;">OR SECURE CONNECT</span>
          <v-divider class="border-opacity-25" color="grey" />
        </div>

        <v-row dense class="mb-12">
          <v-col cols="6">
            <v-btn block height="48" color="#1a1a1a"
              class="rounded-lg border border-grey-darken-3 text-none font-weight-bold text-white" elevation="0">
              <v-icon size="18" class="mr-2" color="blue">mdi-google</v-icon> GOOGLE
            </v-btn>
          </v-col>
          <v-col cols="6">
            <v-btn block height="48" color="#1a1a1a"
              class="rounded-lg border border-grey-darken-3 text-none font-weight-bold text-white" elevation="0">
              <v-icon size="18" class="mr-2" color="#5865F2">mdi-facebook</v-icon> FACEBOOK
            </v-btn>
          </v-col>
        </v-row>

        <div class="text-center text-grey-darken-1 mt-8" style="font-size: 10px !important;">
          © 2024 ANIMEFLUX DATABASE. ALL RIGHTS RESERVED.
        </div>
      </div>
    </div>
  </div>
</template>

<script setup>
import { ref, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'

const router = useRouter()
const authStore = useAuthStore()
const form = ref(null)

const formData = ref({
  username: '',
  email: '',
  password: '',
  confirmPassword: '',
  agreeToTerms: false
})

const passwordStrength = ref(0)

const passwordStrengthText = computed(() => {
  switch (passwordStrength.value) {
    case 0:
      return 'Weak'
    case 1:
      return 'Fair'
    case 2:
      return 'Good'
    case 3:
      return 'Strong'
    default:
      return 'Weak'
  }
})

const updatePasswordStrength = () => {
  const password = formData.value.password
  let strength = 0

  if (password.length >= 8) strength++
  if (/[a-z]/.test(password) && /[A-Z]/.test(password)) strength++
  if (/\d/.test(password) && /[!@#$%^&*]/.test(password)) strength++

  passwordStrength.value = strength
}

const handleRegister = async () => {
  const { valid } = await form.value.validate()
  if (!valid) return

  if (formData.value.password !== formData.value.confirmPassword) {
    authStore.error = 'Passwords do not match'
    return
  }

  if (!formData.value.agreeToTerms) {
    authStore.error = 'You must agree to the terms and conditions'
    return
  }

  const result = await authStore.register({
    username: formData.value.username,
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
  background-image: url('https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=2000&auto=format&fit=crop');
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

:deep(.auth-input .v-icon) {
  color: #777;
}

:deep(.auth-checkbox .v-selection-control__input > .v-icon) {
  font-size: 20px;
}

:deep(.auth-checkbox .v-label) {
  opacity: 1;
}

.auth-btn {
  background: linear-gradient(135deg, #ff6b6b 0%, #ff4d4f 100%) !important;
  transition: transform 0.2s, box-shadow 0.2s;
}

.auth-btn:hover {
  transform: translateY(-2px);
  box-shadow: 0 8px 16px rgba(255, 77, 79, 0.3);
}
</style>
