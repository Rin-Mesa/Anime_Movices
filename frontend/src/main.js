import { createApp } from 'vue'
import { createPinia } from 'pinia'
import App from './App.vue'
import router from './router'
import vuetify from './vuetify'
import '@mdi/font/css/materialdesignicons.css'
import './style.css'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia)
app.use(router)
app.use(vuetify)

// Initialize auth store from localStorage
import { useAuthStore } from './store/auth'
const authStore = useAuthStore()
authStore.initializeAuth()

app.mount('#app')

