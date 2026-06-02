<template>
  <div class="series-container">
    <!-- Hero Section -->
    <section class="hero-section position-relative">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <v-container fluid class="h-100 d-flex align-center position-relative z-index-1 pb-16 px-md-12">
        <div class="hero-content mt-16 pt-12">
          <div class="d-flex align-center mb-4">
            <v-chip color="#00e5ff" text-color="black" class="font-weight-black mr-4 rounded-sm" size="small" style="color: black !important;">TRENDING SERIES</v-chip>
            <span class="text-white font-weight-bold text-body-1">
              <v-icon size="small" class="mr-1" color="white">mdi-star-outline</v-icon> 9.8
            </span>
          </div>
          <h1 class="text-h1 font-weight-black mb-4 text-white letter-spacing-1 text-uppercase" style="font-size: 5rem !important;">SOLO LEVELING</h1>
          <p class="text-h6 mb-8 max-w-800 text-grey-lighten-1 line-height-1-8 font-weight-regular">
            In a world where hunters must battle deadly monsters to protect mankind, Sung Jinwoo, known as the weakest hunter of all, finds himself in a struggle for survival within a double dungeon.
          </p>
          <div class="d-flex" style="gap: 16px;">
            <v-btn color="#ff4d4f" height="52" class="px-8 rounded-sm text-capitalize font-weight-bold text-white" elevation="0">
              <v-icon left class="mr-2">mdi-play-outline</v-icon>
              Watch Trailer
            </v-btn>
            <v-btn variant="outlined" color="white" height="52" class="px-8 rounded-sm text-capitalize font-weight-bold border-grey" elevation="0">
              <v-icon left class="mr-2">mdi-plus</v-icon>
              Add to Watchlist
            </v-btn>
          </div>
        </div>
      </v-container>
    </section>

    <v-container fluid class="py-6 position-relative z-index-2 px-md-12">
      <!-- Filter Bar -->
      <v-card color="#1a1a1a" elevation="0" class="rounded-lg border-grey mb-10 px-6 py-4">
        <v-row align="center" justify="space-between">
          <v-col cols="12" md="8" class="d-flex" style="gap: 16px;">
            <div style="width: 160px;">
              <div class="text-caption text-grey mb-1">Genre</div>
              <v-select density="compact" variant="outlined" bg-color="#2a2a2a" hide-details :items="['All Genres', 'Action', 'Fantasy']" model-value="All Genres" class="custom-select"></v-select>
            </div>
            <div style="width: 160px;">
              <div class="text-caption text-grey mb-1">Season</div>
              <v-select density="compact" variant="outlined" bg-color="#2a2a2a" hide-details :items="['All Seasons', 'Winter 2024', 'Fall 2023']" model-value="All Seasons" class="custom-select"></v-select>
            </div>
            <div style="width: 160px;">
              <div class="text-caption text-grey mb-1">Status</div>
              <v-select density="compact" variant="outlined" bg-color="#2a2a2a" hide-details :items="['Any Status', 'Ongoing', 'Completed']" model-value="Any Status" class="custom-select"></v-select>
            </div>
          </v-col>
          <v-col cols="12" md="3" class="d-flex justify-md-end">
            <div style="width: 160px;">
              <div class="text-caption text-grey mb-1">Sort By</div>
              <v-select density="compact" variant="outlined" bg-color="#2a2a2a" hide-details :items="['Popularity', 'Rating', 'Newest']" model-value="Popularity" class="custom-select"></v-select>
            </div>
          </v-col>
        </v-row>
      </v-card>

      <!-- Grid -->
      <v-row class="mb-12">
        <v-col cols="12" sm="6" md="2" v-for="(series, i) in seriesList" :key="i" class="px-2">
          <v-card color="transparent" elevation="0" class="series-card position-relative rounded-lg overflow-hidden border-grey">
            <v-img :src="series.img" height="340" cover class="card-img"></v-img>
            
            <div class="rating-badge">
              <v-icon size="12" color="white" class="mr-1">mdi-star-outline</v-icon> {{ series.rating }}
            </div>
            
            <div class="card-overlay p-4 d-flex flex-column justify-end">
              <div>
                <v-chip size="x-small" :color="series.status === 'Ongoing' ? '#ff4d4f' : '#2a2a2a'" text-color="white" class="mb-2 font-weight-bold">{{ series.status }}</v-chip>
                <h3 class="text-subtitle-1 font-weight-bold text-white mb-1 line-clamp-1">{{ series.title }}</h3>
                <div class="d-flex justify-space-between align-center">
                  <span class="text-caption text-grey-lighten-2">{{ series.year }}</span>
                  <span class="text-caption text-grey-lighten-2">{{ series.episodes }} Episodes</span>
                </div>
              </div>
            </div>
          </v-card>
        </v-col>
      </v-row>

      <!-- Load More & Pagination -->
      <div class="d-flex flex-column align-center justify-center mb-16">
        <v-btn variant="flat" color="#2a2a2a" class="text-none font-weight-medium px-8 mb-8 text-white rounded" height="48" width="280">
          Load More Series <v-icon right class="ml-2">mdi-chevron-down</v-icon>
        </v-btn>
        
        <div class="d-flex align-center" style="gap: 8px;">
          <v-btn min-width="40" width="40" height="40" color="#ffb8b8" class="font-weight-bold rounded" elevation="0">1</v-btn>
          <v-btn min-width="40" width="40" height="40" variant="text" color="white" class="font-weight-bold rounded bg-grey-darken-4" elevation="0">2</v-btn>
          <v-btn min-width="40" width="40" height="40" variant="text" color="white" class="font-weight-bold rounded bg-grey-darken-4" elevation="0">3</v-btn>
          <span class="mx-2 text-white">...</span>
          <v-btn min-width="40" width="40" height="40" variant="text" color="white" class="font-weight-bold rounded bg-grey-darken-4" elevation="0">42</v-btn>
        </div>
      </div>
    </v-container>
    
    <v-footer color="#0a0a0a" class="py-10 border-t mt-8">
      <v-container fluid class="px-md-12">
        <div class="d-flex flex-column flex-md-row justify-space-between align-center">
           <div class="d-flex align-center mb-4 mb-md-0">
             <span class="font-weight-black text-h5 letter-spacing-1 text-pink-accent">ANIMEFLUX</span>
           </div>
           <div class="d-flex flex-wrap justify-center mb-4 mb-md-0" style="gap: 24px;">
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Privacy Policy</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Terms of Service</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">API Docs</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Contact Us</a>
             <a href="#" class="text-caption text-grey text-decoration-none footer-link">Careers</a>
           </div>
           <div class="d-flex" style="gap: 16px;">
             <v-icon color="grey-darken-1" size="small">mdi-earth</v-icon>
             <v-icon color="grey-darken-1" size="small">mdi-shield-outline</v-icon>
             <v-icon color="grey-darken-1" size="small">mdi-graph-outline</v-icon>
           </div>
        </div>
        <div class="text-caption text-grey-darken-1 mt-4">© 2024 ANIMEFLUX DATABASE. ALL RIGHTS RESERVED.</div>
      </v-container>
    </v-footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const seriesList = ref([
  { title: 'Arcane Shadows', status: 'Ongoing', rating: '9.4', year: '2024', episodes: '24', img: 'https://images.unsplash.com/photo-1542204165-65bf26472b9b?q=80&w=400&auto=format&fit=crop' },
  { title: 'Crimson Ronin', status: 'Completed', rating: '8.9', year: '2023', episodes: '12', img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=400&auto=format&fit=crop' },
  { title: 'Star Frontier', status: 'Ongoing', rating: '9.1', year: '2024', episodes: '8', img: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=400&auto=format&fit=crop' },
  { title: 'Ethereal Bloom', status: 'Completed', rating: '8.7', year: '2023', episodes: '26', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=400&auto=format&fit=crop' },
  { title: 'Neon Pulse', status: 'Ongoing', rating: '9.2', year: '2024', episodes: '14', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=400&auto=format&fit=crop' },
  { title: 'Dragon Kings', status: 'Completed', rating: '9.6', year: '2022', episodes: '52', img: 'https://images.unsplash.com/photo-1534447677768-be436bb09401?q=80&w=400&auto=format&fit=crop' }
])
</script>

<style scoped>
.series-container {
  background-color: #141414;
  min-height: 100vh;
}
.hero-section {
  height: 70vh;
  min-height: 500px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1555680202-c86f0e12f086?q=80&w=2000&auto=format&fit=crop'); /* Placeholder hero background */
  background-size: cover;
  background-position: center 20%;
  z-index: 0;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, #141414 10%, rgba(20,20,20,0.8) 40%, rgba(20,20,20,0.3) 100%), linear-gradient(to top, #141414 0%, transparent 30%);
  z-index: 0;
}
.z-index-1 { z-index: 1; }
.z-index-2 { z-index: 2; }
.max-w-800 { max-width: 800px; }
.text-pink-accent { color: #ffb8b8; }
.letter-spacing-1 { letter-spacing: 1px; }
.line-height-1-8 { line-height: 1.6; }
.border-grey { border: 1px solid #2a2a2a !important; }
.border-t { border-top: 1px solid #2a2a2a !important; }

/* Custom Select styling to override Vuetify borders */
:deep(.custom-select .v-field__outline) {
  --v-field-border-width: 1px;
  --v-field-border-color: #333;
}
:deep(.custom-select .v-field) {
  border-radius: 4px;
}

.series-card {
  transition: transform 0.3s ease;
  cursor: pointer;
}
.series-card:hover {
  transform: translateY(-8px);
  border-color: #555 !important;
}
.card-img {
  transition: transform 0.5s ease;
}
.series-card:hover .card-img {
  transform: scale(1.05);
}
.card-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(0,0,0,0.95) 0%, rgba(0,0,0,0.4) 40%, transparent 100%);
}
.rating-badge {
  position: absolute;
  top: 8px;
  right: 8px;
  background-color: rgba(0, 0, 0, 0.7);
  backdrop-filter: blur(4px);
  padding: 4px 8px;
  border-radius: 4px;
  color: white;
  font-size: 0.8rem;
  font-weight: bold;
  display: flex;
  align-items: center;
  border: 1px solid #333;
}
.line-clamp-1 {
  display: -webkit-box;
  -webkit-line-clamp: 1;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.bg-grey-darken-4 {
  background-color: #212121 !important;
}
.footer-link:hover {
  color: #ffb8b8 !important;
}
</style>
