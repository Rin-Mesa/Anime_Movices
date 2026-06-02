<template>
  <div class="settings-container">
    <v-container fluid class="py-12 px-md-12">
      <v-row>
        <!-- Left Sidebar -->
        <v-col cols="12" md="3">
          <v-card color="surface" elevation="0" class="rounded-lg border-grey mb-6">
            <v-list bg-color="transparent" class="p-2">
              <v-list-item class="rounded mb-1 cursor-pointer bg-pink-accent-3 text-white">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-cog-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Settings</v-list-item-title>
              </v-list-item>
              
              <v-list-item class="rounded mb-1 cursor-pointer text-grey-lighten-1 hover-bg-grey" to="/profile">
                <template v-slot:prepend>
                  <v-icon class="mr-4">mdi-account-outline</v-icon>
                </template>
                <v-list-item-title class="font-weight-medium">Profile</v-list-item-title>
              </v-list-item>
            </v-list>
          </v-card>
        </v-col>

        <!-- Main Content -->
        <v-col cols="12" md="9" class="pl-md-8">
          <h1 class="text-h4 font-weight-bold text-white mb-8">Account Settings</h1>

          <!-- Account Information -->
          <v-card color="surface" elevation="0" class="rounded-lg border-grey mb-6 pa-6">
            <div class="text-h6 font-weight-bold text-white mb-6">Account Information</div>
            
            <v-form @submit.prevent="updateProfile">
              <v-row>
                <v-col cols="12" md="6">
                  <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Username</label>
                  <v-text-field
                    v-model="settings.username"
                    variant="outlined"
                    bg-color="#1a1a1a"
                    placeholder="Your username"
                    hide-details
                    class="mb-4"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Email</label>
                  <v-text-field
                    v-model="settings.email"
                    variant="outlined"
                    bg-color="#1a1a1a"
                    placeholder="your@email.com"
                    type="email"
                    hide-details
                    class="mb-4"
                  />
                </v-col>
              </v-row>

              <v-btn color="primary" @click="updateProfile" :loading="loading" class="mt-4">
                Save Changes
              </v-btn>
            </v-form>
          </v-card>

          <!-- Password Change -->
          <v-card color="surface" elevation="0" class="rounded-lg border-grey mb-6 pa-6">
            <div class="text-h6 font-weight-bold text-white mb-6">Change Password</div>
            
            <v-form @submit.prevent="changePassword">
              <v-row>
                <v-col cols="12" md="6">
                  <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Current Password</label>
                  <v-text-field
                    v-model="passwordForm.currentPassword"
                    variant="outlined"
                    bg-color="#1a1a1a"
                    type="password"
                    placeholder="••••••••"
                    hide-details
                    class="mb-4"
                  />
                </v-col>
                <v-col cols="12" md="6"></v-col>
                <v-col cols="12" md="6">
                  <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">New Password</label>
                  <v-text-field
                    v-model="passwordForm.newPassword"
                    variant="outlined"
                    bg-color="#1a1a1a"
                    type="password"
                    placeholder="••••••••"
                    hide-details
                    class="mb-4"
                  />
                </v-col>
                <v-col cols="12" md="6">
                  <label class="text-caption font-weight-bold text-grey-lighten-2 mb-2 d-block">Confirm New Password</label>
                  <v-text-field
                    v-model="passwordForm.confirmPassword"
                    variant="outlined"
                    bg-color="#1a1a1a"
                    type="password"
                    placeholder="••••••••"
                    hide-details
                    class="mb-4"
                  />
                </v-col>
              </v-row>

              <v-btn color="primary" @click="changePassword" :loading="loading" class="mt-4">
                Update Password
              </v-btn>
            </v-form>
          </v-card>

          <!-- Preferences -->
          <v-card color="surface" elevation="0" class="rounded-lg border-grey mb-6 pa-6">
            <div class="text-h6 font-weight-bold text-white mb-6">Preferences</div>
            
            <v-row>
              <v-col cols="12">
                <v-switch
                  v-model="settings.emailNotifications"
                  color="primary"
                  label="Email Notifications"
                  hide-details
                  class="mb-4"
                />
                <p class="text-caption text-grey mb-4">Receive email updates about new movies and recommendations</p>
              </v-col>
              <v-col cols="12">
                <v-switch
                  v-model="settings.pushNotifications"
                  color="primary"
                  label="Push Notifications"
                  hide-details
                  class="mb-4"
                />
                <p class="text-caption text-grey mb-4">Receive push notifications for watchlist updates</p>
              </v-col>
              <v-col cols="12">
                <v-switch
                  v-model="settings.publicProfile"
                  color="primary"
                  label="Public Profile"
                  hide-details
                  class="mb-4"
                />
                <p class="text-caption text-grey mb-4">Allow other users to see your profile and reviews</p>
              </v-col>
            </v-row>

            <v-btn color="primary" @click="updatePreferences" :loading="loading" class="mt-4">
              Save Preferences
            </v-btn>
          </v-card>

          <!-- Danger Zone -->
          <v-card color="surface" elevation="0" class="rounded-lg border-grey pa-6" style="border-color: #ff4d4f !important;">
            <div class="text-h6 font-weight-bold text-white mb-2">Danger Zone</div>
            <p class="text-body-2 text-grey mb-6">Once you delete your account, there is no going back. Please be certain.</p>
            
            <v-btn color="#ff4d4f" variant="outlined" @click="showDeleteDialog = true">
              Delete Account
            </v-btn>
          </v-card>
        </v-col>
      </v-row>
    </v-container>

    <!-- Delete Account Dialog -->
    <v-dialog v-model="showDeleteDialog" max-width="500">
      <v-card color="surface" class="rounded-lg">
        <v-card-title class="text-h5 font-weight-bold pa-6">Delete Account</v-card-title>
        <v-card-text class="pa-6">
          <p class="text-body-1 mb-4">Are you sure you want to delete your account? This action cannot be undone.</p>
          <v-text-field
            v-model="deleteConfirmation"
            variant="outlined"
            bg-color="#1a1a1a"
            label='Type "DELETE" to confirm'
            hide-details
          />
        </v-card-text>
        <v-card-actions class="pa-6">
          <v-spacer />
          <v-btn color="grey" variant="text" @click="showDeleteDialog = false">Cancel</v-btn>
          <v-btn 
            color="#ff4d4f" 
            @click="deleteAccount" 
            :disabled="deleteConfirmation !== 'DELETE'"
            :loading="loading"
          >
            Delete Account
          </v-btn>
        </v-card-actions>
      </v-card>
    </v-dialog>
  </div>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import { useRouter } from 'vue-router'
