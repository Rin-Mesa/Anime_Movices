<template>
  <div class="home-container">
    <!-- Hero Spotlight Section -->
    <section class="hero-section position-relative">
      <div class="hero-bg"></div>
      <div class="hero-overlay"></div>
      <v-container fluid class="h-100 position-relative z-index-1 px-md-12 d-flex align-center pb-16">
        <v-row class="w-100 align-center">
          <v-col cols="12" md="7" class="pt-16 mt-8">
            <div class="text-pink-accent font-weight-medium mb-3 text-body-1">#2 Spotlight</div>
            <h1 class="text-h2 font-weight-black mb-4 text-white letter-spacing-1">Sakamoto Days Part 2</h1>
            
            <div class="d-flex align-center mb-5 text-caption font-weight-bold text-white flex-wrap" style="gap: 12px;">
              <div class="d-flex align-center"><v-icon size="16" class="mr-1">mdi-play-circle</v-icon> TV</div>
              <div class="d-flex align-center"><v-icon size="16" class="mr-1">mdi-clock-time-four</v-icon> 24m</div>
              <div class="d-flex align-center"><v-icon size="16" class="mr-1">mdi-calendar-blank</v-icon> Jul 15, 2025</div>
              <v-chip size="x-small" color="#ffb8b8" text-color="black" class="font-weight-black rounded-sm px-2">HD</v-chip>
              <div class="d-flex align-center bg-grey-darken-3 rounded-sm overflow-hidden text-caption font-weight-bold" style="height: 20px;">
                <div class="bg-light-green-accent-3 px-2 text-black h-100 d-flex align-center"><v-icon size="12" class="mr-1">mdi-closed-caption</v-icon> 10</div>
                <div class="bg-cyan-accent-2 px-2 text-black h-100 d-flex align-center"><v-icon size="12" class="mr-1">mdi-microphone</v-icon> 10</div>
                <div class="px-2 text-white h-100 d-flex align-center">11</div>
              </div>
            </div>
            
            <p class="text-body-2 mb-8 max-w-600 text-grey-lighten-2 line-height-1-6">
              When Sakamoto meets Aoi, the convenience store clerk, it's love at first sight — and just like that, he retires. Sakamoto gets married, has a daughter, opens a mom-and-pop store in a quiet town, and completely transforms ... into a plus-size man. To ensure a peaceful life with his beloved family, the legendary ex-hit...
            </p>
            
            <div class="d-flex" style="gap: 12px;">
              <v-btn color="#ffb8b8" height="44" class="px-6 rounded-pill text-none font-weight-bold text-black" elevation="0" @click="$router.push({ path: '/search', query: { q: 'Sakamoto Days' } })">
                <v-icon left size="20">mdi-play-circle</v-icon>
                Watch Now
              </v-btn>
              <v-btn color="#2a2a2a" height="44" class="px-6 rounded-pill text-none font-weight-bold text-white" elevation="0" @click="$router.push({ path: '/search', query: { q: 'Sakamoto Days' } })">
                Detail <v-icon right size="18" class="ml-1">mdi-chevron-right</v-icon>
              </v-btn>
            </div>
          </v-col>
        </v-row>
        
        <!-- Hero Nav Arrows -->
        <div class="position-absolute right-0 top-50 translate-middle-y pr-4 d-none d-md-flex flex-column" style="gap: 8px; z-index: 2;">
          <v-btn icon size="small" color="#2a2a2a" elevation="0" class="text-white hover-light"><v-icon>mdi-chevron-right</v-icon></v-btn>
          <v-btn icon size="small" color="#2a2a2a" elevation="0" class="text-white hover-light"><v-icon>mdi-chevron-left</v-icon></v-btn>
        </div>
      </v-container>
    </section>

    <v-container fluid class="py-12 px-md-12 position-relative z-index-2" style="margin-top: -120px;">
      <!-- Trending Section -->
      <section class="mb-16">
        <h2 class="text-h5 font-weight-bold text-pink-accent mb-6">Trending</h2>
        <div class="trending-wrapper position-relative">
          <div class="d-flex trending-scroll" style="gap: 12px; overflow-x: auto; scrollbar-width: none; padding-bottom: 10px;">
            
            <div v-for="(item, i) in trendingList" :key="i" class="trending-card position-relative" @click="$router.push({ path: '/search', query: { q: item.title } })">
              <v-img :src="item.img" cover class="trending-img"></v-img>
              <div class="trending-overlay d-flex flex-column justify-end pl-2 pb-2">
                <div class="trending-title">{{ item.title }}</div>
                <div class="trending-number">{{ String(i + 1).padStart(2, '0') }}</div>
              </div>
            </div>

          </div>
          <!-- Trending Nav Arrows -->
          <div class="position-absolute right-0 top-50 translate-middle-y d-none d-md-flex flex-column" style="gap: 8px; z-index: 2; margin-right: -10px;">
            <v-btn icon size="small" color="#2a2a2a" elevation="0" class="text-white hover-light"><v-icon>mdi-chevron-right</v-icon></v-btn>
            <v-btn icon size="small" color="#2a2a2a" elevation="0" class="text-white hover-light"><v-icon>mdi-chevron-left</v-icon></v-btn>
          </div>
        </div>
      </section>

      <!-- New Releases & Top Rated -->
      <v-row class="mb-16">
        <!-- New Releases -->
        <v-col cols="12" md="8">
          <div class="d-flex align-center justify-space-between mb-6">
            <h2 class="text-h5 font-weight-bold text-uppercase italic-header">New Releases</h2>
            <v-btn icon size="small" variant="text" color="grey"><v-icon>mdi-arrow-right</v-icon></v-btn>
          </div>
          <v-row>
            <v-col cols="12" sm="4" v-for="(movie, i) in newReleases" :key="i">
              <v-card color="transparent" elevation="0" class="movie-card position-relative" @click="$router.push({ path: '/search', query: { q: movie.title } })">
                <div class="position-relative rounded-lg overflow-hidden mb-3">
                  <v-img :src="movie.img" height="240" cover class="card-img"></v-img>
                  <div class="hover-play-overlay d-flex align-center justify-center">
                    <v-btn icon color="#ffb8b8" class="text-black" elevation="10"><v-icon size="28">mdi-play</v-icon></v-btn>
                  </div>
                </div>
                <div class="text-subtitle-2 font-weight-bold text-truncate text-white">{{ movie.title }}</div>
                <div class="text-caption text-grey">{{ movie.year }} • {{ movie.genre }}</div>
              </v-card>
            </v-col>
          </v-row>
        </v-col>

        <!-- Top Rated -->
        <v-col cols="12" md="4">
          <div class="d-flex align-center justify-space-between mb-6">
            <h2 class="text-h5 font-weight-bold text-uppercase italic-header">Top Rated</h2>
            <v-btn icon size="small" variant="text" color="grey"><v-icon>mdi-arrow-right</v-icon></v-btn>
          </div>
          <div class="d-flex flex-column" style="gap: 16px;">
            <v-card color="#1e1e1e" elevation="0" class="rounded-lg p-3 d-flex top-rated-card" v-for="(movie, i) in topRated" :key="i" style="padding: 12px;" @click="$router.push({ path: '/search', query: { q: movie.title } })">
              <v-img :src="movie.img" width="80" height="100" cover class="rounded flex-grow-0 mr-4"></v-img>
              <div class="flex-grow-1 py-1">
                <div class="d-flex justify-space-between align-center mb-1">
                  <div class="font-weight-bold text-body-1">{{ movie.title }}</div>
                  <div class="text-cyan text-caption font-weight-bold"><v-icon size="x-small">mdi-star</v-icon> {{ movie.rating }}</div>
                </div>
                <p class="text-caption text-grey-lighten-1 line-clamp-2 mb-2">{{ movie.desc }}</p>
                <div class="d-flex" style="gap: 8px;">
                  <v-chip size="x-small" color="#2a2a2a" class="text-grey-lighten-1 font-weight-bold text-uppercase">{{ movie.genre1 }}</v-chip>
                  <v-chip size="x-small" color="#2a2a2a" class="text-grey-lighten-1 font-weight-bold text-uppercase">{{ movie.genre2 }}</v-chip>
                </div>
              </div>
            </v-card>
          </div>
        </v-col>
      </v-row>

      <!-- Browse by Genre -->
      <section class="mb-16">
        <h2 class="text-h5 font-weight-bold text-uppercase italic-header mb-6">Browse by Genre</h2>
        <v-row>
          <v-col cols="6" sm="4" md="2" v-for="(genre, i) in genres" :key="i">
            <v-card elevation="0" class="d-flex flex-column align-center justify-center py-10 rounded-lg genre-card border-grey position-relative overflow-hidden" @click="$router.push({ path: '/search', query: { q: genre.name } })">
              <div class="genre-bg position-absolute w-100 h-100" style="top: 0; left: 0; z-index: 0; background: linear-gradient(45deg, #1a1a1a 0%, #2a2a2a 100%);"></div>
              <v-icon size="40" class="mb-3 text-grey-lighten-1 position-relative z-index-1 genre-icon">{{ genre.icon }}</v-icon>
              <div class="text-button text-white font-weight-bold letter-spacing-1 position-relative z-index-1 genre-text">{{ genre.name }}</div>
            </v-card>
          </v-col>
        </v-row>
      </section>
    </v-container>

    <!-- Footer -->
    <v-footer color="#0a0a0a" class="py-10 border-t">
      <v-container fluid class="px-md-12">
        <v-row>
          <v-col cols="12" md="4" class="pr-md-10">
            <div class="d-flex align-center mb-4">
              <v-icon color="#ff1a4a" class="mr-2">mdi-movie-roll</v-icon>
              <span class="font-weight-black text-h6 letter-spacing-1">ANIMEFLUX</span>
            </div>
            <p class="text-body-2 text-grey-darken-1 mb-4 max-w-300">
              The world's premier platform for elite anime experiences. High-fidelity streaming for true enthusiasts.
            </p>
          </v-col>
          <v-col cols="6" md="2">
            <div class="text-subtitle-2 font-weight-bold mb-4 text-uppercase">Browse</div>
            <div class="d-flex flex-column text-body-2 text-grey-darken-1" style="gap: 8px;">
              <a href="#" class="footer-link">Movies</a>
              <a href="#" class="footer-link">TV Series</a>
              <a href="#" class="footer-link">Upcoming</a>
              <a href="#" class="footer-link">Studios</a>
            </div>
          </v-col>
          <v-col cols="6" md="2">
            <div class="text-subtitle-2 font-weight-bold mb-4 text-uppercase">Support</div>
            <div class="d-flex flex-column text-body-2 text-grey-darken-1" style="gap: 8px;">
              <a href="#" class="footer-link">Help Center</a>
              <a href="#" class="footer-link">Privacy Policy</a>
              <a href="#" class="footer-link">Terms of Service</a>
              <a href="#" class="footer-link">Contact Us</a>
            </div>
          </v-col>
          <v-col cols="12" md="4">
             <div class="text-subtitle-2 font-weight-bold mb-4 text-uppercase">Stay Updated</div>
             <v-text-field
               bg-color="#1a1a1a"
               placeholder="Email address"
               variant="solo"
               elevation="0"
               hide-details
               class="mb-4 rounded"
             >
               <template v-slot:append-inner>
                 <v-btn color="#ff1a4a" class="rounded-r ml-n2" height="48">Join</v-btn>
               </template>
             </v-text-field>
             <div class="d-flex" style="gap: 16px;">
               <v-btn icon size="small" variant="text" color="grey-darken-1"><v-icon>mdi-earth</v-icon></v-btn>
               <v-btn icon size="small" variant="text" color="grey-darken-1"><v-icon>mdi-share-variant</v-icon></v-btn>
               <v-btn icon size="small" variant="text" color="grey-darken-1"><v-icon>mdi-instagram</v-icon></v-btn>
             </div>
          </v-col>
        </v-row>
        <div class="d-flex justify-space-between align-center mt-12 pt-6 border-t-dark">
          <div class="text-caption text-grey-darken-2">© 2024 AnimeFlux. All rights reserved.</div>
          <div class="text-caption text-grey-darken-2 text-uppercase d-none d-sm-flex" style="gap: 16px;">
            <span>Region: United States</span>
            <span>Language: English (US)</span>
          </div>
        </div>
      </v-container>
    </v-footer>
  </div>
