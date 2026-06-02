<template>
  <div class="upcoming-container">
    <!-- Hero Section -->
    <section class="hero-section position-relative border-b-dark">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <v-container fluid class="h-100 d-flex align-center position-relative z-index-1 py-16 px-md-12">
        <v-row align="center">
          <v-col cols="12" md="6">
            <h1 class="text-h2 font-weight-black mb-4 text-uppercase letter-spacing-2 text-pink-accent">
              RELEASE<br>CALENDAR
            </h1>
            <p class="text-body-1 mb-8 text-grey-lighten-2 line-height-1-8 pr-md-10">
              The definitive gateway to global anime premieres. Track exclusive theatrical events, worldwide streaming debuts, and upcoming OVA specials from the world's leading animation houses.
            </p>
            <div class="d-flex" style="gap: 16px;">
              <v-btn color="#ff1a4a" height="48" class="px-8 rounded-sm text-capitalize font-weight-bold text-white" elevation="0">
                Global Schedule
              </v-btn>
              <v-btn variant="outlined" color="white" height="48" class="px-8 rounded-sm text-capitalize font-weight-bold border-grey" elevation="0">
                Regional Filter
              </v-btn>
            </div>
          </v-col>
          <v-col cols="12" md="6" class="d-none d-md-block">
            <!-- Cyberpunk city aesthetic placeholder -->
            <v-img src="https://images.unsplash.com/photo-1605806616949-1e87b487cb2a?q=80&w=800&auto=format&fit=crop" height="300" cover class="rounded-lg shadow-pink"></v-img>
          </v-col>
        </v-row>
      </v-container>
    </section>

    <v-container fluid class="py-12 px-md-12">
      <!-- Featured Premieres -->
      <section class="mb-16">
        <div class="d-flex align-center justify-space-between mb-6">
          <h2 class="text-h4 font-weight-bold d-flex align-center">
            <div class="accent-bar mr-3"></div> Featured Premieres
          </h2>
          <div class="d-flex" style="gap: 8px;">
            <v-btn icon size="small" variant="text" color="grey" class="border-grey"><v-icon>mdi-chevron-left</v-icon></v-btn>
            <v-btn icon size="small" variant="text" color="grey" class="border-grey"><v-icon>mdi-chevron-right</v-icon></v-btn>
          </div>
        </div>
        <v-row>
          <v-col cols="12" md="4" v-for="(premiere, i) in featured" :key="i">
            <v-card color="transparent" elevation="0" class="featured-card position-relative rounded-lg overflow-hidden border-grey">
              <v-img :src="premiere.img" height="200" cover></v-img>
              <div class="featured-overlay p-4 d-flex flex-column justify-end">
                <div class="d-flex mb-2" style="gap: 8px;">
                  <v-chip size="x-small" color="white" class="text-black font-weight-bold text-uppercase">{{ premiere.type }}</v-chip>
                  <v-chip size="x-small" color="rgba(0,0,0,0.6)" class="text-white"><v-icon left size="12" class="mr-1">mdi-clock-outline</v-icon> {{ premiere.time }}</v-chip>
                </div>
                <h3 class="text-h6 font-weight-bold text-white mb-1">{{ premiere.title }}</h3>
                <div class="d-flex align-center justify-space-between mt-2">
                  <span class="text-caption text-grey-lighten-2">{{ premiere.studio }}</span>
                  <v-btn color="#ff1a4a" size="small" class="text-none font-weight-bold px-4" elevation="0" @click="setReminder(premiere.title)">
                    <v-icon left size="16" class="mr-1">mdi-bell-ring-outline</v-icon> Set Reminder
                  </v-btn>
                </div>
              </div>
            </v-card>
          </v-col>
        </v-row>
      </section>

      <!-- Main Content Layout -->
      <v-row>
        <!-- Sidebar -->
        <v-col cols="12" md="3">
          <!-- Categories -->
          <v-card color="#1a1a1a" elevation="0" class="rounded-lg border-grey p-5 mb-6" style="padding: 20px;">
            <div class="text-caption font-weight-bold text-uppercase text-grey-lighten-1 mb-4 letter-spacing-1">Categories</div>
            <v-checkbox hide-details color="#ff1a4a" label="All Releases" model-value class="dense-checkbox mb-1"></v-checkbox>
            <v-checkbox hide-details color="#ff1a4a" label="Movies" class="dense-checkbox mb-1"></v-checkbox>
            <v-checkbox hide-details color="#ff1a4a" label="Series" class="dense-checkbox mb-1"></v-checkbox>
            <v-checkbox hide-details color="#ff1a4a" label="Specials & OVAs" class="dense-checkbox"></v-checkbox>
          </v-card>

          <!-- My Reminders -->
          <v-card color="#1a1a1a" elevation="0" class="rounded-lg border-grey p-5" style="padding: 20px;">
            <div class="text-caption font-weight-bold text-uppercase text-grey-lighten-1 mb-4 letter-spacing-1">My Reminders</div>
            
            <div class="d-flex align-center mb-4" v-for="(reminder, i) in reminders" :key="i">
              <v-img :src="reminder.img" width="40" height="40" cover class="rounded mr-3 flex-grow-0"></v-img>
              <div>
                <div class="text-subtitle-2 font-weight-bold line-height-1">{{ reminder.title }}</div>
                <div class="text-caption text-grey">{{ reminder.time }}</div>
              </div>
            </div>

            <v-btn variant="outlined" block color="grey-lighten-1" class="border-grey text-none mt-6">
              View All Reminders
            </v-btn>
          </v-card>
        </v-col>

        <!-- Timeline / Releases -->
        <v-col cols="12" md="9">
          <!-- November 2024 -->
          <div class="mb-12">
            <h2 class="text-h5 font-weight-bold mb-6">November 2024</h2>
            <v-row>
              <v-col cols="12" sm="6" md="4" v-for="(release, i) in novReleases" :key="i">
                <v-card color="transparent" elevation="0" class="release-card border-grey rounded-lg overflow-hidden">
                  <div class="position-relative">
                    <v-img :src="release.img" height="280" cover></v-img>
                    <div class="date-badge text-center">
                      <div class="text-caption font-weight-bold" style="line-height: 1;">NOV</div>
                      <div class="text-h6 font-weight-black" style="line-height: 1;">{{ release.day }}</div>
                    </div>
                  </div>
                  <div class="p-4" style="padding: 16px;">
                    <div class="text-caption font-weight-bold text-grey text-uppercase letter-spacing-1 mb-1">{{ release.type }}</div>
                    <div class="text-subtitle-1 font-weight-bold mb-2">{{ release.title }}</div>
                    <div class="d-flex justify-space-between align-center">
                      <span class="text-caption text-grey">{{ release.studio }}</span>
                      <v-btn icon size="small" variant="text" color="grey-lighten-1" @click="setBookmark(release.title)"><v-icon>mdi-bookmark-outline</v-icon></v-btn>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </div>

          <!-- December 2024 -->
          <div>
            <h2 class="text-h5 font-weight-bold mb-6">December 2024</h2>
            <v-row>
              <v-col cols="12" sm="6" md="4" v-for="(release, i) in decReleases" :key="i">
                <v-card color="transparent" elevation="0" class="release-card border-grey rounded-lg overflow-hidden">
                  <div class="position-relative">
                    <v-img :src="release.img" height="280" cover></v-img>
                    <div class="date-badge text-center">
                      <div class="text-caption font-weight-bold" style="line-height: 1;">DEC</div>
                      <div class="text-h6 font-weight-black" style="line-height: 1;">{{ release.day }}</div>
                    </div>
                  </div>
                  <div class="p-4" style="padding: 16px;">
                    <div class="text-caption font-weight-bold text-grey text-uppercase letter-spacing-1 mb-1">{{ release.type }}</div>
                    <div class="text-subtitle-1 font-weight-bold mb-2">{{ release.title }}</div>
                    <div class="d-flex justify-space-between align-center">
                      <span class="text-caption text-grey">{{ release.studio }}</span>
                      <v-btn icon size="small" variant="text" color="grey-lighten-1" @click="setBookmark(release.title)"><v-icon>mdi-bookmark-outline</v-icon></v-btn>
                    </div>
                  </div>
                </v-card>
              </v-col>
            </v-row>
          </div>
        </v-col>
      </v-row>
    </v-container>
    <!-- Notification Snackbar -->
    <v-snackbar v-model="snackbar.show" :timeout="3000" color="#ff1a4a" class="text-white">
      {{ snackbar.text }}
      <template v-slot:actions>
        <v-btn variant="text" @click="snackbar.show = false">Close</v-btn>
      </template>
    </v-snackbar>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const featured = ref([
  { title: 'Crimson Destiny: The Movie', type: 'Theatrical', time: '14d 02h 19m', studio: 'Studio Horizon', img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=600&auto=format&fit=crop' },
  { title: 'Void Echoes: Season 2', type: 'Streaming', time: '5d 10h 42m', studio: 'MAPPA Studio', img: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=600&auto=format&fit=crop' },
  { title: 'Nebula Drifters: OVA', type: 'Global Event', time: '22d 16h 05m', studio: 'Ufotable', img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=600&auto=format&fit=crop' }
])

const reminders = ref([
  { title: 'Shadow Protocol', time: 'In 4 Days', img: 'https://images.unsplash.com/photo-1580477667995-2b94f01c9516?q=80&w=100&auto=format&fit=crop' },
  { title: 'Steel Wings', time: 'In 12 Days', img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=100&auto=format&fit=crop' }
])

const novReleases = ref([
  { day: '12', type: 'Streaming Debut', title: 'Spirit of the Blade', studio: 'Sunrise Animation', img: 'https://images.unsplash.com/photo-1578632767115-351597cf2477?q=80&w=400&auto=format&fit=crop' },
  { day: '15', type: 'Theatrical Release', title: 'Oceanic Drift', studio: 'Kyoto Animation', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=400&auto=format&fit=crop' },
  { day: '21', type: 'Global Premiere', title: 'Archive of Secrets', studio: 'Madhouse', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop' }
])

const decReleases = ref([
  { day: '05', type: 'Season Finale', title: 'Starbound Odyssey', studio: 'A-1 Pictures', img: 'https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&auto=format&fit=crop' },
  { day: '18', type: 'New Series Debut', title: 'Winter Protocol', studio: 'Bones', img: 'https://images.unsplash.com/photo-1510337550647-e84f83e331cb?q=80&w=400&auto=format&fit=crop' }
])

const snackbar = ref({
  show: false,
  text: ''
})

const setReminder = (title) => {
  snackbar.value.text = `🔔 Reminder set for "${title}"!`
  snackbar.value.show = true
}

const setBookmark = (title) => {
  snackbar.value.text = `🔖 "${title}" added to your watchlist!`
  snackbar.value.show = true
}
</script>

<style scoped>
.upcoming-container {
  background-color: #141414;
  min-height: 100vh;
  color: white;
}
.hero-section {
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2000&auto=format&fit=crop'); /* Dark tech/city background */
  background-size: cover;
  background-position: center;
  z-index: 0;
  opacity: 0.3;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, #141414 20%, rgba(20,20,20,0.8) 50%, rgba(20,20,20,0.2) 100%);
  z-index: 0;
}
.z-index-1 {
  z-index: 1;
}
.text-pink-accent {
  color: #ffb8b8;
}
.shadow-pink {
  box-shadow: 0 0 40px rgba(255, 26, 74, 0.2);
}
.accent-bar {
  width: 4px;
  height: 32px;
  background-color: #ff1a4a;
  border-radius: 2px;
}
.featured-card {
  transition: transform 0.3s ease;
  cursor: pointer;
}
.featured-card:hover {
  transform: translateY(-5px);
  border-color: #ff1a4a !important;
}
.featured-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0,0,0,0.9) 0%, rgba(0,0,0,0.2) 60%, transparent 100%);
}
.release-card {
  transition: all 0.3s ease;
  cursor: pointer;
  background-color: #1a1a1a !important;
}
.release-card:hover {
  transform: translateY(-5px);
  border-color: #555 !important;
}
.date-badge {
  position: absolute;
  top: 12px;
  left: 12px;
  background-color: rgba(20, 20, 20, 0.85);
  backdrop-filter: blur(4px);
  border-radius: 8px;
  padding: 8px 12px;
  color: #ffb8b8;
  border: 1px solid rgba(255, 184, 184, 0.2);
}
.border-grey {
  border: 1px solid #2a2a2a !important;
}
.border-b-dark {
  border-bottom: 1px solid #1f1f1f !important;
}
.letter-spacing-1 {
  letter-spacing: 1px;
}
.letter-spacing-2 {
  letter-spacing: 2px;
}
.line-height-1 {
  line-height: 1.2;
}
.line-height-1-8 {
  line-height: 1.8;
}
/* Customize Vuetify Checkbox density */
:deep(.dense-checkbox .v-selection-control) {
  min-height: 32px;
}
:deep(.dense-checkbox .v-label) {
  font-size: 0.9rem;
  color: #d0d0d0;
}
</style>