import { useAuthStore } from '../store/auth'
import { useUserStore } from '../store/user'
import api from '../services/api'

const router = useRouter()
const authStore = useAuthStore()
const userStore = useUserStore()

const loading = ref(false)
const showDeleteDialog = ref(false)
const deleteConfirmation = ref('')

const settings = ref({
  username: '',
  email: '',
  emailNotifications: true,
  pushNotifications: true,
  publicProfile: false
})

const passwordForm = ref({
  currentPassword: '',
  newPassword: '',
  confirmPassword: ''
})

onMounted(async () => {
  await userStore.fetchProfile()
  if (userStore.profile) {
    settings.value.username = userStore.profile.username
    settings.value.email = userStore.profile.email
  }
})

const updateProfile = async () => {
  loading.value = true
  try {
    // This would call the backend to update profile
    console.log('Updating profile:', settings.value)
  } catch (err) {
    console.error('Failed to update profile:', err)
  } finally {
    loading.value = false
  }
}

const changePassword = async () => {
  if (passwordForm.value.newPassword !== passwordForm.value.confirmPassword) {
    alert('Passwords do not match')
    return
  }

  loading.value = true
  try {
    // This would call the backend to change password
    console.log('Changing password')
  } catch (err) {
    console.error('Failed to change password:', err)
  } finally {
    loading.value = false
  }
}

const updatePreferences = async () => {
  loading.value = true
  try {
    // This would call the backend to update preferences
    console.log('Updating preferences:', settings.value)
  } catch (err) {
    console.error('Failed to update preferences:', err)
  } finally {
    loading.value = false
  }
}

const deleteAccount = async () => {
  loading.value = true
  try {
    // This would call the backend to delete account
    console.log('Deleting account')
    authStore.logout()
    router.push('/')
  } catch (err) {
    console.error('Failed to delete account:', err)
  } finally {
    loading.value = false
    showDeleteDialog.value = false
    deleteConfirmation.value = ''
  }
}
</script>

<style scoped>
.settings-container {
  background-color: #0d0d0d;
  min-height: 100vh;
  color: #f5f5f5;
}

.border-grey {
  border: 1px solid #222 !important;
}

.hover-bg-grey:hover {
  background-color: rgba(255,255,255,0.03);
}

.bg-pink-accent-3 {
  background-color: #ff4d4f !important;
}

.cursor-pointer {
  cursor: pointer;
}
</style>