</template>

<script setup>
import { ref } from 'vue'

const trendingList = ref([
  { title: 'One Piece', img: 'https://images.unsplash.com/photo-1607604276583-eef5d076aa5f?q=80&w=300&auto=format&fit=crop' },
  { title: 'The Fragrant Flow...', img: 'https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=300&auto=format&fit=crop' },
  { title: 'I Was Reincarnate...', img: 'https://images.unsplash.com/photo-1627856013091-fed6e4e04771?q=80&w=300&auto=format&fit=crop' },
  { title: 'Dan Da Dan Seaso...', img: 'https://images.unsplash.com/photo-1613376023733-0a73315d9b06?q=80&w=300&auto=format&fit=crop' },
  { title: 'Gachiakuta', img: 'https://images.unsplash.com/photo-1518709268805-4e9042af9f23?q=80&w=300&auto=format&fit=crop' },
  { title: 'My Dress-Up Darli...', img: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=300&auto=format&fit=crop' },
  { title: 'Dr. Stone: Science ...', img: 'https://images.unsplash.com/photo-1560930950-5c20d812158f?q=80&w=300&auto=format&fit=crop' },
  { title: 'The Water Magici...', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=300&auto=format&fit=crop' }
])

const newReleases = ref([
  { title: 'The Boy and the Heron', year: '2023', genre: 'Fantasy', img: 'https://images.unsplash.com/photo-1541562232579-512a21360020?q=80&w=400&auto=format&fit=crop' },
  { title: 'Belle', year: '2021', genre: 'Sci-Fi', img: 'https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=400&auto=format&fit=crop' },
  { title: 'Promare', year: '2019', genre: 'Action', img: 'https://images.unsplash.com/photo-1560930950-5c20d812158f?q=80&w=400&auto=format&fit=crop' }
])

const topRated = ref([
  { title: 'Akira', rating: '4.9', desc: 'The definitive cyberpunk masterpiece. A secret military project endangers Neo-Tokyo.', genre1: 'Sci-Fi', genre2: 'Cyberpunk', img: 'https://images.unsplash.com/photo-1554147090-e1221a04a025?q=80&w=200&auto=format&fit=crop' },
  { title: 'Spirited Away', rating: '5.0', desc: 'Studio Ghibli\'s Oscar-winning journey into a world of spirits and magic.', genre1: 'Fantasy', genre2: 'Classic', img: 'https://images.unsplash.com/photo-1510337550647-e84f83e331cb?q=80&w=200&auto=format&fit=crop' }
])

const genres = ref([
  { name: 'ACTION', icon: 'mdi-sword-cross' },
  { name: 'SCI-FI', icon: 'mdi-rocket-launch-outline' },
  { name: 'ROMANCE', icon: 'mdi-heart-outline' },
  { name: 'FANTASY', icon: 'mdi-auto-fix' },
  { name: 'COMEDY', icon: 'mdi-drama-masks' },
  { name: 'HORROR', icon: 'mdi-ghost-outline' }
])
</script>

<style scoped>
.home-container {
  background-color: #141414;
  min-height: 100vh;
}
.hero-section {
  height: 85vh;
  min-height: 600px;
  overflow: hidden;
}
.hero-bg {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('https://images.unsplash.com/photo-1618336753974-aae8e04506aa?q=80&w=2000&auto=format&fit=crop'); /* Placeholder hero */
  background-size: cover;
  background-position: center top;
  z-index: 0;
}
.hero-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to right, #141414 30%, rgba(20,20,20,0.7) 60%, transparent 100%), 
              linear-gradient(to top, #141414 0%, transparent 40%);
  z-index: 0;
}
.z-index-1 { z-index: 1; }
.z-index-2 { z-index: 2; }
.max-w-600 { max-width: 600px; }
.max-w-300 { max-width: 300px; }
.line-height-1-8 { line-height: 1.8; }
.line-height-1-6 { line-height: 1.6; }
.letter-spacing-1 { letter-spacing: 1px; }
.letter-spacing-2 { letter-spacing: 2px; }

.hover-light:hover { background-color: rgba(255,255,255,0.2) !important; }

/* New Trending Styles */
.trending-scroll::-webkit-scrollbar { display: none; }
.trending-card {
  width: 170px;
  height: 250px;
  flex-shrink: 0;
  border-radius: 4px;
  overflow: hidden;
  cursor: pointer;
  transition: transform 0.2s ease;
}
.trending-card:hover {
  transform: translateY(-5px);
}
.trending-img {
  width: 100%;
  height: 100%;
}
.trending-overlay {
  position: absolute;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background: linear-gradient(to top, rgba(20,20,20,0.95) 0%, rgba(20,20,20,0.4) 30%, transparent 100%);
}
.trending-title {
  writing-mode: vertical-rl;
  transform: rotate(180deg);
  white-space: nowrap;
  overflow: hidden;
  text-overflow: ellipsis;
  max-height: 150px;
  color: white;
  font-size: 13px;
  font-weight: 700;
  margin-bottom: auto;
  margin-top: 10px;
  margin-left: 4px;
  letter-spacing: 0.5px;
}
.trending-number {
  font-size: 24px;
  color: #ffb8b8;
  font-weight: 900;
  line-height: 1;
  margin-left: 2px;
}

.italic-header {
  font-style: italic;
  font-family: 'Inter', sans-serif;
}
.card-img {
  transition: transform 0.4s cubic-bezier(0.175, 0.885, 0.32, 1.275);
}
.hover-play-overlay {
  position: absolute;
  top: 0; left: 0; right: 0; bottom: 0;
  background: rgba(0,0,0,0.5);
  opacity: 0;
  transition: opacity 0.3s ease;
}
.movie-card:hover .card-img {
  transform: scale(1.08);
}
.movie-card:hover .hover-play-overlay {
  opacity: 1;
}

.top-rated-card {
  background: rgba(30, 30, 30, 0.6) !important;
  border: 1px solid rgba(255,255,255,0.05);
  backdrop-filter: blur(10px);
  transition: all 0.3s ease;
  cursor: pointer;
}
.top-rated-card:hover {
  background: rgba(40, 40, 40, 0.9) !important;
  border-color: #ffb8b8;
  transform: translateX(5px);
}

.genre-card {
  transition: all 0.3s ease;
  cursor: pointer;
}
.genre-card:hover {
  transform: translateY(-5px);
  border-color: #ffb8b8 !important;
  box-shadow: 0 10px 20px rgba(255, 184, 184, 0.1);
}
.genre-card:hover .genre-bg {
  background: linear-gradient(45deg, #2a1a1a 0%, #3a2a2a 100%) !important;
}
.genre-card:hover .genre-icon {
  color: #ffb8b8 !important;
  transform: scale(1.1);
  transition: transform 0.3s ease;
}
.genre-card:hover .genre-text {
  color: #ffb8b8 !important;
}
.border-grey {
  border: 1px solid #2a2a2a !important;
}
.border-t {
  border-top: 1px solid #2a2a2a !important;
}
.border-t-dark {
  border-top: 1px solid #1f1f1f !important;
}
.line-clamp-2 {
  display: -webkit-box;
  -webkit-line-clamp: 2;
  -webkit-box-orient: vertical;
  overflow: hidden;
}
.footer-link {
  color: inherit;
  text-decoration: none;
  transition: color 0.2s ease;
}
.footer-link:hover {
  color: #ff1a4a;
}
</style>
